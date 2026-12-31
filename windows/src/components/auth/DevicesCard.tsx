import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  newTeamKey,
  shopDevices,
  syncMessage,
  updateDevice,
} from "@/lib/auth/link";
import type { DeviceChange, ShopDevice } from "@/lib/auth/devices";

/** Google tokens last an hour; sign in again a little before that. */
const TOKEN_MS = 50 * 60 * 1000;

export function DevicesCard({
  signIn,
}: {
  signIn: (show: (message: string) => void) => Promise<string>;
}) {
  const [list, setList] = useState<ShopDevice[] | null>(null);
  const [asking, setAsking] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [busy, setBusy] = useState(false);
  const token = useRef({ value: "", at: 0 });

  const idToken = async () => {
    if (Date.now() - token.current.at > TOKEN_MS)
      token.current = { value: await signIn(setDone), at: Date.now() };
    return token.current.value;
  };
  const run = async (task: (t: string) => Promise<string>) => {
    setError("");
    setDone("");
    setAsking("");
    setBusy(true);
    try {
      const t = await idToken();
      const message = await task(t);
      setList(await shopDevices(t));
      setDone(message);
    } catch (e) {
      token.current.at = 0;
      setError(syncMessage(e));
    } finally {
      setBusy(false);
    }
  };
  const change = (d: ShopDevice, what: DeviceChange, message: string) =>
    run(async (t) => {
      await updateDevice(t, d.deviceId, what);
      return message;
    });

  return (
    <div className="space-y-2 text-sm">
      <Button
        variant="outline"
        disabled={busy}
        onClick={() => run(async () => "")}
      >
        Show devices
      </Button>
      {list?.map((d) => (
        <div
          key={d.deviceId}
          className="flex min-h-9 flex-wrap items-center justify-between gap-3 border-b"
        >
          <span>
            {d.platform === "windows" ? "Windows" : "Android"} · {d.email} ·
            seen {new Date(d.lastSeen).toLocaleString("en-IN")}
            {d.current ? " · this device" : ""}
            {d.shop ? " · shop device" : ""}
            {d.revoked ? " · revoked" : ""}
          </span>
          {!d.revoked && (
            <span className="flex gap-1">
              <Button
                size="sm"
                variant="ghost"
                disabled={busy}
                onClick={() =>
                  change(
                    d,
                    { action: "setShopDevice", shop: !d.shop },
                    "Device updated.",
                  )
                }
              >
                {d.shop ? "Unmark shop device" : "Mark as shop device"}
              </Button>
              {!d.current && (
                <Button
                  size="sm"
                  variant={asking === d.deviceId ? "destructive" : "ghost"}
                  disabled={busy}
                  onClick={() =>
                    // First tap asks, second tap does it.
                    asking === d.deviceId
                      ? change(
                          d,
                          { action: "revokeDevice" },
                          "Device revoked. Now change the team key and Owner PINs.",
                        )
                      : setAsking(d.deviceId)
                  }
                >
                  {asking === d.deviceId ? "Confirm revoke" : "Revoke"}
                </Button>
              )}
            </span>
          )}
        </div>
      ))}
      {list && (
        <Button
          variant={asking === "key" ? "destructive" : "outline"}
          disabled={busy}
          onClick={() =>
            asking === "key"
              ? run(async (t) => {
                  await newTeamKey(t);
                  return "Team key changed. Other devices get it at their next refresh.";
                })
              : setAsking("key")
          }
        >
          {asking === "key" ? "Confirm new team key" : "Change team key"}
        </Button>
      )}
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
      {done && <p role="status">{done}</p>}
    </div>
  );
}
