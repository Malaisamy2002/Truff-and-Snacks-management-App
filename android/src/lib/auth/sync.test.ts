import "fake-indexeddb/auto";
import { beforeEach, expect, it } from "vitest";
import { users } from "./accounts";
import { DEVICE_KEY } from "./roster";
import { pushSecret, refresh, staffAllowed, type Link } from "./sync";
import { seal, toBase64 } from "./vault";

const teamKey = toBase64(new Uint8Array(32).fill(7));
const user = (email: string, role: "owner" | "staff", patch = {}) => ({
  email,
  name: email,
  role,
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
const list = (patch = {}) => ({
  ok: true,
  apiVersion: 1,
  mainOwner: "main@x.com",
  serverTime: 2000,
  users: [user("main@x.com", "owner"), user("s@x.com", "staff")],
  usedCodes: [],
  teamKey,
  keyVersion: 1,
  ...patch,
});
let saved: Map<string, string>;
let sent: Record<string, unknown>[];
const link = (reply: object): Link => ({
  url: "u",
  store: {
    get: async (n) => saved.get(n) ?? null,
    set: async (n, v) => void saved.set(n, v),
  },
  fetch: async (_u, init) => {
    sent.push(JSON.parse(String(init.body)));
    return new Response(JSON.stringify(reply));
  },
});

beforeEach(async () => {
  await users().clear();
  sent = [];
  saved = new Map([
    [DEVICE_KEY, '{"deviceId":"d","deviceKey":"k","lastPull":1000}'],
  ]);
});

it("adds the shared users and applies a disable", async () => {
  await refresh(link(list()));
  const staff = user("s@x.com", "staff", { active: false });
  await refresh(link(list({ users: [user("main@x.com", "owner"), staff] })));
  const rows = await users().toArray();
  expect(rows).toHaveLength(2);
  expect(rows.find((u) => u.email === "s@x.com")?.active).toBe(false);
});

it("keeps the old pull time when the list cannot be applied", async () => {
  const bad = await seal(toBase64(new Uint8Array(32)), "h", "s@x.com:password");
  const broken = [
    user("main@x.com", "owner"),
    user("s@x.com", "staff", { password: bad }),
  ];
  await expect(refresh(link(list({ users: broken })))).rejects.toThrow();
  expect(saved.get(DEVICE_KEY)).toContain('"lastPull":1000');
  expect(await users().count()).toBe(0);
  expect(await staffAllowed(link({}).store, 1000 + 4 * 86_400_000)).toBe(false);
});

it("never sends a hash in the clear", async () => {
  await pushSecret(link(list()), "token", "s@x.com", "password", "argon-hash");
  expect(sent.at(-1)).toMatchObject({ action: "setSecret", field: "password" });
  expect(JSON.stringify(sent)).not.toContain("argon-hash");
});
