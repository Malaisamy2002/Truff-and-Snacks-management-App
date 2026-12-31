// @vitest-environment jsdom
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const link = vi.hoisted(() => ({
  shopDevices: vi.fn(),
  updateDevice: vi.fn(async () => {}),
  newTeamKey: vi.fn(async () => {}),
}));
vi.mock("@/lib/auth/link", () => ({
  ...link,
  syncMessage: (e: Error) => e.message,
}));
vi.mock("@/lib/auth/google", () => ({
  CONFIG: {
    clientId: "a.apps.googleusercontent.com",
    ownerEmail: "o@x.com",
    scriptUrl: "https://script.google.com/macros/s/abc/exec",
  },
}));

import { fromCode } from "@/lib/auth/setup";
import { DevicesCard } from "./DevicesCard";
import { SetupCodeCard } from "./SetupCodeCard";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
const render = (node: ReactNode) => {
  const host = document.body.appendChild(document.createElement("div"));
  root = createRoot(host);
  act(() => root.render(node));
};
const button = (label: string) =>
  [...document.querySelectorAll("button")].filter(
    (b) => b.textContent === label,
  );
const press = async (label: string) => {
  const found = button(label)[0];
  expect(found, label).toBeTruthy();
  await act(async () => found!.click());
  await act(async () => {});
};
const device = (deviceId: string, current: boolean) => ({
  deviceId,
  email: `${deviceId}@x.com`,
  platform: "android" as const,
  shop: false,
  revoked: false,
  lastSeen: 0,
  current,
});

beforeEach(() => {
  vi.clearAllMocks();
  link.shopDevices.mockResolvedValue([
    device("mine", true),
    device("other", false),
  ]);
});
afterEach(() => {
  act(() => root.unmount());
  document.body.innerHTML = "";
});

describe("Devices screen", () => {
  it("revokes only on the second tap, and never this device", async () => {
    const signIn = vi.fn(async () => "t");
    render(<DevicesCard signIn={signIn} />);
    await press("Show devices");
    expect(button("Revoke")).toHaveLength(1);
    await press("Revoke");
    expect(link.updateDevice).not.toHaveBeenCalled();
    await press("Confirm revoke");
    expect(link.updateDevice).toHaveBeenCalledWith("t", "other", {
      action: "revokeDevice",
    });
    // One Google sign-in covers both actions.
    expect(signIn).toHaveBeenCalledTimes(1);
  });

  it("changes the team key only on the second tap", async () => {
    render(<DevicesCard signIn={async () => "t"} />);
    await press("Show devices");
    await press("Change team key");
    expect(link.newTeamKey).not.toHaveBeenCalled();
    await press("Confirm new team key");
    expect(link.newTeamKey).toHaveBeenCalledWith("t");
  });
});

describe("setup code", () => {
  it("shows this device's code", async () => {
    render(<SetupCodeCard />);
    await press("Copy setup code");
    const shown = document.querySelector("input")!.value;
    expect(fromCode(shown).ownerEmail).toBe("o@x.com");
  });
});
