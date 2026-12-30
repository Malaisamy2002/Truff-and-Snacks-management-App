import {
  createContext,
  Fragment,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import * as accounts from "@/lib/auth/accounts";
import type { AuthUser, Session } from "@/lib/auth/accounts";
import {
  CONFIG,
  googleSignIn,
  isConfigured,
  sendRecoveryCode,
} from "@/lib/auth/google";
import { setActor, watchActivity } from "@/lib/auth/activity";
import { setRole, takeInterrupted } from "@/lib/auth/permissions";
import { holdLockedKeys, isolate } from "@/lib/auth/isolate";
import { PinPrompt } from "./PinPrompt";
import { MIN_LENGTH, passwordProblem } from "@/lib/auth/password";

const AuthContext = createContext<{
  session: Session;
  lock: () => void;
} | null>(null);
export const useAuth = () => useContext(AuthContext);

type Codes = { recovery: string; backups: string[]; sent: boolean };
type Step =
  | { kind: "login" }
  | { kind: "password"; user: AuthUser; idToken?: string | undefined }
  | {
      kind: "codes";
      codes: Codes;
      idToken?: string | undefined;
      done: Session;
    };

const IDLE = { owner: 2 * 60_000, staff: 5 * 60_000 };

export function AuthGate({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [current, setCurrent] = useState<Session | null>(null);
  const [locked, setLocked] = useState(true);

  const enter = (next: Session) => {
    // A different person must not see the previous person's screens.
    if (current && current.userId !== next.userId) queryClient.clear();
    // A different person starts on Home, also after an app restart.
    if (localStorage.getItem("ks:last-user") !== next.userId) {
      localStorage.removeItem("ks:ui:active-tab");
      localStorage.setItem("ks:last-user", next.userId);
    }
    setRole(next.role);
    watchActivity();
    setActor(next.name);
    setCurrent(next);
    setLocked(false);
    if (takeInterrupted())
      toast.info("The screen locked, so the last action was not done.");
  };

  useEffect(() => {
    if (!current || locked) return;
    let timer = 0;
    let hiddenAt = 0;
    const arm = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => setLocked(true), IDLE[current.role]);
    };
    const visibility = () => {
      if (document.hidden) hiddenAt = Date.now();
      else if (hiddenAt && Date.now() - hiddenAt > 60_000) setLocked(true);
    };
    const events = ["pointerdown", "keydown", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, arm, true));
    document.addEventListener("visibilitychange", visibility);
    arm();
    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, arm, true));
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [current, locked]);

  return (
    <AuthContext.Provider
      value={current && { session: current, lock: () => setLocked(true) }}
    >
      {current && (
        <div key={current.userId} className="contents">
          {children}
        </div>
      )}
      {current?.role === "staff" && !locked && <PinPrompt />}
      {locked && <LockScreen onEnter={enter} />}
    </AuthContext.Provider>
  );
}

const SETUP_STEPS = [
  ["Sign in with Google", "Only the Owner can do this."],
  ["Create a password", "For signing in without internet."],
  ["Save your codes", "They get you back in if you forget it."],
] as const;

/** A turf pitch seen from above: the thing this counter looks after. */
function PitchPanel({ compact }: { compact: boolean }) {
  return (
    <header className="flex flex-col gap-4 bg-primary dark:bg-[#0b4a86] dark:text-white px-6 pb-11 pt-[calc(env(safe-area-inset-top,0px)+1.5rem)] text-primary-foreground md:min-h-full md:justify-center md:gap-10 md:p-12">
      <svg
        aria-hidden="true"
        className={`mx-auto h-auto w-full max-w-xl opacity-50 [@media(max-height:700px)_and_(max-width:767px)]:hidden ${compact ? "max-md:hidden" : ""}`}
        viewBox="0 0 600 340"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      >
        <rect x="2" y="2" width="596" height="336" rx="4" />
        <path d="M300 2V338" />
        <circle cx="300" cy="170" r="56" />
        <circle cx="300" cy="170" r="4" fill="currentColor" />
        <path d="M2 80h86v180H2M598 80h-86v180h86" />
        <path d="M88 130q40 40 0 80M512 130q-40 40 0 80" />
      </svg>
      <div className="mx-auto w-full max-w-xl">
        <h1 className="text-4xl font-semibold leading-none md:text-6xl">
          Truff Snacks
        </h1>
        <p className="mt-2 text-sm md:text-base">
          Turf bookings and snack counter
        </p>
      </div>
    </header>
  );
}

