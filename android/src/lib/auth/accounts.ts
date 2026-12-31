import Dexie from "dexie";
import { db } from "@/lib/localdb";
import {
  isSealed,
  openUser,
  sealUser,
  upgradeRows,
  type StoredUser,
} from "./user-crypto";
import { DB_KEY, LostKeyError, lookup, type SecretStore } from "./vault";
import { requireOwner } from "./permissions";
import { notePinFail } from "./pin-fails";
import {
  cleanCode,
  hashSecret,
  lockMillis,
  newCode,
  verifySecret,
  type Role,
} from "./password";
import type { GoogleIdentity } from "./google";

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: Role;
  google_sub: string | null;
  password_hash: string | null;
  recovery_hash: string | null;
  pin_hash?: string | null;
  pin_failed?: number;
  backup_hashes: string[];
  /** False from the moment new codes are made until the Owner confirms them. */
  codes_saved?: boolean;
  active: boolean;
  failed_count: number;
  locked_until: number;
};
export type Session = { userId: string; role: Role; name: string };

/** Raw rows. Read people through getUser and allUsers, which decrypt. */
export const users = () => db.table<StoredUser, string>("auth_users");

/** Null only where there is no secure storage (browser and tests). */
let key: string | null = null;

const openRows = (rows: StoredUser[]): Promise<AuthUser[]> => {
  if (!rows.some(isSealed)) return Dexie.Promise.resolve(rows);
  const k = key;
  if (!k) return Dexie.Promise.reject(new LostKeyError());
  // waitFor keeps a surrounding transaction open while WebCrypto runs.
  return Dexie.waitFor(Promise.all(rows.map((r) => openUser(k, r))));
};
export const allUsers = async () => openRows(await users().toArray());
export const getUser = async (id: string) => {
  const row = await users().get(id);
  return row ? (await openRows([row]))[0] : undefined;
};
const owners = async () =>
  openRows(await users().where("role").equals("owner").toArray());
export const toRow = async (u: AuthUser): Promise<StoredUser> =>
  key ? sealUser(key, u) : u;

let unlocking: Promise<void> | null = null;
/**
 * Loads the key and encrypts any rows left from before. Safe to run again.
 * Calls that overlap share one run, so two keys are never made.
 */
export const unlockUsers = (store: SecretStore) =>
  (unlocking ??= unlock(store).finally(() => {
    unlocking = null;
  }));

async function unlock(store: SecretStore) {
  const changed = await upgradeRows(store, await users().toArray());
  key = await store.get(DB_KEY);
  if (changed.length) await users().bulkPut(changed);
}
export const session = (u: AuthUser): Session => ({
  userId: u.id,
  role: u.role,
  name: u.name,
});

const blank = (email: string, name: string, role: Role): AuthUser => ({
  id: crypto.randomUUID(),
  email: email.trim().toLowerCase(),
  name: name.trim(),
  role,
  google_sub: null,
  password_hash: null,
  recovery_hash: null,
  backup_hashes: [],
  active: true,
  failed_count: 0,
  locked_until: 0,
});

/** For a lost key: unreadable accounts are removed and a new key is made. */
export async function resetLogin(store: SecretStore) {
  await users().clear();
  key = null;
  await unlockUsers(store);
}

/** Creates the one Owner. The transaction stops a second one. */
export async function createOwner(who: GoogleIdentity): Promise<AuthUser> {
  const owner = { ...blank(who.email, who.name, "owner"), google_sub: who.sub };
  const row = await toRow(owner);
  await db.transaction("rw", users(), async () => {
    if (await users().where("role").equals("owner").count())
      throw new Error("An Owner already exists.");
    await users().add(row);
  });
  return owner;
}

export async function addUser(email: string, name: string, role: Role) {
  requireOwner();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !name.trim())
    throw new Error("Enter the name and Google email.");
  await users().add(await toRow(blank(email, name, role)));
}
export const addStaff = (email: string, name: string) =>
  addUser(email, name, "staff");

/** Who is making a change, and which Owner can never be locked out. */
export type Guard = { actorId: string; mainOwnerEmail: string };

async function change(
  id: string,
  guard: Guard,
  patch: (u: AuthUser) => Partial<AuthUser>,
) {
  requireOwner();
  await db.transaction("rw", users(), async () => {
    const u = await getUser(id);
    if (!u) throw new Error("Account not found.");
    if (u.id === guard.actorId)
      throw new Error("You cannot change your own access.");
    if (u.email === guard.mainOwnerEmail.toLowerCase())
      throw new Error("The main Owner cannot be changed.");
    await users().update(id, patch(u));
  });
}

export const setActive = (id: string, active: boolean, guard: Guard) =>
  change(id, guard, () => ({ active }));

/** A new Owner chooses a longer password. Staff keep no PIN or codes. */
export const changeRole = (id: string, role: Role, guard: Guard) =>
  change(id, guard, (u) => {
    if (u.role === role) return {};
    return role === "owner"
      ? { role, password_hash: null, failed_count: 0, locked_until: 0 }
      : {
          role,
          pin_hash: null,
          pin_failed: 0,
          recovery_hash: null,
          backup_hashes: [],
        };
  });

