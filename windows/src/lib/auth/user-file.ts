/**
 * Owner-only encrypted copy of the login list, for devices that do not use the
 * shared Sheet. Full backups leave logins out, so this is the only other copy.
 * Recovery and backup codes stay out: an old file must not revive a used code.
 */
import { db } from "@/lib/localdb";
import { decryptBackup, encryptBackup } from "@/lib/backup-crypto";
import type { StoredUser } from "./user-crypto";
import { allUsers, toRow, users, type AuthUser } from "./accounts";
import { passwordProblem } from "./password";
import { requireOwner } from "./permissions";

const FORMAT = "truff-users-v1";

type FileUser = Pick<
  AuthUser,
  "email" | "name" | "role" | "active" | "google_sub" | "password_hash"
> & { pin_hash: string | null };

export async function exportUsers(passphrase: string): Promise<Uint8Array> {
  requireOwner();
  // The file holds password hashes, so it gets the Owner password rules.
  const problem = passwordProblem(passphrase, "owner");
  if (problem) throw new Error(problem);
  const list: FileUser[] = (await allUsers()).map((u) => ({
    email: u.email,
    name: u.name,
    role: u.role,
    active: u.active,
    google_sub: u.google_sub,
    password_hash: u.password_hash,
    pin_hash: u.pin_hash ?? null,
  }));
  return encryptBackup(
    new TextEncoder().encode(JSON.stringify({ format: FORMAT, users: list })),
    passphrase,
  );
}

const textOrNull = (v: unknown) => v === null || typeof v === "string";
const valid = (u: FileUser) =>
  !!u &&
  typeof u.email === "string" &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u.email) &&
  typeof u.name === "string" &&
  !!u.name.trim() &&
  (u.role === "owner" || u.role === "staff") &&
  typeof u.active === "boolean" &&
  textOrNull(u.google_sub) &&
  textOrNull(u.password_hash) &&
  textOrNull(u.pin_hash);

/**
 * Adds the people this device does not have. Existing accounts are never
 * changed, so an old file cannot bring back an old password or access.
 */
export async function importUsers(bytes: Uint8Array, passphrase: string) {
  requireOwner();
  const text = new TextDecoder().decode(await decryptBackup(bytes, passphrase));
  let data: { format?: string; users?: FileUser[] };
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("That is not a user file.");
  }
  if (
    data?.format !== FORMAT ||
    !Array.isArray(data.users) ||
    !data.users.every(valid)
  )
    throw new Error("That is not a user file.");

  const seen = new Set((await allUsers()).map((u) => u.email));
  const rows: StoredUser[] = [];
  for (const u of data.users) {
    const email = u.email.trim().toLowerCase();
    if (seen.has(email)) continue;
    seen.add(email);
    rows.push(
      await toRow({
        id: crypto.randomUUID(),
        email,
        name: u.name.trim(),
        role: u.role,
        active: u.active,
        google_sub: u.google_sub,
        password_hash: u.password_hash,
        pin_hash: u.role === "owner" ? u.pin_hash : null,
        recovery_hash: null,
        backup_hashes: [],
        codes_saved: false,
        failed_count: 0,
        locked_until: 0,
      }),
    );
  }
  await db.transaction("rw", users(), () => users().bulkAdd(rows));
  return { added: rows.length, skipped: data.users.length - rows.length };
}
