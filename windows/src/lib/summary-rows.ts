/** Builds the "Quick summary" tab for list exports from the rows being exported. */
import type { Worksheet } from "exceljs";
import {
  drawOverview,
  SUMMARY_SHEET,
  topSix,
  type Overview,
} from "./summary-xlsx";
import type { ExportMeta, SheetRow, SheetSpec } from "./xlsx-build";

const num = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) ? v : 0;
const sum = (rows: SheetRow[], ...keys: string[]) =>
  Math.round(
    rows.reduce((s, r) => s + keys.reduce((t, k) => t + num(r[k]), 0), 0) * 100,
  ) / 100;
const distinct = (rows: SheetRow[], key: string) =>
  new Set(rows.map((r) => r[key]).filter((v) => v !== "" && v !== undefined))
    .size;
const live = (rows: SheetRow[]) =>
  rows.filter((r) => !/cancel/i.test(String(r["Status"] ?? "")));

function group(rows: SheetRow[], key: string, value: (r: SheetRow) => number) {
  const out = new Map<string, number>();
  for (const r of rows) {
    const name = String(r[key] ?? "").trim() || "Not set";
    out.set(name, (out.get(name) ?? 0) + value(r));
  }
  return topSix([...out].map(([name, v]) => ({ name, value: v })));
}

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

/** Rows added up per month (per year beyond two years), oldest first. */
function byPeriod(rows: SheetRow[], values: ((r: SheetRow) => number)[]) {
  const dated = rows.flatMap((r) => {
    const s = String(r["Date"] ?? "");
    const dmy = /^(\d{2})\/(\d{2})\/(\d{4})/.exec(s);
    const iso = /^(\d{4})-(\d{2})/.exec(s);
    const key = dmy ? `${dmy[3]}-${dmy[2]}` : iso ? `${iso[1]}-${iso[2]}` : "";
    return key ? [{ key, r }] : [];
  });
  const byYear = new Set(dated.map((d) => d.key)).size > 24;
  const out = new Map<string, number[]>();
  for (const { key, r } of dated) {
    const k = byYear ? key.slice(0, 4) : key;
    const t = out.get(k) ?? values.map(() => 0);
    out.set(
      k,
      values.map((f, i) => t[i]! + f(r)),
    );
  }
  return {
    head: byYear ? "Year" : "Month",
    rows: [...out]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => [
        byYear ? k : `${MONTHS[Number(k.slice(5)) - 1]} ${k.slice(0, 4)}`,
        ...v,
      ]),
  };
}

type Parts = Pick<Overview, "kpis" | "trend" | "split" | "trendTitle">;
const money = (label: string, value: number) =>
  ({ label, value, format: "money" }) as const;
const count = (label: string, value: number) =>
  ({ label, value, format: "count" }) as const;

function trendOf(
  rows: SheetRow[],
  names: string[],
  values: ((r: SheetRow) => number)[],
): Parts["trend"] {
  const p = byPeriod(rows, values);
  return { header: [p.head, ...names], rows: p.rows };
}

const pair = (a: string, x: number, b: string, y: number) =>
  topSix([
    { name: a, value: x },
    { name: b, value: y },
  ]);

