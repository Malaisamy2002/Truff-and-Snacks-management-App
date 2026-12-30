import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it, vi } from "vitest";

const source = readFileSync(resolve("../recovery-script.gs"), "utf8");
const CODE = "ABCD-EFGH-JKMN-PQRS-TUVW";

function run(claims: object, code = CODE) {
  const DriveApp = { createFile: vi.fn() };
  const MailApp = { sendEmail: vi.fn() };
  const ContentService = {
    MimeType: { JSON: "json" },
    createTextOutput: (text: string) => ({
      setMimeType: () => JSON.parse(text) as { ok: boolean },
    }),
  };
  const UrlFetchApp = {
    fetch: () => ({
      getContentText: () =>
        JSON.stringify({
          aud: "your-client-id.apps.googleusercontent.com",
          email: "owner@example.com",
          email_verified: "true",
          ...claims,
        }),
    }),
  };
  const doPost = new Function(
    "DriveApp",
    "MailApp",
    "ContentService",
    "UrlFetchApp",
    `${source}; return doPost;`,
  )(DriveApp, MailApp, ContentService, UrlFetchApp);
  const out = doPost({
    postData: { contents: JSON.stringify({ idToken: "t", code }) },
  });
  return { out, DriveApp, MailApp };
}

describe("recovery email script", () => {
  it("saves to Drive and emails the Owner", () => {
    const r = run({});
    expect(r.out).toEqual({ ok: true });
    expect(r.DriveApp.createFile).toHaveBeenCalledOnce();
    expect(r.MailApp.sendEmail.mock.calls[0]![0]).toBe("owner@example.com");
  });

  it.each([
    [{ email: "staff@example.com" }, CODE],
    [{ aud: "another-app" }, CODE],
    [{ email_verified: "false" }, CODE],
    [{}, "send this text instead"],
  ])("refuses %o %s", (claims, code) => {
    const r = run(claims, code);
    expect(r.out).toEqual({ ok: false });
    expect(r.MailApp.sendEmail).not.toHaveBeenCalled();
  });
});
