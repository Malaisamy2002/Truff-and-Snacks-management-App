import { db } from "@/lib/localdb";
import { requireOwner } from "./permissions";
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

export const users = () => db.table<AuthUser, string>("auth_users");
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

/** Creates the one Owner. The transaction stops a second one. */
export async function createOwner(who: GoogleIdentity): Promise<AuthUser> {
  const owner = { ...blank(who.email, who.name, "owner"), google_sub: who.sub };
  await db.transaction("rw", users(), async () => {
    if (await users().where("role").equals("owner").count())
      throw new Error("An Owner already exists.");
    await users().add(owner);
  });
  return owner;
}

export async function addStaff(email: string, name: string) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !name.trim())
    throw new Error("Enter the staff name and Google email.");
  await users().add(blank(email, name, "staff"));
}

/** Staff then sign in with Google once and choose a new password. */
export async function resetStaffPassword(id: string) {
  requireOwner();
  const u = await users().get(id);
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
  const u = await users().where("email").equals(who.email).first();
  if (!u?.active)
    throw new Error(`${who.email} is not allowed on this device.`);
  if (u.google_sub && u.google_sub !== who.sub)
    throw new Error("This is a different Google account.");
  const patch = { google_sub: who.sub, failed_count: 0, locked_until: 0 };
  await users().update(u.id, patch);
  return { ...u, ...patch };
}

/** Counts the try before checking, so closing the app cannot skip the count. */
async function attempt(id: string): Promise<AuthUser> {
  return db.transaction("rw", users(), async () => {
    const u = await users().get(id);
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

/** Uses up one recovery or backup code. */
export async function codeLogin(code: string) {
  const owner = await users().where("role").equals("owner").first();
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

const OWNER = () => users().where("role").equals("owner").first();

export async function setPin(pin: string) {
  requireOwner();
  if (!/^\d{6}$/.test(pin)) throw new Error("The PIN must be 6 digits.");
  if (/^(\d)\1{5}$/.test(pin) || "0123456789 9876543210".includes(pin))
    throw new Error("That PIN is too easy to guess.");
  const owner = await OWNER();
  if (!owner) throw new Error("No Owner account.");
  await users().update(owner.id, {
    pin_hash: await hashSecret(pin),
    pin_failed: 0,
  });
}

export const hasPin = async () => !!(await OWNER())?.pin_hash;

/** Five wrong tries turn the PIN off until the Owner sets it again. */
export async function checkPin(pin: string): Promise<boolean> {
  const owner = await db.transaction("rw", users(), async () => {
    const u = await OWNER();
    if (!u?.pin_hash) throw new Error("The Owner has not set a PIN.");
    if ((u.pin_failed ?? 0) >= 5)
      throw new Error("PIN is off. The Owner must sign in and set it again.");
    await users().update(u.id, { pin_failed: (u.pin_failed ?? 0) + 1 });
    return u;
  });
  const ok = await verifySecret(pin, owner.pin_hash!);
  if (ok) await users().update(owner.id, { pin_failed: 0 });
  return ok;
}
