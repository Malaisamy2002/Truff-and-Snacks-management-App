/**
 * Court math — the ONE place that knows how many courts a booking uses, how
 * many are free at a given minute, what a multi-court booking costs, and how
 * many court-hours a booking occupies.
 *
 * Before this module the same rules were re-implemented in TurfTab
 * (occupancy, free counts, price × courts), biz.ts (legacy turf amount),
 * receipt.ts (legacy turf amount), the Excel export and TurfUtilizationCard,
 * and the copies had drifted apart. Everything here is pure (no React, no
 * storage) so it can be unit-tested directly.
 *
 * MODEL: a venue has `totalCourts` NAMED courts (c1…cN, see "NAMED COURTS"
 * below). A booking takes `courts` of them — recorded as `court_ids` — for
 * [start, start + hours). A slot is full once the courts in use reach
 * `totalCourts`; the count (`courts`) drives money and utilisation, the ids
 * drive occupancy and audit. `court_labels` keeps the names as booked.
 */
import { isCancelled, isLive } from "./bill-state";
import { businessMinutes, parseMinutes } from "@/lib/time-slot-utils";
import { rupees } from "@/lib/money";

/** Minimal booking shape the court helpers read (avoids importing TurfBooking). */
export type CourtBooking = {
  id?: string;
  booking_date: string;
  start_time: string | null;
  end_time?: string | null;
  hours: number;
  courts?: number | null;
  status?: string | null;
};

/** Whole number of courts a booking uses; missing / junk counts as 1. */
export const bookingCourts = (b: { courts?: number | null }): number =>
  Math.max(1, Math.round(Number(b.courts ?? 1)) || 1);

/** Clamp a requested court count to what the venue actually has. */
export const clampToVenue = (courts: number, totalCourts: number): number =>
  Math.max(
    1,
    Math.min(
      Math.max(1, Math.round(Number(totalCourts)) || 1),
      Math.round(Number(courts)) || 1,
    ),
  );

