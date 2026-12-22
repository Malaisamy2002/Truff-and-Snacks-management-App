import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { drawerCashOn, type Sources } from "./analytics";
import { updateBillStatus } from "./data";
import { changedCloses, type DayClose } from "./day-close";
import { db } from "./localdb";
import { recordPayment } from "./payments";
import { cancelInvoice } from "./merge";

const dk = (d: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(d);
const NOW = new Date();
const YDAY = new Date(Date.now() - 86_400_000);
const src = async () =>
  ({
    bills: await db.bills.toArray(),
    bookings: [],
    sales: [],
    expenses: [],
    tabEntries: [],
    payments: await db.payments.toArray(),
  }) as unknown as Sources;
const drawer = async (d: Date) => drawerCashOn(await src(), dk(d)).expected;

const seed = async (when: Date, mode = "Cash") => {
  const iso = when.toISOString();
  await db.bills.put({
    id: "b1",
    invoice_no: "I-1",
    bill_date: iso,
    status: "paid",
    amount_paid: 500,
    total: 500,
    tax_amount: 0,
    payment_mode: mode,
    items: [],
    discount: 0,
    created_at: iso,
    customer_name: "A",
  } as never);
  await db.payments.put({
    id: "p1",
    parent_type: "bill",
    parent_id: "b1",
    amount: 500,
    mode,
    received_at: iso,
    created_at: iso,
  } as never);
};
const refund = (mode: "Cash" | "UPI" = "Cash") =>
  updateBillStatus({
    id: "b1",
    status: "unpaid",
    amount_paid: 0,
    refund: { refund_mode: mode },
  });

beforeEach(async () => {
  await db.bills.clear();
  await db.payments.clear();
});

describe("refunding a bill back to unpaid", () => {
  it("keeps the earlier day and reduces the refund day", async () => {
    await seed(YDAY);
    await refund();
    expect(await drawer(YDAY)).toBe(500);
    expect(await drawer(NOW)).toBe(-500);
  });
  it("nets to zero on the same day", async () => {
    await seed(NOW);
    await refund();
    expect(await drawer(NOW)).toBe(0);
  });
  it("UPI refund leaves the cash drawer alone", async () => {
    await seed(YDAY);
    await refund("UPI");
    expect(await drawer(NOW)).toBe(0);
    expect(await drawer(YDAY)).toBe(500);
  });
  it("pressing twice refunds once", async () => {
    await seed(YDAY);
    await Promise.all([refund(), refund()]);
    expect(await drawer(NOW)).toBe(-500);
  });
  it("can be paid and refunded again, then cancelled, without losing history", async () => {
    await seed(YDAY);
    await refund();
    await recordPayment({
      parentType: "bill",
      parentId: "b1",
      entries: [{ amount: 500, mode: "Cash" }],
      parentPatch: { status: "paid" },
    });
    await refund();
    await cancelInvoice("b1");
    expect(await drawer(YDAY)).toBe(500);
    // today: two refunds out, one new receipt in
    expect(await drawer(NOW)).toBe(-500);
    expect((await db.bills.get("b1"))?.refund_history).toHaveLength(2);
  });
});

describe("earlier closed days", () => {
  const close = (day: string, expectedInDrawer: number) =>
    ({ id: day, day, expectedInDrawer }) as DayClose;
  it("flags only recent past days that no longer match", () => {
    const out = changedCloses(
      [
        close("2026-12-22", 500),
        close("2026-12-21", 300),
        close("2026-12-23", 1),
        close("2026-01-01", 1),
      ],
      (d) => (d === "2026-12-22" ? 0 : 300),
      "2026-12-23",
    );
    expect(out.map((x) => [x.close.day, x.now])).toEqual([["2026-12-22", 0]]);
  });
});
