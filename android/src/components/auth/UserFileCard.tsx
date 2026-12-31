import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { exportUsers, importUsers } from "@/lib/auth/user-file";
import { isAndroid, isDesktop, saveExportFile } from "@/lib/desktop";
import { localDateStr } from "@/lib/utils";

/** Returns false when the person closes the save dialog. */
async function saveFile(bytes: Uint8Array, name: string) {
  if (isAndroid()) {
    const out = await saveExportFile(bytes, name, "application/octet-stream");
    if (!out.saved) throw new Error(`Could not save the file. ${out.error}`);
    return true;
  }
  if (isDesktop()) {
    const { save } = await import("@tauri-apps/plugin-dialog");
    const { writeFile } = await import("@tauri-apps/plugin-fs");
    const path = await save({ defaultPath: name });
    if (!path) return false;
    await writeFile(path, bytes);
    return true;
  }
  const url = URL.createObjectURL(new Blob([bytes.slice()]));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
  return true;
}

export function UserFileCard({
  enrolled,
  onImported,
}: {
  enrolled: boolean;
  onImported: () => unknown;
}) {
  const [passphrase, setPassphrase] = useState("");
  const [again, setAgain] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [busy, setBusy] = useState(false);

  const run = async (task: () => Promise<string>) => {
    setError("");
    setDone("");
    setBusy(true);
    try {
      setDone(await task());
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2 text-sm">
      <p className="font-medium">User file</p>
      <Input
        type="password"
        aria-label="User file passphrase"
        placeholder="File passphrase (15 or more characters)"
        value={passphrase}
        onChange={(e) => setPassphrase(e.target.value)}
      />
      <Input
        type="password"
        aria-label="Passphrase again"
        placeholder="Type it again to export"
        value={again}
        onChange={(e) => setAgain(e.target.value)}
      />
      <Button
        variant="outline"
        disabled={busy || !passphrase}
        onClick={() =>
          run(async () => {
            if (passphrase !== again)
              throw new Error("The passphrases do not match.");
            const bytes = await exportUsers(passphrase);
            const name = `truff-users-${localDateStr()}.tsusers`;
            const saved = await saveFile(bytes, name);
            return saved ? "User file saved." : "";
          })
        }
      >
        Export users
      </Button>
      {enrolled ? (
        // The Sheet decides who is on this device; a file must not add to it.
        <p>This device follows the shared list, so it cannot import a file.</p>
      ) : (
        <label className="block">
          Import users from a file
          <input
            type="file"
            disabled={busy || !passphrase}
            className="block w-full"
            onChange={(e) => {
              const input = e.target;
              const file = input.files?.[0];
              if (!file) return;
              void run(async () => {
                const out = await importUsers(
                  new Uint8Array(await file.arrayBuffer()),
                  passphrase,
                );
                await onImported();
                input.value = "";
                return `${out.added} added, ${out.skipped} already here.`;
              });
            }}
          />
        </label>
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