/** Date string one calendar day earlier (local time — never via toISOString). */
const prevDayKey = (date: string): string | null => {
  const d = new Date(`${date}T00:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  d.setDate(d.getDate() - 1);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
};

/** Next calendar date in local time, without UTC/ISO date conversion. */
const nextDayKey = (date: string): string | null => {
  const d = new Date(`${date}T00:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  d.setDate(d.getDate() + 1);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
};

/** Minutes a booking runs, from its stored hours (never below 1). */
export const bookingSpanMinutes = (b: { hours: number }): number =>
  Math.max(1, Math.round((Number(b.hours) || 1) * 60));

/**
 * minute-of-day -> courts in use, for every non-cancelled booking that touches
 * `date`. A late-night booking that runs past midnight spills into the next
 * calendar day, so the PREVIOUS day's bookings are read too.
 * `excludeId` keeps a booking that is being edited from blocking itself.
 */
export function buildOccupancy(
  bookings: readonly CourtBooking[],
  date: string,
  excludeId?: string | null,
): Map<number, number> {
  const occupied = new Map<number, number>();
  const yesterday = prevDayKey(date);
  const tomorrow = nextDayKey(date);
  for (const b of bookings) {
    if (isCancelled(b)) continue;
    if (excludeId && b.id === excludeId) continue;
    const sameDay = b.booking_date === date;
    const dayBefore = yesterday !== null && b.booking_date === yesterday;
    const dayAfter = tomorrow !== null && b.booking_date === tomorrow;
    if (!sameDay && !dayBefore && !dayAfter) continue;
    const start = parseMinutes(b.start_time);
    if (start === null) continue;
    const span = bookingSpanMinutes(b);
    const n = bookingCourts(b); // read per booking — no shared mutable state
    for (let m = start; m < start + span; m++) {
      if (sameDay) occupied.set(m, (occupied.get(m) ?? 0) + n);
      if (dayBefore && m >= 1440)
        occupied.set(m - 1440, (occupied.get(m - 1440) ?? 0) + n);
      if (dayAfter && m < 1440)
        occupied.set(m + 1440, (occupied.get(m + 1440) ?? 0) + n);
    }
  }
  return occupied;
}

/** Courts still free for the WHOLE window [start, start + minutes). */
export function freeCourtsFor(
  occupied: ReadonlyMap<number, number>,
  totalCourts: number,
  start: number,
  minutes: number,
): number {
  let free = totalCourts;
  for (let k = 0; k < minutes; k++) {
    free = Math.min(free, totalCourts - (occupied.get(start + k) ?? 0));
  }
  return Math.max(0, free);
}

/** Does a booking of `courts` courts fit in [start, start + minutes)? */
export const windowFits = (
  occupied: ReadonlyMap<number, number>,
  totalCourts: number,
  start: number,
  minutes: number,
  courts: number,
): boolean => freeCourtsFor(occupied, totalCourts, start, minutes) >= courts;

/**
 * Validate a whole selection (sorted slot start-minutes on one `interval`
 * grid) before saving. The UI greys out taken slots, but a slot picked with
 * 1 court can become invalid when the court stepper is raised afterwards —
 * this is the save-time guard that catches it.
 */
export function selectionFits(
  occupied: ReadonlyMap<number, number>,
  totalCourts: number,
  slotStarts: readonly number[],
  interval: number,
  courts: number,
): boolean {
  return slotStarts.every((s) =>
    windowFits(occupied, totalCourts, s, interval, courts),
  );
}

/**
 * Turf price for `courts` courts, given the price of ONE court for the chosen
 * duration (priceForDuration from ops.ts). Takes the number, not the rate row,
 * so this module never imports ops.ts — ops -> biz -> courts must not cycle.
 */
export const turfPrice = (pricePerCourt: number, courts: number): number =>
  rupees(pricePerCourt * Math.max(1, courts));

/**
 * The turf gross of a stored booking. `turf_amount` wins when present; a
 * zero is the legacy "field was absent" sentinel, so it is rebuilt from
 * hours × rate × courts. Used by the bill maths, the receipt AND the export
 * so all three always agree (the export used `??` and disagreed for legacy
 * rows).
 */
export function storedTurfAmount(b: {
  turf_amount?: number | null;
  hours?: number | null;
  rate_per_hour?: number | null;
  courts?: number | null;
}): number {
  const stored = Number(b.turf_amount) || 0;
  if (stored > 0) return stored;
  return rupees((b.hours ?? 0) * (b.rate_per_hour ?? 0) * bookingCourts(b));
}

/**
 * The price an edit must keep: what was booked, while the slot rate, duration
 * and number of courts are unchanged. Null means price it at today's rate.
 */
export function keptTurfAmount(
  booked:
    | (Parameters<typeof storedTurfAmount>[0] & { slot_name?: string | null })
    | undefined,
  now: { slot_name: string; hours: number; courts: number },
): number | null {
  if (
    !booked ||
    booked.slot_name !== now.slot_name ||
    booked.hours !== now.hours ||
    bookingCourts(booked) !== now.courts
  )
    return null;
  return storedTurfAmount(booked);
}

/** Effective per-court hourly rate to store on a booking (0 when no hours). */
export const effectiveRatePerHour = (
  turfAmount: number,
  hours: number,
  courts: number,
): number =>
  hours > 0
    ? Math.round((turfAmount / hours / Math.max(1, courts)) * 100) / 100
    : 0;

/**
 * Court-hours a booking occupies, in BUSINESS-DAY minutes (6 AM = 360 …
 * 12 AM = 1440 … 6 AM next morning = 1800), so a night that runs past
 * midnight stays on one business date. Returns `{ dayOffset, from, to, n }`
 * segments the utilisation grid buckets.
 */
export function courtHourSegments(b: CourtBooking) {
  const clockStart = parseMinutes(b.start_time);
  let end = parseMinutes(b.end_time ?? null);
  if (clockStart === null || end === null) return [];
  // Business-day minutes (360 … 1800): 12–6 AM is 1440–1800 of booking_date.
  const start = businessMinutes(clockStart);
  while (end <= start) end += 1440;
  const n = bookingCourts(b);
  const segs = [{ dayOffset: 0, from: start, to: Math.min(end, 1800), n }];
  // A booking that runs past the 6 AM cut-off continues on the next business day.
  if (end > 1800) segs.push({ dayOffset: 1, from: 360, to: end - 1440, n });
  return segs;
}

/** Percent of a window's capacity that was used (0–100, 1 dp). */
export const utilisationPct = (
  courtHours: number,
  windowHours: number,
  totalCourts: number,
): number => {
  const cap = windowHours * Math.max(1, totalCourts);
  if (cap <= 0) return 0;
  return Math.min(100, Math.round((courtHours / cap) * 1000) / 10);
};

/* ------------------------------------------------------------------------ *
 * NAMED COURTS
 *
 * A venue's courts are c1…cN (stable ids by position); Settings only edits
 * their display names. A booking stores the ids it holds in `court_ids`, and
 * staff tap the exact courts on the booking screen ("Auto pick" takes the
 * lowest free ids).
 * Rows saved before named courts have no `court_ids`; `resolveCourtIds`
 * gives them a deterministic assignment so every read agrees.
 * ------------------------------------------------------------------------ */

/** Court ids for a venue with `total` courts: ["c1", "c2", …]. */
export const courtIdsFor = (total: number): string[] =>
  Array.from(
    { length: Math.max(1, Math.round(Number(total)) || 1) },
    (_, i) => `c${i + 1}`,
  );

/** Display names padded/trimmed to `total` entries ("Court 1" when unnamed). */
export const courtNamesFor = (
  total: number,
  names?: readonly (string | null | undefined)[] | null,
): string[] =>
  courtIdsFor(total).map((_, i) => {
    const n = (names?.[i] ?? "").toString().trim();
    return n || `Court ${i + 1}`;
  });

/** Display name for one court id ("c2" -> "Court 2" / the renamed value). */
export const courtLabel = (
  id: string,
  names?: readonly (string | null | undefined)[] | null,
): string => {
  const idx = Number(id.slice(1)) - 1;
  const n = Number.isInteger(idx) && idx >= 0 ? names?.[idx] : null;
  return (n ?? "").toString().trim() || `Court ${idx + 1}`;
};

/** "Court 1, Court 2" for a booking (empty string when it has no courts yet). */
export const courtsLabel = (
  ids: readonly string[] | null | undefined,
  names?: readonly (string | null | undefined)[] | null,
): string => (ids ?? []).map((id) => courtLabel(id, names)).join(", ");

const dayNumber = (date: string): number | null => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m) return null;
  return Math.round(Date.UTC(+m[1]!, +m[2]! - 1, +m[3]!) / 86_400_000);
};

