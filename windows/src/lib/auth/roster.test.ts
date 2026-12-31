import { describe, expect, it } from "vitest";
import {
  databaseKey,
  lookup,
  LostKeyError,
  open,
  seal,
  toBase64,
  type SecretStore,
} from "./vault";
import {
  applyRoster,
  codeId,
  enroll,
  pull,
  sealSecret,
  staffMayUseOffline,
  type RemoteUser,
  type Roster,
  type SyncedUser,
} from "./roster";

const key = toBase64(new Uint8Array(32).fill(7));
const memory = (): SecretStore => {
  const m = new Map<string, string>();
  return {
    get: async (n) => m.get(n) ?? null,
    set: async (n, v) => void m.set(n, v),
  };
};
const remote = (
  email: string,
  patch: Partial<RemoteUser> = {},
): RemoteUser => ({
  email,
  name: email,
  role: "staff",
  active: true,
  googleSub: "",
  passwordResetAt: 0,
  version: 1,
  password: "",
  pin: "",
  codes: "",
  pinOffAt: 0,
  ...patch,
});
const roster = (
  users: RemoteUser[],
  usedCodes: Roster["usedCodes"] = [],
): Roster => ({
  mainOwner: "boss@x.com",
  serverTime: 1000,
  teamKey: key,
  keyVersion: 1,
  usedCodes,
  users: [remote("boss@x.com", { role: "owner" }), ...users],
});
const local: SyncedUser = {
  id: "keep-me",
  email: "sam@x.com",
  name: "Sam",
  role: "staff",
  active: true,
  google_sub: null,
  password_hash: "old",
  recovery_hash: null,
  backup_hashes: [],
  failed_count: 2,
  locked_until: 5,
};
const sam = async (l: SyncedUser[], r: Roster) =>
  (await applyRoster(l, r)).find((u) => u.email === "sam@x.com")!;

describe("vault", () => {
  it("opens only with the same context", async () => {
    const sealed = await seal(key, "sam@x.com", "a:email");
    expect(sealed.includes("sam")).toBe(false);
    expect(await open(key, sealed, "a:email")).toBe("sam@x.com");
    await expect(open(key, sealed, "b:email")).rejects.toThrow();
  });
  it("gives the same lookup for the same email", async () => {
    expect(await lookup(key, "Sam@X.com ")).toBe(
      await lookup(key, "sam@x.com"),
    );
  });
  it("keeps one key and never replaces a lost one", async () => {
    const store = memory();
    const first = await databaseKey(store, false);
    expect(await databaseKey(store, true)).toBe(first);
    await expect(databaseKey(memory(), true)).rejects.toThrow(
      new LostKeyError().message,
    );
  });
});

describe("roster", () => {
  it("keeps the local id, hash and lock counters", async () => {
    const u = await sam([local], roster([remote("sam@x.com")]));
    expect([u.id, u.password_hash, u.failed_count, u.locked_until]).toEqual([
      "keep-me",
      "old",
      2,
      5,
    ]);
  });
  it("applies a shared password, then a reset", async () => {
    const password = await sealSecret(key, "sam@x.com", "password", "new-hash");
    expect(
      (await sam([local], roster([remote("sam@x.com", { password })])))
        .password_hash,
    ).toBe("new-hash");
    expect(
      (
        await sam(
          [local],
          roster([remote("sam@x.com", { passwordResetAt: 9 })]),
        )
      ).password_hash,
    ).toBe(null);
  });
  it("disables without removing", async () => {
    expect(
      (await sam([local], roster([remote("sam@x.com", { active: false })])))
        .active,
    ).toBe(false);
  });
  it("drops used codes", async () => {
    const codes = await sealSecret(
      key,
      "o@x.com",
      "codes",
      JSON.stringify({ recovery_hash: "r", backup_hashes: ["a", "b"] }),
    );
    const out = await applyRoster(
      [],
      roster(
        [remote("o@x.com", { role: "owner", codes })],
        [{ email: "o@x.com", codeId: await codeId("a") }],
      ),
    );
    expect(out.find((u) => u.email === "o@x.com")!.backup_hashes).toEqual([
      "b",
    ]);
  });
  it("ignores a list without the main Owner", async () => {
    await expect(
      applyRoster([local], { ...roster([]), users: [] }),
    ).rejects.toThrow("bad_list");
  });
  it("limits offline use and notices a clock set back", () => {
    const day = 86_400_000;
    expect(staffMayUseOffline(10 * day, 12 * day, 3)).toBe(true);
    expect(staffMayUseOffline(10 * day, 14 * day, 3)).toBe(false);
    expect(staffMayUseOffline(10 * day, 9 * day, 3)).toBe(false);
  });
  it("enrolls, then pulls with the saved device key", async () => {
    const store = memory();
    const sent: string[] = [];
    const server = async (_: string, init: RequestInit) => {
      sent.push(String(init.body));
      return new Response(
        JSON.stringify({
          ok: true,
          apiVersion: 1,
          deviceId: "d",
          deviceKey: "k",
          ...roster([]),
        }),
      );
    };
    await enroll("u", "Boss@x.com", "token", "windows", store, server);
    await pull("u", store, server);
    expect(JSON.parse(sent[1]!)).toEqual({
      action: "pull",
      deviceId: "d",
      deviceKey: "k",
    });
    await expect(
      enroll("u", "other@x.com", "t", "windows", store, server),
    ).rejects.toThrow("wrong_owner");
  });
  it("reports being offline", async () => {
    const store = memory();
    await store.set(
      "auth-device",
      JSON.stringify({ deviceId: "d", deviceKey: "k", lastPull: 0 }),
    );
    await expect(
      pull("u", store, async () => Promise.reject(new Error("down"))),
    ).rejects.toThrow("offline");
  });
});
