/** Talks to roster-script.gs and merges its list into this device's users. */
import { open, seal, toBase64, type SecretStore } from "./vault";
import type { AuthUser } from "./accounts";

export const DEVICE_KEY = "auth-device";
const DAY = 24 * 60 * 60 * 1000;

export type SyncedUser = AuthUser & { password_reset_at?: number };
export type RemoteUser = {
  email: string;
  name: string;
  role: "owner" | "staff";
  active: boolean;
  googleSub: string;
  passwordResetAt: number;
  version: number;
  password: string;
  pin: string;
  codes: string;
  pinOffAt: number;
};
export type Roster = {
  mainOwner: string;
  serverTime: number;
  users: RemoteUser[];
  usedCodes: { email: string; codeId: string }[];
  teamKey: string;
  keyVersion: number;
};
export type Device = {
  deviceId: string;
  deviceKey: string;
  lastPull: number;
  /** The script refused this device. Cleared only when a new list arrives. */
  removed?: boolean | undefined;
};
export type Fetch = (url: string, init: RequestInit) => Promise<Response>;

export class RosterError extends Error {
  code: string;
  constructor(code: string) {
    super(`Login server: ${code}`);
    this.code = code;
  }
}

export async function callScript<T>(
  url: string,
  body: object,
  fetchFn: Fetch,
): Promise<T> {
  let out: { ok?: boolean; error?: string; apiVersion?: number };
  try {
    const res = await fetchFn(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(body),
    });
    out = await res.json();
  } catch {
    throw new RosterError("offline");
  }
  if (out.apiVersion !== 1) throw new RosterError("update_needed");
  if (!out.ok) throw new RosterError(out.error ?? "failed");
  return out as T;
}

export async function enroll(
  url: string,
  mainOwner: string,
  idToken: string,
  platform: "windows" | "android",
  store: SecretStore,
  fetchFn: Fetch,
): Promise<Roster> {
  const out = await callScript<
    Roster & { deviceId: string; deviceKey: string }
  >(url, { action: "enroll", idToken, platform }, fetchFn);
  if (out.mainOwner !== mainOwner.toLowerCase())
    throw new RosterError("wrong_owner");
  const { deviceId, deviceKey, ...roster } = out;
  await saveDevice(store, {
    deviceId,
    deviceKey,
    lastPull: roster.serverTime,
    removed: (await readDevice(store))?.removed,
  });
  return roster;
}

export async function readDevice(store: SecretStore): Promise<Device | null> {
  const saved = await store.get(DEVICE_KEY);
  return saved ? (JSON.parse(saved) as Device) : null;
}
const saveDevice = (store: SecretStore, d: Device) =>
  store.set(DEVICE_KEY, JSON.stringify(d));

export async function pull(
  url: string,
  store: SecretStore,
  fetchFn: Fetch,
): Promise<Roster> {
  const device = await readDevice(store);
  if (!device) throw new RosterError("not_enrolled");
  let roster: Roster;
  try {
    roster = await callScript<Roster>(
      url,
      {
        action: "pull",
        deviceId: device.deviceId,
        deviceKey: device.deviceKey,
      },
      fetchFn,
    );
  } catch (e) {
    if (e instanceof RosterError && e.code === "revoked")
      await saveDevice(store, { ...device, removed: true });
    throw e;
  }
  await saveDevice(store, {
    ...device,
    lastPull: roster.serverTime,
    removed: undefined,
  });
  return roster;
}

export const sealSecret = (
  teamKey: string,
  email: string,
  field: "password" | "pin" | "codes",
  value: string,
) => seal(teamKey, value, `${email}:${field}`);

/** An id for a recovery or backup code that does not reveal its hash. */
export async function codeId(hash: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(hash),
  );
  return toBase64(new Uint8Array(digest))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .slice(0, 32);
}

/**
 * Returns the users this device should hold. It never removes a local user.
 * Everything is decrypted first, so the caller can save it in one transaction.
 */
export async function applyRoster(
  local: SyncedUser[],
  roster: Roster,
): Promise<SyncedUser[]> {
  if (
    !roster.users.some(
      (u) => u.email === roster.mainOwner && u.active && u.role === "owner",
    )
  )
    throw new RosterError("bad_list");
  const result = new Map(local.map((u) => [u.email, u]));
  const used = new Set(roster.usedCodes.map((c) => `${c.email}:${c.codeId}`));

  for (const r of roster.users) {
    const old = result.get(r.email);
    const secret = (field: "password" | "pin" | "codes") =>
      open(roster.teamKey, r[field], `${r.email}:${field}`);
    const u: SyncedUser = {
      id: old?.id ?? crypto.randomUUID(),
      email: r.email,
      name: r.name || old?.name || r.email,
      role: r.role,
      active: r.active,
      google_sub: r.googleSub || old?.google_sub || null,
      password_hash: old?.password_hash ?? null,
      password_reset_at: r.passwordResetAt,
      recovery_hash: old?.recovery_hash ?? null,
      backup_hashes: old?.backup_hashes ?? [],
      codes_saved: !!old?.codes_saved,
      pin_hash: old?.pin_hash ?? null,
      pin_failed: old?.pin_failed ?? 0,
      failed_count: old?.failed_count ?? 0,
      locked_until: old?.locked_until ?? 0,
    };
    if (r.password) u.password_hash = await secret("password");
    else if (r.passwordResetAt > (old?.password_reset_at ?? 0))
      u.password_hash = null;

    if (r.role !== "owner") {
      Object.assign(u, {
        pin_hash: null,
        recovery_hash: null,
        backup_hashes: [],
      });
    } else {
      if (r.pin) u.pin_hash = await secret("pin");
      else if (r.pinOffAt) u.pin_hash = null;
      if (u.pin_hash !== old?.pin_hash) u.pin_failed = 0;
      if (r.codes) {
        const codes = JSON.parse(await secret("codes")) as {
          recovery_hash: string | null;
          backup_hashes: string[];
        };
        u.recovery_hash = codes.recovery_hash;
        u.backup_hashes = codes.backup_hashes;
      }
      if (
        u.recovery_hash &&
        used.has(`${r.email}:${await codeId(u.recovery_hash)}`)
      )
        u.recovery_hash = null;
      const unused: string[] = [];
      for (const h of u.backup_hashes)
        if (!used.has(`${r.email}:${await codeId(h)}`)) unused.push(h);
      u.backup_hashes = unused;
    }
    result.set(r.email, u);
  }
  return [...result.values()];
}

/** Staff need a recent pull. A clock set back before the last pull does not count. */
export function staffMayUseOffline(
  lastPull: number,
  now: number,
  days: number,
): boolean {
  const limit = Math.min(7, Math.max(1, days)) * DAY;
  return now >= lastPull - 5 * 60 * 1000 && now - lastPull <= limit;
}