/** Keyed by the first sheet's name. Name-and-contact lists have no entry. */
const BUILDERS: Record<string, (rows: SheetRow[]) => Parts> = {
  Bills: (all) => {
    const rows = live(all);
    return {
      kpis: [
        count("Bills", rows.length),
        money("Total", sum(rows, "Total")),
        money("Paid", sum(rows, "Paid")),
        money("Balance", sum(rows, "Balance")),
        money("Cash", sum(rows, "Paid - Cash")),
        money("Online", sum(rows, "Paid - Online")),
      ],
      trend: trendOf(
        rows,
        ["Total", "Paid"],
        [(r) => num(r["Total"]), (r) => num(r["Paid"])],
      ),
      trendTitle: "Billed and paid",
      split: {
        title: "Paid and balance",
        header: ["State", "Amount"],
        rows: pair("Paid", sum(rows, "Paid"), "Balance", sum(rows, "Balance")),
      },
    };
  },
  // One "Turf" row per booking carries the money; snack rows are skipped.
  Bookings: (all) => {
    const turf = all.filter((r) => r["Type"] === "Turf");
    const rows = live(turf);
    // Money received counts even if the booking was cancelled later.
    const cash = sum(turf, "Total collected - Cash");
    const online = sum(turf, "Total collected - Online");
    return {
      kpis: [
        count("Bookings", rows.length),
        count("Hours", sum(rows, "Hours")),
        money("Grand total", sum(rows, "Grand total")),
        money("Collected", cash + online),
        money("Cash", cash),
        money("Online", online),
      ],
      trend: trendOf(rows, ["Bookings"], [() => 1]),
      trendTitle: "Bookings over time",
      split: {
        title: "Cash and online",
        header: ["Mode", "Amount"],
        rows: pair("Cash", cash, "Online", online),
      },
    };
  },
  "Snack Sales": (all) => {
    const rows = live(all);
    return {
      kpis: [
        count("Sales", distinct(rows, "Bill No")),
        count("Items sold", sum(rows, "Qty")),
        money("Amount", sum(rows, "Amount")),
        money("Profit", sum(rows, "Profit")),
        money("Cash", sum(all, "Paid - Cash")),
        money("Online", sum(all, "Paid - Online")),
      ],
      trend: trendOf(
        rows,
        ["Amount", "Profit"],
        [(r) => num(r["Amount"]), (r) => num(r["Profit"])],
      ),
      trendTitle: "Sales and profit",
      split: {
        title: "Top items by amount",
        header: ["Item", "Amount"],
        rows: group(rows, "Item", (r) => num(r["Amount"])),
      },
    };
  },
  Items: (rows) => ({
    kpis: [
      count("Items", rows.length),
      count("Quantity", sum(rows, "Qty")),
      money("Revenue", sum(rows, "Revenue")),
      money("Profit", sum(rows, "Profit")),
    ],
    // No dates here, so the bar table lists the top items by quantity.
    trend: {
      header: ["Item", "Quantity"],
      rows: group(rows, "Item", (r) => num(r["Qty"])),
    },
    trendTitle: "Top items by quantity",
    split: {
      title: "Top items by revenue",
      header: ["Item", "Revenue"],
      rows: group(rows, "Item", (r) => num(r["Revenue"])),
    },
  }),
  Expenses: (rows) => spend("Expenses", rows),
  Investments: (rows) => spend("Investments", rows),
  Customers: (rows) => ({
    kpis: [
      count("Customers", rows.length),
      count("Visits", sum(rows, "Visits")),
      money("Due", sum(rows, "Due")),
      money("On tab", sum(rows, "On tab")),
    ],
    trend: {
      header: ["Customer", "Visits"],
      rows: group(rows, "Name", (r) => num(r["Visits"])),
    },
    trendTitle: "Most visits",
    split: {
      title: "Largest dues",
      header: ["Customer", "Due"],
      rows: group(rows, "Name", (r) => num(r["Due"])),
    },
  }),
  Teams: (rows) => {
    const players = rows.filter((r) => r["Player ID"] !== "");
    const perTeam = group(players, "Team", () => 1);
    return {
      kpis: [
        count("Teams", distinct(rows, "Team ID")),
        count("Players", players.length),
      ],
      trend: { header: ["Team", "Players"], rows: perTeam },
      trendTitle: "Players per team",
      split: {
        title: "Player share",
        header: ["Team", "Players"],
        rows: perTeam,
      },
    };
  },
};

function spend(noun: string, rows: SheetRow[]): Parts {
  return {
    kpis: [
      count("Entries", rows.length),
      money("Total", sum(rows, "Amount")),
      count("Categories", distinct(rows, "Category")),
    ],
    trend: trendOf(rows, [noun], [(r) => num(r["Amount"])]),
    trendTitle: `${noun} over time`,
    split: {
      title: `${noun} by category`,
      header: ["Category", "Amount"],
      rows: group(rows, "Category", (r) => num(r["Amount"])),
    },
  };
}

/**
 * Puts a summary tab in front of a list export. Workbooks that already bring
 * their own layout (Reports), empty ones and contact lists stay as they are.
 */
export function withSummary(
  sheets: SheetSpec[],
  meta: ExportMeta,
): SheetSpec[] {
  const first = sheets[0];
  if (!first || sheets.some((s) => "build" in s) || !("rows" in first))
    return sheets;
  const builder = BUILDERS[first.name];
  if (!builder || !first.rows.length) return sheets;
  const build = (ws: Worksheet) =>
    drawOverview(ws, {
      ...builder(first.rows),
      shopName: meta.shopName || "Business",
      label: first.title ?? first.name,
      symbol: meta.currencySymbol || "₹",
    });
  return [{ name: SUMMARY_SHEET, build }, ...sheets];
}