/** A native modal dialog sits above every other pop-up. */
function LockScreen({ onEnter }: { onEnter: (s: Session) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const abort = useRef<AbortController | null>(null);
  const [list, setList] = useState<AuthUser[] | null>(null);
  const [step, setStep] = useState<Step>({ kind: "login" });
  const [selected, setSelected] = useState("");
  const [text, setText] = useState("");
  const [again, setAgain] = useState("");
  const [device, setDevice] = useState<{ code: string; url: string }>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const [noted, setNoted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [now, setNow] = useState(Date.now);

  const reload = () => accounts.users().toArray().then(setList);
  useEffect(() => {
    ref.current?.showModal();
    void reload();
    const release = isolate(ref.current!, holdLockedKeys);
    return () => {
      release();
      abort.current?.abort();
    };
  }, []);

  const run = async (work: () => Promise<void>) => {
    setError("");
    setBusy(true);
    try {
      await work();
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      // Pressing Cancel is not an error.
      if (message !== "Cancelled.") setError(message);
    } finally {
      setBusy(false);
      setDevice(undefined);
    }
  };

  const hasOwner = !!list?.some((u) => u.role === "owner");

  const askGoogle = () => {
    abort.current = new AbortController();
    return googleSignIn(
      (code, url) => setDevice({ code, url }),
      abort.current.signal,
    );
  };

  /** After a recovery by code there is no Google token yet, so ask for one. */
  const sendCode = () =>
    run(async () => {
      if (step.kind !== "codes") return;
      let { idToken } = step;
      if (!idToken) {
        const who = await askGoogle();
        if (who.email !== CONFIG.ownerEmail)
          throw new Error("Use the Owner's Google account.");
        idToken = who.idToken;
        setStep({ ...step, idToken });
      }
      await sendRecoveryCode(idToken, step.codes.recovery);
      setStep({ ...step, idToken, codes: { ...step.codes, sent: true } });
    });

  const codesSaved = (done: Session) => {
    // If this write fails, the next sign-in just asks for a new password.
    void accounts.users().update(done.userId, { codes_saved: true });
    onEnter(done);
  };

  const withGoogle = () =>
    run(async () => {
      const who = await askGoogle();
      let user: AuthUser;
      if (hasOwner) user = await accounts.userForGoogle(who);
      else if (who.email === CONFIG.ownerEmail)
        user = await accounts.createOwner(who);
      else throw new Error("Only the Owner can set up this device.");
      await reload();
      setText("");
      // First time, or the Owner signing in again (new password allowed).
      if (!user.password_hash || user.role === "owner")
        setStep({ kind: "password", user, idToken: who.idToken });
      else onEnter(accounts.session(user));
    });

  const savePassword = (user: AuthUser, idToken?: string) =>
    run(async () => {
      const problem = passwordProblem(text, user.role);
      if (problem) throw new Error(problem);
      if (text !== again) throw new Error("The passwords do not match.");
      await accounts.setPassword(user.id, text);
      setText("");
      setAgain("");
      const done = accounts.session(user);
      if (user.role !== "owner") return onEnter(done);
      const codes = await accounts.issueCodes(user.id);
      let sent = false;
      if (idToken)
        sent = await sendRecoveryCode(idToken, codes.recovery).then(
          () => true,
          () => false,
        );
      setStep({ kind: "codes", codes: { ...codes, sent }, idToken, done });
    });

  const others = list?.filter((u) => u.active && u.password_hash) ?? [];
  const person = others.find((u) => u.id === selected);
  const wait = Math.max(
    0,
    Math.ceil(((person?.locked_until ?? 0) - now) / 1000),
  );
  useEffect(() => {
    if (!wait) return;
    const timer = setTimeout(() => setNow(Date.now()), 1000);
    return () => clearTimeout(timer);
  }, [wait, now]);
  const signIn = () =>
    run(async () => {
      try {
        onEnter(await accounts.passwordLogin(selected, text));
      } finally {
        setNow(Date.now());
        await reload();
      }
    });
  const useCode = () =>
    run(async () => {
      const found = await accounts.codeLogin(text);
      const user = (await accounts.users().get(found.userId))!;
      setText("");
      setStep({ kind: "password", user });
    });

  const devicePanel = device && (
    <div
      className="rounded-2xl border border-primary p-4 text-center"
      aria-live="polite"
    >
      <p className="text-sm">On your own phone, open</p>
      <p className="select-text font-medium">{device.url}</p>
      <p className="my-3 select-text text-3xl font-semibold tracking-widest">
        {device.code}
      </p>
      <Button variant="ghost" onClick={() => abort.current?.abort()}>
        Cancel
      </Button>
    </div>
  );
  const errorBox = error && !wait && (
    <p
      role="alert"
      className="rounded-xl border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive"
    >
      {error}
    </p>
  );

  return (
    <dialog
      ref={ref}
      data-lock-screen=""
      onCancel={(e) => e.preventDefault()}
      onClose={() => ref.current?.showModal()}
      className="pointer-events-auto fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto border-0 bg-background p-0 text-foreground"
    >
      <div className="grid min-h-full grid-rows-[auto_1fr] md:grid-cols-[1.1fr_1fr] md:grid-rows-1">
        <PitchPanel compact={step.kind !== "login" || !!selected} />
        <main className="relative -mt-6 rounded-t-3xl bg-background px-6 pb-8 pt-7 md:mt-0 md:flex md:items-center md:rounded-none">
          <div className="mx-auto flex w-full max-w-sm flex-col gap-3">
            {!isConfigured() ? (
              <p
                role="alert"
                className="rounded-xl border border-amber-500/60 bg-amber-500/10 p-3"
              >
                Sign-in is not ready in this copy of the app. Ask the Owner to
                install a copy with Google sign-in set up.
              </p>
            ) : list === null ? (
              <p>Loading…</p>
            ) : step.kind === "login" ? (
              <>
                <h2 className="text-xl font-semibold">
                  {!hasOwner
                    ? "Set up this device"
                    : person
                      ? "Enter your password"
                      : "Who is at the counter?"}
                </h2>
                {!hasOwner && (
                  <>
                    <ol className="mb-3 mt-1 space-y-3">
                      {SETUP_STEPS.map(([title, detail], n) => (
                        <li key={title} className="flex gap-3">
                          <span className="grid size-7 shrink-0 place-items-center rounded-full border border-primary text-sm font-semibold text-primary">
                            {n + 1}
                          </span>
                          <span>
                            <span className="block font-medium">{title}</span>
                            <span className="block text-sm text-muted-foreground">
                              {detail}
                            </span>
                          </span>
                        </li>
                      ))}
                    </ol>
                  </>
                )}
                {hasOwner && !person && others.length > 0 && (
                  <>
                    <div className="grid grid-cols-3 gap-2">
                      {others.map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => {
                            setSelected(u.id);
                            setText("");
                            setError("");
                          }}
                          className="flex min-h-24 flex-col items-center justify-center gap-1 rounded-2xl border p-2 hover:border-primary"
                        >
                          <span className="grid size-10 place-items-center rounded-full bg-primary text-lg font-semibold text-primary-foreground">
                            {u.name.slice(0, 1).toUpperCase()}
                          </span>
                          <span className="w-full truncate text-sm font-medium">
                            {u.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {u.role === "owner" ? "Owner" : "Staff"}
                          </span>
                        </button>
                      ))}
                    </div>
                    <p className="text-center text-sm text-muted-foreground">
                      New or reset staff: sign in with Google to set a password.
                    </p>
                  </>
                )}
                {person && (
                  <>
                    <div className="flex items-center gap-3">
                      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-2xl font-semibold text-primary-foreground">
                        {person.name.slice(0, 1).toUpperCase()}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">
                          {person.name}
                        </span>
                        <span className="block text-sm text-muted-foreground">
                          {person.role === "owner" ? "Owner" : "Staff"}
                        </span>
                      </span>
                      <Button
                        variant="ghost"
                        onClick={() => {
                          setSelected("");
                          setText("");
                          setError("");
                        }}
                      >
                        Not you?
                      </Button>
                    </div>
                    <Input
                      autoFocus
                      type="password"
                      className="h-12"
                      aria-label="Password"
                      placeholder={
                        person.role === "owner"
                          ? "Password or code"
                          : "Password"
                      }
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && text && !busy) signIn();
                      }}
                    />
                    {wait > 0 && (
                      <p
                        role="status"
                        className="rounded-xl border border-amber-500/60 bg-amber-500/10 p-3 text-sm"
                      >
                        Try again in {Math.floor(wait / 60)}:
                        {String(wait % 60).padStart(2, "0")}
                      </p>
                    )}
                    <Button
                      size="lg"
                      className="h-12"
                      disabled={busy || !text || wait > 0}
                      onClick={signIn}
                    >
                      Sign in
                    </Button>
                    {person.role === "owner" ? (
                      <Button
                        variant="link"
                        disabled={busy || !text}
                        onClick={useCode}
                      >
                        Use recovery or backup code
                      </Button>
                    ) : (
                      <p className="text-center text-sm text-muted-foreground">
                        Forgot your password? Sign in with Google instead.
                      </p>
                    )}
                  </>
                )}
                <Button
                  size="lg"
                  className="h-12"
                  variant={hasOwner ? "outline" : "default"}
                  disabled={busy}
                  onClick={withGoogle}
                >
                  {hasOwner
                    ? "Sign in with Google"
                    : "Owner: set up with Google"}
                </Button>
                {devicePanel || (
                  <p className="text-center text-sm text-muted-foreground">
                    You approve on your own phone. Your Google password is never
                    typed here.
                  </p>
                )}
              </>
            ) : step.kind === "password" ? (
              <>
                <h2 className="text-xl font-semibold">
                  Hi {step.user.name}, create a password
                </h2>
                <p className="text-sm text-muted-foreground">
                  Use at least {MIN_LENGTH[step.user.role]} characters. You can
                  sign in with it when there is no internet.
                </p>
                <Input
                  type={show ? "text" : "password"}
                  placeholder="New password"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <Input
                  type={show ? "text" : "password"}
                  placeholder="Type it again"
                  value={again}
                  onChange={(e) => setAgain(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !busy)
                      savePassword(step.user, step.idToken);
                  }}
                />
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={show}
                    onChange={(e) => setShow(e.target.checked)}
                  />
                  Show password
                </label>
                <Button
                  disabled={busy}
                  onClick={() => savePassword(step.user, step.idToken)}
                >
                  Save password
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setText("");
                    setAgain("");
                    setError("");
                    setStep({ kind: "login" });
                  }}
                >
                  Back
                </Button>
                {step.user.role === "owner" &&
                  step.user.password_hash &&
                  step.user.codes_saved !== false && (
                    <Button
                      variant="ghost"
                      onClick={() => onEnter(accounts.session(step.user))}
                    >
                      Keep my old password and codes
                    </Button>
                  )}
              </>
            ) : (
              <>
                <h2 className="text-xl font-semibold">Save your codes</h2>
                <p
                  role={step.codes.sent ? "status" : "alert"}
                  className={`rounded-xl border p-3 text-sm ${step.codes.sent ? "border-emerald-600/50 bg-emerald-500/10" : "border-amber-500/60 bg-amber-500/10"}`}
                >
                  {step.codes.sent
                    ? "Recovery code sent to your Drive and email."
                    : "Recovery code NOT sent. Write it down now."}
                </p>
                <p>Recovery code</p>
                <p className="font-mono select-text">{step.codes.recovery}</p>
                {!step.codes.sent && (
                  <Button variant="outline" disabled={busy} onClick={sendCode}>
                    {step.idToken
                      ? "Send again"
                      : "Sign in with Google to send it"}
                  </Button>
                )}
                {devicePanel}
                {errorBox}
                <p>
                  Backup codes. Write them on paper; they are shown only once.
                </p>
                <pre className="select-text">
                  {step.codes.backups.join("\n")}
                </pre>
                <Button
                  variant="outline"
                  onClick={() =>
                    void navigator.clipboard
                      ?.writeText(
                        [step.codes.recovery, ...step.codes.backups].join("\n"),
                      )
                      .then(() => setCopied(true))
                  }
                >
                  {copied ? "Copied" : "Copy all codes"}
                </Button>
                <label className="flex items-start gap-2 text-sm">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={noted}
                    onChange={(e) => setNoted(e.target.checked)}
                  />
                  I have written the backup codes down
                </label>
                <Button disabled={!noted} onClick={() => codesSaved(step.done)}>
                  I have saved them
                </Button>
              </>
            )}
            {step.kind !== "codes" && errorBox}
          </div>
        </main>
      </div>
    </dialog>
  );
}
