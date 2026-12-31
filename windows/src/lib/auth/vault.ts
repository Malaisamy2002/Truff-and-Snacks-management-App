/**
 * Encryption for login data. No Tauri or database imports, so it is easy to test.
 * Sealed values look like "v1:<base64 of IV + ciphertext>".
 */
export interface SecretStore {
  /** Resolves null only when nothing is stored. Throws when the read fails. */
  get(name: string): Promise<string | null>;
  set(name: string, value: string): Promise<void>;
}

export const DB_KEY = "auth-db-key";

const enc = new TextEncoder();
export const toBase64 = (bytes: Uint8Array) =>
  btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join(""));
export const fromBase64 = (text: string) =>
  Uint8Array.from(atob(text), (c) => c.charCodeAt(0));

export class LostKeyError extends Error {
  constructor() {
    super(
      "The login key is missing or wrong. An Owner must reset login on this device.",
    );
  }
}

/** A new key is made only when the database holds nothing encrypted yet. */
export async function databaseKey(
  store: SecretStore,
  hasSealedData: boolean,
): Promise<string> {
  const saved = await store.get(DB_KEY);
  if (saved) return saved;
  if (hasSealedData) throw new LostKeyError();
  const key = toBase64(crypto.getRandomValues(new Uint8Array(32)));
  await store.set(DB_KEY, key);
  return key;
}

async function derive(key: string, use: "seal" | "lookup") {
  const base = await crypto.subtle.importKey(
    "raw",
    fromBase64(key),
    "HKDF",
    false,
    ["deriveKey"],
  );
  const params = {
    name: "HKDF",
    hash: "SHA-256",
    salt: new Uint8Array(),
    info: enc.encode(use),
  };
  return use === "seal"
    ? crypto.subtle.deriveKey(
        params,
        base,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"],
      )
    : crypto.subtle.deriveKey(
        params,
        base,
        { name: "HMAC", hash: "SHA-256", length: 256 },
        false,
        ["sign"],
      );
}

/** `context` ties a value to its owner and field, so it cannot be moved to another row. */
export async function seal(
  key: string,
  text: string,
  context: string,
): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const body = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv, additionalData: enc.encode(context) },
    await derive(key, "seal"),
    enc.encode(text),
  );
  const out = new Uint8Array(12 + body.byteLength);
  out.set(iv);
  out.set(new Uint8Array(body), 12);
  return "v1:" + toBase64(out);
}

export async function open(
  key: string,
  sealed: string,
  context: string,
): Promise<string> {
  if (!sealed.startsWith("v1:")) throw new Error("Unknown encrypted format.");
  const bytes = fromBase64(sealed.slice(3));
  const text = await crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv: bytes.slice(0, 12),
      additionalData: enc.encode(context),
    },
    await derive(key, "seal"),
    bytes.slice(12),
  );
  return new TextDecoder().decode(text);
}

/** A stable keyed hash, used in place of the email so lookups still work. */
export async function lookup(key: string, email: string): Promise<string> {
  const mac = await crypto.subtle.sign(
    "HMAC",
    await derive(key, "lookup"),
    enc.encode(email.trim().toLowerCase()),
  );
  return toBase64(new Uint8Array(mac));
}
