import type { Role } from "./password";

let role: Role | null = null;
export const setRole = (next: Role | null) => {
  role = next;
};
export const isStaff = () => role === "staff";
export function requireOwner(): void {
  if (isStaff()) throw new Error("Only the Owner can do this.");
}
/** Asks for the Owner PIN. Set by the screen that can show the prompt. */
let approver: ((action: string) => Promise<boolean>) | null = null;
export const setApprover = (next: typeof approver) => {
  approver = next;
};

let interrupted = false;
/** The lock screen covers messages, so a cancelled approval is kept for later. */
export const noteInterrupted = () => {
  interrupted = true;
};
export const takeInterrupted = () => {
  const was = interrupted;
  interrupted = false;
  return was;
};

let approved = 0;
/** True while an action the Owner approved by PIN is running. */
export const pinApproved = () => approved > 0;

/** Staff may run the action only if the Owner types the PIN for it. */
export function ownerOnly<F extends (...args: never[]) => unknown>(
  fn: F,
  action = "Owner action",
): F {
  return ((...args: never[]) => {
    const ask = approver;
    if (!isStaff() || !ask) {
      requireOwner();
      return fn(...args);
    }
    return ask(action).then(async (ok) => {
      if (!ok) throw new Error("Only the Owner can do this.");
      approved += 1;
      try {
        return await fn(...args);
      } finally {
        approved -= 1;
      }
    });
  }) as F;
}

/** Tabs and Settings sections that Staff may not open. */
export const staffMayOpenTab = (id: string) =>
  !isStaff() || (id !== "reports" && id !== "investments");
export const STAFF_SETTINGS = ["settings.users", "settings.theme"];