/** Staff then sign in with Google once and choose a new password. */
export async function resetStaffPassword(id: string) {
  requireOwner();
  const u = await getUser(id);
  if (u?.role !== "staff")
    throw new Error("Only a Staff password can be reset.");
  await users().update(id, {
    password_hash: null,
    failed_count: 0,
    locked_until: 0,
  });
}

/** A Google sign-in is accepted only for an account already on this device. */
export async function userForGoogle(who: GoogleIdentity): Promise<AuthUser> {
  const u = (
    await openRows(
      await users()
        .where("email")
        .anyOf(key ? [who.email, await lookup(key, who.email)] : [who.email])
        .toArray(),
    )
  )[0];
  if (!u?.active)
    throw new Error(`${who.email} is not allowed on this device.`);
  if (u.google_sub && u.google_sub !== who.sub)
    throw new Error("This is a different Google account.");
  const patch = { google_sub: who.sub, failed_count: 0, locked_until: 0 };
  await users().put(await toRow({ ...u, ...patch }));
  return { ...u, ...patch };
}

/** Counts the try before checking, so closing the app cannot skip the count. */
async function attempt(id: string): Promise<AuthUser> {
  return db.transaction("rw", users(), async () => {
    const u = await getUser(id);
    if (!u?.active) throw new Error("Account not available.");
    if (Date.now() < u.locked_until)
      throw new Error("Locked after too many wrong tries.");
    const failed_count = u.failed_count + 1;
    const wait = lockMillis(failed_count);
    await users().update(id, {
      failed_count,
      locked_until: wait ? Date.now() + wait : 0,
    });
    return u;
  });
}
const clearFails = (id: string) =>
  users().update(id, { failed_count: 0, locked_until: 0 });

export async function passwordLogin(id: string, password: string) {
  const u = await attempt(id);
  if (!u.password_hash || !(await verifySecret(password, u.password_hash)))
    throw new Error("Wrong password.");
  await clearFails(id);
  return session(u);
}

export async function setPassword(id: string, password: string) {
  await users().update(id, { password_hash: await hashSecret(password) });
}

/** Replaces the recovery code and all backup codes. Only hashes are kept. */
export async function issueCodes(ownerId: string) {
  const recovery = newCode(20);
  const backups = Array.from({ length: 8 }, () => newCode(12));
  await users().update(ownerId, {
    codes_saved: false,
    recovery_hash: await hashSecret(cleanCode(recovery)),
    backup_hashes: await Promise.all(
      backups.map((c) => hashSecret(cleanCode(c))),
    ),
  });
  return { recovery, backups };
}

/** The chosen Owner, or the first one when none is named. */
const ownerById = async (id?: string) => {
  const u = id ? await getUser(id) : (await owners())[0];
  return u?.role === "owner" && u.active ? u : undefined;
};

/** Uses up one of that Owner's recovery or backup codes. */
export async function codeLogin(code: string, ownerId?: string) {
  const owner = await ownerById(ownerId);
  if (!owner) throw new Error("No Owner account.");
  const u = await attempt(owner.id);
  const value = cleanCode(code);
  if (u.recovery_hash && (await verifySecret(value, u.recovery_hash))) {
    await users().update(u.id, { recovery_hash: null });
  } else {
    let used = -1;
    for (const [i, h] of u.backup_hashes.entries())
      if (await verifySecret(value, h)) used = i;
    if (used < 0) throw new Error("Wrong or already used code.");
    await users().update(u.id, {
      backup_hashes: u.backup_hashes.filter((_, i) => i !== used),
    });
  }
  await clearFails(u.id);
  return session(u);
}

export async function setPin(pin: string, ownerId?: string) {
  requireOwner();
  if (!/^\d{8}$/.test(pin)) throw new Error("The PIN must be 8 digits.");
  if (/^(\d)\1{7}$/.test(pin) || "0123456789 9876543210".includes(pin))
    throw new Error("That PIN is too easy to guess.");
  const owner = await ownerById(ownerId);
  if (!owner) throw new Error("No Owner account.");
  await users().update(owner.id, {
    pin_hash: await hashSecret(pin),
    pin_failed: 0,
  });
}

export const hasPin = async (ownerId?: string) =>
  !!(await ownerById(ownerId))?.pin_hash;

/** Owners who can approve on this device. */
export const approvers = async () =>
  (await owners()).filter((u) => u.active && u.pin_hash);

/** Five wrong tries turn the PIN off until the Owner sets it again. */
export async function checkPin(
  pin: string,
  ownerId?: string,
): Promise<boolean> {
  const owner = await db.transaction("rw", users(), async () => {
    const u = await ownerById(ownerId);
    if (!u?.pin_hash) throw new Error("The Owner has not set a PIN.");
    if ((u.pin_failed ?? 0) >= 5)
      throw new Error("PIN is off. The Owner must sign in and set it again.");
    await users().update(u.id, { pin_failed: (u.pin_failed ?? 0) + 1 });
    return u;
  });
  const ok = await verifySecret(pin, owner.pin_hash!);
  if (ok) await users().update(owner.id, { pin_failed: 0 });
  else notePinFail(owner.id);
  return ok;
}
