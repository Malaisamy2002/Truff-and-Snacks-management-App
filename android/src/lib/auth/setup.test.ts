import { describe, expect, it, vi } from "vitest";
vi.mock("@tauri-apps/plugin-http", () => ({ fetch: vi.fn() }));
import { fromCode, toCode } from "./setup";

const s = {
  clientId: "a.apps.googleusercontent.com",
  ownerEmail: "O@X.com",
  scriptUrl: "https://script.google.com/macros/s/abc/exec",
};

describe("setup code", () => {
  it("round-trips and rejects bad values", () => {
    expect(fromCode(toCode(s))).toEqual({ ...s, ownerEmail: "o@x.com" });
    expect(() => fromCode("junk")).toThrow("not valid");
    expect(() =>
      toCode({ ...s, scriptUrl: "https://evil.test/exec" }),
    ).toThrow();
  });
});
