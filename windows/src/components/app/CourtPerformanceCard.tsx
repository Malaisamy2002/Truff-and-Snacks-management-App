import { Card, CardContent } from "@/components/ui/card";
import type { CourtPerformanceRow } from "@/lib/courts";
import { money } from "@/lib/money";

/** Court-wise bookings, hours and turf revenue for the report period. */
export function CourtPerformanceCard({
  rows,
}: {
  rows: CourtPerformanceRow[];
}) {
  return (
    <Card>
      <CardContent className="space-y-2">
        <p className="text-sm font-medium">By court</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-muted-foreground">
              <tr>
                <th className="py-1 text-left font-medium">Court</th>
                {["Bookings", "Hours", "Turf revenue", "Share"].map((h) => (
                  <th key={h} className="py-1 pl-3 text-right font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="py-1.5">{r.name}</td>
                  <td className="py-1.5 pl-3 text-right">{r.bookings}</td>
                  <td className="py-1.5 pl-3 text-right">{r.hours}</td>
                  <td className="whitespace-nowrap py-1.5 pl-3 text-right">
                    {money(r.revenue)}
                  </td>
                  <td className="py-1.5 pl-3 text-right">{r.sharePct}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground">
          Turf amount before discount, split equally between a booking’s courts.
          Snacks are not included.
        </p>
      </CardContent>
    </Card>
  );
}
