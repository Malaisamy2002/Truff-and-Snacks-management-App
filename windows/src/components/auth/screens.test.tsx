// @vitest-environment jsdom
import "fake-indexeddb/auto";
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const google = vi.hoisted(() => ({ email: "o@x.com" }));
vi.mock("@/lib/auth/google", () => ({
  CONFIG: { ownerEmail: "o@x.com" },
  isConfigured: () => true,
  googleSignIn: async () => ({
    sub: google.email,
    email: google.email,
    name: google.email.split("@")[0],
    idToken: "t",
  }),
  sendRecoveryCode: vi.fn(async () => {}),
}));

const device = vi.hoisted(() => ({
  native: false,
  keys: new Map<string, string>(),
}));
vi.mock("@/lib/desktop", async (original) => ({
  ...(await original<object>()),
  isDesktop: () => device.native,
  isAndroid: () => false,
}));
vi.mock("@/lib/auth/secure-store", () => ({
  secretStore: {
    get: async (n: string) => device.keys.get(n) ?? null,
    set: async (n: string, v: string) => void device.keys.set(n, v),
  },
}));
vi.mock("@/lib/auth/link", async (original) => ({
  ...(await original<object>()),
  join: async () => {},
}));

import { AuthGate } from "./AuthGate";
import { UsersCard } from "./UsersCard";
import { StaffDayClose } from "@/components/app/StaffDayClose";
import { setPassword, users } from "@/lib/auth/accounts";
import { setRole } from "@/lib/auth/permissions";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
const render = (node: ReactNode) => {
  const host = document.body.appendChild(document.createElement("div"));
  root = createRoot(host);
  act(() =>
    root.render(
      <QueryClientProvider client={new QueryClient()}>
        {node}
      </QueryClientProvider>,
    ),
  );
};
const text = () => document.body.textContent ?? "";
const until = (check: () => void) =>
  vi.waitFor(
    async () => {
      await act(async () => {});
      check();
    },
    { timeout: 8000 },
  );
const press = async (label: string) => {
  let button: HTMLButtonElement | undefined;
  await until(() => {
    button = [...document.querySelectorAll("button")].find(
      (b) => b.textContent === label && !b.disabled,
    );
    expect(button, label).toBeTruthy();
  });
  await act(async () => button!.click());
};
const type = (placeholder: string, value: string) => {
  const input = document.querySelector<HTMLInputElement>(
    `input[placeholder="${placeholder}"]`,
  )!;
  act(() => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
};

beforeEach(async () => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  await users().clear();
  localStorage.clear();
  google.email = "o@x.com";
  device.native = false;
  device.keys.clear();
});
afterEach(() => {
  act(() => root.unmount());
  document.body.innerHTML = "";
  setRole(null);
});

describe("login screens", () => {
  it("sets up the Owner, adds Staff and lets only listed people in", async () => {
    render(
      <AuthGate>
        <UsersCard />
      </AuthGate>,
    );
    await press("Owner: set up with Google");
    await until(() => expect(text()).toContain("create a password"));
    type("New password", "short");
    await press("Save password");
    await until(() => expect(text()).toContain("at least 15"));
    type("New password", "blue mango river stone");
    type("Type it again", "blue mango river stone");
    await press("Save password");
    await until(() => expect(text()).toContain("Save your codes"));
    await act(async () =>
      document
        .querySelector<HTMLInputElement>('input[type="checkbox"]')!
        .click(),
    );
    await press("I have saved them");

    type("Staff name", "Ravi");
    type("Staff Google email", "s@x.com");
    await press("Add staff");
    await until(() => expect(text()).toContain("s@x.com"));

    await press("Lock / switch user");
    google.email = "stranger@x.com";
    await press("Sign in with Google");
    await until(() => expect(text()).toContain("not allowed"));

    google.email = "s@x.com";
    await press("Sign in with Google");
    await until(() => expect(text()).toContain("create a password"));
    type("New password", "green table seven");
    type("Type it again", "green table seven");
    await press("Save password");
    await until(() => expect(text()).toContain("Signed in: Ravi"));
    expect(text()).not.toContain("Add staff");
  }, 30_000);

  it("keeps the codes screen open until they are written down", async () => {
    render(<AuthGate>app</AuthGate>);
    await press("Owner: set up with Google");
    await until(() => expect(text()).toContain("create a password"));
    type("New password", "blue mango river stone");
    type("Type it again", "blue mango river stone");
    await press("Save password");
    await until(() => expect(text()).toContain("Save your codes"));
    const done = [...document.querySelectorAll("button")].find(
      (b) => b.textContent === "I have saved them",
    )!;
    expect(done.disabled).toBe(true);
  }, 30_000);

  it("lets only the main Owner reset a lost login key", async () => {
    device.native = true;
    await users().add({
      id: "1",
      email: "hash",
      email_sealed: "v1:AAAA",
      name: "v1:AAAA",
      role: "owner",
      google_sub: null,
      password_hash: null,
      recovery_hash: null,
      backup_hashes: [],
      active: true,
      failed_count: 0,
      locked_until: 0,
    });
    render(<AuthGate>app</AuthGate>);
    await until(() => expect(text()).toContain("Reset login"));

    google.email = "s@x.com";
    await press("Reset with Google");
    await until(() => expect(text()).toContain("Only the main Owner"));
    expect(await users().count()).toBe(1);

    google.email = "o@x.com";
    await press("Reset with Google");
    await until(() => expect(text()).toContain("create a password"));
    const [row] = await users().toArray();
    expect(row!.email).not.toBe("o@x.com");
    expect(row!.email_sealed).toBeTruthy();
  }, 30_000);

  it("lets nobody in on a device removed from the shared list", async () => {
    await users().add({
      id: "1",
      email: "o@x.com",
      name: "Boss",
      role: "owner",
      google_sub: null,
      password_hash: null,
      recovery_hash: null,
      backup_hashes: [],
      active: true,
      failed_count: 0,
      locked_until: 0,
    });
    await setPassword("1", "blue mango river stone");
    device.native = true;
    device.keys.set(
      "auth-device",
      JSON.stringify({
        deviceId: "d",
        deviceKey: "k",
        lastPull: Date.now(),
        removed: true,
      }),
    );
    render(<AuthGate>inside the app</AuthGate>);
    await press("BBossOwner");
    type("Password or code", "blue mango river stone");
    await press("Sign in");
    await until(() => expect(text()).toContain("removed from the shared list"));
    expect(text()).not.toContain("inside the app");

    await press("Sign in with Google");
    await until(() => expect(text()).toContain("removed from the shared list"));
    expect(text()).not.toContain("create a password");
  }, 30_000);

  it("never shows Staff the expected cash", () => {
    render(
      <StaffDayClose day="2026-03-01" expectedInDrawer={4321} closed={false} />,
    );
    expect(text()).toContain("Count all the cash");
    expect(text()).not.toMatch(/4,?321/);
  });

  it("tells Staff a closed day is for the Owner", () => {
    render(
      <StaffDayClose day="2026-03-01" expectedInDrawer={1} closed={true} />,
    );
    expect(text()).toContain("Only the Owner");
    expect(document.querySelector("input")).toBeNull();
  });
});
