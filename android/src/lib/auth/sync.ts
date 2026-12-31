/** Keeps this device's users in step with the shared list. */
import { db } from "@/lib/localdb";
import { allUsers, codeLogin, getUser, toRow, users } from "./accounts";
import * as roster from "./roster";
import type { SecretStore } from "./vault";

export type Link = { url: string; store: SecretStore; fetch: roster.Fetch };
const OFFLINE_DAYS = 3;

async function save(list: roster.Roster) {
  // Decrypt and encrypt first: WebCrypto cannot run inside a transaction.
  const merged = await roster.applyRoster(await allUsers(), list);
  const next = await Promise.all(merged.map(toRow));
  await db.transaction("rw", users(), async () => {
    const now = new Map((await users().toArray()).map((u) => [u.id, u]));
    await users().bulkPut(
      next.map((u) => {
        const cur = now.get(u.id);
        if (!cur) return u;
        // Wrong tries counted while decrypting must not be lost.
        return {
          ...u,
          failed_count: cur.failed_count,
          locked_until: cur.locked_until,
          pin_failed: u.pin_hash === cur.pin_hash ? (cur.pin_failed ?? 0) : 0,
        };
      }),
    );
  });
}

/** A failed refresh changes nothing, including the time of the last pull. */
export async function refresh(link: Link) {
  const before = await link.store.get(roster.DEVICE_KEY);
  const list = await roster.pull(link.url, link.store, link.fetch);
  try {
    await save(list);
  } catch (e) {
    if (before) await link.store.set(roster.DEVICE_KEY, before);
    throw e;
  }
  return list;
}

/** The Sheet gets it first, so a failed send changes nothing for others. */
export async function pushSecret(
  link: Link,
  idToken: string,
  email: string,
  field: "password" | "pin" | "codes",
  value: string,
) {
  const { teamKey, keyVersion } = await refresh(link);
  const sealed = await roster.sealSecret(teamKey, email, field, value);
  await roster.callScript(
    link.url,
    { action: "setSecret", idToken, field, keyVersion, value: sealed },
    link.fetch,
  );
}

export type Change = {
  email: string;
  name: string;
  role: "owner" | "staff";
  active: boolean;
  resetPassword?: boolean;
};

export async function pushUser(link: Link, idToken: string, user: Change) {
  // ponytail: version is read just before writing; keep it per user to catch stale screens.
  const current = await refresh(link);
  const version =
    current.users.find((u) => u.email === user.email)?.version ?? 0;
  await save(
    await roster.callScript<roster.Roster>(
      link.url,
      { action: "upsertUser", idToken, version, user },
      link.fetch,
    ),
  );
}

/** Code sign-in needs internet, so the Sheet can stop the code being used twice. */
export async function sharedCodeLogin(
  link: Link,
  code: string,
  ownerId: string,
) {
  const hashes = async () => {
    const u = await users().get(ownerId);
    return [u?.recovery_hash, ...(u?.backup_hashes ?? [])];
  };
  const before = await hashes();
  const session = await codeLogin(code, ownerId);
  const left = new Set(await hashes());
  const device = await roster.readDevice(link.store);
  const owner = await getUser(ownerId);
  if (!device || !owner) throw new roster.RosterError("not_enrolled");
  for (const hash of before)
    if (hash && !left.has(hash))
      await roster.callScript(
        link.url,
        {
          action: "useCode",
          deviceId: device.deviceId,
          deviceKey: device.deviceKey,
          email: owner.email,
          codeId: await roster.codeId(hash),
        },
        link.fetch,
      );
  return session;
}

export async function staffAllowed(store: SecretStore, now = Date.now()) {
  const device = await roster.readDevice(store);
  return (
    !!device && roster.staffMayUseOffline(device.lastPull, now, OFFLINE_DAYS)
  );
}

/**
 * Sends this person's password, and an Owner's PIN and codes, where the Sheet
 * has none. Runs at their own Google sign-in, which the script requires.
 */
export async function shareMissing(link: Link, idToken: string, email: string) {
  // The pull applies resets first, so a reset password is not sent back.
  const list = await refresh(link);
  const remote = list.users.find((u) => u.email === email);
  const local = (await allUsers()).find((u) => u.email === email);
  if (!remote?.active || !local) return;
  const send = (field: "password" | "pin" | "codes", value: string) =>
    pushSecret(link, idToken, email, field, value);
  if (!remote.password && local.password_hash)
    await send("password", local.password_hash);
  if (remote.role !== "owner") return;
  // pinOffAt means the script turned the PIN off; the Owner must set a new one.
  if (!remote.pin && !remote.pinOffAt && local.pin_hash)
    await send("pin", local.pin_hash);
  const { recovery_hash, backup_hashes } = local;
  if (!remote.codes && (recovery_hash || backup_hashes.length))
    await send("codes", JSON.stringify({ recovery_hash, backup_hashes }));
}

/** People on this device whom the Sheet does not have yet. */
export async function waiting(link: Link) {
  const known = new Set((await refresh(link)).users.map((u) => u.email));
  return (await allUsers()).filter((u) => !known.has(u.email));
}

/** Adds the reviewed people. An email already in the Sheet is left alone. */
export async function uploadUsers(
  link: Link,
  idToken: string,
  emails: string[],
) {
  const wanted = new Set(emails);
  let sent = 0;
  for (const { email, name, role, active } of await waiting(link)) {
    if (!wanted.has(email)) continue;
    await save(
      await roster.callScript<roster.Roster>(
        link.url,
        {
          action: "upsertUser",
          idToken,
          version: 0,
          user: { email, name, role, active },
        },
        link.fetch,
      ),
    );
    sent += 1;
  }
  return sent;
}
