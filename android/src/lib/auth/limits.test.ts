import { afterEach, describe, expect, it } from "vitest";
import {
  checkStaffDate,
  checkStaffBooking,
  checkStaffExpense,
  staffMaySee,
} from "./limits";
import { setRole } from "./permissions";

afterEach(() => setRole(null));
const booking = { turf_amount: 800, rate_per_hour: 800, advance_paid: 200 };

describe("staff limits", () => {
  it("caps discount and protects a paid booking", () => {
    setRole("staff");
    expect(() => checkStaffBooking({ ...booking, discount: 80 })).not.toThrow();
    expect(() => checkStaffBooking({ ...booking, discount: 81 })).toThrow();
    expect(() => checkStaffBooking({ status: "Cancelled" }, booking)).toThrow();
    expect(() => checkStaffBooking({ rate_per_hour: 500 }, booking)).toThrow();
    expect(() =>
      checkStaffBooking({ status: "Arrived" }, booking),
    ).not.toThrow();
  });

  it("limits expenses and hides money sections", () => {
    setRole("staff");
    const ok = { amount: 500, category: "Other" };
    expect(() => checkStaffExpense(ok)).not.toThrow();
    expect(() => checkStaffExpense({ ...ok, amount: 501 })).toThrow();
    expect(() => checkStaffExpense({ ...ok, category: "Rent" })).toThrow();
    expect(staffMaySee("home.month-compare")).toBe(false);
    expect(staffMaySee("home.collect-now")).toBe(true);
  });

  it("blocks past dates for Staff only", () => {
    setRole("staff");
    expect(() => checkStaffDate("2020-01-01")).toThrow("past date");
    expect(() => checkStaffDate("2099-01-01")).not.toThrow();
    expect(() => checkStaffDate(new Date().toISOString())).not.toThrow();
    setRole("owner");
    expect(() => checkStaffDate("2020-01-01")).not.toThrow();
  });

  it("does not limit the Owner", () => {
    setRole("owner");
    expect(() =>
      checkStaffBooking({ ...booking, discount: 800 }),
    ).not.toThrow();
    expect(staffMaySee("home.month-compare")).toBe(true);
  });
});
