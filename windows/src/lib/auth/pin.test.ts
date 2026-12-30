import "fake-indexeddb/auto";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import * as a from "./accounts";
import { ownerOnly, setApprover, setRole } from "./permissions";

const who = { sub: "1", email: "o@x.com", name: "Owner", idToken: "" };
beforeEach(() => a.users().clear());
afterEach(() => {
  setRole(null);
  setApprover(null);
});

it("runs a Staff action only when approved", async () => {
  const action = vi.fn(() => "done");
  const guarded = ownerOnly(action);
  setRole("staff");
  setApprover(async () => false);
  await expect(guarded() as unknown as Promise<string>).rejects.toThrow(
    "Owner",
  );
  expect(action).not.toHaveBeenCalled();
  setApprover(async () => true);
  await expect(guarded() as unknown as Promise<string>).resolves.toBe("done");
});

it("refuses easy PINs and turns off after 5 wrong tries", async () => {
  await a.createOwner(who);
  await expect(a.setPin("111111")).rejects.toThrow("easy");
  await expect(a.setPin("123456")).rejects.toThrow("easy");
  await a.setPin("482915");
  expect(await a.checkPin("482915")).toBe(true);
  for (let i = 0; i < 5; i++) expect(await a.checkPin("000001")).toBe(false);
  await expect(a.checkPin("482915")).rejects.toThrow("PIN is off");
}, 20_000);
