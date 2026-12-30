import { argon2id, argon2Verify } from "hash-wasm";

export type Role = "owner" | "staff";
export const MIN_LENGTH: Record<Role, number> = { owner: 15, staff: 10 };

const norm = (s: string) => s.normalize("NFKC");

export function hashSecret(secret: string): Promise<string> {
  return argon2id({
    password: norm(secret),
    salt: crypto.getRandomValues(new Uint8Array(16)),
    memorySize: 19456,
    iterations: 2,
    parallelism: 1,
    hashLength: 32,
    outputType: "encoded",
  });
}

export const verifySecret = (secret: string, hash: string) =>
  argon2Verify({ password: norm(secret), hash });

export function passwordProblem(password: string, role: Role): string | null {
  const p = norm(password);
  const length = [...p].length;
  if (length < MIN_LENGTH[role])
    return `Use at least ${MIN_LENGTH[role]} characters.`;
  if (length > 128) return "Use 128 characters or fewer.";
  if (new Set(p.toLowerCase()).size < 5) return "Too repetitive.";
  if (/^(password|kathiresan|truffsnacks|qwerty)[\W\d_]*$/i.test(p))
    return "Too easy to guess.";
  return null;
}

// 31 symbols without 0/O/1/I/L.
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export function newCode(length: number): string {
  let out = "";
  while (out.length < length) {
    const [b] = crypto.getRandomValues(new Uint8Array(1));
    if (b! < 248) out += ALPHABET[b! % 31];
  }
  return out.match(/.{1,4}/g)!.join("-");
}
export const cleanCode = (code: string) =>
  code.toUpperCase().replace(/[^A-Z0-9]/g, "");

export function lockMillis(failed: number): number {
  if (failed < 5) return 0;
  return Math.min(60_000 * 2 ** (failed - 5), 15 * 60_000);
}
