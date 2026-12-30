import "fake-indexeddb/auto";
import { expect, it } from "vitest";
import { db } from "@/lib/localdb";
import { closeDay } from "@/lib/day-close";
import { activity, setActor, watchActivity } from "./activity";

it("records who closed a day and who deleted it", async () => {
  watchActivity();
  setActor("Ravi");
  await closeDay({ day: "2026-02-03", expectedInDrawer: 10, countedCash: 10 });
  await db.day_closes.clear();
  await db.day_closes.put({
    id: "a",
    day: "2026-02-04",
    expected_in_drawer: 1,
    counted_cash: 1,
    variance: 0,
    note: null,
    closed_at: "",
    created_at: "",
  });
  await db.day_closes.delete("a");
  await new Promise((r) => setTimeout(r, 50));
  const rows = await activity().toArray();
  expect(rows.every((r) => r.who === "Ravi")).toBe(true);
  expect(rows.map((r) => r.action)).toContain("closed day");
  expect(rows.map((r) => r.action)).toContain("deleted");
});
