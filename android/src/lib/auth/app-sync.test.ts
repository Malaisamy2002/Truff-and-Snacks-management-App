// @vitest-environment jsdom
import "fake-indexeddb/auto";
import { beforeEach, expect, it, vi } from "vitest";
import { MAIN, server, STAFF } from "./script-server";

/** The app's calls go to the real script. One Map stands in for the key store. */
const app = vi.hoisted(() => ({
  script: null as null | ((body: object) => unknown),
  store: new Map<string, string>(),
}));
vi.mock("@tauri-apps/plugin-http", () => ({
  fetch: async (_url: string, init: RequestInit) =>
    new Response(JSON.stringify(app.script!(JSON.parse(String(init.body))))),
}));
vi.mock("../desktop", () => ({
  isDesktop: () => true,
  isAndroid: () => false,
}));
vi.mock("./secure-store", () => ({
  secretStore: {
    get: async (n: string) => app.store.get(n) ?? null,
    set: async (n: string, v: string) => void app.store.set(n, v),
  },
}));
vi.mock("./google", () => ({
  CONFIG: {
    clientId: "cid",
    ownerEmail: "owner@example.com",
    scriptUrl: "u",
  },
}));

import * as a from "./accounts";
import * as link from "./link";

let s: ReturnType<typeof server>;
const token = async () => MAIN;
const byEmail = async (email: string) =>
  (await a.allUsers()).find((u) => u.email === email);
/** A second device: nothing saved, then it signs in and pulls. */
async function newDevice() {
  app.store.clear();
  await a.users().clear();
  await link.join(MAIN, MAIN);
  await link.pullIfEnrolled();
}

beforeEach(async () => {
  s = server();
  app.script = s.call;
  app.store.clear();
  localStorage.clear();
  await a.users().clear();
});

it("enrolls a device only once", async () => {
  expect(await link.isEnrolled()).toBe(false);
  await link.join(MAIN, MAIN);
  await link.join(MAIN, MAIN);
  expect(await link.isEnrolled()).toBe(true);
  expect((await link.shopDevices(MAIN)).map((d) => d.current)).toEqual([true]);
});

it("locks a removed device until an active user adds it again", async () => {
  s.upsert(STAFF, "owner");
  await link.join(STAFF, STAFF);
  s.upsert(STAFF, "owner", 1, false);
  await expect(link.pullIfEnrolled()).rejects.toMatchObject({
    code: "revoked",
  });
  await expect(link.checkNotRemoved()).rejects.toThrow("revoked");
  await expect(link.join(STAFF, STAFF)).rejects.toMatchObject({
    code: "not_allowed",
  });
  expect(await link.isRemoved()).toBe(true);

  await link.join(MAIN, MAIN);
  expect(await link.isRemoved()).toBe(false);
  expect((await byEmail(STAFF))?.active).toBe(false);
});

it("keeps changes local until the device is enrolled", async () => {
  const change = { email: STAFF, name: "Ravi", role: "staff" as const };
  expect(await link.shareUser(token, { ...change, active: true })).toBe(false);
});

it("pulls a user added elsewhere and shares a disable", async () => {
  await link.join(MAIN, MAIN);
  s.upsert(STAFF, "staff");
  await link.pullIfEnrolled();
  expect(await byEmail(STAFF)).toMatchObject({ role: "staff", active: true });

  await link.shareUser(token, {
    email: STAFF,
    name: "Sam",
    role: "staff",
    active: false,
  });
  expect((await byEmail(STAFF))?.active).toBe(false);
  await newDevice();
  expect((await byEmail(STAFF))?.active).toBe(false);
});

it("shares a password without sending it in the clear", async () => {
  await link.join(MAIN, MAIN);
  await link.pullIfEnrolled();
  const id = (await byEmail(MAIN))!.id;
  await link.savePassword(MAIN, id, "blue mango river stone");
  const hash = (await byEmail(MAIN))!.password_hash!;
  expect(JSON.stringify(s.tabs)).not.toContain(hash);

  await newDevice();
  const there = (await byEmail(MAIN))!.id;
  await a.passwordLogin(there, "blue mango river stone");
}, 30_000);

it("shares the PIN and codes, and a code works only once", async () => {
  await link.join(MAIN, MAIN);
  await link.pullIfEnrolled();
  const id = (await byEmail(MAIN))!.id;
  await a.setPin("48291537", id);
  const { recovery } = await a.issueCodes(id);
  await link.shareOwnerSecret(token, id, "pin");
  await link.shareOwnerSecret(token, id, "codes");

  await newDevice();
  const there = (await byEmail(MAIN))!.id;
  expect(await a.checkPin("48291537", there)).toBe(true);
  await link.codeSignIn(recovery, there);

  await newDevice();
  const third = (await byEmail(MAIN))!.id;
  await expect(link.codeSignIn(recovery, third)).rejects.toThrow("Wrong");
}, 60_000);

it("uploads this device's users and sends the password at sign-in", async () => {
  await a.createOwner({ sub: MAIN, email: MAIN, name: "Boss", idToken: "" });
  await a.addStaff(STAFF, "Ravi");
  const staff = (await byEmail(STAFF))!;
  await a.setPassword(staff.id, "green table seven");
  await link.join(MAIN, MAIN);

  expect((await link.usersToUpload()).map((u) => u.email)).toEqual([STAFF]);
  expect(await link.uploadToSheet(MAIN, [STAFF])).toBe(1);
  expect(await link.usersToUpload()).toEqual([]);

  await link.join(STAFF, STAFF);
  await newDevice();
  const there = (await byEmail(STAFF))!.id;
  await a.passwordLogin(there, "green table seven");
}, 30_000);

it("keeps login data encrypted through a pull", async () => {
  const keys = new Map<string, string>();
  await a.unlockUsers({
    get: async (n) => keys.get(n) ?? null,
    set: async (n, v) => void keys.set(n, v),
  });
  await link.join(MAIN, MAIN);
  s.upsert(STAFF, "staff");
  await link.pullIfEnrolled();
  await link.pullIfEnrolled();
  const raw = await a.users().toArray();
  expect(raw).toHaveLength(2);
  expect(JSON.stringify(raw)).not.toContain(STAFF);
  expect((await byEmail(STAFF))?.name).toBe("Sam");
});
