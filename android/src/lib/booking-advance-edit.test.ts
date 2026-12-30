// @vitest-environment jsdom
import "fake-indexeddb/auto";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { applyBookingEditWithPayment } from "./collect";
import { db } from "./localdb";
import { assertNotOverpaid } from "./ops";
import { setRole } from "./auth/permissions";
import { DEFAULT_APP_SETTINGS, writeAppSettings } from "./settings";

// 1 hour at 500 with 18% GST, 200 already paid.
const booking = {
  id: "b1",
  booking_no: "T1",
  customer_name: "Priya",
  booking_date: "2099-01-01",
  start_time: "18:00",
  end_time: "19:00",
  hours: 1,
  courts: 1,
  rate_per_hour: 500,
  turf_amount: 500,
  discount: 0,
  total_amount: 500,
  tax_amount: 90,
  advance_paid: 200,
  payment_mode: "Cash",
  status: "Confirmed",
};
const twoHours = {
  end_time: "20:00",
  hours: 2,
  turf_amount: 1000,
  total_amount: 1000,
};
const raise = (amount: number, patch: object) =>
  applyBookingEditWithPayment({
    parentId: "b1",
    entries: [{ mode: "Cash", amount }],
    parentPatch: patch as never,
  });

beforeEach(async () => {
  writeAppSettings({
    ...DEFAULT_APP_SETTINGS,
    gstEnabled: true,
    gstRate: 18,
    customTaxes: [],
  });
  await db.turf_bookings.clear();
  await db.payments.clear();
  await db.turf_bookings.add({ ...booking } as never);
});
afterEach(() => setRole(null));

describe("edit a booking and raise the advance", () => {
  it("recalculates tax and allows paying up to the new total", async () => {
    await raise(900, twoHours); // 200 + 900 = 1100 of 1180
    const saved = (await db.turf_bookings.get("b1"))!;
    expect(saved.tax_amount).toBe(180);
    expect(saved.advance_paid).toBe(1100);
  });

  it("saves nothing when the payment is more than the total", async () => {
    await expect(raise(1000, twoHours)).rejects.toThrow("exceed");
    const saved = (await db.turf_bookings.get("b1"))!;
    expect(saved).toMatchObject({ total_amount: 500, tax_amount: 90 });
    expect(await db.payments.count()).toBe(0);
  });

  it("applies the Staff limits on this path too", async () => {
    setRole("staff");
    await expect(raise(100, { discount: 400 })).rejects.toThrow("Owner");
    await expect(raise(100, { rate_per_hour: 100 })).rejects.toThrow("Owner");
  });
});

describe("lowering a paid booking", () => {
  const held = { total_amount: 1000, advance_paid: 900 };

  it("refuses a total below the money already paid", () => {
    expect(() => assertNotOverpaid(held, 500, 590)).toThrow("₹310 more");
  });

  it("allows a lower total that still covers it, and other edits", () => {
    expect(() => assertNotOverpaid(held, 800, 944)).not.toThrow();
    expect(() => assertNotOverpaid(held, 1000, 800)).not.toThrow();
  });
});
