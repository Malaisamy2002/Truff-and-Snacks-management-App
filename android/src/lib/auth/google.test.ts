import { beforeEach, describe, expect, it, vi } from "vitest";

const fetchMock = vi.fn();
vi.mock("@tauri-apps/plugin-http", () => ({
  fetch: (...args: unknown[]) => fetchMock(...args),
}));
import { CONFIG, googleSignIn, readIdToken, sendRecoveryCode } from "./google";

const reply = (body: unknown) => ({ json: async () => body });
const token = (claims: object) =>
  `h.${Buffer.from(JSON.stringify(claims)).toString("base64url")}.s`;
const good = {
  aud: "cid",
  sub: "1",
  email: "Owner@X.com",
  email_verified: true,
  exp: Date.now() / 1000 + 600,
};
const start = {
  device_code: "d",
  user_code: "ABCD-EFGH",
  verification_url: "https://google.com/device",
  interval: "0.001",
  expires_in: "60",
};

beforeEach(() => {
  fetchMock.mockReset();
  Object.assign(CONFIG, { clientId: "cid", scriptUrl: "u" });
});

describe("Google sign-in", () => {
  it("shows the code, waits for approval and returns the person", async () => {
    fetchMock
      .mockResolvedValueOnce(reply(start))
      .mockResolvedValueOnce(reply({ pending: "authorization_pending" }))
      .mockResolvedValueOnce(reply({ id_token: token(good) }));
    const show = vi.fn();
    const who = await googleSignIn(show, new AbortController().signal);
    expect(show).toHaveBeenCalledWith("ABCD-EFGH", start.verification_url);
    expect(who).toMatchObject({ sub: "1", email: "owner@x.com" });
  });

  it("stops when refused or cancelled", async () => {
    fetchMock
      .mockResolvedValueOnce(reply(start))
      .mockResolvedValueOnce(reply({ pending: "access_denied" }));
    await expect(
      googleSignIn(vi.fn(), new AbortController().signal),
    ).rejects.toThrow("refused");
    fetchMock.mockResolvedValueOnce(reply(start));
    const cancelled = new AbortController();
    cancelled.abort();
    await expect(googleSignIn(vi.fn(), cancelled.signal)).rejects.toThrow(
      "Cancelled",
    );
  });

  it.each([{ aud: "other" }, { exp: 1 }, { email_verified: false }])(
    "rejects a bad token %o",
    (bad) => {
      expect(() => readIdToken(token({ ...good, ...bad }), "cid")).toThrow();
    },
  );

  it("reports a failed recovery email", async () => {
    fetchMock.mockResolvedValueOnce(reply({ ok: true }));
    await expect(sendRecoveryCode("t", "c")).resolves.toBeUndefined();
    fetchMock.mockResolvedValueOnce(reply({ ok: false }));
    await expect(sendRecoveryCode("t", "c")).rejects.toThrow("Could not send");
  });
});
