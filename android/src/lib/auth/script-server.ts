/** roster-script.gs running against in-memory fakes of the Google services. Tests only. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { vi } from "vitest";

const source = readFileSync(resolve("../roster-script.gs"), "utf8");
export const MAIN = "owner@example.com";
export const STAFF = "staff@example.com";
const SECRET = "v1:abcdefgh12345678";

type Res = Record<string, unknown> & { ok: boolean; error?: string };

export function server() {
  const props: Record<string, string> = { OWNER_EMAIL: MAIN, CLIENT_ID: "cid" };
  const tabs: Record<string, unknown[][]> = {};
  const tab = (name: string) => ({
    getRange: (row: number, _c: number, n: number) => ({
      setNumberFormat: () => ({
        setValues: (v: unknown[][]) =>
          tabs[name]!.splice(row - 1, n, ...v.map((r) => [...r])),
      }),
    }),
    getDataRange: () => ({ getValues: () => tabs[name]! }),
    getLastRow: () => tabs[name]!.length,
  });
  const MailApp = { sendEmail: vi.fn() };
  let uuid = 0;
  const fakes = {
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (k: string) => props[k],
        setProperty: (k: string, v: string) => (props[k] = v),
      }),
    },
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ({
        getSheetByName: (n: string) => (tabs[n] ? tab(n) : null),
        insertSheet: (n: string) => ((tabs[n] = []), tab(n)),
      }),
    },
    Utilities: {
      DigestAlgorithm: { SHA_256: 0 },
      computeDigest: (_: number, t: string) => t,
      base64Encode: (t: string) => Buffer.from(t).toString("base64"),
      getUuid: () => `uuid-${String(++uuid).padStart(8, "0")}`,
    },
    UrlFetchApp: {
      // The test ID token is the email itself.
      fetch: (url: string) => ({
        getContentText: () => {
          const email = decodeURIComponent(url.split("id_token=")[1]!);
          return JSON.stringify({
            aud: email === "wrong-app" ? "other" : "cid",
            email,
            sub: email,
            email_verified: "true",
            exp: Date.now() / 1000 + 600,
          });
        },
      }),
    },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    ContentService: {
      MimeType: { JSON: "json" },
      createTextOutput: (text: string) => ({
        setMimeType: () => JSON.parse(text) as Res,
      }),
    },
    DriveApp: { createFile: vi.fn() },
    MailApp,
  };
  const doPost = new Function(
    ...Object.keys(fakes),
    `${source}; return doPost;`,
  )(...Object.values(fakes));
  const call = (body: object): Res =>
    doPost({ postData: { contents: JSON.stringify(body) } });
  const upsert = (email: string, role: string, version = 0, active = true) =>
    call({
      action: "upsertUser",
      idToken: MAIN,
      version,
      user: { email, name: "Sam", role, active },
    });
  return { call, upsert, MailApp, tabs };
}