/** [startAbs, endAbs) in minutes since the epoch day 0, or null when unusable. */
export const absInterval = (b: CourtBooking): [number, number] | null => {
  const day = dayNumber(b.booking_date);
  const start = parseMinutes(b.start_time);
  if (day === null || start === null) return null;
  // Business day: a start before 6 AM is the early morning AFTER booking_date's
  // night (2 AM on date D is D + 26 h), so it sits at 1440 + start.
  const s = day * 1440 + businessMinutes(start);
  return [s, s + bookingSpanMinutes(b)];
};

type WithCourtIds = CourtBooking & {
  court_ids?: readonly string[] | null;
  created_at?: string | null;
};

/** Stored ids that are usable: distinct, inside the venue, enough of them. */
const validStored = (b: WithCourtIds): string[] | null => {
  // A court above today's count is still the court that was booked: lowering
  // the venue's count must never move a saved booking.
  const ids = [...new Set(b.court_ids ?? [])].filter((id) =>
    /^c[1-9]\d*$/.test(id),
  );
  return ids.length >= bookingCourts(b) ? ids.slice(0, bookingCourts(b)) : null;
};

/**
 * booking id -> the court ids it holds. Bookings are read in (date, start,
 * created_at, id) order. A stored `court_ids` wins unless an earlier booking
 * already holds one of those courts at the same time; only the clashing court
 * is then replaced. Bookings with no usable ids (legacy rows, or a court that
 * no longer exists) are assigned around what is held. Deterministic, so every
 * screen and export agrees. Cancelled bookings hold nothing and are omitted.
 * When nothing is free (the data was already overbooked) the stored ids, or
 * the lowest ids, are used rather than throwing.
 */
