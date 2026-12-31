import { fetch } from "@tauri-apps/plugin-http";

const env = import.meta.env;
export const SETUP_KEY = "auth-setup";
const saved = (() => {
  try {
    return JSON.parse(localStorage.getItem(SETUP_KEY) ?? "{}") as Record<
      string,
      string
    >;
  } catch {
    return {};
  }
})();
/** Saved setup wins; build-time values still work for older installs. */
export const CONFIG = {
  clientId: (saved["clientId"] ?? env["VITE_GOOGLE_CLIENT_ID"] ?? "") as string,
  ownerEmail: String(
    saved["ownerEmail"] ?? env["VITE_OWNER_EMAIL"] ?? "",
  ).toLowerCase(),
  scriptUrl: (saved["scriptUrl"] ??
    env["VITE_RECOVERY_SCRIPT_URL"] ??
    "") as string,
};
export const isConfigured = () => Object.values(CONFIG).every(Boolean);

export type GoogleIdentity = {
  sub: string;
  email: string;
  name: string;
  idToken: string;
};

const OFFLINE = "No internet connection. Check it and try again.";

/** Waits, but stops at once when Cancel is pressed. */
const pause = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    if (signal.aborted) return resolve();
    const done = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", done);
      resolve();
    };
    const timer = setTimeout(done, ms);
    signal.addEventListener("abort", done);
  });

async function post(url: string, body: Record<string, string>) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(body).toString(),
  });
  return (await res.json()) as Record<string, string>;
}

/** Reads the token that came straight from Google over HTTPS. */
export function readIdToken(idToken: string, clientId: string): GoogleIdentity {
  const b64 = idToken.split(".")[1]!.replace(/-/g, "+").replace(/_/g, "/");
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const c = JSON.parse(new TextDecoder().decode(bytes));
  if (c.aud !== clientId || c.exp * 1000 < Date.now() || !c.email_verified)
    throw new Error("Google sign-in was not valid.");
  const email = String(c.email).toLowerCase();
  return { sub: c.sub, email, name: c.name || email, idToken };
}

/**
 * Device sign-in: show a code, the person approves it on their own phone.
 * No Google password or saved token ever lives on the shop device.
 */
export async function googleSignIn(
  show: (code: string, url: string) => void,
  signal: AbortSignal,
): Promise<GoogleIdentity> {
  const start = await post("https://oauth2.googleapis.com/device/code", {
    client_id: CONFIG.clientId,
    scope: "openid email profile",
  }).catch(() => {
    throw new Error(OFFLINE);
  });
  if (!start["device_code"]) throw new Error("Google sign-in could not start.");
  show(start["user_code"]!, start["verification_url"]!);
  let wait = Number(start["interval"] || 5);
  const end = Date.now() + Number(start["expires_in"]) * 1000;
  while (Date.now() < end) {
    await pause(wait * 1000, signal);
    if (signal.aborted) throw new Error("Cancelled.");
    // The script holds the client secret and finishes the sign-in.
    const t = await fetch(CONFIG.scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({
        action: "token",
        deviceCode: start["device_code"],
      }),
    })
      .then((res) => res.json() as Promise<Record<string, string>>)
      // A short network drop must not throw the code away.
      .catch((): Record<string, string> => ({
        pending: "authorization_pending",
      }));
    if (t["id_token"]) return readIdToken(t["id_token"], CONFIG.clientId);
    if (t["ok"] === (false as unknown))
      throw new Error("The login script is not set up.");
    const problem = t["pending"];
    if (problem === "slow_down") wait += 5;
    else if (problem === "access_denied")
      throw new Error("Google sign-in was refused.");
    else if (problem === "expired_token" || problem === "invalid_grant") break;
    else if (problem !== "authorization_pending")
      throw new Error("Google sign-in failed. Try again.");
  }
  throw new Error("The code expired. Try again.");
}

/** The Owner's Apps Script saves the code to Drive and emails it. */
export async function sendRecoveryCode(idToken: string, code: string) {
  const out = await fetch(CONFIG.scriptUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ idToken, code }),
  })
    .then((res) => res.json() as Promise<{ ok?: boolean }>)
    .catch(() => ({ ok: false }));
  if (!out.ok) throw new Error("Could not send the recovery code.");
}
