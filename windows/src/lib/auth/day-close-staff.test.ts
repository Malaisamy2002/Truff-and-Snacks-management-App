import "fake-indexeddb/auto";
import { afterEach, expect, it } from "vitest";
import { closeDay } from "@/lib/day-close";
import { setRole } from "./permissions";

afterEach(() => setRole(null));

it("lets Staff close a day once only", async () => {
  setRole("staff");
  const input = { day: "2026-01-02", expectedInDrawer: 500, countedCash: 450 };
  await expect(closeDay(input)).resolves.toMatchObject({ variance: -50 });
  await expect(closeDay({ ...input, countedCash: 500 })).rejects.toThrow(
    "Owner",
  );
  setRole("owner");
  await expect(closeDay({ ...input, countedCash: 500 })).resolves.toBeTruthy();
});
