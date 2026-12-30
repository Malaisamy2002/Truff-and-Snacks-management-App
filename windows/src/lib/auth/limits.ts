import { isCancelled } from "@/lib/record-state";
import { isStaff, requireOwner } from "./permissions";

/** Starting limits from the access plan. Change them here. */
export const LIMITS = {
  discountRupees: 100,
  discountShare: 0.1,
  expenseRupees: 500,
  expenseCategories: ["Raw Material", "Transport", "Maintenance", "Other"],
};

type Booking = {
  status?: string;
  discount?: number | null;
  rate_per_hour?: number | null;
  payment_mode?: string | null;
  advance_paid?: number | null;
  turf_amount?: number | null;
  snacks_total?: number | null;
};

export function checkStaffBooking(patch: Booking, current?: Booking): void {
  if (!isStaff()) return;
  const next = { ...current, ...patch };
  const discount = Number(next.discount ?? 0);
  if (discount !== Number(current?.discount ?? 0)) {
    const gross =
      Number(next.turf_amount ?? 0) + Number(next.snacks_total ?? 0);
    const max = Math.min(
      LIMITS.discountRupees,
      Math.round(gross * LIMITS.discountShare),
    );
    if (current || discount > max) requireOwner();
  }
  if (!current) return;
  const date = (patch as { booking_date?: string }).booking_date;
  if (date && date !== (current as { booking_date?: string }).booking_date)
    checkStaffDate(date);
  const hasAdvance = Number(current.advance_paid ?? 0) > 0;
  if (
    patch.rate_per_hour !== undefined &&
    Number(patch.rate_per_hour) !== Number(current.rate_per_hour)
  )
    requireOwner();
  if (!hasAdvance) return;
  if (
    patch.payment_mode !== undefined &&
    patch.payment_mode !== current.payment_mode
  )
    requireOwner();
  if (isCancelled(next) && !isCancelled(current)) requireOwner();
}

const day = (ms: number) => {
  const d = new Date(ms);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");
};

/** Staff cannot date a new sale or booking before the current business day. */
export function checkStaffDate(value: string): void {
  if (!isStaff()) return;
  const date = value.includes("T") ? day(Date.parse(value)) : value;
  if (date < day(Date.now() - 6 * 3_600_000))
    throw new Error("Only the Owner can enter a past date.");
}

export function checkStaffExpense(e: {
  amount: number;
  category: string;
  payment_mode?: string | undefined;
  spent_at?: string | undefined;
}): void {
  if (!isStaff()) return;
  // Before 6 AM the counter is still on the previous day.
  const today = [day(Date.now()), day(Date.now() - 6 * 3_600_000)];
  if (
    e.amount > LIMITS.expenseRupees ||
    !LIMITS.expenseCategories.includes(e.category) ||
    (e.payment_mode ?? "Cash") !== "Cash" ||
    (e.spent_at && !today.includes(e.spent_at.slice(0, 10)))
  )
    throw new Error(
      `Staff can add cash expenses up to ₹${LIMITS.expenseRupees} for today, in allowed categories.`,
    );
}

const OWNER_SECTIONS = new Set([
  "home.month-compare",
  "home.profit-trend",
  "home.trend-14d",
  "home.turf-utilization",
  "home.insights",
  "home.report-ready",
  "home.today-numbers",
  "money.month-summary",
  "money.budget",
  "money.recurring",
  "money.by-category",
  "money.recent",
]);
export const staffMaySee = (sectionId: string) =>
  !isStaff() || !OWNER_SECTIONS.has(sectionId);
