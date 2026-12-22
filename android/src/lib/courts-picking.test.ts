import { describe, expect, it } from "vitest";
import {
  autoPickNext,
  bookingCourtText,
  courtLabelsFor,
  courtPerformance,
  prunePicked,
  resolveCourtIds,
} from "./courts";

const booking = (
  id: string,
  court_ids: string[],
  extra: Partial<{ courts: number; start_time: string; hours: number }> = {},
) => ({
  id,
  booking_date: "2026-12-22",
  start_time: "6 PM",
  hours: 1,
  courts: court_ids.length,
  court_ids,
  status: "Confirmed",
  created_at: id,
  ...extra,
});

describe("choosing courts", () => {
  it("keeps the exact courts that were chosen", () => {
    const held = resolveCourtIds([booking("a", ["c3", "c7", "c9"])], 10);
    expect(held.get("a")).toEqual(["c3", "c7", "c9"]);
  });

  it("repairs a court held twice, replacing only the clashing one", () => {
    const rows = [booking("b", ["c1", "c5"]), booking("a", ["c1"])];
    const held = resolveCourtIds(rows, 10);
    expect(held.get("a")).toEqual(["c1"]);
    expect(held.get("b")).toEqual(["c2", "c5"]);
  });

  it("leaves an already overbooked slot as stored", () => {
    const rows = [booking("a", ["c1"]), booking("b", ["c1"])];
    expect(resolveCourtIds(rows, 1).get("b")).toEqual(["c1"]);
  });

  it("auto picks the lowest free court, one per tap", () => {
    const free = ["c2", "c4", "c10"];
    expect(autoPickNext([], free)).toEqual(["c2"]);
    expect(autoPickNext(["c10", "c2"], free)).toEqual(["c2", "c4", "c10"]);
  });

  it("drops picked courts that are no longer free", () => {
    expect(prunePicked(["c3", "c7"], ["c7", "c8"])).toEqual({
      kept: ["c7"],
      removed: ["c3"],
    });
  });
});

describe("court names and figures", () => {
  const names = ["North", "South", "East"];

  it("keeps the saved name after a rename, also when edited", () => {
    const old = { court_ids: ["c1"], court_labels: ["Pitch A"] };
    expect(bookingCourtText(old, { total_courts: 3, court_names: names })).toBe(
      "Pitch A",
    );
    expect(courtLabelsFor(["c1", "c3"], names, old)).toEqual([
      "Pitch A",
      "East",
    ]);
  });

  it("uses current names for older bookings, none on a one-court venue", () => {
    const old = { court_ids: ["c2"] };
    expect(bookingCourtText(old, { total_courts: 3, court_names: names })).toBe(
      "South",
    );
    expect(bookingCourtText(old, { total_courts: 1 })).toBe("Court 2");
    expect(bookingCourtText({ court_ids: ["c1"] }, { total_courts: 1 })).toBe(
      "",
    );
  });

  it("splits revenue so the courts add up to the turf amount", () => {
    const b = {
      ...booking("a", ["c3", "c7", "c9"], { hours: 2 }),
      turf_amount: 1000,
      rate_per_hour: 0,
    };
    const rows = courtPerformance([b], resolveCourtIds([b], 10), 10);
    const used = rows.filter((r) => r.bookings > 0);
    expect(used.map((r) => r.id)).toEqual(["c3", "c7", "c9"]);
    expect(used.map((r) => r.hours)).toEqual([2, 2, 2]);
    expect(used.map((r) => r.revenue)).toEqual([334, 333, 333]);
  });
});
