import { describe, expect, it } from "vitest";
import { buildDailyTable, type DailyTableDay } from "./daily-table";

const soldAt = "2026-12-21T10:00:00.000Z";
const refundedAt = "2026-12-22T10:00:00.000Z";
const sale = (mode: "Cash" | "UPI") => ({
  id: "s1",
  bill_no: "S-1",
  sale_date: soldAt,
  created_at: soldAt,
  items: [],
  total: 500,
  tax_amount: 0,
  payment_mode: "Cash",
  cancelled: true,
  is_refundable: true,
  refunded_at: refundedAt,
  refund_mode: mode,
  merged_into_bill_id: null,
});
const day = (date: string, mode: "Cash" | "UPI" = "Cash") =>
  buildDailyTable({
    date,
    bookings: [],
    bills: [],
    payments: [],
    expenses: [],
    sales: [sale(mode)],
  } as unknown as DailyTableDay).cash;

describe("daily table refunds", () => {
  it("keeps the sale day and takes the refund off on the refund day", () => {
    expect(day("2026-12-21").finalTotal).toBe(500);
    const next = day("2026-12-22");
    expect(next.cashRefunds).toBe(500);
    expect(next.oldCash).toBe(500);
    expect(next.finalTotal).toBe(0);
    expect(next.steps.map((x) => x.key)).toContain("cashRefunds");
  });
  it("a UPI refund leaves cash alone", () => {
    expect(day("2026-12-22", "UPI").finalTotal).toBe(500);
  });
});
