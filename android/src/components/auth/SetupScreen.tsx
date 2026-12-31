import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { fromCode, saveSetup, type Setup } from "@/lib/auth/setup";

const FIELDS = [
  ["clientId", "Google client ID"],
  ["ownerEmail", "Main Owner email"],
  ["scriptUrl", "Script address"],
] as const;

export function SetupScreen({
  hasUsers,
  onDone,
}: {
  hasUsers: boolean;
  onDone: () => void;
}) {
  const [s, setS] = useState<Setup>({
    clientId: "",
    ownerEmail: "",
    scriptUrl: "",
  });
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const paste = (code: string) => {
    try {
      setS(fromCode(code));
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  };
  const save = () =>
    saveSetup(s, password).then(onDone, (e: Error) => setError(e.message));

  return (
    <>
      <h2 className="text-xl font-semibold">Connect this device</h2>
      <Input
        aria-label="Setup code"
        placeholder="Paste setup code"
        onChange={(e) => paste(e.target.value)}
      />
      {FIELDS.map(([key, label]) => (
        <Input
          key={key}
          aria-label={label}
          placeholder={label}
          value={s[key]}
          onChange={(e) => setS({ ...s, [key]: e.target.value })}
        />
      ))}
      {hasUsers && (
        <Input
          type="password"
          aria-label="Owner password"
          placeholder="Owner password on this device"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      )}
      {s.ownerEmail && (
        <p>
          Check the main Owner: <b>{s.ownerEmail}</b>
        </p>
      )}
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
      <Button onClick={() => void save()}>Save</Button>
    </>
  );
}
