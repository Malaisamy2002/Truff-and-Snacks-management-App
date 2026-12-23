/** "Raw data" tabs: every saved field of the records behind an Excel export. */
import type { Worksheet } from "exceljs";
import { table, type DataTable } from "./localdb";
import { setPrintSetup, styleTableHeader } from "./xlsx-style";
import type { SheetRow, SheetSpec } from "./xlsx-build";

type Raw = Record<string, unknown>;

/** Every business table. app_settings (keys, passwords) and the number
 * counters are deliberately left out. */
const ALL: [DataTable, string][] = [
  ["turf_bookings", "Turf bookings"],
  ["snack_sales", "Snack sales"],
  ["bills", "Bills"],
  ["payments", "Payments"],
  ["expenses", "Expenses"],
  ["investments", "Investments"],
  ["customers", "Customers"],
  ["customer_tabs", "Customer tabs"],
  ["tab_entries", "Tab entries"],
  ["teams", "Teams"],
  ["team_players", "Team players"],
  ["snack_items", "Snack items"],
  ["snack_stock_history", "Stock history"],
  ["snack_combos", "Snack combos"],
  ["turf_rates", "Turf rates"],
  ["expense_budgets", "Budgets"],
  ["recurring_expenses", "Recurring costs"],
  ["day_closes", "Day closes"],
  ["day_close_history", "Day close log"],
  ["history_entries", "History"],
  ["calendar_events", "Calendar"],
  ["calendar_event_exceptions", "Calendar changes"],
];

type Sheets = Record<string, SheetRow[]>;
/** Is this saved record part of the export? `kept` holds the ids chosen from
 * the tables listed before it. */
type Pick = (r: Raw, sheets: Sheets, kept: Set<unknown>) => boolean;

const has = (rows: SheetRow[] | undefined, column: string, value: unknown) =>
  value !== "" &&
  value !== null &&
  !!rows?.some((row) => row[column] === value);

const childOf =
  (field: string): Pick =>
  (r, _, kept) =>
    kept.has(r[field]);

const dmy = (v: unknown) =>
  String(v ?? "")
    .slice(0, 10)
    .split("-")
    .reverse()
    .join("/");

const payments: [DataTable, Pick] = ["payments", childOf("parent_id")];

/**
 * List exports, keyed by their first sheet's name. A list export may be
 * filtered or a selection, so its raw tabs hold only the same records: a file
 * meant for one customer must never carry everybody else's.
 */
const BY_EXPORT: Record<string, [DataTable, Pick][]> = {
  Bookings: [
    [
      "turf_bookings",
      (r, s) => has(s["Bookings"], "Booking ID", r["booking_no"]),
    ],
    payments,
  ],
  "Snack Sales": [
    ["snack_sales", (r, s) => has(s["Snack Sales"], "Bill No", r["bill_no"])],
    payments,
  ],
  Items: [["snack_items", (r, s) => has(s["Items"], "Item", r["item_name"])]],
  Bills: [
    ["bills", (r, s) => has(s["Bills"], "Invoice", r["invoice_no"])],
    payments,
  ],
  Expenses: [
    [
      "expenses",
      (r, s) =>
        r["expense_no"]
          ? has(s["Expenses"], "Expense ID", r["expense_no"])
          : // Older expenses have no number: match on date and amount.
            !!s["Expenses"]?.some(
              (row) =>
                !row["Expense ID"] &&
                row["Date"] === dmy(r["spent_at"]) &&
                row["Amount"] === r["amount"],
            ),
    ],
  ],
  Investments: [
    ["investments", (r, s) => has(s["Investments"], "ID", r["id"])],
  ],
  Customers: [
    ["customers", (r, s) => has(s["Customers"], "ID", r["id"])],
    [
      "customer_tabs",
      (r, s) =>
        !!s["Customers"]?.some(
          (row) =>
            row["Name"] === r["customer_name"] &&
            row["Phone"] === (r["phone"] ?? ""),
        ),
    ],
    ["tab_entries", childOf("tab_id")],
    ["teams", (r, s) => has(s["Teams"], "ID", r["id"])],
    ["team_players", (r, s) => has(s["Players"], "ID", r["id"])],
  ],
  "Name & Contact": [
    [
      "customers",
      (r, s) =>
        !!s["Name & Contact"]?.some(
          (row) =>
            row["Name"] === r["name"] &&
            row["Contact No"] === (r["phone"] ?? ""),
        ),
    ],
  ],
  Teams: [
    ["teams", (r, s) => has(s["Teams"], "Team ID", r["id"])],
    ["team_players", (r, s) => has(s["Teams"], "Player ID", r["id"])],
  ],
  "Team Name & Contact": [
    ["teams", (r, s) => has(s["Team Name & Contact"], "Team", r["name"])],
    [
      "team_players",
      (r, s, kept) =>
        kept.has(r["team_id"]) &&
        !!s["Team Name & Contact"]?.some(
          (row) =>
            row["Player"] === r["name"] &&
            row["Contact No"] === (r["phone"] ?? ""),
        ),
    ],
  ],
};

