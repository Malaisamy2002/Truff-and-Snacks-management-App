import { describe, expect, it } from "vitest";
import type { AuthUser } from "./accounts";
import { openUser, sealUser, upgradeRows } from "./user-crypto";
import { DB_KEY, LostKeyError } from "./vault";

const memory = () => {
  const m = new Map<string, string>();
  return {
    m,
    get: async (n: string) => m.get(n) ?? null,
    set: async (n: string, v: string) => void m.set(n, v),
  };
};
const user: AuthUser = {
  id: "u1",
  email: "asha@example.com",
  name: "Asha",
  role: "owner",
  google_sub: "g-123",
  password_hash: "h",
  recovery_hash: null,
  backup_hashes: [],
  active: true,
  failed_count: 0,
  locked_until: 0,
};

describe("user row encryption", () => {
  it("upgrades once, hides personal fields and reads them back", async () => {
    const store = memory();
    const [row] = await upgradeRows(store, [user]);
    for (const secret of ["asha@example.com", "Asha", "g-123"])
      expect(JSON.stringify(row)).not.toContain(secret);
    const key = store.m.get(DB_KEY)!;
    expect(await openUser(key, row!)).toEqual(user);
    expect((await sealUser(key, user)).email).toBe(row!.email);
    expect(await upgradeRows(store, [row!])).toEqual([]);
  });

  it("never makes a new key over encrypted rows", async () => {
    const [row] = await upgradeRows(memory(), [user]);
    await expect(upgradeRows(memory(), [row!])).rejects.toThrow(LostKeyError);
  });

  it("treats a wrong key like a lost one", async () => {
    const [row] = await upgradeRows(memory(), [user]);
    const other = memory();
    await upgradeRows(other, [{ ...user, id: "u9" }]);
    await expect(upgradeRows(other, [row!])).rejects.toThrow(LostKeyError);
  });

  it("rejects a value moved to another row", async () => {
    const store = memory();
    const [row] = await upgradeRows(store, [user]);
    await expect(
      openUser(store.m.get(DB_KEY)!, { ...row!, id: "u2" }),
    ).rejects.toThrow();
  });
});
