import {
  useMemo,
  useRef,
  useState,
  type TouchEvent as ReactTouchEvent,
} from "react";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn, localDateStr } from "@/lib/utils";
import {
  courtIdsFor,
  courtLabel,
  courtsLabel,
  sortCourtIds,
} from "@/lib/courts";
import { canEndAt } from "@/lib/slot-selection";

import {
  PICKER_PARTS,
  partWindow,
  businessDateOf,
  type DayPartId,
  SLOT_INTERVALS,
  minuteLabel,
  rangeLabel,
  durationLabel,
  swipeDirection,
  MAX_BOOKING_MINUTES,
  BUSINESS_DAY_END,
} from "@/lib/time-slot-utils";

const iso = localDateStr;

const startOfWeek = (dateStr: string) => {
  const d = new Date(`${dateStr}T00:00:00`);
  const day = (d.getDay() + 6) % 7; // Monday first
  d.setDate(d.getDate() - day);
  return d;
};

type Props = {
  date: string;
  onDateChange: (date: string) => void;
  /** Court ids the staff have tapped, e.g. ["c3", "c7"]. */
  pickedCourts: readonly string[];
  onToggleCourt: (id: string) => void;
  onAutoPick: () => void;
  onClearCourts: () => void;
  /** Courts free for the whole selected time (empty until a time is picked). */
  freeCourtIds: readonly string[];
  courtNames?: readonly string[] | undefined;
  dayPart: DayPartId;
  onDayPartChange: (part: DayPartId) => void;
  interval: number;
  onIntervalChange: (mins: number) => void;
  /** Slot durations available for the selected rate; defaults to all. */
  allowedIntervals?: readonly number[];
  /** Selected slot start times in minutes-from-midnight. */
  selected: number[];
  onToggleSlot: (mins: number) => void;
  bookedSlots: number[];
  /** Venue's total court count. */
  totalCourts?: number;
  /** minute -> courts still free in that slot. */
  freeCourtsBySlot?: Map<number, number>;
};