const CELL_LIMIT = 32000;

const text = (v: unknown): string =>
  Array.isArray(v)
    ? v.map(text).join("; ")
    : v && typeof v === "object"
      ? Object.entries(v)
          .map(([k, x]) => `${k}: ${text(x)}`)
          .join(", ")
      : String(v ?? "");

/** One record as flat cells; text too long for one cell carries on. */
export function flatten(record: Raw): Raw {
  const out: Raw = {};
  for (const [k, v] of Object.entries(record)) {
    if (typeof v === "number" || typeof v === "boolean") {
      out[k] = v;
      continue;
    }
    const s = text(v);
    for (let i = 0, n = 1; i === 0 || i < s.length; i += CELL_LIMIT, n++)
      out[n === 1 ? k : `${k} (${n})`] = s.slice(i, i + CELL_LIMIT);
  }
  return out;
}

function build(records: Raw[]) {
  return (ws: Worksheet) => {
    const rows = records.map(flatten);
    const keys = [...new Set(rows.flatMap((r) => Object.keys(r)))];
    ws.addRow(keys);
    for (const r of rows) ws.addRow(keys.map((k) => r[k] ?? ""));
    keys.forEach((k, i) => {
      let width = k.length + 4;
      for (const r of rows)
        width = Math.max(width, String(r[k] ?? "").length + 2);
      const col = ws.getColumn(i + 1);
      col.width = Math.min(40, Math.max(12, width));
      col.alignment = { vertical: "top", wrapText: true };
    });
    styleTableHeader(ws, 1, keys.length);
    ws.autoFilter = {
      from: { row: 1, column: 1 },
      to: { row: 1, column: keys.length },
    };
    ws.views = [{ state: "frozen", ySplit: 1 }];
    setPrintSetup(ws, { landscape: true, headerRow: 1 });
    // Raw data is for the screen; print across pages at a readable size.
    ws.pageSetup.fitToPage = false;
  };
}

export async function rawSheets(sheets: SheetSpec[]): Promise<SheetSpec[]> {
  const first = sheets[0];
  if (!first) return [];
  const report = sheets.some((s) => "build" in s);
  const wanted: [DataTable, Pick?][] | undefined = report
    ? ALL.map(([t]) => [t])
    : BY_EXPORT[first.name];
  if (!wanted) return [];
  const exported: Sheets = {};
  for (const s of sheets) if ("rows" in s) exported[s.name] = s.rows;

  const out: SheetSpec[] = [];
  const kept = new Set<unknown>();
  for (const [name, pick] of wanted) {
    let records = (await table(name).toArray()) as Raw[];
    if (pick) {
      records = records.filter((r) => pick(r, exported, kept));
      for (const r of records) kept.add(r["id"]);
    }
    if (!records.length) continue;
    const label = ALL.find(([t]) => t === name)![1];
    out.push({ name: `Raw data - ${label}`, build: build(records) });
  }
  return out;
}