export function resolveCourtIds(
  bookings: readonly WithCourtIds[],
  totalCourts: number,
): Map<string, string[]> {
  const all = courtIdsFor(totalCourts);
  const out = new Map<string, string[]>();
  // Busy times are filed by court and day, so a clash check only looks at the
  // days a booking touches instead of every earlier booking.
  const busy = new Map<string, [number, number][]>();
  const dayKeys = (c: string, [s, e]: [number, number]) => {
    const keys: string[] = [];
    for (let d = Math.floor(s / 1440); d <= Math.floor(e / 1440); d++)
      keys.push(`${c}:${d}`);
    return keys;
  };
  const clash = (c: string, iv: [number, number]) =>
    dayKeys(c, iv).some((k) =>
      busy.get(k)?.some(([s, e]) => iv[0] < e && s < iv[1]),
    );
  const hold = (b: WithCourtIds, ids: string[]) => {
    out.set(b.id!, ids);
    const iv = absInterval(b);
    if (!iv) return;
    for (const c of ids)
      for (const k of dayKeys(c, iv)) {
        const list = busy.get(k);
        if (list) list.push(iv);
        else busy.set(k, [iv]);
      }
  };

  const live = bookings
    .filter((b) => isLive(b) && b.id)
    .sort(
      (a, b) =>
        (absInterval(a)?.[0] ?? 0) - (absInterval(b)?.[0] ?? 0) ||
        (a.created_at ?? "").localeCompare(b.created_at ?? "") ||
        (a.id ?? "").localeCompare(b.id ?? ""),
    );
  const pending: WithCourtIds[] = [];
  for (const b of live) {
    const ids = validStored(b);
    const iv = absInterval(b);
    if (ids && (!iv || ids.every((c) => !clash(c, iv)))) hold(b, ids);
    else pending.push(b);
  }
  for (const b of pending) {
    const n = Math.min(bookingCourts(b), all.length);
    const iv = absInterval(b);
    const free = iv ? all.filter((c) => !clash(c, iv)) : all;
    const stored = validStored(b);
    const kept = (stored ?? []).filter((c) => !iv || !clash(c, iv));
    const fill = [...kept, ...free.filter((c) => !kept.includes(c))];
    const want = stored ? stored.length : n;
    const picked =
      fill.length >= want
        ? sortCourtIds(fill.slice(0, want))
        : (stored ?? all.slice(0, n));
    hold(b, picked);
  }
  return out;
}

/** minute-of-day -> court ids in use on `date` (handles past-midnight spill). */
export function buildCourtOccupancy(
  bookings: readonly WithCourtIds[],
  date: string,
  totalCourts: number,
  excludeId?: string | null,
  heldOverride?: ReadonlyMap<string, string[]>,
): Map<number, Set<string>> {
  const held = heldOverride ?? resolveCourtIds(bookings, totalCourts);
  const day = dayNumber(date);
  const occupied = new Map<number, Set<string>>();
  if (day === null) return occupied;
  const dayStart = day * 1440;
  for (const b of bookings) {
    if (!b.id || (excludeId && b.id === excludeId)) continue;
    const ids = held.get(b.id);
    const iv = absInterval(b);
    if (!ids || !iv) continue;
    // Keep next-day minutes at keys 1440+ so whole-window assignment for an
    // overnight booking sees bookings already made on the following date.
    const from = Math.max(iv[0], dayStart);
    const to = Math.min(iv[1], dayStart + 4320);
    for (let m = from; m < to; m++) {
      const key = m - dayStart;
      let set = occupied.get(key);
      if (!set) occupied.set(key, (set = new Set()));
      for (const c of ids) set.add(c);
    }
  }
  return occupied;
}

