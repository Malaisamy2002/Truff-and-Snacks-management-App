// @vitest-environment jsdom
import "fake-indexeddb/auto";
import { expect, it } from "vitest";
import { users } from "./accounts";
import { report, rotateTeamKey } from "./devices";
import { notePinFail, pinFails } from "./pin-fails";
import { DEVICE_KEY } from "./roster";
import type { Link } from "./sync";
import { open, seal, toBase64 } from "./vault";

const teamKey = toBase64(new Uint8Array(32).fill(7));
const sent: Record<string, unknown>[] = [];
const link = (reply: object): Link => ({
  url: "u",
  store: {
    get: async (n) =>
      n === DEVICE_KEY ? '{"deviceId":"d","deviceKey":"k","lastPull":1}' : null,
    set: async () => {},
  },
  fetch: async (_u, init) => {
    sent.push(JSON.parse(String(init.body)));
    return new Response(JSON.stringify({ apiVersion: 1, ...reply }));
  },
});

it("keeps wrong PIN tries until the report is accepted", async () => {
  await users().add({
    id: "1",
    email: "main@x.com",
    name: "M",
    role: "owner",
    google_sub: null,
    password_hash: null,
    recovery_hash: null,
    backup_hashes: [],
    active: true,
    failed_count: 0,
    locked_until: 0,
  });
  notePinFail("1");
  await expect(report(link({ ok: false }))).rejects.toThrow();
  expect(pinFails()).toHaveLength(1);
  await report(link({ ok: true }));
  expect(sent.at(-1)).toMatchObject({ pinFails: [{ email: "main@x.com" }] });
  expect(pinFails()).toHaveLength(0);
});

it("re-encrypts every shared secret with the new key", async () => {
  const password = await seal(teamKey, "argon-hash", "main@x.com:password");
  await rotateTeamKey(
    link({
      ok: true,
      mainOwner: "main@x.com",
      serverTime: 2,
      teamKey,
      keyVersion: 1,
      usedCodes: [],
      users: [
        {
          email: "main@x.com",
          role: "owner",
          active: true,
          password,
          pin: "",
          codes: "",
          version: 3,
        },
      ],
    }),
    "token",
  );
  const body = sent.at(-1) as {
    newKey: string;
    secrets: Record<string, { password: string }>;
    versions: Record<string, number>;
  };
  expect(body.versions).toEqual({ "main@x.com": 3 });
  expect(
    await open(
      body.newKey,
      body.secrets["main@x.com"]!.password,
      "main@x.com:password",
    ),
  ).toBe("argon-hash");
});
