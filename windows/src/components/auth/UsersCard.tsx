import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  addUser,
  changeRole,
  resetStaffPassword,
  setActive,
  setPin as saveOwnerPin,
  type AuthUser,
  allUsers,
  getUser,
} from "@/lib/auth/accounts";
import { activity, TABLE_NAMES, type Activity } from "@/lib/auth/activity";
import { CONFIG, googleSignIn } from "@/lib/auth/google";
import {
  isEnrolled,
  shareOwnerSecret,
  shareUser,
  syncMessage,
  uploadToSheet,
  usersToUpload,
} from "@/lib/auth/link";
import type { Change } from "@/lib/auth/sync";
import { useAuth } from "./AuthGate";
import { DevicesCard } from "./DevicesCard";
import { SetupCodeCard } from "./SetupCodeCard";
import { UserFileCard } from "./UserFileCard";

export function UsersCard() {
  const auth = useAuth();
  const [list, setList] = useState<AuthUser[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"staff" | "owner">("staff");
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [asking, setAsking] = useState("");
  const [log, setLog] = useState<Activity[] | null>(null);
  const [pin, setPin] = useState("");
  const [review, setReview] = useState<AuthUser[] | null>(null);
  const [enrolled, setEnrolled] = useState(false);
  const isMain = list.every((u) => u.email !== CONFIG.ownerEmail);
  const run = async (task: () => Promise<void>) => {
    setError("");
    setDone("");
    try {
      await task();
    } catch (e) {
      setError(syncMessage(e));
    }
  };
  const owner = auth?.session.role === "owner";
  const me = auth?.session.userId ?? "";
  const reload = () =>
    allUsers().then((all) => setList(all.filter((u) => u.id !== me)));

  const ownerToken = async (show: (message: string) => void = setDone) => {
    const who = await googleSignIn(
      (code, url) => show(`On your phone, open ${url} and enter ${code}`),
      new AbortController().signal,
    );
    // The Sheet files a PIN under whoever signed in, so it must be this Owner.
    if (who.email !== (await getUser(me))?.email)
      throw new Error("Use your own Google account.");
    return who.idToken;
  };
  /** An enrolled device changes the Sheet first, which needs the Owner's Google sign-in. */
  const share = (change: Change) => shareUser(ownerToken, change);
  const changed = (u: AuthUser, patch: Partial<Change>) =>
    share({
      email: u.email,
      name: u.name,
      role: u.role,
      active: u.active,
      ...patch,
    });

  useEffect(() => {
    if (!owner) return;
    void reload();
    void isEnrolled().then(setEnrolled, () => {});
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
          {list.map((u) => {
            const main = u.email === CONFIG.ownerEmail;
            const guard = { actorId: me, mainOwnerEmail: CONFIG.ownerEmail };
            const actions = main
              ? []
              : [
                  ...(u.role === "staff"
                    ? [
                        {
                          id: "reset",
                          label: "Reset password",
                          run: async () => {
                            if (!(await changed(u, { resetPassword: true })))
                              await resetStaffPassword(u.id);
                          },
                          done: `${u.name} can now sign in with Google and set a new password.`,
                        },
                      ]
                    : []),
                  {
                    id: "toggle",
                    label: u.active ? "Disable" : "Enable",
                    run: async () => {
                      if (!(await changed(u, { active: !u.active })))
                        await setActive(u.id, !u.active, guard);
                    },
                    done: `${u.name} updated.`,
                  },
                  {
                    id: "role",
                    label: u.role === "owner" ? "Make Staff" : "Make Owner",
                    run: async () => {
                      const next = u.role === "owner" ? "staff" : "owner";
                      if (!(await changed(u, { role: next })))
                        await changeRole(u.id, next, guard);
                    },
                    done: `${u.name} updated.`,
                  },
                ];
            return (
              <div
                key={u.id}
                className="flex min-h-9 flex-wrap items-center justify-between gap-3 border-b text-sm"
              >
                <span>
                  {u.name} · {u.email} ·{" "}
                  {main ? "Main Owner" : u.role === "owner" ? "Owner" : "Staff"}
                </span>
                {actions.map((what) => {
                  const key = `${what.id}:${u.id}`;
                  return (
                    <Button
                      key={what.id}
                      size="sm"
                      variant={asking === key ? "destructive" : "ghost"}
                      onClick={async () => {
                        // First tap asks, second tap does it.
                        if (asking !== key) return setAsking(key);
                        setAsking("");
                        setError("");
                        try {
                          await what.run();
                          setDone(what.done);
                        } catch (e) {
                          setDone("");
                          setError(syncMessage(e));
                        }
                        await reload();
                      }}
                    >
                      {asking === key
                        ? `Confirm ${what.label.toLowerCase()}`
                        : what.label}
                    </Button>
                  );
                })}
              </div>
            );
          })}
          {isMain && (
            <Button
              variant="outline"
              onClick={() => run(async () => setReview(await usersToUpload()))}
            >
              Check for users to upload
            </Button>
          )}
          {review?.length === 0 && (
            <p className="text-sm">The Sheet already has every user here.</p>
          )}
          {!!review?.length && (
            <div className="space-y-1 text-sm">
              {review.map((u) => (
                <p key={u.id}>
                  {u.name} · {u.email} ·{" "}
                  {u.role === "owner" ? "Owner" : "Staff"}
                  {u.active ? "" : " · disabled"}
                </p>
              ))}
              <Button
                onClick={() =>
                  run(async () => {
                    const n = await uploadToSheet(
                      await ownerToken(),
                      review.map((u) => u.email),
                    );
                    setReview(null);
                    setDone(`${n} uploaded.`);
                    await reload();
                  })
                }
              >
                Upload {review.length}
              </Button>
              <Button variant="ghost" onClick={() => setReview(null)}>
                Cancel
              </Button>
            </div>
          )}
          {enrolled && <DevicesCard signIn={ownerToken} />}
          <SetupCodeCard />
          <UserFileCard enrolled={enrolled} onImported={reload} />
          <select
            aria-label="Role"
            className="h-9 w-full rounded-md border bg-background px-2 text-sm"
            value={role}
            onChange={(e) => setRole(e.target.value as "staff" | "owner")}
          >
            <option value="staff">Staff</option>
            <option value="owner">Owner</option>
          </select>
          <Input
            placeholder={role === "owner" ? "Owner name" : "Staff name"}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            type="email"
            placeholder={
              role === "owner" ? "Owner Google email" : "Staff Google email"
            }
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button
            onClick={async () => {
              try {
                const added = { email: email.trim().toLowerCase(), name };
                if (!(await share({ ...added, role, active: true })))
                  await addUser(email, name, role);
                setDone(`${name} added.`);
                setName("");
                setEmail("");
                setError("");
                await reload();
              } catch (e) {
                setDone("");
                setError(
                  e instanceof Error && e.name !== "ConstraintError"
                    ? syncMessage(e)
                    : "That email is already added.",
                );
              }
            }}
          >
            {role === "owner" ? "Add Owner" : "Add staff"}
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
            maxLength={8}
            placeholder="New approval PIN (8 digits)"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
          />
          <Button
            variant="outline"
            disabled={pin.length !== 8}
            onClick={async () => {
              try {
                await saveOwnerPin(pin, me);
                await shareOwnerSecret(ownerToken, me, "pin");
                setPin("");
                setError("");
                setDone("PIN saved.");
              } catch (e) {
                setDone("");
                setError(`PIN may not be shared. ${syncMessage(e)}`);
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
