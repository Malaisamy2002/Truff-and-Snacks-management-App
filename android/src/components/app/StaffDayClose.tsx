import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCloseDay } from "@/lib/day-close";

/** Blind count: Staff save what is in the till without seeing what should be. */
export function StaffDayClose({
  day,
  expectedInDrawer,
  closed,
}: {
  day: string;
  expectedInDrawer: number;
  closed: boolean;
}) {
  const close = useCloseDay();
  const [counted, setCounted] = useState("");
  const [note, setNote] = useState("");
  const value = Number(counted);
  const valid = counted.trim() !== "" && Number.isFinite(value) && value >= 0;

  return (
    <Card className="frost">
      <CardContent className="space-y-3 p-4">
        {closed ? (
          <p className="text-sm">
            Today is closed. Only the Owner can change it.
          </p>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              Count all the cash in the till and enter the total. You can save
              it only once.
            </p>
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              aria-label="Counted cash"
              placeholder="Counted cash (₹)"
              value={counted}
              onChange={(e) => setCounted(e.target.value)}
            />
            <Input
              aria-label="Note"
              placeholder="Note (optional)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <Button
              disabled={!valid || close.isPending}
              onClick={() =>
                close.mutate(
                  { day, expectedInDrawer, countedCash: value, note },
                  {
                    onSuccess: () => toast.success("Count saved"),
                    onError: (e) => toast.error(e.message),
                  },
                )
              }
            >
              Save count
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}
