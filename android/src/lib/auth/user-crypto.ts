/**
 * Encrypts the personal fields of a login row.
 * `email` holds a keyed hash so the unique index still works; role and hashes are unchanged.
 */
import type { AuthUser } from "./accounts";
import {
  databaseKey,
  LostKeyError,
  lookup,
  open,
  seal,
  type SecretStore,
} from "./vault";

export type StoredUser = AuthUser & { email_sealed?: string };

export const isSealed = (row: StoredUser) => !!row.email_sealed;

const names = new Map<string, string>();
/** For the activity log, whose database hooks cannot wait for decryption. */
export const nameOf = (row: Record<string, unknown>) =>
  row["email_sealed"]
    ? (names.get(String(row["id"])) ?? "a user")
    : String(row["name"]);

export async function sealUser(key: string, u: AuthUser): Promise<StoredUser> {
  names.set(u.id, u.name);
  return {
    ...u,
    email: await lookup(key, u.email),
    email_sealed: await seal(key, u.email, `${u.id}:email`),
    name: await seal(key, u.name, `${u.id}:name`),
    google_sub:
      u.google_sub === null
        ? null
        : await seal(key, u.google_sub, `${u.id}:google_sub`),
  };
}

/** Rows from before the upgrade are returned as they are. */
export async function openUser(
  key: string,
  row: StoredUser,
): Promise<AuthUser> {
  const { email_sealed, ...u } = row;
  if (!email_sealed) return u;
  const opened = {
    ...u,
    email: await open(key, email_sealed, `${u.id}:email`),
    name: await open(key, u.name, `${u.id}:name`),
    google_sub:
      u.google_sub === null
        ? null
        : await open(key, u.google_sub, `${u.id}:google_sub`),
  };
  names.set(opened.id, opened.name);
  return opened;
}

/**
 * Returns only the rows that still need writing, so running it twice is safe.
 * Throws LostKeyError rather than making a new key over encrypted rows.
 */
export async function upgradeRows(store: SecretStore, rows: StoredUser[]) {
  const sealed = rows.filter(isSealed);
  const key = await databaseKey(store, sealed.length > 0);
  // A wrong key opens nothing. One damaged row alone does not force a reset.
  const opens = (r: StoredUser) =>
    openUser(key, r).then(
      () => true,
      () => false,
    );
  if (sealed.length && !(await Promise.all(sealed.map(opens))).includes(true))
    throw new LostKeyError();
  return Promise.all(
    rows.filter((r) => !isSealed(r)).map((r) => sealUser(key, r)),
  );
}
