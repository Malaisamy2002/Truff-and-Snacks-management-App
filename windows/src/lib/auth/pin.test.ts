import "fake-indexeddb/auto";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import * as a from "./accounts";
import { hashSecret } from "./password";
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
  await expect(a.setPin("11111111")).rejects.toThrow("easy");
  await expect(a.setPin("12345678")).rejects.toThrow("easy");
  await a.setPin("48291537");
  expect(await a.checkPin("48291537")).toBe(true);
  for (let i = 0; i < 5; i++) expect(await a.checkPin("00000001")).toBe(false);
  await expect(a.checkPin("48291537")).rejects.toThrow("PIN is off");
}, 20_000);

it("still accepts a 6-digit PIN set before the change", async () => {
  const owner = await a.createOwner(who);
  await a.users().update(owner.id, { pin_hash: await hashSecret("482915") });
  await expect(a.setPin("482915")).rejects.toThrow("8 digits");
  expect(await a.checkPin("482915")).toBe(true);
}, 20_000);
