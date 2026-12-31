/** Wrong approval PINs waiting to be reported to the shared list. */
export type PinFail = { id: string; at: number; userId: string };

const KEY = "auth-pin-fails";

export function pinFails(): PinFail[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as PinFail[];
  } catch {
    return [];
  }
}

const save = (list: PinFail[]) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(-200)));
  } catch {
    // The count on this device still applies.
  }
};

export const notePinFail = (userId: string) =>
  save([...pinFails(), { id: crypto.randomUUID(), at: Date.now(), userId }]);

export const dropPinFails = (ids: Set<string>) =>
  save(pinFails().filter((f) => !ids.has(f.id)));
