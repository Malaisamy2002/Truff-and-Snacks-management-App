import "fake-indexeddb/auto";
import { afterEach, beforeEach, expect, it } from "vitest";
import * as a from "./accounts";
import { setRole } from "./permissions";

const who = { sub: "1", email: "main@x.com", name: "Main", idToken: "" };
beforeEach(() => a.users().clear());
afterEach(() => setRole(null));

async function two() {
  const main = await a.createOwner(who);
  await a.addUser("second@x.com", "Second", "owner");
  const second = await a.userForGoogle({
    ...who,
    sub: "2",
    email: "second@x.com",
  });
  return { main, second };
}
const guard = (actorId: string) => ({ actorId, mainOwnerEmail: "main@x.com" });

it("gives each Owner their own PIN", async () => {
  const { main, second } = await two();
  await a.setPin("48291537", main.id);
  await a.setPin("73916428", second.id);
  expect(await a.checkPin("73916428", second.id)).toBe(true);
  expect(await a.checkPin("73916428", main.id)).toBe(false);
  expect((await a.approvers()).length).toBe(2);
});

it("gives each Owner their own codes", async () => {
  const { main, second } = await two();
  const codes = await a.issueCodes(second.id);
  await expect(a.codeLogin(codes.recovery, main.id)).rejects.toThrow("Wrong");
  expect((await a.codeLogin(codes.recovery, second.id)).userId).toBe(second.id);
});

it("protects the main Owner and yourself", async () => {
  const { main, second } = await two();
  await expect(a.setActive(main.id, false, guard(second.id))).rejects.toThrow(
    "main Owner",
  );
  await expect(
    a.changeRole(second.id, "staff", guard(second.id)),
  ).rejects.toThrow("your own");
});

it("clears Owner secrets when made Staff, and the password when promoted", async () => {
  const { main, second } = await two();
  await a.setPin("73916428", second.id);
  await a.setPassword(second.id, "blue mango river stone");
  await a.changeRole(second.id, "staff", guard(main.id));
  expect((await a.users().get(second.id))!.pin_hash).toBe(null);
  expect((await a.approvers()).length).toBe(0);
  await a.changeRole(second.id, "owner", guard(main.id));
  expect((await a.users().get(second.id))!.password_hash).toBe(null);
});

it("stops Staff changing access", async () => {
  const { main } = await two();
  setRole("staff");
  await expect(a.addUser("z@x.com", "Z", "owner")).rejects.toThrow(
    "Only the Owner",
  );
  await expect(a.setActive(main.id, false, guard("x"))).rejects.toThrow(
    "Only the Owner",
  );
});
