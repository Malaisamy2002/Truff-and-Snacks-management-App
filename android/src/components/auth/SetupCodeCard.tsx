import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CONFIG } from "@/lib/auth/google";
import { toCode } from "@/lib/auth/setup";

/** Gives the Owner this device's setup code, to paste on a new device. */
export function SetupCodeCard() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("");

  const copy = async () => {
    let next: string;
    try {
      next = toCode(CONFIG);
    } catch (e) {
      setCode("");
      return setStatus((e as Error).message);
    }
    setCode(next);
    try {
      await navigator.clipboard.writeText(next);
      setStatus("Setup code copied.");
    } catch {
      setStatus("Select the code and copy it.");
    }
  };

  return (
    <div className="space-y-2 text-sm">
      <Button variant="outline" onClick={() => void copy()}>
        Copy setup code
      </Button>
      {code && (
        <Input
          readOnly
          aria-label="This device's setup code"
          value={code}
          onFocus={(e) => e.target.select()}
        />
      )}
      {status && <p role="status">{status}</p>}
    </div>
  );
}
