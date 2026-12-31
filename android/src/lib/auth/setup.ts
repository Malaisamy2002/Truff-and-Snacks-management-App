/** The three values a device needs, entered once or pasted as a setup code. */
import { CONFIG, SETUP_KEY } from "./google";
import * as accounts from "./accounts";

export type Setup = { clientId: string; ownerEmail: string; scriptUrl: string };

export function checkSetup(s: Setup): Setup {
  const out = {
    clientId: String(s.clientId ?? "").trim(),
    ownerEmail: String(s.ownerEmail ?? "")
      .trim()
      .toLowerCase(),
    scriptUrl: String(s.scriptUrl ?? "").trim(),
  };
  if (!out.clientId.endsWith(".apps.googleusercontent.com"))
    throw new Error("The Google client ID is not valid.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(out.ownerEmail))
    throw new Error("The main Owner email is not valid.");
  if (!/^https:\/\/script\.google\.com\/[\w./-]+\/exec$/.test(out.scriptUrl))
    throw new Error(
      "The script address must be a script.google.com link ending in /exec.",
    );
  return out;
}

export const toCode = (s: Setup) =>
  "TS1:" + btoa(JSON.stringify(checkSetup(s)));

export function fromCode(code: string): Setup {
  let data: Setup;
  try {
    data = JSON.parse(atob(code.trim().replace(/^TS1:/, "")));
  } catch {
    throw new Error("That setup code is not valid.");
  }
  return checkSetup(data);
}

/** Takeover guard: a device with users needs an existing Owner's password. */
export async function saveSetup(setup: Setup, password: string) {
  const s = checkSetup(setup);
  const all = await accounts.allUsers();
  const owners = all.filter((u) => u.role === "owner" && u.active);
  const withPassword = owners.filter((u) => u.password_hash);
  if (withPassword.length) {
    let passed = false;
    for (const o of withPassword) {
      // passwordLogin also counts wrong tries and locks.
      passed = await accounts.passwordLogin(o.id, password).then(
        () => true,
        () => false,
      );
      if (passed) break;
    }
    if (!passed) throw new Error("Enter an Owner's password for this device.");
  } else if (all.length && !owners.some((o) => o.email === s.ownerEmail)) {
    throw new Error("The main Owner email must match this device's Owner.");
  }
  localStorage.setItem(SETUP_KEY, JSON.stringify(s));
  Object.assign(CONFIG, s);
}