export function TimeSlotPicker({
  date,
  onDateChange,
  pickedCourts,
  onToggleCourt,
  onAutoPick,
  onClearCourts,
  freeCourtIds,
  courtNames,
  dayPart,
  onDayPartChange,
  interval,
  onIntervalChange,
  allowedIntervals,
  selected,
  onToggleSlot,
  bookedSlots,
  totalCourts,
  freeCourtsBySlot,
}: Props) {
  // Only worth surfacing on multi-court venues — a single-court venue's
  // "N of M free" would always just repeat the booked/free state already
  // shown by the slot's disabled styling.
  const venueCourts = totalCourts ?? 1;
  const showCourtCounts = venueCourts > 1;
  // Includes removed courts that the booking being edited still holds.
  const courtIds = sortCourtIds([
    ...new Set([...courtIdsFor(venueCourts), ...pickedCourts, ...freeCourtIds]),
  ]);
  const freeSet = new Set(freeCourtIds);
  // Renamed courts need wider buttons; default "Court N" shows the number only.
  const renamed = courtIds.some(
    (id) => courtLabel(id, courtNames) !== `Court ${id.slice(1)}`,
  );
  const [pickerOpen, setPickerOpen] = useState(false);
  const week = useMemo(() => {
    const start = startOfWeek(date);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [date]);

  const part = PICKER_PARTS.find((p) => p.id === dayPart) ?? PICKER_PARTS[0]!;
  // Slots are BUSINESS-DAY minutes (6 AM = 360 … 12 AM = 1440 … 5:30 AM =
  // 1770). Late Night (12–6 AM) comes last and belongs to THIS date's night.
  const [partFrom, partTo] = partWindow(part);
  const slots = Array.from(
    { length: (partTo - partFrom) / interval },
    (_, i) => partFrom + i * interval,
  );
  const booked = new Set(bookedSlots);

  const totalMins = selected.length * interval;
  const endBoundary =
    selected.length > 0 ? Math.max(...selected) + interval : null;
  const startMin = selected.length > 0 ? Math.min(...selected) : null;
  // The booking runs past the 6 AM cut-off into the next business day.
  const crossesDay = endBoundary !== null && endBoundary > BUSINESS_DAY_END;
  const nextDateLabel = (() => {
    const d = new Date(`${date}T00:00:00`);
    d.setDate(d.getDate() + 1);
    return d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  })();

  const partIndex = PICKER_PARTS.findIndex((p) => p.id === part.id);
  const goPart = (dir: 1 | -1) => {
    const next =
      PICKER_PARTS[
        (partIndex + dir + PICKER_PARTS.length) % PICKER_PARTS.length
      ]!;
    onDayPartChange(next.id);
  };
  // A ref, not a render-scope variable: a re-render between touchstart and
  // touchend would otherwise reset the start point to 0 and read as a swipe.
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: ReactTouchEvent) => {
    const t = e.changedTouches[0]!;
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: ReactTouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0]!;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    const dir = swipeDirection(dx, dy);
    if (dir) goPart(dir);
  };

  return (
    <div className="frost-well space-y-4 rounded-2xl border p-3 sm:p-4">
      {/* Week strip */}
      <div className="flex items-center justify-between gap-2">
        <div className="grid flex-1 grid-cols-7 gap-1">
          {week.map((d) => {
            const value = iso(d);
            const active = value === date;
            return (
              <button
                key={value}
                type="button"
                onClick={() => onDateChange(value)}
                className={cn(
                  "lift flex flex-col items-center rounded-lg py-1.5 text-[11px] font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "frost-soft border text-muted-foreground hover:text-foreground",
                )}
              >
                <span>
                  {["M", "T", "W", "T", "F", "S", "S"][(d.getDay() + 6) % 7]}
                </span>
                <span className={cn("text-sm", active && "font-semibold")}>
                  {d.getDate()}
                </span>
              </button>
            );
          })}
        </div>
        <Popover open={pickerOpen} onOpenChange={setPickerOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              size="icon"
              variant="outline"
              className="shrink-0"
              aria-label="Pick a date"
            >
              <CalendarIcon className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="end">
            <Calendar
              mode="single"
              selected={new Date(`${date}T00:00:00`)}
              onSelect={(d) => {
                if (!d) return;
                onDateChange(iso(d));
                setPickerOpen(false);
              }}
              autoFocus
            />
          </PopoverContent>
        </Popover>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="shrink-0"
          onClick={() => onDateChange(businessDateOf())}
        >
          Today
        </Button>
      </div>

      {/* Slot duration toggle */}
      <div className="space-y-1.5">
        <Label className="micro-label">Slot duration</Label>
        <div
          className="grid gap-1 rounded-xl bg-muted/70 p-1"
          style={{
            gridTemplateColumns: `repeat(${SLOT_INTERVALS.filter((m) => !allowedIntervals || allowedIntervals.includes(m)).length}, minmax(0, 1fr))`,
          }}
        >
          {SLOT_INTERVALS.filter(
            (m) => !allowedIntervals || allowedIntervals.includes(m),
          ).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => onIntervalChange(m)}
              className={cn(
                "rounded-lg py-1.5 text-[11px] font-medium transition-colors",
                m === interval
                  ? "bg-card text-primary shadow-sm ring-1 ring-primary/30"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {m === 60 ? "1 hr" : `${m} min`}
            </button>
          ))}
        </div>
      </div>

      {/* Day-part toggle */}
      {/* One column per day-part (5) — a fixed 4-col grid used to wrap
          "Night" onto a lonely second row. Icon-only labels on very
          narrow phones so the row still fits. */}
      <div
        className="grid gap-1 rounded-xl bg-muted/70 p-1"
        style={{
          gridTemplateColumns: `repeat(${PICKER_PARTS.length}, minmax(0, 1fr))`,
        }}
      >
        {PICKER_PARTS.map((p) => {
          const Icon = p.icon;
          const active = p.id === dayPart;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onDayPartChange(p.id)}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg py-1.5 text-[11px] font-medium transition-colors",
                active
                  ? "bg-card text-primary shadow-sm ring-1 ring-primary/30"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden truncate min-[390px]:inline sm:inline">
                {p.label}
              </span>
              <span className="truncate min-[390px]:hidden sm:hidden">
                {p.label.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Slot grid */}
      <div
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className={cn(
          "grid gap-2",
          interval <= 30
            ? "grid-cols-2 min-[420px]:grid-cols-4"
            : "grid-cols-2 min-[420px]:grid-cols-3",
        )}
      >
        {slots.map((m) => {
          // Next Day hours are only ever an END: they need a start already
          // picked, and nothing further than 24 h after it.
          const outOfReach =
            part.id === "nextday" &&
            (startMin === null || m > startMin + MAX_BOOKING_MINUTES);
          const isBooked =
            outOfReach ||
            (booked.has(m) && !canEndAt(selected, m, interval, booked));
          const isSelected = selected.includes(m);
          const isEnd = !isSelected && endBoundary === m;
          const freeCourts = freeCourtsBySlot?.get(m);
          const isPartial =
            showCourtCounts &&
            freeCourts !== undefined &&
            freeCourts > 0 &&
            freeCourts < venueCourts;
          return (
            <button
              key={m}
              type="button"
              disabled={isBooked}
              onClick={() => onToggleSlot(m)}
              className={cn(
                "relative rounded-lg border py-2 text-xs font-medium transition-[color,background-color,border-color,box-shadow,opacity,transform]",
                isBooked &&
                  "cursor-not-allowed bg-muted text-muted-foreground line-through",
                !isBooked &&
                  isSelected &&
                  "border-primary bg-primary text-primary-foreground shadow-md scale-[1.03]",
                !isBooked &&
                  isEnd &&
                  "border-2 border-dashed border-primary bg-primary/10 text-primary",
                !isBooked &&
                  !isSelected &&
                  !isEnd &&
                  (isPartial
                    ? "border-amber-500 bg-amber-500/10 text-amber-700 hover:border-primary dark:text-amber-300"
                    : "frost-soft hover:border-primary hover:text-primary"),
              )}
            >
              {minuteLabel(m, interval < 60)}
              {isEnd && (
                <span className="block text-[11px] font-semibold opacity-70">
                  ends
                </span>
              )}
              {/* "N of M courts free" — only for multi-court venues, and only
                  on slots where it isn't already obvious (skip on the "ends"
                  boundary marker, which has its own label to show). */}
              {showCourtCounts && !isEnd && freeCourts !== undefined && (
                <span className="block text-[11px] font-normal opacity-70">
                  {isBooked ? "full" : `${freeCourts}/${venueCourts} free`}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* The closing end point of the day's last two parts — 12 AM after
          Night, 6 AM after Late Night. Every other part closes on the first
          slot of the next tab, which is already tappable as an end. */}
      {(part.id === "night" || part.id === "latenight") &&
        selected.length > 0 &&
        (() => {
          const m = partTo;
          const canEnd = canEndAt(selected, m, interval, booked);
          const isEndNow = endBoundary === m;
          return (
            <button
              type="button"
              disabled={!canEnd && !isEndNow}
              onClick={() => onToggleSlot(m)}
              className={cn(
                "w-full rounded-lg border py-2 text-xs font-medium transition-[color,background-color,border-color,box-shadow,opacity,transform]",
                isEndNow
                  ? "border-2 border-dashed border-primary bg-primary/10 text-primary"
                  : canEnd
                    ? "frost-soft hover:border-primary hover:text-primary"
                    : "cursor-not-allowed bg-muted text-muted-foreground opacity-60",
              )}
            >
              {isEndNow ? "Ends " : "End at "}
              {minuteLabel(m)}
            </button>
          );
        })()}

      {part.id === "latenight" && (
        <p className="text-center text-[11px] text-muted-foreground">
          After midnight — these hours are booked under this date's night.{" "}
          {selected.length > 0 && (
            <button
              type="button"
              className="font-medium text-primary underline"
              onClick={() => onDayPartChange("nextday")}
            >
              Need to go past 6 AM? Open Next Day
            </button>
          )}
        </p>
      )}
      {part.id === "nextday" && (
        <p className="text-center text-[11px] text-muted-foreground">
          {selected.length > 0
            ? `Continues on ${nextDateLabel}. Tap the time this booking ends (up to 24 hours long).`
            : "Pick a start time first — these hours continue a booking into the next day."}
        </p>
      )}

      {/* Pagination dots */}
      <div className="flex justify-center gap-1.5">
        {PICKER_PARTS.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-label={p.label}
            onClick={() => onDayPartChange(p.id)}
            className={cn(
              "h-1.5 rounded-full transition-[color,background-color,border-color,box-shadow,opacity,transform]",
              p.id === dayPart
                ? "w-4 bg-primary"
                : "w-1.5 bg-muted-foreground/30",
            )}
          />
        ))}
      </div>

      {/* Court grid */}
      {courtIds.length > 1 ? (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <Label className="micro-label">Courts</Label>
            <div className="flex gap-1">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={onAutoPick}
                disabled={freeCourtIds.every((c) => pickedCourts.includes(c))}
              >
                Auto pick
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={onClearCourts}
                disabled={pickedCourts.length === 0}
              >
                Clear
              </Button>
            </div>
          </div>
          <div
            className={cn(
              "grid gap-1.5",
              renamed ? "grid-cols-3" : "grid-cols-5",
            )}
          >
            {courtIds.map((id) => {
              const name = courtLabel(id, courtNames);
              const picked = pickedCourts.includes(id);
              const busy = selected.length > 0 && !freeSet.has(id);
              return (
                <button
                  key={id}
                  type="button"
                  aria-label={busy ? `${name}, booked` : name}
                  aria-pressed={picked}
                  disabled={!picked && (selected.length === 0 || busy)}
                  onClick={() => onToggleCourt(id)}
                  className={cn(
                    "h-10 truncate rounded-lg border px-1 text-xs font-medium transition-colors",
                    picked
                      ? "border-primary bg-primary text-primary-foreground"
                      : busy
                        ? "cursor-not-allowed bg-muted text-muted-foreground line-through"
                        : "bg-card hover:border-primary disabled:opacity-60",
                  )}
                >
                  {renamed ? name : id.slice(1)}
                </button>
              );
            })}
          </div>
          {selected.length > 0 && freeCourtIds.length === 0 && (
            <p className="text-xs text-destructive">
              No single court is free for this whole time
            </p>
          )}
        </div>
      ) : (
        <p className="text-center text-[11px] text-muted-foreground">
          Venue is set to 1 court. Change it in Settings → Turf rates.
        </p>
      )}

      <p className="frost-well rounded-lg border py-2 text-center text-xs text-muted-foreground">
        {selected.length > 0
          ? `${rangeLabel(selected, interval)}${crossesDay ? ` (ends ${nextDateLabel})` : ""} · ${durationLabel(totalMins)}${pickedCourts.length > 0 ? ` · ${courtsLabel(pickedCourts, courtNames)} · ${pickedCourts.length} court${pickedCourts.length > 1 ? "s" : ""}` : " · pick a court"}`
          : "Tap a start slot, then an end slot"}
      </p>
    </div>
  );
}
