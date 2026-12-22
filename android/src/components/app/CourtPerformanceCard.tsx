import { Card, CardContent } from "@/components/ui/card";
import type { CourtPerformanceRow } from "@/lib/courts";
import { money } from "@/lib/money";

/** Court-wise bookings, hours and turf revenue for the report period. */
export function CourtPerformanceCard({
  rows,
}: {
  rows: CourtPerformanceRow[];
}) {
  const used = rows.filter((r) => r.bookings > 0);
  const idle = rows.filter((r) => r.bookings === 0).map((r) => r.name);
  const byHours = [...used].sort((a, b) => b.hours - a.hours);
  const stats = [
    ["Courts used", `${used.length} of ${rows.length}`],
    ["Court-hours", String(rows.reduce((s, r) => s + r.hours, 0))],
    ["Busiest", byHours[0]?.name ?? "—"],
    ["Least used", byHours.at(-1)?.name ?? "—"],
  ];
  const charts = [
    { title: "Hours by court", key: "hours", show: String },
    { title: "Turf revenue by court", key: "revenue", show: money },
  ] as const;
  return (
    <Card>
      <CardContent className="space-y-2">
        <p className="text-sm font-medium">By court</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-md border p-2">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="truncate font-semibold">{value}</p>
            </div>
          ))}
        </div>
        {idle.length > 0 && (
          <p className="text-xs text-muted-foreground">
            No bookings: {idle.join(", ")}
          </p>
        )}
        {charts.map(({ title, key, show }) => {
          const max = Math.max(1, ...rows.map((r) => r[key]));
          return (
            <div key={key} className="space-y-1">
              <p className="text-xs font-medium">{title}</p>
              {rows.map((r) => (
                <div key={r.id} className="flex items-center gap-2 text-xs">
                  <span className="w-20 shrink-0 truncate">{r.name}</span>
                  <div className="h-2 flex-1 rounded bg-muted">
                    <div
                      className="h-2 rounded bg-primary"
                      style={{ width: `${(r[key] / max) * 100}%` }}
                    />
                  </div>
                  <span className="w-20 shrink-0 text-right">
                    {show(r[key])}
                  </span>
                </div>
              ))}
            </div>
          );
        })}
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
