import Dexie, { type Transaction } from "dexie";
import { db } from "@/lib/localdb";
import { pinApproved } from "./permissions";
import { nameOf } from "./user-crypto";

export type Activity = {
  id: string;
  at: string;
  who: string;
  action: "added" | "changed" | "deleted" | "closed day";
  table: string;
  detail: string;
};

let who: string | null = null;
export const setActor = (name: string | null) => {
  who = name;
};
export const activity = () => db.table<Activity, string>("activity_log");

const WATCHED = [
  "turf_bookings",
  "snack_sales",
  "bills",
  "expenses",
  "payments",
  "day_closes",
  "snack_items",
  "turf_rates",
  "snack_combos",
  "customers",
];
/** New rows worth a line of their own. */
const CREATED = [
  "turf_bookings",
  "snack_sales",
  "bills",
  "expenses",
  "snack_items",
];
/** Stored field name, and the word the log shows for it. */
const SHOWN: Record<string, string> = {
  status: "status",
  cancelled: "cancelled",
  amount: "amount",
  total: "total",
  total_amount: "total",
  discount: "discount",
  payment_mode: "payment",
  amount_paid: "paid",
  advance_paid: "advance",
  booking_date: "date",
  start_time: "start",
  end_time: "end",
  sale_date: "date",
  bill_date: "date",
  spent_at: "date",
  stock_quantity: "stock",
  unit_price: "price",
  cost_price: "cost",
  price: "price",
  rate_per_hour: "hourly rate",
  rate_30: "30 min rate",
  rate_60: "1 hour rate",
  is_active: "active",
  counted_cash: "counted cash",
  is_refundable: "refund owed",
  refunded_at: "refunded on",
  refund_amount: "refund amount",
  refund_mode: "refund by",
};
export const TABLE_NAMES: Record<string, string> = {
  turf_bookings: "booking",
  snack_sales: "snack sale",
  bills: "bill",
  expenses: "expense",
  payments: "payment",
  day_closes: "",
  snack_items: "snack item",
  turf_rates: "turf rate",
  snack_combos: "combo",
  customers: "customer",
  auth_users: "user",
};

type Row = Record<string, unknown>;
const show = (v: unknown) => {
  if (typeof v === "boolean") return v ? "yes" : "no";
  if (typeof v === "string" && /^\d{4}-\d\d-\d\dT/.test(v))
    return new Date(v).toLocaleDateString("en-IN");
  return String(v ?? "-");
};
const label = (r: Row) =>
  String(
    r["booking_no"] ??
      r["bill_no"] ??
      r["invoice_no"] ??
      r["expense_no"] ??
      r["item_name"] ??
      r["name"] ??
      r["slot_name"] ??
      r["day"] ??
      "",
  );
/** Number or name, plus the money involved. */
const summary = (r: Row) => {
  const money =
    r["total"] ?? r["total_amount"] ?? r["amount"] ?? r["unit_price"];
  return [label(r), typeof money === "number" ? `₹${money}` : ""]
    .filter(Boolean)
    .join(" ");
};

/** One entry per table and action in each save, written only if the save succeeds. */
const pending = new WeakMap<
  Transaction,
  Map<string, Activity & { n: number }>
>();

function record(
  trans: Transaction,
  table: string,
  action: Activity["action"],
  detail: string,
) {
  if (!who) return;
  if (pinApproved()) detail = `${detail} (approved by Owner PIN)`;
  let group = pending.get(trans);
  if (!group) {
    const entries = new Map<string, Activity & { n: number }>();
    pending.set(trans, (group = entries));
    trans.on("complete", () => {
      // A sale moves stock; the sale's own line already says so.
      if ([...entries.keys()].some((k) => k.startsWith("snack_sales:")))
        entries.delete("snack_items:changed");
      const rows = [...entries.values()].map(({ n, ...e }) => ({
        ...e,
        detail: n > 1 ? `${e.detail} (+${n - 1} more)` : e.detail,
      }));
      void Dexie.ignoreTransaction(() => activity().bulkAdd(rows));
    });
  }
  const key = `${table}:${action}`;
  const found = group.get(key);
  if (found) found.n += 1;
  else
    group.set(key, {
      id: crypto.randomUUID(),
      at: new Date().toISOString(),
      who,
      action,
      table,
      detail,
      n: 1,
    });
}

let watching = false;
export function watchActivity(): void {
  if (watching) return;
  watching = true;
  for (const name of WATCHED) {
    const table = db.table<Row, string>(name);
    table.hook("deleting", (_key, row, trans) => {
      if (row) record(trans, name, "deleted", summary(row));
    });
    table.hook("updating", (mods, _key, row, trans) => {
      const changes = Object.entries(SHOWN)
        .filter(([k]) => k in mods)
        .map(([k, word]) => {
          const next = (mods as Row)[k];
          // A flag that was never set reads as "no", not as blank.
          const prev = row[k] ?? (typeof next === "boolean" ? false : null);
          return show(prev) === show(next)
            ? ""
            : `${word} ${show(prev)} → ${show(next)}`;
        })
        .filter(Boolean);
      if (changes.length)
        record(
          trans,
          name,
          "changed",
          `${label(row)} ${changes.join(", ")}`.trim(),
        );
    });
  }
  for (const name of CREATED)
    db.table<Row, string>(name).hook("creating", (_key, row, trans) => {
      record(trans, name, "added", summary(row));
    });
  db.table<Row, string>("day_closes").hook("creating", (_key, row, trans) => {
    record(trans, "day_closes", "closed day", label(row));
  });
  // Account changes. Password and PIN hashes are never written to the log.
  const people = db.table<Row, string>("auth_users");
  people.hook("creating", (_key, row, trans) => {
    record(trans, "auth_users", "added", nameOf(row));
  });
  people.hook("updating", (mods, _key, row, trans) => {
    const m = mods as Row;
    const notes: string[] = [];
    if ("active" in m && m["active"] !== row["active"])
      notes.push(m["active"] ? "enabled" : "disabled");
    if (m["password_hash"] === null && row["password_hash"])
      notes.push("password reset");
    if ("pin_hash" in m && m["pin_hash"] !== row["pin_hash"])
      notes.push("approval PIN set");
    if (notes.length)
      record(
        trans,
        "auth_users",
        "changed",
        `${nameOf(row)}: ${notes.join(", ")}`,
      );
  });
}
