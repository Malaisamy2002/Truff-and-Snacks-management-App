import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  addStaff,
  resetStaffPassword,
  setPin as saveOwnerPin,
  users,
  type AuthUser,
} from "@/lib/auth/accounts";
import { activity, TABLE_NAMES, type Activity } from "@/lib/auth/activity";
import { useAuth } from "./AuthGate";

export function UsersCard() {
  const auth = useAuth();
  const [list, setList] = useState<AuthUser[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [asking, setAsking] = useState("");
  const [log, setLog] = useState<Activity[] | null>(null);
  const [pin, setPin] = useState("");
  const owner = auth?.session.role === "owner";
  const reload = () =>
    users().where("role").equals("staff").toArray().then(setList);

  useEffect(() => {
    if (owner) void reload();
  }, [owner]);

  if (!auth) return null;
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="font-medium">Signed in: {auth.session.name}</p>
        <Button variant="outline" onClick={auth.lock}>
          Lock / switch user
        </Button>
      </div>
      {owner && (
        <>
          {list.map((u) => (
            <div
              key={u.id}
              className="flex min-h-9 items-center justify-between gap-3 border-b text-sm"
            >
              <span>
                {u.name} · {u.email}
              </span>
              {(["reset", "toggle"] as const).map((what) => {
                const key = `${what}:${u.id}`;
                const label =
                  what === "reset"
                    ? "Reset password"
                    : u.active
                      ? "Disable"
                      : "Enable";
                return (
                  <Button
                    key={what}
                    size="sm"
                    variant={asking === key ? "destructive" : "ghost"}
                    onClick={async () => {
                      // First tap asks, second tap does it.
                      if (asking !== key) return setAsking(key);
                      setAsking("");
                      setError("");
                      if (what === "reset") {
                        await resetStaffPassword(u.id);
                        setDone(
                          `${u.name} can now sign in with Google and set a new password.`,
                        );
                      } else {
                        await users().update(u.id, { active: !u.active });
                        setDone(`${u.name} updated.`);
                      }
                      await reload();
                    }}
                  >
                    {asking === key ? `Confirm ${label.toLowerCase()}` : label}
                  </Button>
                );
              })}
            </div>
          ))}
          <Input
            placeholder="Staff name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            type="email"
            placeholder="Staff Google email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button
            onClick={async () => {
              try {
                await addStaff(email, name);
                setName("");
                setEmail("");
                setError("");
                await reload();
              } catch (e) {
                setError(
                  e instanceof Error && e.name !== "ConstraintError"
                    ? e.message
                    : "That email is already added.",
                );
              }
            }}
          >
            Add staff
          </Button>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          {done && (
            <p
              role="status"
              className="text-sm text-emerald-700 dark:text-emerald-400"
            >
              {done}
            </p>
          )}
          <Input
            type="password"
            inputMode="numeric"
            maxLength={6}
            placeholder="New approval PIN (6 digits)"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
          />
          <Button
            variant="outline"
            disabled={pin.length !== 6}
            onClick={async () => {
              try {
                await saveOwnerPin(pin);
                setPin("");
                setError("");
                setDone("PIN saved.");
              } catch (e) {
                setError(e instanceof Error ? e.message : String(e));
              }
            }}
          >
            Save PIN
          </Button>
          <Button
            variant="outline"
            onClick={async () =>
              setLog(
                await activity().orderBy("at").reverse().limit(100).toArray(),
              )
            }
          >
            Show recent activity
          </Button>
          {log?.length === 0 && <p className="text-sm">No activity yet.</p>}
          {log?.map((e) => (
            <p key={e.id} className="border-b pb-1 text-sm">
              {new Date(e.at).toLocaleString("en-IN")} · {e.who} {e.action}{" "}
              {TABLE_NAMES[e.table] ?? e.table} {e.detail}
            </p>
          ))}
        </>
      )}
    </section>
  );
}
