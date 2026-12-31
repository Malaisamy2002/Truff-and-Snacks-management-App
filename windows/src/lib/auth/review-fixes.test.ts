import "fake-indexeddb/auto";
import { beforeAll, describe, expect, it, vi } from "vitest";

const fetchMock = vi.fn();
vi.mock("@tauri-apps/plugin-http", () => ({
  fetch: (...args: unknown[]) => fetchMock(...args),
}));

import { db, type BillRow, type SnackItemRow } from "@/lib/localdb";
import { taxForEdit, type TurfBooking } from "@/lib/ops";
import { keptTurfAmount } from "@/lib/courts";
import { activity, setActor, watchActivity } from "./activity";
import { CONFIG, googleSignIn } from "./google";
import { ownerOnly, setApprover, setRole } from "./permissions";

const settle = () => new Promise((r) => setTimeout(r, 50));
const lines = async () =>
  (await activity().toArray()).map((e) => `${e.action} ${e.detail}`);

describe("activity log", () => {
  beforeAll(() => {
    watchActivity();
    setActor("Ravi");
  });

  it("records price and stock changes, and names a deleted bill", async () => {
    await db.snack_items.put({
      id: "s",
      item_name: "Water",
      unit_price: 20,
      stock_quantity: 24,
    } as SnackItemRow);
    await db.snack_items.update("s", { unit_price: 15, stock_quantity: 5 });
    await db.bills.add({ id: "b", invoice_no: "INV-7", total: 900 } as BillRow);
    await db.bills.delete("b");
    await settle();
    const log = await lines();
    expect(log).toContain("changed Water stock 24 → 5, price 20 → 15");
    expect(log).toContain("deleted INV-7 ₹900");
  });

  it("marks what Staff did with the Owner PIN", async () => {
    await db.bills.add({ id: "c", invoice_no: "INV-8", total: 50 } as BillRow);
    setRole("staff");
    setApprover(async () => true);
    await ownerOnly(async () => db.bills.delete("c"))();
    setRole(null);
    setApprover(null);
    await settle();
    expect(await lines()).toContain(
      "deleted INV-8 ₹50 (approved by Owner PIN)",
    );
  });
});

it("keeps a booking's tax until its amount changes", () => {
  const booking = {
    turf_amount: 2000,
    hours: 2,
    rate_per_hour: 1000,
    courts: 1,
    discount: 0,
    total_amount: 2000,
    tax_amount: 360,
  } as TurfBooking;
  expect(taxForEdit(booking, { ...booking, notes: "bibs" })).toBeNull();
  expect(taxForEdit(booking, { ...booking, discount: 500 })).not.toBeNull();
});

it("keeps a booked price until the rate, duration or courts change", () => {
  const booked = {
    slot_name: "Evening",
    hours: 2,
    courts: 1,
    turf_amount: 2000,
  };
  const same = { slot_name: "Evening", hours: 2, courts: 1 };
  expect(keptTurfAmount(booked, same)).toBe(2000);
  expect(keptTurfAmount(booked, { ...same, hours: 1 })).toBeNull();
  expect(keptTurfAmount(booked, { ...same, courts: 2 })).toBeNull();
  expect(keptTurfAmount(booked, { ...same, slot_name: "Night" })).toBeNull();
  expect(keptTurfAmount(undefined, same)).toBeNull();
});

it.each(["expired_token", "invalid_grant"])(
  "calls %s an expired code, not a refusal",
  async (error) => {
    Object.assign(CONFIG, { clientId: "c", scriptUrl: "u" });
    fetchMock
      .mockResolvedValueOnce({
        json: async () => ({
          device_code: "d",
          interval: "0.001",
          expires_in: "60",
        }),
      })
      .mockResolvedValueOnce({ json: async () => ({ pending: error }) });
    await expect(
      googleSignIn(vi.fn(), new AbortController().signal),
    ).rejects.toThrow("The code expired");
  },
);
