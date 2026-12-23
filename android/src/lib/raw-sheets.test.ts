import "fake-indexeddb/auto";
import ExcelJS from "exceljs";
import { beforeEach, describe, expect, it } from "vitest";
import { db } from "./localdb";
import { flatten, rawSheets } from "./raw-sheets";
import { fillWorkbook } from "./xlsx-build";

const booking = (id: string, booking_no: string) =>
  ({
    id,
    booking_no,
    customer_name: "A",
    snacks: [{ item_name: "Tea", qty: 2 }],
  }) as never;

describe("raw data tabs", () => {
  beforeEach(async () => {
    await db.turf_bookings.clear();
    await db.payments.clear();
    await db.app_settings.clear();
    await db.turf_bookings.bulkPut([
      booking("1", "TB-1"),
      booking("2", "TB-2"),
    ]);
    await db.payments.bulkPut([
      { id: "p1", parent_id: "1" },
      { id: "p2", parent_id: "2" },
    ] as never);
    await db.app_settings.put({ key: "secret", value: "x", updated_at: "" });
  });

  const read = async (sheets: Parameters<typeof rawSheets>[0]) => {
    const wb = new ExcelJS.Workbook();
    fillWorkbook(wb, await rawSheets(sheets));
    return wb;
  };

  it("holds only the exported records and their payments", async () => {
    const wb = await read([
      { name: "Bookings", rows: [{ "Booking ID": "TB-2" }] },
    ]);
    const ws = wb.getWorksheet("Raw data - Turf bookings")!;
    expect(ws.rowCount).toBe(2);
    expect(ws.getRow(2).values).toContain("item_name: Tea, qty: 2");
    expect(wb.getWorksheet("Raw data - Payments")!.rowCount).toBe(2);
  });

  it("gives reports every record and never the app settings", async () => {
    const wb = await read([{ name: "Dashboard", build: () => {} }]);
    expect(wb.getWorksheet("Raw data - Turf bookings")!.rowCount).toBe(3);
    expect(wb.worksheets.some((w) => /setting/i.test(w.name))).toBe(false);
  });

  it("never puts other customers or unmatched records in a selection", async () => {
    await db.customers.clear();
    await db.customers.bulkPut([
      { id: "c1", name: "One", phone: "1" },
      { id: "c2", name: "Two", phone: "2" },
    ] as never);
    for (const sheets of [
      [{ name: "Customers", rows: [{ ID: "c2" }] }],
      [{ name: "Name & Contact", rows: [{ Name: "Two", "Contact No": "2" }] }],
    ]) {
      const wb = await read(sheets);
      expect(wb.getWorksheet("Raw data - Customers")!.rowCount).toBe(2);
    }
    const none = await read([
      { name: "Bookings", rows: [{ "Booking ID": "TB-9" }] },
    ]);
    expect(none.worksheets).toHaveLength(0);
  });

  it("carries very long text into a second column", () => {
    const out = flatten({ note: "a".repeat(40000) });
    expect(Object.keys(out)).toEqual(["note", "note (2)"]);
  });
});
