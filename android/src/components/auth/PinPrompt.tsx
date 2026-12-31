import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { approvers, checkPin, type AuthUser } from "@/lib/auth/accounts";
import { noteInterrupted, setApprover } from "@/lib/auth/permissions";
import { isolate } from "@/lib/auth/isolate";

/** Pops up when Staff try an Owner action. One PIN approves one action. */
export function PinPrompt() {
  const ref = useRef<HTMLDialogElement>(null);
  const answer = useRef<{
    resolve: (ok: boolean) => void;
    reject: (why: Error) => void;
  } | null>(null);
  const [open, setOpen] = useState(false);
  const [pin, setPin] = useState("");
  const [action, setAction] = useState("");
  const [error, setError] = useState("");
  const [owners, setOwners] = useState<AuthUser[]>([]);
  const [ownerId, setOwnerId] = useState("");

  useEffect(() => {
    setApprover(
      (what) =>
        new Promise<boolean>((resolve, reject) => {
          answer.current?.resolve(false);
          answer.current = { resolve, reject };
          setAction(what);
          setPin("");
          setError("");
          setOpen(true);
          void approvers().then((list) => {
            setOwners(list);
            setOwnerId(list[0]?.id ?? "");
          });
        }),
    );
    return () => {
      setApprover(null);
      // This screen only goes away when the app locks.
      if (!answer.current) return;
      noteInterrupted();
      answer.current.reject(
        new Error("The screen locked, so nothing was changed."),
      );
      answer.current = null;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    ref.current!.showModal();
    // Escape closes this prompt, not the pop-up behind it.
    return isolate(ref.current!, (e) => {
      if (e.key === "Escape") e.stopImmediatePropagation();
    });
  }, [open]);

  const finish = (ok: boolean) => {
    answer.current?.resolve(ok);
    answer.current = null;
    setOpen(false);
  };

  if (!open) return null;
  return (
    <dialog
      ref={ref}
      onCancel={() => finish(false)}
      className="pointer-events-auto m-auto w-72 rounded-2xl border bg-background p-4 text-foreground"
    >
      <form
        className="flex flex-col gap-3"
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            if (await checkPin(pin, ownerId || undefined)) finish(true);
            else {
              setPin("");
              setError("Wrong PIN.");
            }
          } catch (err) {
            setError(err instanceof Error ? err.message : String(err));
          }
        }}
      >
        <p className="font-medium">Owner approval</p>
        <p className="text-sm text-muted-foreground">{action}</p>
        {owners.length > 1 && (
          <select
            aria-label="Approving Owner"
            className="h-9 rounded-md border bg-background px-2 text-sm"
            value={ownerId}
            onChange={(e) => {
              setOwnerId(e.target.value);
              setPin("");
              setError("");
            }}
          >
            {owners.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        )}
        <Input
          autoFocus
          type="password"
          inputMode="numeric"
          maxLength={8}
          aria-label="Owner PIN"
          placeholder="Owner PIN"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
        />
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <Button type="submit" disabled={pin.length !== 8 && pin.length !== 6}>
          Approve
        </Button>
        <Button type="button" variant="ghost" onClick={() => finish(false)}>
          Cancel
        </Button>
      </form>
    </dialog>
  );
}
