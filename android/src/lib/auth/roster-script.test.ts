import { describe, expect, it } from "vitest";
import { MAIN, server, STAFF } from "./script-server";

const SECRET = "v1:abcdefgh12345678";
type Res = ReturnType<ReturnType<typeof server>["call"]>;

const enroll = (s: ReturnType<typeof server>, idToken: string) =>
  s.call({ action: "enroll", idToken, platform: "android" }) as Res & {
    deviceId: string;
    deviceKey: string;
  };

describe("shared login script", () => {
  it("refuses a token for another app or an unknown user", () => {
    const s = server();
    expect(enroll(s, "wrong-app").error).toBe("sign_in");
    expect(enroll(s, STAFF).error).toBe("not_allowed");
  });

  it("refuses staff doing Owner actions", () => {
    const s = server();
    expect(s.upsert(STAFF, "staff").ok).toBe(true);
    expect(s.call({ action: "listDevices", idToken: STAFF }).error).toBe(
      "not_allowed",
    );
    expect(
      s.call({
        action: "setSecret",
        idToken: STAFF,
        field: "pin",
        keyVersion: 1,
        value: SECRET,
      }).error,
    ).toBe("not_allowed");
  });

  it("protects the main Owner and rejects an old row version", () => {
    const s = server();
    expect(s.upsert(MAIN, "staff", 1).error).toBe("protected");
    s.upsert(STAFF, "staff");
    expect(s.upsert(STAFF, "staff", 0).error).toBe("stale");
  });

  it("stops another Owner resetting the main Owner", () => {
    const s = server();
    s.upsert(STAFF, "owner");
    const user = { email: MAIN, name: "Changed", role: "owner", active: true };
    const res = s.call({
      action: "upsertUser",
      idToken: STAFF,
      version: 1,
      user: { ...user, resetPassword: true },
    });
    expect(res.error).toBe("protected");
  });

  it("locks out a disabled user and their device", () => {
    const s = server();
    s.upsert(STAFF, "staff");
    const d = enroll(s, STAFF);
    expect(s.upsert(STAFF, "staff", 1, false).ok).toBe(true);
    expect(s.call({ action: "pull", ...d, idToken: undefined }).error).toBe(
      "revoked",
    );
  });

  it("accepts a recovery code use only once", () => {
    const s = server();
    const d = enroll(s, MAIN);
    const use = {
      action: "useCode",
      deviceId: d.deviceId,
      deviceKey: d.deviceKey,
      email: MAIN,
      codeId: "code-0001",
    };
    expect(s.call(use).ok).toBe(true);
    expect(s.call(use).error).toBe("used");
  });

  it("emails an Owner's recovery code when the app sends no action", () => {
    const s = server();
    const code = "ABCD-EFGH-JKMN-PQRS-TUVW";
    expect(s.call({ idToken: MAIN, code }).ok).toBe(true);
    expect(s.MailApp.sendEmail.mock.calls[0]![0]).toBe(MAIN);
    s.upsert(STAFF, "staff");
    expect(s.call({ idToken: STAFF, code }).ok).toBe(false);
  });

  it("refuses a key change that would undo a newer password", () => {
    const s = server();
    const password = { action: "setSecret", idToken: MAIN, field: "password" };
    s.call({ ...password, keyVersion: 1, value: SECRET });
    const rotate = (version: number) =>
      s.call({
        action: "rotateKey",
        idToken: MAIN,
        keyVersion: 1,
        newKey: "A".repeat(43) + "=",
        secrets: { [MAIN]: { password: SECRET } },
        versions: { [MAIN]: version },
      });
    expect(rotate(1).error).toBe("stale");
    expect(rotate(2).ok).toBe(true);
  });
});
