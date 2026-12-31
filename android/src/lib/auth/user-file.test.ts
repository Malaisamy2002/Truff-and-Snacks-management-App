import "fake-indexeddb/auto";
import { afterEach, beforeEach, expect, it } from "vitest";
import * as a from "./accounts";
import { hashSecret } from "./password";
import { setRole } from "./permissions";
import { exportUsers, importUsers } from "./user-file";

const who = { sub: "1", email: "o@x.com", name: "Owner", idToken: "" };
const PASS = "blue mango river stone";

beforeEach(() => a.users().clear());
afterEach(() => setRole(null));

it("moves users to a new device without their codes", async () => {
  const owner = await a.createOwner(who);
  await a.setPassword(owner.id, "green table seven chairs");
  await a.setPin("48291537", owner.id);
  await a.issueCodes(owner.id);
  await a.addStaff("s@x.com", "Ravi");
  const file = await exportUsers(PASS);
  expect(new TextDecoder().decode(file)).not.toContain("s@x.com");

  await a.users().clear();
  expect(await importUsers(file, PASS)).toEqual({ added: 2, skipped: 0 });
  const back = (await a.allUsers()).find((u) => u.email === "o@x.com")!;
  expect(back.recovery_hash).toBeNull();
  expect(back.backup_hashes).toEqual([]);
  await a.passwordLogin(back.id, "green table seven chairs");
  expect(await a.checkPin("48291537", back.id)).toBe(true);
}, 30_000);

it("never changes an account the device already has", async () => {
  await a.createOwner(who);
  await a.addStaff("s@x.com", "Ravi");
  const file = await exportUsers(PASS);
  const staff = (await a.allUsers()).find((u) => u.email === "s@x.com")!;
  const hash = await hashSecret("newer password here");
  await a.users().update(staff.id, { active: false, password_hash: hash });

  expect(await importUsers(file, PASS)).toEqual({ added: 0, skipped: 2 });
  expect(await a.getUser(staff.id)).toMatchObject({
    active: false,
    password_hash: hash,
  });
}, 30_000);

it("refuses Staff, a short passphrase and a wrong one", async () => {
  await a.createOwner(who);
  await expect(exportUsers("short")).rejects.toThrow("15");
  const file = await exportUsers(PASS);
  await expect(importUsers(file, "some other passphrase")).rejects.toThrow();
  setRole("staff");
  await expect(exportUsers(PASS)).rejects.toThrow("Owner");
  await expect(importUsers(file, PASS)).rejects.toThrow("Owner");
}, 30_000);
