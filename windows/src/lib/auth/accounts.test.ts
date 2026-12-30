import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import * as a from "./accounts";
import { readIdToken } from "./google";

const who = { sub: "1", email: "owner@x.com", name: "Owner", idToken: "" };
beforeEach(() => a.users().clear());

describe("accounts", () => {
  it("allows one owner and only listed Google accounts", async () => {
    await a.createOwner(who);
    await expect(a.createOwner(who)).rejects.toThrow("already");
    await expect(
      a.userForGoogle({ ...who, email: "no@x.com" }),
    ).rejects.toThrow("not allowed");
    await expect(a.userForGoogle({ ...who, sub: "2" })).rejects.toThrow(
      "different",
    );
    await a.addStaff("Staff@X.com", "Ravi");
    const s = await a.userForGoogle({ ...who, sub: "3", email: "staff@x.com" });
    expect(s.role).toBe("staff");
  });

  it("locks after 5 wrong passwords", async () => {
    const o = await a.createOwner(who);
    await a.setPassword(o.id, "blue mango river stone");
    for (let i = 0; i < 5; i++)
      await expect(a.passwordLogin(o.id, "nope")).rejects.toThrow("Wrong");
    await expect(
      a.passwordLogin(o.id, "blue mango river stone"),
    ).rejects.toThrow("Locked");
  });

  it("uses each code only once", async () => {
    const o = await a.createOwner(who);
    const c = await a.issueCodes(o.id);
    for (const code of [c.recovery, c.backups[0]!]) {
      await expect(a.codeLogin(code.toLowerCase())).resolves.toBeTruthy();
      await expect(a.codeLogin(code)).rejects.toThrow("used");
    }
  });

  it("lets the Owner reset a Staff password", async () => {
    const o = await a.createOwner(who);
    await a.addStaff("staff@x.com", "Ravi");
    const staff = await a.userForGoogle({
      ...who,
      sub: "3",
      email: "staff@x.com",
    });
    await a.setPassword(staff.id, "green table seven");
    await a.resetStaffPassword(staff.id);
    await expect(
      a.passwordLogin(staff.id, "green table seven"),
    ).rejects.toThrow("Wrong");
    await expect(a.resetStaffPassword(o.id)).rejects.toThrow("Staff");
  });

  it("rejects a token made for another app", () => {
    const t = `x.${btoa(JSON.stringify({ aud: "other" }))}.y`;
    expect(() => readIdToken(t, "mine")).toThrow("not valid");
  });
});