/** Courts free for the WHOLE window [start, start + minutes), lowest id first. */
export function freeCourtIdsFor(
  occupied: ReadonlyMap<number, ReadonlySet<string>>,
  totalCourts: number,
  start: number,
  minutes: number,
): string[] {
  const free = new Set(courtIdsFor(totalCourts));
  for (let k = 0; k < minutes && free.size > 0; k++) {
    const busy = occupied.get(start + k);
    if (busy) for (const c of busy) free.delete(c);
  }
  return courtIdsFor(totalCourts).filter((c) => free.has(c));
}

/**
 * Automatic assignment: the lowest `courts` court ids free for the whole
 * window, or null when the window can't take that many. Because a booking
 * holds the SAME court(s) start to finish, this can refuse a window that the
 * old head-count would have accepted (Court 1 busy early, Court 2 busy late).
 */
export function assignCourts(
  occupied: ReadonlyMap<number, ReadonlySet<string>>,
  totalCourts: number,
  start: number,
  minutes: number,
  courts: number,
): string[] | null {
  const free = freeCourtIdsFor(occupied, totalCourts, start, minutes);
  const need = Math.max(1, Math.round(courts) || 1);
  return free.length >= need ? free.slice(0, need) : null;
}

/* ------------------------------------------------------------------------ *
 * CHOOSING COURTS, COURT TEXT AND COURT-WISE FIGURES
 * ------------------------------------------------------------------------ */

/** Court ids in court-number order (c2 before c10). */
export const sortCourtIds = (ids: readonly string[]): string[] =>
  [...ids].sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));

/** Drop picked courts that are not in `free`; `removed` lists what went. */
export function prunePicked(
  picked: readonly string[],
  free: readonly string[],
): { kept: string[]; removed: string[] } {
  const open = new Set(free);
  return {
    kept: picked.filter((c) => open.has(c)),
    removed: picked.filter((c) => !open.has(c)),
  };
}

/** "Auto pick": adds the lowest free court that is not picked yet. */
export function autoPickNext(
  picked: readonly string[],
  free: readonly string[],
): string[] {
  const next = free.find((c) => !picked.includes(c));
  return next ? sortCourtIds([...picked, next]) : [...picked];
}

type NamedBooking = {
  court_ids?: readonly string[] | null;
  court_labels?: readonly string[] | null;
};

/** Venue settings the court text needs. */
export type CourtVenue = {
  total_courts?: number;
  court_names?: readonly string[] | undefined;
};

/**
 * Names to save on a booking. A court the booking already held keeps the name
 * it was booked under, so editing never renames an old bill.
 */
export const courtLabelsFor = (
  ids: readonly string[],
  names?: readonly string[] | null,
  original?: NamedBooking | null,
): string[] =>
  ids.map((id) => {
    const i = original?.court_ids?.indexOf(id) ?? -1;
    return (i >= 0 && original?.court_labels?.[i]) || courtLabel(id, names);
  });

/**
 * The one court text for a booking: the names saved with it, else (older
 * bookings) the current names when the venue has more than one court.
 */
export function bookingCourtText(b: NamedBooking, venue: CourtVenue): string {
  if (b.court_labels?.length) return b.court_labels.join(", ");
  return (venue.total_courts ?? 1) > 1 || b.court_ids?.some((id) => id !== "c1")
    ? courtsLabel(b.court_ids, venue.court_names)
    : "";
}

export type CourtPerformanceRow = {
  id: string;
  name: string;
  bookings: number;
  hours: number;
  revenue: number;
  sharePct: number;
};

