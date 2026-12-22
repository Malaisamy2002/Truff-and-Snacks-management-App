import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  bookingsBlockingCount,
  keepCourtNames,
  keptRemovedCourts,
  resolveCourtIds,
} from "./courts";
import { db } from "./localdb";
import { backfillCourtIds } from "./ops";
import { DEFAULT_PRINT_SETTINGS } from "./print";
import { buildPremiumReceiptPdf } from "./receipt-premium";

const drawn: string[] = [];
vi.mock("jspdf", async (importOriginal) => {
  const actual = await importOriginal<typeof import("jspdf")>();
  function Spy(...args: ConstructorParameters<typeof actual.jsPDF>) {
    const pdf = new actual.jsPDF(...args);
    const text = pdf.text.bind(pdf);
    pdf.text = ((t: string, ...rest: [number, number]) => {
      drawn.push(String(t));
      return text(t, ...rest);
    }) as typeof pdf.text;
    return pdf;
  }
  return { ...actual, jsPDF: Spy };
});

const row = (extra: Record<string, unknown> = {}) =>
  ({
    id: "a",
    booking_no: "a",
    booking_date: "2026-03-10",
    start_time: "6 PM",
    end_time: null,
    hours: 1,
    courts: 3,
    court_ids: ["c3", "c7", "c9"],
    court_labels: ["Court 3", "Court 7", "Court 9"],
    status: "Confirmed",
    created_at: "2026-03-01T00:00:00Z",
    ...extra,
  }) as never;

describe("lowering the court count", () => {
  beforeEach(async () => {
    await db.turf_bookings.clear();
  });

  it("keeps courts and names through 10 -> 5 -> 10", async () => {
    await db.turf_bookings.add(row());
    for (const total of [5, 10]) await backfillCourtIds(total);
    const saved = await db.turf_bookings.get("a");
    expect(saved?.court_ids).toEqual(["c3", "c7", "c9"]);
    expect(saved?.court_labels).toEqual(["Court 3", "Court 7", "Court 9"]);
  });

  it("keeps courts even when the venue drops to 1", () => {
    expect(resolveCourtIds([row()], 1).get("a")).toEqual(["c3", "c7", "c9"]);
  });

  it("blocks only for unfinished bookings", () => {
    const before = new Date(2026, 2, 10, 12);
    const after = new Date(2026, 2, 11, 12);
    expect(bookingsBlockingCount([row()], 10, 5, before)).toEqual({
      count: 1,
      minTotal: 9,
    });
    expect(bookingsBlockingCount([row()], 10, 9, before).count).toBe(0);
    expect(bookingsBlockingCount([row()], 10, 5, after).count).toBe(0);
  });

  it("lets an edit keep removed courts only inside its booked time", () => {
    const ids = ["c3", "c7", "c9"];
    const keep = (start: number, mins: number) =>
      keptRemovedCourts(row(), ids, new Map(), 5, "2026-03-10", start, mins);
    expect(keep(18 * 60, 60)).toEqual(["c7", "c9"]);
    expect(keep(18 * 60, 120)).toEqual([]);
  });

  it("keeps the names of removed courts", () => {
    expect(keepCourtNames(1, ["A", "B", "C"])).toEqual(["A", "B", "C"]);
  });
});

describe("small roll bill", () => {
  it.each(["58mm", "50mm"] as const)(
    "prints courts and whole rows on %s",
    (paper) => {
      drawn.length = 0;
      buildPremiumReceiptPdf(
        {
          kind: "Bill",
          docNo: "B-1",
          dateText: "10-03-2026",
          customer: "Ravi",
          phone: "",
          email: "",
          lines: [
            {
              label: "Turf",
              sub: "Court 3, Court 7, Court 9",
              qty: 1,
              amount: 4900,
            },
          ],
          totals: [
            { label: "Split payment", value: "Cash Rs 1,000 + UPI Rs 100" },
          ],
          fileName: "x",
        },
        {
          ...DEFAULT_PRINT_SETTINGS,
          templateStyle: "premium",
          paper,
          upiId: "",
        },
      );
      const all = drawn.join(" ").replace(/\s+/g, " ");
      expect(all).toContain("Court 3, Court 7, Court 9");
      expect(all).toContain("Cash Rs 1,000 + UPI Rs 100");
    },
  );
});
