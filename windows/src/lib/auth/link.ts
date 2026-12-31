/** Connects the screens to the shared user list. */
import { fetch } from "@tauri-apps/plugin-http";
import { isAndroid, isDesktop } from "../desktop";
import { codeLogin, setPassword, getUser } from "./accounts";
import { hashSecret } from "./password";
import { CONFIG } from "./google";
import * as roster from "./roster";
import {
  changeDevice,
  listDevices,
  report,
  rotateTeamKey,
  type DeviceChange,
} from "./devices";
import { secretStore } from "./secure-store";
import {
  pushSecret,
  pushUser,
  refresh,
  shareMissing,
  sharedCodeLogin,
  staffAllowed,
  uploadUsers,
  waiting,
  type Change,
  type Link,
} from "./sync";

const link = (): Link => ({ url: CONFIG.scriptUrl, store: secretStore, fetch });
const native = () => isDesktop() || isAndroid();

export const isEnrolled = async () =>
  native() && !!(await roster.readDevice(secretStore));

/** True once the script has refused this device. */
export const isRemoved = async () =>
  native() && !!(await roster.readDevice(secretStore))?.removed;

/** Blocks sign-in on a removed device, also after a restart without internet. */
export async function checkNotRemoved() {
  if (await isRemoved()) throw new roster.RosterError("revoked");
}

/**
 * Enrolls this device, then pulls the list. A removed device enrolls again,
 * which the script allows only for an active user.
 */
export async function join(idToken: string, email: string) {
  if (!native()) return;
  if (!(await isEnrolled()) || (await isRemoved()))
    await roster.enroll(
      CONFIG.scriptUrl,
      CONFIG.ownerEmail,
      idToken,
      isAndroid() ? "android" : "windows",
      secretStore,
      fetch,
    );
  await shareMissing(link(), idToken, email);
}

export async function pullIfEnrolled() {
  if (!(await isEnrolled())) return;
  // Sent first, so a PIN the script turns off is pulled straight back. A failed
  // report is kept for next time and must not stop the pull.
  await report(link()).catch(() => {});
  await refresh(link());
}

export const shopDevices = (idToken: string) => listDevices(link(), idToken);
export const updateDevice = (
  idToken: string,
  deviceId: string,
  change: DeviceChange,
) => changeDevice(link(), idToken, deviceId, change);
export async function newTeamKey(idToken: string) {
  await rotateTeamKey(link(), idToken);
  await refresh(link());
}

/** False only for an enrolled device whose last pull is too old. */
export const staffMayEnter = async () =>
  !(await isEnrolled()) || staffAllowed(secretStore);

/** Returns false when this device is not enrolled, so the change stays local. */
export async function shareUser(
  idToken: () => Promise<string>,
  change: Change,
) {
  if (!(await isEnrolled())) return false;
  await pushUser(link(), await idToken(), change);
  return true;
}

/**
 * On an enrolled device the Sheet gets the password first, so a failed send
 * changes nothing and a later pull cannot bring an old password back.
 */
export async function savePassword(
  idToken: string | undefined,
  userId: string,
  password: string,
) {
  if (!(await isEnrolled())) return setPassword(userId, password);
  const u = await getUser(userId);
  if (!u || !idToken)
    throw new Error("Sign in with Google to save a password.");
  const hash = await hashSecret(password);
  await pushSecret(link(), idToken, u.email, "password", hash);
  await refresh(link());
}

/** Sends the Owner's new PIN or codes, which are already saved here. */
export async function shareOwnerSecret(
  idToken: () => Promise<string>,
  userId: string,
  field: "pin" | "codes",
) {
  if (!(await isEnrolled())) return;
  const u = await getUser(userId);
  if (!u) return;
  const value =
    field === "pin"
      ? u.pin_hash
      : JSON.stringify({
          recovery_hash: u.recovery_hash,
          backup_hashes: u.backup_hashes,
        });
  if (!value) return;
  await pushSecret(link(), await idToken(), u.email, field, value);
  await refresh(link());
}

/** Pulls first, so being offline does not use up a code. */
export async function codeSignIn(code: string, ownerId: string) {
  if (!(await isEnrolled())) return codeLogin(code, ownerId);
  await refresh(link());
  return sharedCodeLogin(link(), code, ownerId);
}

const MESSAGES: Record<string, string> = {
  offline: "No internet. Using the users saved on this device.",
  update_needed: "Update the app to keep users in step.",
  revoked:
    "This device was removed from the shared list. An active user must sign in with Google to add it again.",
  not_allowed: "This Google account is not allowed to do that.",
  wrong_owner: "The script belongs to a different main Owner.",
  stale: "That user changed on another device. Try again.",
  old_key: "The team key changed on another device. Try again.",
  sign_in: "Google sign-in expired or failed. Try again.",
};
export const syncMessage = (e: unknown) =>
  e instanceof roster.RosterError
    ? (MESSAGES[e.code] ?? e.message)
    : e instanceof Error
      ? e.message
      : String(e);

export const usersToUpload = () => waiting(link());
export const uploadToSheet = (idToken: string, emails: string[]) =>
  uploadUsers(link(), idToken, emails);