/**
 * One row per court. Pass only the bookings that count as turf revenue. A
 * booking counts once for each of its courts, gives each court its full hours,
 * and splits its turf amount equally (any rounding goes to the first court).
 */
export function courtPerformance(
  bookings: readonly (WithCourtIds & Parameters<typeof storedTurfAmount>[0])[],
  held: ReadonlyMap<string, readonly string[]>,
  totalCourts: number,
  names?: readonly string[] | null,
): CourtPerformanceRow[] {
  // Courts removed from the venue keep their row, so totals still add up.
  const ids = new Set(courtIdsFor(totalCourts));
  for (const b of bookings)
    for (const id of (b.id ? held.get(b.id) : null) ?? []) ids.add(id);
  const rows = sortCourtIds([...ids]).map((id) => ({
    id,
    name: courtLabel(id, names),
    bookings: 0,
    hours: 0,
    revenue: 0,
    sharePct: 0,
  }));
  const byId = new Map(rows.map((r) => [r.id, r]));
  for (const b of bookings) {
    const ids = sortCourtIds((b.id ? held.get(b.id) : null) ?? []).filter(
      (id) => byId.has(id),
    );
    if (ids.length === 0) continue;
    const amount = rupees(storedTurfAmount(b));
    const each = rupees(amount / ids.length);
    ids.forEach((id, i) => {
      const r = byId.get(id)!;
      r.bookings += 1;
      r.hours += Number(b.hours) || 0;
      r.revenue += i === 0 ? amount - each * (ids.length - 1) : each;
    });
  }
  const totalHours = rows.reduce((n, r) => n + r.hours, 0);
  for (const r of rows)
    r.sharePct =
      totalHours > 0 ? Math.round((r.hours / totalHours) * 1000) / 10 : 0;
  return rows;
}

/** All saved names, padded to `total`: names of removed courts are kept. */
export const keepCourtNames = (
  total: number,
  names?: readonly (string | null | undefined)[] | null,
): string[] => courtNamesFor(Math.max(total, names?.length ?? 0), names);

/**
 * Bookings not yet finished that hold a court above `newTotal`. The count must
 * not be lowered while there are any; `minTotal` is the lowest safe count.
 */
export function bookingsBlockingCount(
  bookings: readonly WithCourtIds[],
  oldTotal: number,
  newTotal: number,
  now: Date = new Date(),
): { count: number; minTotal: number } {
  const held = resolveCourtIds(bookings, oldTotal);
  const nowAbs =
    Math.round(
      Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000,
    ) *
      1440 +
    now.getHours() * 60 +
    now.getMinutes();
  let count = 0;
  let minTotal = newTotal;
  for (const b of bookings) {
    const ids = b.id ? held.get(b.id) : null;
    const iv = absInterval(b);
    if (!ids || !iv || iv[1] <= nowAbs) continue;
    const highest = Math.max(...ids.map((id) => Number(id.slice(1))));
    if (highest <= newTotal) continue;
    count += 1;
    minTotal = Math.max(minTotal, highest);
  }
  return { count, minTotal };
}

/**
 * Removed courts an edited booking may still keep: only its own, only while the
 * new time stays inside the booked time, and only if nobody else holds them.
 */
export function keptRemovedCourts(
  original: WithCourtIds | null | undefined,
  originalIds: readonly string[],
  occupied: ReadonlyMap<number, ReadonlySet<string>>,
  totalCourts: number,
  date: string,
  start: number,
  minutes: number,
): string[] {
  const was = original ? absInterval(original) : null;
  const day = dayNumber(date);
  if (!was || day === null) return [];
  const from = day * 1440 + start;
  if (from < was[0] || from + minutes > was[1]) return [];
  return originalIds.filter((id) => {
    if (Number(id.slice(1)) <= totalCourts) return false;
    for (let m = start; m < start + minutes; m++)
      if (occupied.get(m)?.has(id)) return false;
    return true;
  });
}
