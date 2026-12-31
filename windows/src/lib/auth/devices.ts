/** Shop devices, team key rotation, and what this device reports. */
import { getUser } from "./accounts";
import { activity, TABLE_NAMES } from "./activity";
import { dropPinFails, pinFails } from "./pin-fails";
import * as roster from "./roster";
import { refresh, type Link } from "./sync";
import { open, toBase64 } from "./vault";

export type ShopDevice = {
  deviceId: string;
  email: string;
  platform: "windows" | "android";
  shop: boolean;
  revoked: boolean;
  lastSeen: number;
  current: boolean;
};

export async function listDevices(
  link: Link,
  idToken: string,
): Promise<ShopDevice[]> {
  const out = await roster.callScript<{
    devices: Omit<ShopDevice, "current">[];
  }>(link.url, { action: "listDevices", idToken }, link.fetch);
  const mine = (await roster.readDevice(link.store))?.deviceId;
  return out.devices.map((d) => ({ ...d, current: d.deviceId === mine }));
}

export type DeviceChange =
  { action: "revokeDevice" } | { action: "setShopDevice"; shop: boolean };

export async function changeDevice(
  link: Link,
  idToken: string,
  deviceId: string,
  change: DeviceChange,
) {
  await roster.callScript(
    link.url,
    { ...change, idToken, deviceId },
    link.fetch,
  );
}

const FIELDS = ["password", "pin", "codes"] as const;

/**
 * Makes a new team key and re-encrypts every shared secret with it. The script
 * refuses the whole change if any person was updated in the meantime.
 */
export async function rotateTeamKey(link: Link, idToken: string) {
  const list = await refresh(link);
  const newKey = toBase64(crypto.getRandomValues(new Uint8Array(32)));
  const secrets: Record<string, Record<string, string>> = {};
  const versions: Record<string, number> = {};
  for (const u of list.users) {
    versions[u.email] = u.version;
    for (const field of FIELDS) {
      if (!u[field]) continue;
      const value = await open(list.teamKey, u[field], `${u.email}:${field}`);
      (secrets[u.email] ??= {})[field] = await roster.sealSecret(
        newKey,
        u.email,
        field,
        value,
      );
    }
  }
  await roster.callScript(
    link.url,
    {
      action: "rotateKey",
      idToken,
      keyVersion: list.keyVersion,
      newKey,
      secrets,
      versions,
    },
    link.fetch,
  );
}

const SENT_UP_TO = "auth-activity-sent";

/** Sends new activity and wrong PIN tries. The script ignores repeats. */
export async function report(link: Link) {
  const device = await roster.readDevice(link.store);
  if (!device) return;
  const from = localStorage.getItem(SENT_UP_TO) ?? "";
  // ponytail: 200 per refresh, the script's limit; a backlog clears over several.
  const entries = await activity()
    .where("at")
    .aboveOrEqual(from)
    .limit(200)
    .toArray();
  const fails = [];
  const tried = new Set<string>();
  for (const f of pinFails()) {
    tried.add(f.id);
    const email = (await getUser(f.userId))?.email;
    if (email) fails.push({ id: f.id, email });
  }
  if (!entries.length && !tried.size) return;
  await roster.callScript(
    link.url,
    {
      action: "report",
      deviceId: device.deviceId,
      deviceKey: device.deviceKey,
      activity: entries.map((e) => ({
        id: e.id,
        at: Date.parse(e.at),
        entry: [e.who, e.action, TABLE_NAMES[e.table] ?? e.table, e.detail]
          .filter(Boolean)
          .join(" "),
      })),
      pinFails: fails,
    },
    link.fetch,
  );
  const last = entries.at(-1);
  if (last) localStorage.setItem(SENT_UP_TO, last.at);
  dropPinFails(tried);
}
