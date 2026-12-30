import { describe, expect, it } from "vitest";
import {
  cleanCode,
  hashSecret,
  lockMillis,
  newCode,
  passwordProblem,
  verifySecret,
} from "./password";

describe("passwords and codes", () => {
  it("applies the length and guessability rules", () => {
    expect(passwordProblem("green table", "staff")).toBeNull();
    expect(passwordProblem("green table", "owner")).toContain("15");
    expect(passwordProblem("a".repeat(129), "staff")).toContain("128");
    expect(passwordProblem("aaaaaaaaaaaa", "staff")).toContain("repetitive");
    expect(passwordProblem("password1234", "staff")).toContain("guess");
  });

  it("stores a salted hash that verifies", async () => {
    const a = await hashSecret("blue mango river");
    expect(a).toContain("argon2id");
    expect(a).not.toContain("mango");
    expect(await hashSecret("blue mango river")).not.toBe(a);
    expect(await verifySecret("blue mango river", a)).toBe(true);
    expect(await verifySecret("blue mango", a)).toBe(false);
  });

  it("makes readable codes and grows the lock up to 15 minutes", () => {
    const code = newCode(20);
    expect(code).toMatch(/^[A-HJKMNP-Z2-9]{4}(-[A-HJKMNP-Z2-9]{4}){4}$/);
    expect(cleanCode(" ab-cd 23")).toBe("ABCD23");
    expect([4, 5, 6, 30].map(lockMillis)).toEqual([0, 60000, 120000, 900000]);
  });
});
