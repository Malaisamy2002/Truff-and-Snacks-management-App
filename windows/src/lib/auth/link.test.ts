import "fake-indexeddb/auto";
import { expect, it, vi } from "vitest";

vi.mock("@tauri-apps/plugin-http", () => ({
  fetch: vi.fn(async () => {
    throw new Error("offline");
  }),
}));
vi.mock("../desktop", () => ({
  isDesktop: () => true,
  isAndroid: () => false,
}));
vi.mock("./secure-store", () => ({
  secretStore: {
    get: async () => '{"deviceId":"d","deviceKey":"k","lastPull":1}',
    set: async () => {},
  },
}));

import { users } from "./accounts";
import { savePassword } from "./link";

it("changes nothing when the shared list cannot be reached", async () => {
  await users().add({
    id: "1",
    email: "s@x.com",
    name: "S",
    role: "staff",
    google_sub: null,
    password_hash: "old",
    recovery_hash: null,
    backup_hashes: [],
    active: true,
    failed_count: 0,
    locked_until: 0,
  });
  await expect(savePassword("token", "1", "a-new-password")).rejects.toThrow();
  expect((await users().get("1"))?.password_hash).toBe("old");
});
