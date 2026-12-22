import { o as __toESM } from "../_runtime.mjs";
import { t as INVOICE_SECTIONS } from "./desktop-dn9qHbF3.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { n as Calendar, t as ChevronLeft } from "../_libs/lucide-react3.mjs";
import { t as Ban } from "../_libs/lucide-react6.mjs";
import { t as CalendarClock } from "../_libs/lucide-react11.mjs";
import { t as CalendarDays } from "../_libs/lucide-react12.mjs";
import { s as Check } from "../_libs/lucide-react16.mjs";
import { t as ChevronRight } from "../_libs/lucide-react17.mjs";
import { t as CircleAlert } from "../_libs/lucide-react18.mjs";
import { t as FileDown } from "../_libs/lucide-react29.mjs";
import { n as NotebookPen, r as ListChecks, t as UserRound } from "../_libs/lucide-react34.mjs";
import { n as Pencil, t as Plus } from "../_libs/lucide-react38.mjs";
import { t as Percent } from "../_libs/lucide-react39.mjs";
import { t as QrCode } from "../_libs/lucide-react42.mjs";
import { t as RotateCcw } from "../_libs/lucide-react46.mjs";
import { t as SlidersHorizontal } from "../_libs/lucide-react52.mjs";
import { t as Trophy } from "../_libs/lucide-react58.mjs";
import { t as Wallet } from "../_libs/lucide-react61.mjs";
import { B as swipeDirection, M as rangeLabel, O as parseMinutes, _ as localDateStr, d as cn, h as hoursLabel, i as DAY_PARTS, k as partWindow, l as businessDateOf, m as errorMessage, o as PICKER_PARTS, p as durationLabel, s as SLOT_INTERVALS, u as businessMinutes, y as minuteLabel } from "./receipt-storage-Cfwc252O.mjs";
import { y as usePrintSettings } from "./print-VttmTxbZ.mjs";
import { i as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { $ as buildCourtOccupancy, Bn as rateForInterval, Ci as useSaveCustomer, E as backfillCourtIds, G as bookingGrossTotal, Gi as useTurfBookings, H as bookingCashCollected, Ht as formatDMY, It as effectiveRatePerHour, Jt as isCancelled, K as bookingMovedToDues, Ki as useTurfRates, Kn as receiptModeLabel, Ln as priceForDuration, Ni as useSlotDurations, Nr as sortCourtIds, Nt as dueNoForRef, Pr as storedTurfAmount, Qi as useUpdateTurfBooking, T as autoPickNext, U as bookingDue, Ur as turfPrice, Wt as freeCourtIdsFor, X as bookingStateLabel, Xr as useBills, Y as bookingRefundableAdvance, Yt as isFinancialBooking, Zt as isLive, _i as useMoveBookingToTab, _n as netTabAmountFor, dr as rupees, dt as courtLabel, ei as useCreateTurfBooking, fi as useDeleteTurfBooking, ft as courtLabelsFor, g as TAB_REF_TURF_BOOKING, ht as courtsLabel, it as cleanAmountInput, l as PAYMENT_MODES, nn as keptRemovedCourts, rr as resolveCourtIds, t as BOOKING_STATUSES, un as money, ut as courtIdsFor, w as assignCourts, x as allowedIntervalsFor, xi as useRefundBookingAdvance, yi as usePayments, yr as savedCourtText, zi as useTabEntries, zn as prunePicked } from "./biz-DhCD0ju1.mjs";
import { n as exportToExcel } from "./xlsx-Cl01RGXa.mjs";
import { n as Button } from "./arrange-mode-DuiNpMo2.mjs";
import { t as Input } from "./input-DyzPKzE4.mjs";
import { n as useApplyBookingEditWithPayment, o as useRecordInitialPayments } from "./collect-B20h_0mw.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-CoIYVYhN.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
import { n as UpiPayDialog, r as advanceEntries } from "./split-payment-ICekWuYw.mjs";
import { t as CollectPaymentDialog } from "./CollectPaymentDialog-BJol_hhC.mjs";
import { i as LayoutSections, n as LayoutParts, r as LayoutSection, t as LayoutPart } from "./LayoutSection-CkVXA-dK.mjs";
import { a as paymentStateLabel, i as paymentStateBadgeClass, n as TurfQuickPayRow, r as derivePaymentState } from "./QuickPayRow-CJtC566L.mjs";
import { t as Badge } from "./badge-UKYNBZM-.mjs";
import { n as CardContent, t as Card } from "./card-BGOM0LDw.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-M3trfhPx.mjs";
import { a as SectionHeading, c as sortSuffix, i as PopoverTrigger, l as useSortState, n as Popover, o as SortMenu, r as PopoverContent, s as compareBy, t as Calendar$1 } from "./SortMenu-CeHPDn0q.mjs";
import { n as bookingReceipt, u as printReceipt } from "./receipt-Dw513j6P.mjs";
import { t as CustomerFields } from "./CustomerFields-BsH9Uuze.mjs";
import { t as RecordActionRow } from "./RecordActionRow-CBdZ9Nmc.mjs";
import { t as ConfirmDeleteButton } from "./ConfirmDeleteButton-C_-fmVIM.mjs";
import { t as Textarea } from "./textarea-BvCIbRO_.mjs";
import { t as ListDisclosure } from "./ListDisclosure-r53SEBRJ.mjs";
import { t as CalendarMonthGrid } from "./CalendarMonthGrid-BNhJ0lhQ.mjs";
import { i as spanFromTimes, n as nextSelection, r as slotsForSpan, t as canEndAt } from "./slot-selection-eYshPjea.mjs";
import { i as turfBookingExportColumns, n as bookingPaymentBreakdown, r as groupBookingPayments } from "./turf-payments-DkSXeMoE.mjs";
import { t as Switch } from "./switch-vUt_6Ved.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/TurfTab-fDQPZGXT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var iso$1 = localDateStr;
/**
* Sort key for the day view: unknown/missing times sort first; midnight
* ("12 AM") sorts last, since it's treated as the end of the business day,
* not the start of the next one. `parseMinutes` itself must keep returning
* literal 0 for midnight — other consumers (e.g. TurfTab's overlap check)
* depend on 0 meaning 0 — so the 1440 substitution lives only here.
*/
var dayViewSortKey = (label) => {
	const mins = parseMinutes(label);
	if (mins === null) return -1;
	return businessMinutes(mins);
};
/** Month calendar of turf bookings: tap a day to see who is booked. */
function TurfCalendarCard() {
	const { data: bookings = [] } = useTurfBookings();
	const [cursor, setCursor] = (0, import_react.useState)(() => {
		const [y = 1970, m = 1] = iso$1(/* @__PURE__ */ new Date()).split("-").map(Number);
		return new Date(y, m - 1, 1);
	});
	const [selected, setSelected] = (0, import_react.useState)(() => iso$1(/* @__PURE__ */ new Date()));
	const byDay = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const b of bookings) {
			if (!isFinancialBooking(b)) continue;
			const key = b.booking_date.slice(0, 10);
			map.set(key, [...map.get(key) ?? [], b]);
		}
		return map;
	}, [bookings]);
	const year = cursor.getFullYear();
	const month = cursor.getMonth();
	const monthLabel = cursor.toLocaleDateString("en-IN", {
		month: "long",
		year: "numeric"
	});
	const dayBookings = byDay.get(selected) ?? [];
	const dayTotal = dayBookings.reduce((s, b) => s + (Number(b.total_amount) || 0), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
		className: "space-y-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
			sectionId: "turf.calendar",
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "turf.calendar.controls",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						icon: CalendarDays,
						eyebrow: "Calendar",
						title: "Booking calendar",
						action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "outline",
									className: "size-8",
									"aria-label": "Previous month",
									onClick: () => setCursor(new Date(year, month - 1, 1)),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "min-w-28 text-center text-sm font-medium tabular-nums",
									children: monthLabel
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "outline",
									className: "size-8",
									"aria-label": "Next month",
									onClick: () => setCursor(new Date(year, month + 1, 1)),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
								})
							]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "turf.calendar.grid",
					className: "space-y-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarMonthGrid, {
						month: cursor,
						selectedKey: selected,
						todayKey: iso$1(/* @__PURE__ */ new Date()),
						onSelect: setSelected,
						getDay: (key) => {
							const n = byDay.get(key)?.length ?? 0;
							return {
								items: Array.from({ length: n }, (_, i) => ({
									id: `${key}-${i}`,
									label: "",
									color: "var(--primary)"
								})),
								...n > 0 ? { summary: `${n} slot${n > 1 ? "s" : ""}` } : {}
							};
						}
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "turf.calendar.day-detail",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "frost-well space-y-2 rounded-xl border p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-medium",
							children: [
								(/* @__PURE__ */ new Date(`${selected}T00:00:00`)).toLocaleDateString("en-IN", { weekday: "short" }),
								", ",
								formatDMY(selected),
								dayBookings.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted-foreground",
									children: [
										" ",
										"· ",
										dayBookings.length,
										" booking",
										dayBookings.length > 1 ? "s" : "",
										" ·",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "stat-value text-foreground",
											children: money(dayTotal)
										})
									]
								})
							]
						}), dayBookings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "No bookings on this day."
						}) : dayBookings.slice().sort((a, b) => dayViewSortKey(a.start_time) - dayViewSortKey(b.start_time)).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "frost-soft grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg border px-2.5 py-1.5 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 break-words",
								children: [
									b.start_time && b.end_time ? `${b.start_time}–${b.end_time} · ` : "",
									b.customer_name,
									savedCourtText(b) ? ` · ${savedCourtText(b)}` : ""
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0 font-medium",
								children: money(b.total_amount)
							})]
						}, b.id))]
					})
				})
			]
		})
	}) });
}
var iso = localDateStr;
var startOfWeek = (dateStr) => {
	const d = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
	const day = (d.getDay() + 6) % 7;
	d.setDate(d.getDate() - day);
	return d;
};
function TimeSlotPicker({ date, onDateChange, pickedCourts, onToggleCourt, onAutoPick, onClearCourts, freeCourtIds, courtNames, dayPart, onDayPartChange, interval, onIntervalChange, allowedIntervals, selected, onToggleSlot, bookedSlots, totalCourts, freeCourtsBySlot }) {
	const venueCourts = totalCourts ?? 1;
	const showCourtCounts = venueCourts > 1;
	const courtIds = sortCourtIds([.../* @__PURE__ */ new Set([
		...courtIdsFor(venueCourts),
		...pickedCourts,
		...freeCourtIds
	])]);
	const freeSet = new Set(freeCourtIds);
	const renamed = courtIds.some((id) => courtLabel(id, courtNames) !== `Court ${id.slice(1)}`);
	const [pickerOpen, setPickerOpen] = (0, import_react.useState)(false);
	const week = (0, import_react.useMemo)(() => {
		const start = startOfWeek(date);
		return Array.from({ length: 7 }, (_, i) => {
			const d = new Date(start);
			d.setDate(start.getDate() + i);
			return d;
		});
	}, [date]);
	const part = PICKER_PARTS.find((p) => p.id === dayPart) ?? PICKER_PARTS[0];
	const [partFrom, partTo] = partWindow(part);
	const slots = Array.from({ length: (partTo - partFrom) / interval }, (_, i) => partFrom + i * interval);
	const booked = new Set(bookedSlots);
	const totalMins = selected.length * interval;
	const endBoundary = selected.length > 0 ? Math.max(...selected) + interval : null;
	const startMin = selected.length > 0 ? Math.min(...selected) : null;
	const crossesDay = endBoundary !== null && endBoundary > 1800;
	const nextDateLabel = (() => {
		const d = /* @__PURE__ */ new Date(`${date}T00:00:00`);
		d.setDate(d.getDate() + 1);
		return d.toLocaleDateString("en-IN", {
			weekday: "short",
			day: "numeric",
			month: "short"
		});
	})();
	const partIndex = PICKER_PARTS.findIndex((p) => p.id === part.id);
	const goPart = (dir) => {
		const next = PICKER_PARTS[(partIndex + dir + PICKER_PARTS.length) % PICKER_PARTS.length];
		onDayPartChange(next.id);
	};
	const touchStart = (0, import_react.useRef)(null);
	const onTouchStart = (e) => {
		const t = e.changedTouches[0];
		touchStart.current = {
			x: t.clientX,
			y: t.clientY
		};
	};
	const onTouchEnd = (e) => {
		const start = touchStart.current;
		touchStart.current = null;
		if (!start) return;
		const t = e.changedTouches[0];
		const dx = t.clientX - start.x;
		const dy = t.clientY - start.y;
		const dir = swipeDirection(dx, dy);
		if (dir) goPart(dir);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "frost-well space-y-4 rounded-2xl border p-3 sm:p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid flex-1 grid-cols-7 gap-1",
						children: week.map((d) => {
							const value = iso(d);
							const active = value === date;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onDateChange(value),
								className: cn("lift flex flex-col items-center rounded-lg py-1.5 text-[11px] font-medium transition-colors", active ? "bg-primary text-primary-foreground shadow-sm" : "frost-soft border text-muted-foreground hover:text-foreground"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: [
									"M",
									"T",
									"W",
									"T",
									"F",
									"S",
									"S"
								][(d.getDay() + 6) % 7] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cn("text-sm", active && "font-bold"),
									children: d.getDate()
								})]
							}, value);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
						open: pickerOpen,
						onOpenChange: setPickerOpen,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								size: "icon",
								variant: "outline",
								className: "shrink-0",
								"aria-label": "Pick a date",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-4 w-4" })
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
							className: "w-auto p-0",
							align: "end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, {
								mode: "single",
								selected: /* @__PURE__ */ new Date(`${date}T00:00:00`),
								onSelect: (d) => {
									if (!d) return;
									onDateChange(iso(d));
									setPickerOpen(false);
								},
								autoFocus: true
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						size: "sm",
						variant: "outline",
						className: "shrink-0",
						onClick: () => onDateChange(businessDateOf()),
						children: "Today"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					className: "micro-label",
					children: "Slot duration"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-1 rounded-xl bg-muted/70 p-1",
					style: { gridTemplateColumns: `repeat(${SLOT_INTERVALS.filter((m) => !allowedIntervals || allowedIntervals.includes(m)).length}, minmax(0, 1fr))` },
					children: SLOT_INTERVALS.filter((m) => !allowedIntervals || allowedIntervals.includes(m)).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onIntervalChange(m),
						className: cn("rounded-lg py-1.5 text-[11px] font-medium transition-colors", m === interval ? "bg-card text-primary shadow-sm ring-1 ring-primary/30" : "text-muted-foreground hover:text-foreground"),
						children: m === 60 ? "1 hr" : `${m} min`
					}, m))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-1 rounded-xl bg-muted/70 p-1",
				style: { gridTemplateColumns: `repeat(${PICKER_PARTS.length}, minmax(0, 1fr))` },
				children: PICKER_PARTS.map((p) => {
					const Icon = p.icon;
					const active = p.id === dayPart;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onDayPartChange(p.id),
						className: cn("flex flex-col items-center gap-1 rounded-lg py-1.5 text-[11px] font-medium transition-colors", active ? "bg-card text-primary shadow-sm ring-1 ring-primary/30" : "text-muted-foreground hover:text-foreground"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden truncate min-[390px]:inline sm:inline",
								children: p.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate min-[390px]:hidden sm:hidden",
								children: p.label.split(" ")[0]
							})
						]
					}, p.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onTouchStart,
				onTouchEnd,
				className: cn("grid gap-2", interval <= 30 ? "grid-cols-2 min-[420px]:grid-cols-4" : "grid-cols-2 min-[420px]:grid-cols-3"),
				children: slots.map((m) => {
					const isBooked = part.id === "nextday" && (startMin === null || m > startMin + 1440) || booked.has(m) && !canEndAt(selected, m, interval, booked);
					const isSelected = selected.includes(m);
					const isEnd = !isSelected && endBoundary === m;
					const freeCourts = freeCourtsBySlot?.get(m);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: isBooked,
						onClick: () => onToggleSlot(m),
						className: cn("relative rounded-lg border py-2 text-xs font-medium transition-all", isBooked && "cursor-not-allowed bg-muted text-muted-foreground line-through", !isBooked && isSelected && "border-primary bg-primary text-primary-foreground shadow-md scale-[1.03]", !isBooked && isEnd && "border-2 border-dashed border-primary bg-primary/10 text-primary", !isBooked && !isSelected && !isEnd && (showCourtCounts && freeCourts !== void 0 && freeCourts > 0 && freeCourts < venueCourts ? "border-amber-500 bg-amber-500/10 text-amber-700 hover:border-primary dark:text-amber-300" : "frost-soft hover:border-primary hover:text-primary")),
						children: [
							minuteLabel(m, interval < 60),
							isEnd && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[11px] font-semibold uppercase opacity-70",
								children: "ends"
							}),
							showCourtCounts && !isEnd && freeCourts !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[11px] font-normal opacity-70",
								children: isBooked ? "full" : `${freeCourts}/${venueCourts} free`
							})
						]
					}, m);
				})
			}),
			(part.id === "night" || part.id === "latenight") && selected.length > 0 && (() => {
				const m = partTo;
				const canEnd = canEndAt(selected, m, interval, booked);
				const isEndNow = endBoundary === m;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: !canEnd && !isEndNow,
					onClick: () => onToggleSlot(m),
					className: cn("w-full rounded-lg border py-2 text-xs font-medium transition-all", isEndNow ? "border-2 border-dashed border-primary bg-primary/10 text-primary" : canEnd ? "frost-soft hover:border-primary hover:text-primary" : "cursor-not-allowed bg-muted text-muted-foreground opacity-60"),
					children: [isEndNow ? "Ends " : "End at ", minuteLabel(m)]
				});
			})(),
			part.id === "latenight" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-center text-[11px] text-muted-foreground",
				children: [
					"After midnight — these hours are booked under this date's night.",
					" ",
					selected.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "font-medium text-primary underline",
						onClick: () => onDayPartChange("nextday"),
						children: "Need to go past 6 AM? Open Next Day"
					})
				]
			}),
			part.id === "nextday" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-[11px] text-muted-foreground",
				children: selected.length > 0 ? `Continues on ${nextDateLabel}. Tap the time this booking ends (up to 24 hours long).` : "Pick a start time first — these hours continue a booking into the next day."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-center gap-1.5",
				children: PICKER_PARTS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": p.label,
					onClick: () => onDayPartChange(p.id),
					className: cn("h-1.5 rounded-full transition-all", p.id === dayPart ? "w-4 bg-primary" : "w-1.5 bg-muted-foreground/30")
				}, p.id))
			}),
			courtIds.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "micro-label",
							children: "Courts"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								size: "sm",
								variant: "outline",
								onClick: onAutoPick,
								disabled: freeCourtIds.every((c) => pickedCourts.includes(c)),
								children: "Auto pick"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								size: "sm",
								variant: "ghost",
								onClick: onClearCourts,
								disabled: pickedCourts.length === 0,
								children: "Clear"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("grid gap-1.5", renamed ? "grid-cols-3" : "grid-cols-5"),
						children: courtIds.map((id) => {
							const name = courtLabel(id, courtNames);
							const picked = pickedCourts.includes(id);
							const busy = selected.length > 0 && !freeSet.has(id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": busy ? `${name}, booked` : name,
								"aria-pressed": picked,
								disabled: !picked && (selected.length === 0 || busy),
								onClick: () => onToggleCourt(id),
								className: cn("h-10 truncate rounded-lg border px-1 text-xs font-medium transition-colors", picked ? "border-primary bg-primary text-primary-foreground" : busy ? "cursor-not-allowed bg-muted text-muted-foreground line-through" : "bg-card hover:border-primary disabled:opacity-60"),
								children: renamed ? name : id.slice(1)
							}, id);
						})
					}),
					selected.length > 0 && freeCourtIds.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-destructive",
						children: "No single court is free for this whole time"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-[11px] text-muted-foreground",
				children: "Venue is set to 1 court. Change it in Settings → Turf rates."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "frost-well rounded-lg border py-2 text-center text-xs text-muted-foreground",
				children: selected.length > 0 ? `${rangeLabel(selected, interval)}${crossesDay ? ` (ends ${nextDateLabel})` : ""} · ${durationLabel(totalMins)}${pickedCourts.length > 0 ? ` · ${courtsLabel(pickedCourts, courtNames)} · ${pickedCourts.length} court${pickedCourts.length > 1 ? "s" : ""}` : " · pick a court"}` : "Tap a start slot, then an end slot"
			})
		]
	});
}
var STEPS = [
	{
		n: 1,
		label: "Customer",
		icon: UserRound
	},
	{
		n: 2,
		label: "Time & court",
		icon: CalendarClock
	},
	{
		n: 3,
		label: "Extras",
		icon: SlidersHorizontal
	},
	{
		n: 4,
		label: "Payment",
		icon: Wallet
	}
];
function BookingWizard({ step, setStep, form, setForm, onDateChange, pickedCourts, onToggleCourt, onAutoPick, onClearCourts, freeCourtIds, courtNames, dayPart, onDayPartChange, interval, onIntervalChange, allowedIntervals, selectedSlots, onToggleSlot, bookedSlots, totalCourts, freeCourtsBySlot, activeRates, turfAmount, gross, bookedMinutes, hours, discount, onDiscountChange, discountValue, notes, onNotesChange, total, balance, onSubmit, submitting, editing = false, onCancelEdit }) {
	const [extrasExpanded, setExtrasExpanded] = (0, import_react.useState)(false);
	const courts = pickedCourts.length;
	const canLeaveStep1 = form.customer_name.trim().length > 0;
	const canLeaveStep2 = hours > 0 && courts > 0 && Boolean(form.slot_name);
	const goNext = () => {
		if (step === 1 && !canLeaveStep1) return;
		if (step === 2 && !canLeaveStep2) return;
		if (step < 4) setStep(step + 1);
	};
	const goBack = () => {
		if (step > 1) setStep(step - 1);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-1.5",
				children: STEPS.map((s, i) => {
					const active = s.n === step;
					const done = s.n < step;
					const Icon = s.icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							if (s.n < step) setStep(s.n);
						},
						className: cn("flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-left text-xs font-medium transition-colors sm:flex-1", active ? "flex-1" : "shrink-0", active ? "border-primary/40 bg-primary/10 text-primary" : done ? "border-transparent text-muted-foreground hover:text-foreground" : "border-transparent text-muted-foreground/50"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn("flex size-5 shrink-0 items-center justify-center rounded-full text-[11px]", active ? "bg-primary text-primary-foreground" : done ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"),
								children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3" }) : s.n
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "hidden size-3.5 sm:block" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn(!active && "hidden sm:inline"),
								children: s.label
							}),
							i < STEPS.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: ", "
							})
						]
					}, s.n);
				})
			}),
			step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerFields, {
					name: form.customer_name,
					phone: form.phone,
					onChange: ({ name, phone }) => setForm((f) => ({
						...f,
						customer_name: name,
						phone
					}))
				}), !form.customer_name.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "outline",
					size: "sm",
					onClick: () => setForm((f) => ({
						...f,
						customer_name: "Walk-in"
					})),
					children: "Walk-in customer"
				})]
			}),
			step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimeSlotPicker, {
						date: form.booking_date,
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
						allowedIntervals,
						onIntervalChange,
						selected: selectedSlots,
						onToggleSlot,
						bookedSlots,
						...totalCourts !== void 0 ? { totalCourts } : {},
						...freeCourtsBySlot !== void 0 ? { freeCourtsBySlot } : {}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs",
							children: "Slot rate"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: form.slot_name,
							onValueChange: (v) => setForm((f) => ({
								...f,
								slot_name: v
							})),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select slot rate" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: activeRates.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
								value: r.slot_name,
								children: [
									r.slot_name,
									" — ",
									money(rateForInterval(r, interval)),
									"/",
									interval === 60 ? "hr" : `${interval} min`
								]
							}, r.id)) })]
						})]
					}),
					bookedMinutes > 0 && courts > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "frost-soft rounded-lg border px-3 py-2 text-xs text-muted-foreground",
						children: [
							rangeLabel(selectedSlots, interval),
							" · ",
							hoursLabel(hours),
							" ×",
							" ",
							courts,
							" court",
							courts > 1 ? "s" : "",
							" ·",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: money(turfAmount)
							})
						]
					})
				]
			}),
			step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "Optional — skip straight to Payment if none of this applies."
				}), !extrasExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					variant: "outline",
					className: "w-full justify-start font-normal",
					onClick: () => setExtrasExpanded(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Percent, { className: "mr-2 h-4 w-4" }), discountValue > 0 || notes ? "Edit discount or notes" : "Add discount or notes"]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "frost-soft space-y-3 rounded-xl border p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Discount amount (₹)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								inputMode: "decimal",
								value: discount,
								onChange: (e) => onDiscountChange(e.target.value),
								placeholder: "0"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"Combined total ",
									money(gross),
									" · after discount ",
									money(total)
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs",
							children: "Notes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							rows: 3,
							value: notes,
							onChange: (e) => onNotesChange(e.target.value),
							placeholder: "e.g. regular customer, rain reschedule"
						})]
					})]
				})]
			}),
			step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "frost-soft space-y-1.5 rounded-xl border p-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "Turf amount"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: money(turfAmount) })]
						}),
						discountValue > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "Discount"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["− ", money(discountValue)] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between border-t pt-1.5 font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: money(total) })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Paid now (advance)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								inputMode: "decimal",
								value: form.advance_paid,
								onChange: (e) => setForm((f) => ({
									...f,
									advance_paid: e.target.value
								})),
								placeholder: "0"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Balance"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								readOnly: true,
								disabled: true,
								value: money(balance),
								className: cn(balance > 0 && "!text-destructive font-semibold")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Payment mode"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: form.payment_mode,
								onValueChange: (v) => setForm((f) => ({
									...f,
									payment_mode: v
								})),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: PAYMENT_MODES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: m,
									children: m
								}, m)) })]
							})]
						}),
						(form.payment_mode === "UPI" || form.payment_mode === "Card") && rupees(Number(form.advance_paid) || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1 sm:col-span-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "Of the advance, paid in cash (optional)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									inputMode: "decimal",
									value: form.advance_cash ?? "",
									onChange: (e) => setForm((f) => ({
										...f,
										advance_cash: cleanAmountInput(e.target.value)
									})),
									placeholder: "0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										money(Math.max(0, rupees(Number(form.advance_paid) || 0) - Math.min(rupees(Number(form.advance_paid) || 0), rupees(Number(form.advance_cash) || 0)))),
										" ",
										"by ",
										form.payment_mode
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: form.status,
								onValueChange: (v) => setForm((f) => ({
									...f,
									status: v
								})),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: BOOKING_STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: s,
									children: s
								}, s)) })]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 pt-1",
				children: [
					editing && onCancelEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						size: "lg",
						variant: "ghost",
						onClick: onCancelEdit,
						children: "Cancel edit"
					}),
					step > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						size: "lg",
						variant: "outline",
						onClick: goBack,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "mr-1 h-4 w-4" }), " Back"]
					}),
					step < 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						size: "lg",
						className: "flex-1",
						onClick: goNext,
						disabled: step === 1 && !canLeaveStep1 || step === 2 && !canLeaveStep2,
						children: ["Next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-1 h-4 w-4" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						size: "lg",
						className: "flex-1",
						onClick: onSubmit,
						disabled: submitting,
						"data-shortcut": "save",
						children: editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-1 h-4 w-4" }), " Update booking"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1 h-4 w-4" }), " Confirm booking"] })
					})
				]
			})
		]
	});
}
var today = () => businessDateOf();
var defaultDayPart = () => {
	const h = (/* @__PURE__ */ new Date()).getHours();
	if (h < 6) return "latenight";
	if (h < 12) return "morning";
	if (h < 16) return "afternoon";
	if (h < 20) return "evening";
	return "night";
};
/**
* Peak-hour pricing: matches an existing slot-rate name to the chosen day part
* and date. Evening/night/late-night count as "peak", morning/afternoon as
* "off peak", and weekend/weekday names match the calendar date.
*/
var pickRateForContext = (names, dayPart, date) => {
	const isWeekend = [0, 6].includes((/* @__PURE__ */ new Date(`${date}T00:00:00`)).getDay());
	const wanted = [
		dayPart,
		dayPart === "evening" || dayPart === "night" || dayPart === "latenight" ? "peak" : "off",
		isWeekend ? "weekend" : "weekday"
	];
	for (const want of wanted) {
		const hit = names.find((n) => {
			const low = n.toLowerCase();
			if (want === "peak" && low.includes("off")) return false;
			return low.includes(want);
		});
		if (hit) return hit;
	}
	return null;
};
/** Which DAY_PARTS bucket a minutes-from-midnight value falls into — used to
* put the wizard's slot grid on the right day part when editing a booking
* whose start time isn't in the currently-selected day part. */
var dayPartForMinute = (m) => {
	const clamped = (m % 1440 + 1440) % 1440;
	const part = DAY_PARTS.find((p) => clamped >= p.from * 60 && clamped < p.to * 60);
	return part ? part.id : "morning";
};
var BOOKING_SORT_OPTIONS = [
	{
		value: "date",
		label: "Date",
		defaultDir: "desc"
	},
	{
		value: "customer",
		label: "Customer",
		defaultDir: "asc"
	},
	{
		value: "slot",
		label: "Slot",
		defaultDir: "asc"
	},
	{
		value: "amount",
		label: "Amount",
		defaultDir: "desc"
	}
];
var DUES_SORT_OPTIONS = [{
	value: "date",
	label: "Due date",
	defaultDir: "asc"
}, {
	value: "amount",
	label: "Amount due",
	defaultDir: "desc"
}];
/**
* "Cancel booking" action with a refundable/non-refundable toggle, gated
* behind a confirm dialog — the only place in this tab a booking can be
* moved to `"Cancelled"` (unlike windows-app's TurfTab, this tab had no
* status-change control until this action was added). `is_refundable`
* feeds `bookingForfeitedRevenue`/`bookingRefundableAdvance` (lib/dues.ts):
* off (default) keeps the advance as forfeited revenue — the app's
* original, unconditional behaviour — on marks it refundable, a liability
* owed back to the customer, never counted as revenue.
*
* Own component (rather than shared page-level state) so the toggle always
* starts fresh at `false` each time the dialog opens, and so each row's
* dialog is independent of every other row's.
*/
function CancelBookingButton({ booking, onConfirm }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [refundable, setRefundable] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		size: "touch",
		variant: "outline",
		"aria-label": "Cancel booking",
		onClick: () => {
			setRefundable(false);
			setOpen(true);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "h-4 w-4" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
				"Cancel booking ",
				booking.booking_no,
				"?"
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: booking.advance_paid > 0 ? `${money(booking.advance_paid)} was already paid on this booking. Choose whether that advance goes back to ${booking.customer_name} or is kept.` : "This booking has no advance paid — cancelling it won't affect revenue." })] }),
			booking.advance_paid > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				htmlFor: `cancel-refundable-${booking.id}`,
				className: "flex items-center justify-between gap-3 rounded-lg border p-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Refund the advance", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "micro-label mt-1 block font-normal text-muted-foreground",
					children: "On: owed back, NOT counted as revenue. Off (default): forfeited and counted as revenue, same as before this toggle existed."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					id: `cancel-refundable-${booking.id}`,
					checked: refundable,
					onCheckedChange: setRefundable
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Back" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
				onClick: (e) => {
					e.preventDefault();
					setOpen(false);
					onConfirm(refundable);
				},
				children: "Confirm cancellation"
			})] })
		] })
	})] });
}
function RefundAdvanceButton({ booking, amount }) {
	const refundAdvance = useRefundBookingAdvance();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [asCash, setAsCash] = (0, import_react.useState)(true);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		variant: "outline",
		size: "icon",
		"aria-label": "Refund advance",
		disabled: refundAdvance.isPending,
		onClick: () => setOpen(true),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
				"Refund the advance",
				booking.booking_no ? ` for ${booking.booking_no}` : "",
				"?"
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
				money(amount),
				" goes back to",
				" ",
				booking.customer_name || "the customer",
				". The refundable-advance liability clears, and a ",
				asCash ? "Cash" : "UPI",
				" refund",
				" ",
				asCash ? "leaves the cash drawer on the refund date" : "is recorded with no cash-drawer effect",
				". Refunds are never a profit expense."
			] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				htmlFor: "refund-as-cash",
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-sm",
					children: ["Refund in Cash", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs text-muted-foreground",
						children: "Cash refunds reduce the cash drawer; turn off for UPI."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					id: "refund-as-cash",
					checked: asCash,
					onCheckedChange: setAsCash
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Back" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
				onClick: (e) => {
					e.preventDefault();
					refundAdvance.mutate({
						id: booking.id,
						refund_mode: asCash ? "Cash" : "UPI"
					}, {
						onSuccess: () => {
							toast.success("Advance refunded");
							setOpen(false);
						},
						onError: (err) => toast.error(errorMessage(err))
					});
				},
				children: "Refund"
			})] })
		] })
	})] });
}
function TurfTab({ prefillCustomer, onConsumePrefillCustomer } = {}) {
	const { data: ratesData } = useTurfRates();
	const { data: bookingsData, isFetchedAfterMount: bookingsLoaded } = useTurfBookings();
	const rates = (0, import_react.useMemo)(() => ratesData ?? [], [ratesData]);
	const bookings = (0, import_react.useMemo)(() => bookingsData ?? [], [bookingsData]);
	const create = useCreateTurfBooking();
	const { settings: printSettings } = usePrintSettings();
	const update = useUpdateTurfBooking();
	const recordAdvance = useRecordInitialPayments();
	const applyBookingEditWithPayment = useApplyBookingEditWithPayment();
	const { settings } = usePrintSettings();
	const upiId = settings.upiId.trim();
	const [qrFor, setQrFor] = (0, import_react.useState)(null);
	const [confirmMove, setConfirmMove] = (0, import_react.useState)(null);
	const moveBookingToTab = useMoveBookingToTab();
	const del = useDeleteTurfBooking();
	const saveCustomer = useSaveCustomer();
	const activeRates = (0, import_react.useMemo)(() => rates.filter((r) => r.is_active), [rates]);
	const [form, setForm] = (0, import_react.useState)({
		booking_date: today(),
		customer_name: "",
		phone: "",
		slot_name: "",
		advance_paid: "",
		payment_mode: "Cash",
		status: "Confirmed"
	});
	const [bookingStep, setBookingStep] = (0, import_react.useState)(1);
	const [pickedCourts, setPickedCourts] = (0, import_react.useState)([]);
	const courts = pickedCourts.length;
	const savingRef = (0, import_react.useRef)(false);
	const [dayPart, setDayPart] = (0, import_react.useState)(defaultDayPart());
	const [interval, setInterval] = (0, import_react.useState)(60);
	const [selectedSlots, setSelectedSlots] = (0, import_react.useState)([]);
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [advanceIncrease, setAdvanceIncrease] = (0, import_react.useState)(null);
	const [discount, setDiscount] = (0, import_react.useState)("");
	const [notes, setNotes] = (0, import_react.useState)("");
	const { data: slotDurations, isFetchedAfterMount: courtsLoaded } = useSlotDurations();
	const totalCourts = Math.max(1, Number(slotDurations?.total_courts ?? 1));
	const courtNames = slotDurations?.court_names;
	/** booking id -> court ids it holds (stored, or resolved for legacy rows). */
	const heldCourts = (0, import_react.useMemo)(() => resolveCourtIds(bookings, totalCourts), [bookings, totalCourts]);
	/** minute -> named courts in use on `date` (shared court math, lib/courts.ts). */
	const occupiedMinutesOn = (0, import_react.useMemo)(() => (date, excludeId) => buildCourtOccupancy(bookings, date, totalCourts, excludeId, heldCourts), [
		bookings,
		totalCourts,
		heldCourts
	]);
	const qcCourts = useQueryClient();
	(0, import_react.useEffect)(() => {
		if (!courtsLoaded || !bookingsLoaded) return;
		let live = true;
		backfillCourtIds(totalCourts, bookings, courtNames).then((n) => {
			if (live && n > 0) qcCourts.invalidateQueries({ queryKey: ["turf_bookings"] });
		}).catch(() => void 0);
		return () => {
			live = false;
		};
	}, [
		courtsLoaded,
		bookingsLoaded,
		totalCourts,
		courtNames,
		qcCourts,
		bookings
	]);
	/**
	* Slot-grid marks (in the currently selected `interval`) that overlap an
	* existing booking on `date` — including one made under a *different*
	* interval setting. A booking is stored as an exact start time + duration,
	* so e.g. a legacy 6:45–7:30 booking must still block the 6:00–7:00 and
	* 7:00–8:00 hourly slots. Comparing raw start-minute values missed this
	* whenever the grids didn't line up, letting the same time get booked twice.
	*/
	const takenOn = (0, import_react.useMemo)(() => {
		return (date, excludeId) => {
			const occupied = occupiedMinutesOn(date, excludeId);
			const taken = [];
			for (const part of PICKER_PARTS) {
				const [from, to] = partWindow(part);
				for (let m = from; m < to; m += interval) if (assignCourts(occupied, totalCourts, m, interval, 1) === null) taken.push(m);
			}
			return taken;
		};
	}, [
		occupiedMinutesOn,
		interval,
		totalCourts
	]);
	const bookedSlots = (0, import_react.useMemo)(() => takenOn(form.booking_date, editingId), [
		takenOn,
		form.booking_date,
		editingId
	]);
	/**
	* Per-slot "courts still free" count, independent of how many courts the
	* wizard's current selection wants — `takenOn` above only tells you
	* whether *this* selection fits, not how much headroom a multi-court venue
	* has at a glance. A slot's free count is the minimum across its minutes
	* (the binding constraint for booking the full slot), so a slot that's
	* fully free for 50 of its 60 minutes but loses a court for the last 10
	* still reports the lower number rather than overstating availability.
	*/
	const freeCourtsOn = (0, import_react.useMemo)(() => {
		return (date, excludeId) => {
			const occupied = occupiedMinutesOn(date, excludeId);
			const free = /* @__PURE__ */ new Map();
			for (const part of PICKER_PARTS) {
				const [from, to] = partWindow(part);
				for (let m = from; m < to; m += interval) {
					const minFree = freeCourtIdsFor(occupied, totalCourts, m, interval).length;
					free.set(m, minFree);
				}
			}
			return free;
		};
	}, [
		occupiedMinutesOn,
		interval,
		totalCourts
	]);
	const freeCourtsBySlot = (0, import_react.useMemo)(() => freeCourtsOn(form.booking_date, editingId), [
		freeCourtsOn,
		form.booking_date,
		editingId
	]);
	const rateKey = `${dayPart}|${form.booking_date}`;
	const lastRateKey = (0, import_react.useRef)("");
	const editCardRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (activeRates.length === 0) return;
		if (dayPart === "nextday") return;
		if (lastRateKey.current === rateKey) return;
		lastRateKey.current = rateKey;
		const match = pickRateForContext(activeRates.map((r) => r.slot_name), dayPart, form.booking_date);
		if (match) setForm((f) => f.slot_name === match ? f : {
			...f,
			slot_name: match
		});
		else if (!form.slot_name) setForm((f) => ({
			...f,
			slot_name: activeRates[0].slot_name
		}));
	}, [rateKey, activeRates.length]);
	const rateRow = activeRates.find((r) => r.slot_name === form.slot_name);
	const rate = rateRow?.rate_per_hour ?? 0;
	const allowedIntervals = (0, import_react.useMemo)(() => allowedIntervalsFor(slotDurations), [slotDurations]);
	(0, import_react.useEffect)(() => {
		if (allowedIntervals.includes(interval)) return;
		const next = allowedIntervals.reduce((best, m) => Math.abs(m - interval) < Math.abs(best - interval) ? m : best);
		setInterval(next);
		setSelectedSlots([]);
	}, [allowedIntervals, interval]);
	const bookedMinutes = selectedSlots.length * interval;
	const hours = bookedMinutes / 60;
	/** Free venue courts, plus removed courts an edited booking already holds. */
	const freeCourtsForWindow = (0, import_react.useCallback)((date, start, minutes) => {
		const occupied = occupiedMinutesOn(date, editingId);
		const original = bookings.find((b) => b.id === editingId);
		return sortCourtIds([...freeCourtIdsFor(occupied, totalCourts, start, minutes), ...keptRemovedCourts(original, (original && heldCourts.get(original.id)) ?? [], occupied, totalCourts, date, start, minutes)]);
	}, [
		occupiedMinutesOn,
		editingId,
		bookings,
		totalCourts,
		heldCourts
	]);
	/** Courts free for the whole selected time. */
	const freeCourtIds = (0, import_react.useMemo)(() => {
		if (selectedSlots.length === 0) return [];
		return freeCourtsForWindow(form.booking_date, Math.min(...selectedSlots), selectedSlots.length * interval);
	}, [
		selectedSlots,
		interval,
		freeCourtsForWindow,
		form.booking_date
	]);
	(0, import_react.useEffect)(() => {
		if (!courtsLoaded || savingRef.current || selectedSlots.length === 0) return;
		const { kept, removed } = prunePicked(pickedCourts, freeCourtIds);
		if (removed.length > 0) {
			setPickedCourts(kept);
			toast.info(`${courtsLabel(removed, courtNames)} removed — not free for this time.`);
		} else if (totalCourts === 1 && kept.length === 0 && freeCourtIds[0]) setPickedCourts([freeCourtIds[0]]);
	}, [
		courtsLoaded,
		selectedSlots,
		freeCourtIds,
		pickedCourts,
		totalCourts,
		courtNames
	]);
	const turfAmount = rateRow && courts > 0 ? turfPrice(priceForDuration(rateRow, bookedMinutes), courts) : 0;
	const gross = turfAmount;
	const discountValue = Math.min(Math.max(rupees(Number(discount) || 0), 0), gross);
	const total = Math.max(0, gross - discountValue);
	const balance = Math.max(0, total - rupees(form.advance_paid));
	const { data: tabEntries = [] } = useTabEntries();
	const { data: payments = [] } = usePayments();
	const paymentsByBooking = (0, import_react.useMemo)(() => groupBookingPayments(payments), [payments]);
	const { data: allBills = [] } = useBills();
	/** invoice_no by bill id, so a merged booking can name its bill. */
	const invoiceNoById = (0, import_react.useMemo)(() => new Map(allBills.map((b) => [b.id, b.invoice_no])), [allBills]);
	const duesSort = useSortState("turf-dues", DUES_SORT_OPTIONS, {
		field: "date",
		dir: "asc"
	});
	const dues = (0, import_react.useMemo)(() => {
		const decorated = bookings.map((b) => ({
			b,
			due: bookingDue(b, tabEntries),
			date: new Date(b.booking_date).getTime()
		})).filter((x) => x.due > 0);
		decorated.sort((a, b) => duesSort.field === "amount" ? compareBy(a.due, b.due, duesSort.dir) : compareBy(a.date, b.date, duesSort.dir));
		return decorated.map((x) => x.b);
	}, [
		bookings,
		tabEntries,
		duesSort.field,
		duesSort.dir
	]);
	const [duesVisible, setDuesVisible] = (0, import_react.useState)(25);
	const visibleDues = (0, import_react.useMemo)(() => dues.slice(0, duesVisible), [dues, duesVisible]);
	const bookingSort = useSortState("turf-bookings", BOOKING_SORT_OPTIONS, {
		field: "date",
		dir: "desc"
	});
	/** Set by the calendar-popup on the "Date" sort control — narrows the
	* bookings list to exactly one day. */
	const [bookingDate, setBookingDate] = (0, import_react.useState)(void 0);
	const sortedBookings = (0, import_react.useMemo)(() => {
		const decorated = bookings.map((b) => ({
			b,
			customerKey: b.customer_name.toLowerCase(),
			slotKey: b.slot_name.toLowerCase(),
			amountKey: bookingGrossTotal(b),
			dateKey: new Date(b.booking_date).getTime()
		}));
		decorated.sort((a, b) => {
			switch (bookingSort.field) {
				case "customer": return compareBy(a.customerKey, b.customerKey, bookingSort.dir);
				case "slot": return compareBy(a.slotKey, b.slotKey, bookingSort.dir);
				case "amount": return compareBy(a.amountKey, b.amountKey, bookingSort.dir);
				default: return compareBy(a.dateKey, b.dateKey, bookingSort.dir);
			}
		});
		return decorated.map((x) => x.b);
	}, [
		bookings,
		bookingSort.field,
		bookingSort.dir
	]);
	/** sortedBookings narrowed to bookingDate when the calendar popup picked
	* one — used everywhere sortedBookings previously fed pagination/export,
	* so "one specific day" applies consistently across the tab. */
	const dateFilteredBookings = (0, import_react.useMemo)(() => bookingDate ? sortedBookings.filter((b) => b.booking_date === bookingDate) : sortedBookings, [sortedBookings, bookingDate]);
	const PAGE_SIZE = 25;
	const [page, setPage] = (0, import_react.useState)(1);
	const pageCount = Math.max(1, Math.ceil(dateFilteredBookings.length / PAGE_SIZE));
	(0, import_react.useEffect)(() => {
		setPage(1);
	}, [
		bookings.length,
		bookingSort.field,
		bookingSort.dir,
		bookingDate
	]);
	const pageBookings = (0, import_react.useMemo)(() => dateFilteredBookings.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [dateFilteredBookings, page]);
	const pageBookingStates = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const b of pageBookings) {
			const paid = bookingCashCollected(b, tabEntries);
			const due = bookingDue(b, tabEntries);
			const moved = bookingMovedToDues(b, tabEntries);
			map.set(b.id, {
				paid,
				due,
				moved,
				paymentState: derivePaymentState({
					paid,
					due,
					moved
				}),
				onDues: netTabAmountFor(tabEntries, TAB_REF_TURF_BOOKING, b.id),
				dueNo: moved ? dueNoForRef(tabEntries, TAB_REF_TURF_BOOKING, b.id, b.booking_no, b.booking_date) : null
			});
		}
		return map;
	}, [pageBookings, tabEntries]);
	const toggleSlot = (m) => {
		const next = nextSelection(selectedSlots, m, interval, bookedSlots);
		if (next === selectedSlots) {
			if (selectedSlots.length > 0) toast.info("That range includes a booked time — pick a different end.");
			return;
		}
		setSelectedSlots(next);
	};
	/**
	* Opens an existing booking in the wizard for rescheduling instead of the
	* usual delete-and-recreate. Reconstructs `selectedSlots` from the
	* booking's stored start/end time by picking the finest allowed interval
	* that evenly divides its span AND keeps the start aligned to a grid
	* line — the same alignment the slot grid itself relies on. A legacy
	* booking whose times don't land on any current grid can't be safely
	* guessed, so that case clears the selection and asks the operator to
	* re-pick the time instead of risking a silently wrong reconstruction.
	*/
	const startEdit = (b) => {
		const startM = parseMinutes(b.start_time);
		const endM = parseMinutes(b.end_time);
		const span = spanFromTimes(startM, endM, b.hours);
		const sortedAllowed = [...allowedIntervals].sort((x, y) => x - y);
		const fitInterval = startM !== null ? sortedAllowed.find((iv) => span % iv === 0 && startM % iv === 0) : void 0;
		const nextDayPart = startM !== null ? dayPartForMinute(startM) : dayPart;
		lastRateKey.current = `${nextDayPart}|${b.booking_date}`;
		setEditingId(b.id);
		setForm({
			booking_date: b.booking_date,
			customer_name: b.customer_name,
			phone: b.phone ?? "",
			slot_name: b.slot_name,
			advance_paid: b.advance_paid ? String(b.advance_paid) : "",
			payment_mode: b.payment_mode,
			status: b.status
		});
		setPickedCourts(heldCourts.get(b.id) ?? [...b.court_ids ?? []]);
		setDiscount(b.discount ? String(b.discount) : "");
		setNotes(b.notes ?? "");
		setDayPart(nextDayPart);
		if (fitInterval !== void 0 && startM !== null) {
			setInterval(fitInterval);
			setSelectedSlots(slotsForSpan(businessMinutes(startM), span, fitInterval));
		} else {
			setInterval(sortedAllowed[0] ?? 60);
			setSelectedSlots([]);
			toast.info(`${b.booking_no}'s time doesn't line up with the current slot grid — pick the time again.`);
		}
		setBookingStep(2);
		editCardRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	};
	const cancelEdit = () => {
		setEditingId(null);
		setForm({
			booking_date: today(),
			customer_name: "",
			phone: "",
			slot_name: "",
			advance_paid: "",
			payment_mode: "Cash",
			status: "Confirmed"
		});
		setPickedCourts([]);
		setSelectedSlots([]);
		setDiscount("");
		setNotes("");
		setBookingStep(1);
	};
	/**
	* Applies a pending Customers-tab hand-off: fills the new-booking form's
	* customer_name/phone and jumps straight to Step 2 (Time & court), same
	* as `startEdit` does for a known customer — there's nothing left to ask
	* on Step 1. Deliberately does NOT set `editingId`: this is still a new
	* booking, not an edit of an existing one. Runs once per hand-off (guarded
	* by the `prefillCustomer` dependency going back to null after
	* `onConsumePrefillCustomer` fires), so it won't refire on unrelated
	* re-renders or clobber the form if the owner is already mid-entry.
	*/
	(0, import_react.useEffect)(() => {
		if (!prefillCustomer) return;
		setForm((f) => ({
			...f,
			customer_name: prefillCustomer.name,
			phone: prefillCustomer.phone ?? ""
		}));
		setBookingStep(2);
		editCardRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
		onConsumePrefillCustomer?.();
	}, [prefillCustomer, onConsumePrefillCustomer]);
	const submit = async () => {
		if (!form.customer_name.trim()) {
			toast.error("Customer name required");
			return;
		}
		if (form.phone && !/^\d{10}$/.test(form.phone)) {
			toast.error("Phone must be 10 digits");
			return;
		}
		if (!form.slot_name) {
			toast.error("Pick a slot");
			return;
		}
		if (hours === 0) {
			toast.error("Pick at least one time slot");
			return;
		}
		const sorted = [...selectedSlots].sort((a, b) => a - b);
		if (courts === 0) {
			toast.error("Pick at least one court");
			return;
		}
		const free = freeCourtsForWindow(form.booking_date, sorted[0], Math.round(hours * 60));
		const { removed } = prunePicked(pickedCourts, free);
		if (removed.length > 0) {
			toast.error(`${courtsLabel(removed, courtNames)} not free for this time — pick another court`);
			return;
		}
		const original = editingId ? bookings.find((b) => b.id === editingId) : void 0;
		const advance = rupees(Number(form.advance_paid) || 0);
		const basePayload = {
			customer_name: form.customer_name.trim(),
			phone: form.phone || null,
			slot_name: form.slot_name,
			hours,
			rate_per_hour: hours > 0 ? effectiveRatePerHour(turfAmount, hours, courts) : rate,
			discount: discountValue,
			notes: notes.trim() || null,
			total_amount: total,
			payment_mode: form.payment_mode,
			status: form.status,
			start_time: minuteLabel(sorted[0]),
			end_time: minuteLabel(sorted[sorted.length - 1] + interval),
			courts,
			court_ids: pickedCourts,
			court_labels: totalCourts > 1 || original?.court_labels?.length ? courtLabelsFor(pickedCourts, courtNames, original) : null,
			snacks: [],
			snacks_total: 0,
			turf_amount: turfAmount
		};
		if (editingId) {
			const previousAdvance = rupees(Number(original?.advance_paid) || 0);
			const delta = advance - previousAdvance;
			const patch = {
				...basePayload,
				booking_date: form.booking_date
			};
			if (delta > 0) {
				setAdvanceIncrease({
					patch,
					delta,
					customerName: form.customer_name.trim(),
					phone: form.phone || null
				});
				return;
			}
			if (delta < 0 && previousAdvance > 0) {
				toast.error("Recorded advance cannot be reduced here. Use a refund/correction flow so the payment ledger stays accurate.");
				return;
			}
			try {
				await update.mutateAsync({
					id: editingId,
					...patch,
					advance_paid: advance
				});
			} catch (e) {
				toast.error(errorMessage(e, "Could not update booking"));
				return;
			}
			toast.success("Booking updated");
			saveCustomer.mutate({
				name: form.customer_name.trim(),
				phone: form.phone || null
			});
			cancelEdit();
			return;
		}
		let firstSaved = null;
		savingRef.current = true;
		try {
			firstSaved = await create.mutateAsync({
				...basePayload,
				booking_date: form.booking_date,
				advance_paid: advance
			});
			try {
				await recordAdvance.mutateAsync({
					parentType: "turf_booking",
					parentId: firstSaved.id,
					entries: advanceEntries(advance, form.payment_mode, form.advance_cash)
				});
			} catch (e) {
				try {
					await del.mutateAsync(firstSaved.id);
				} catch (rollbackError) {
					throw new Error(`Initial payment failed and booking rollback failed: ${rollbackError instanceof Error ? rollbackError.message : String(rollbackError)}`);
				}
				throw e;
			}
		} catch (e) {
			savingRef.current = false;
			toast.error(errorMessage(e, "Could not save booking"));
			return;
		}
		savingRef.current = false;
		toast.success("Booking saved");
		if (firstSaved && printSettings.autoPrint) printReceipt(bookingReceipt(firstSaved), printSettings, INVOICE_SECTIONS.turf);
		saveCustomer.mutate({
			name: form.customer_name.trim(),
			phone: form.phone || null
		});
		setForm({
			...form,
			customer_name: "",
			phone: "",
			advance_paid: "",
			advance_cash: ""
		});
		setSelectedSlots([]);
		setPickedCourts([]);
		setDiscount("");
		setNotes("");
		setBookingStep(1);
	};
	/**
	* Confirms an advance increase found during an edit (see `submit`'s
	* `editingId` branch above): records the extra rupees as a real payment
	* row in the split the person just chose, dated today, alongside the
	* rest of the edit's field changes — so an edit that both reschedules a
	* slot and raises the advance applies both together, not one without the
	* other. `recordPayment` derives the new `advance_paid` itself from the
	* payment rows' own total (existing + this one), which is what the
	* booking's own due/paid figures read everywhere else, rather than
	* trusting the form's number a second time.
	*/
	const finishAdvanceIncrease = async (entries) => {
		if (!advanceIncrease || !editingId) return;
		await applyBookingEditWithPayment.mutateAsync({
			parentId: editingId,
			entries,
			parentPatch: advanceIncrease.patch
		});
		toast.success("Booking updated");
		saveCustomer.mutate({
			name: advanceIncrease.customerName,
			phone: advanceIncrease.phone
		});
		setAdvanceIncrease(null);
		cancelEdit();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "TURF",
				title: "Turf bookings",
				hint: "Book slots, track dues and history",
				icon: Trophy
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutSections, {
				tabId: "turf",
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "turf.new-booking",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							ref: editCardRef,
							className: "frost lift border-primary/30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
									icon: Plus,
									eyebrow: editingId ? "Editing" : "New",
									title: editingId ? `Reschedule ${bookings.find((b) => b.id === editingId)?.booking_no ?? "booking"}` : "New turf booking"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookingWizard, {
									editing: !!editingId,
									onCancelEdit: cancelEdit,
									step: bookingStep,
									setStep: setBookingStep,
									form,
									setForm,
									onDateChange: (d) => {
										setForm((f) => ({
											...f,
											booking_date: d
										}));
										setSelectedSlots([]);
									},
									pickedCourts,
									onToggleCourt: (id) => setPickedCourts((p) => p.includes(id) ? p.filter((c) => c !== id) : sortCourtIds([...p, id])),
									onAutoPick: () => setPickedCourts((p) => autoPickNext(p, freeCourtIds)),
									onClearCourts: () => setPickedCourts([]),
									freeCourtIds,
									courtNames,
									dayPart,
									onDayPartChange: setDayPart,
									interval,
									onIntervalChange: (m) => {
										setInterval(m);
										setSelectedSlots([]);
									},
									allowedIntervals,
									selectedSlots,
									onToggleSlot: toggleSlot,
									bookedSlots,
									totalCourts,
									freeCourtsBySlot,
									activeRates,
									turfAmount,
									gross,
									bookedMinutes,
									hours,
									discount,
									onDiscountChange: setDiscount,
									discountValue,
									notes,
									onNotesChange: setNotes,
									total,
									balance,
									onSubmit: submit,
									submitting: create.isPending || update.isPending
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "turf.calendar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TurfCalendarCard, {})
					}),
					dues.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "turf.pending-dues",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "space-y-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
								sectionId: "turf.pending-dues",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "turf.pending-dues.heading",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
										icon: CircleAlert,
										eyebrow: "Collections",
										title: "Pending dues",
										action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
											options: DUES_SORT_OPTIONS,
											field: duesSort.field,
											dir: duesSort.dir,
											onFieldChange: duesSort.setField,
											onToggleDir: duesSort.toggleDir
										})
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "turf.pending-dues.list",
									className: "space-y-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ListDisclosure, {
										storageKey: "turf.pending-dues",
										label: "Due bookings",
										count: dues.length,
										children: [visibleDues.map((b) => {
											const due = bookingDue(b, tabEntries);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "frost-soft lift space-y-2 rounded-xl border p-3",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-sm",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "font-medium",
															children: [
																b.customer_name,
																" · ",
																b.booking_no
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "stat-value text-destructive",
															children: ["Due ", money(due)]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TurfQuickPayRow, {
														booking: b,
														placement: "dues"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
														size: "sm",
														variant: "ghost",
														className: "w-full justify-center text-primary",
														disabled: moveBookingToTab.isPending || update.isPending,
														onClick: () => {
															if (!b.customer_name?.trim()) {
																toast.error("This booking has no customer name to open a tab for");
																return;
															}
															setConfirmMove({
																name: b.customer_name,
																run: () => moveBookingToTab.mutate({
																	bookingId: b.id,
																	customerName: b.customer_name,
																	phone: b.phone,
																	amount: due,
																	bookingNo: b.booking_no,
																	bookingDate: b.booking_date,
																	grossTotal: bookingGrossTotal(b),
																	status: "Completed"
																}, {
																	onSuccess: () => toast.success(`${money(due)} put on ${b.customer_name}'s tab`),
																	onError: (e) => toast.error(errorMessage(e))
																})
															});
														},
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotebookPen, { className: "mr-1 h-4 w-4" }), " Put balance on tab"]
													})
												]
											}, b.id);
										}), dues.length > duesVisible && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											size: "sm",
											className: "w-full",
											onClick: () => setDuesVisible((v) => v + PAGE_SIZE),
											children: [
												"Show more (",
												dues.length - duesVisible,
												" remaining)"
											]
										})]
									})
								})]
							})
						}) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "turf.bookings",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "space-y-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
								sectionId: "turf.bookings",
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
										id: "turf.bookings.heading",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
											icon: ListChecks,
											eyebrow: "History",
											title: "Bookings"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
										id: "turf.bookings.toolbar",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-end gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
												options: BOOKING_SORT_OPTIONS,
												field: bookingSort.field,
												dir: bookingSort.dir,
												onFieldChange: bookingSort.setField,
												onToggleDir: bookingSort.toggleDir,
												dateField: "date",
												selectedDate: bookingDate,
												onSelectDate: setBookingDate
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "outline",
												onClick: () => exportToExcel(dateFilteredBookings.flatMap((b) => {
													const merged = !!b.merged_into_bill_id;
													const extra = turfBookingExportColumns(b, paymentsByBooking.get(b.id) ?? [], tabEntries);
													const base = {
														"Booking ID": b.booking_no,
														Date: formatDMY(b.booking_date),
														Customer: b.customer_name,
														Phone: b.phone ?? "",
														Slot: b.slot_name,
														Time: b.start_time && b.end_time ? `${b.start_time} - ${b.end_time}` : "",
														Courts: b.courts,
														...totalCourts > 1 ? { "Court name": savedCourtText(b) } : {},
														Hours: b.hours,
														"Rate/hr": b.rate_per_hour,
														"Payment mode": receiptModeLabel("turf_booking", b.id, b.payment_mode),
														Status: b.status,
														Merged: merged ? "Yes — see Bills sheet" : "No"
													};
													const rows = [{
														...base,
														Type: "Turf",
														Item: `${b.slot_name} slot`,
														Qty: b.hours,
														Amount: merged ? 0 : storedTurfAmount(b),
														Discount: merged ? 0 : b.discount,
														"Grand total": merged ? 0 : bookingGrossTotal(b),
														Advance: merged ? 0 : b.advance_paid,
														Balance: merged ? 0 : Math.max(0, bookingGrossTotal(b) - b.advance_paid),
														Notes: b.notes ?? "",
														"Advance (first payment)": extra["Advance (first payment)"] ?? 0,
														"Advance - Cash": extra["Advance - Cash"] ?? 0,
														"Advance - Online": extra["Advance - Online"] ?? 0,
														"Remaining collected": extra["Remaining collected"] ?? 0,
														"Remaining collected - Cash": extra["Remaining collected - Cash"] ?? 0,
														"Remaining collected - Online": extra["Remaining collected - Online"] ?? 0,
														"Remaining collected on": extra["Remaining collected on"] ?? "",
														"Remaining status": extra["Remaining status"] ?? "",
														"Total collected - Cash": extra["Total collected - Cash"] ?? 0,
														"Total collected - Online": extra["Total collected - Online"] ?? 0,
														"Booking type": extra["Booking type"] ?? "",
														"Payment split": extra["Payment split"] ?? "",
														"Advance split": extra["Advance split"] ?? "",
														"Balance split": extra["Balance split"] ?? "",
														"Full payment split": extra["Full payment split"] ?? "",
														"Split pay used": extra["Split pay used"] ?? ""
													}];
													for (const it of b.snacks ?? []) rows.push({
														...base,
														Type: "Snack",
														Item: it.item_name,
														Qty: it.qty,
														Amount: merged ? 0 : it.amount,
														Discount: 0,
														"Grand total": merged ? 0 : bookingGrossTotal(b),
														Advance: merged ? 0 : b.advance_paid,
														Balance: merged ? 0 : Math.max(0, bookingGrossTotal(b) - b.advance_paid),
														Notes: "",
														"Advance (first payment)": 0,
														"Advance - Cash": 0,
														"Advance - Online": 0,
														"Remaining collected": 0,
														"Remaining collected - Cash": 0,
														"Remaining collected - Online": 0,
														"Remaining collected on": "",
														"Remaining status": "",
														"Total collected - Cash": 0,
														"Total collected - Online": 0,
														"Booking type": extra["Booking type"] ?? "",
														"Payment split": extra["Payment split"] ?? "",
														"Advance split": extra["Advance split"] ?? "",
														"Balance split": extra["Balance split"] ?? "",
														"Full payment split": extra["Full payment split"] ?? "",
														"Split pay used": extra["Split pay used"] ?? ""
													});
													return rows;
												}), `turf-bookings-${sortSuffix(bookingSort.field, bookingSort.dir)}`, "Bookings", INVOICE_SECTIONS.turf),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4" }), " Excel"]
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
										id: "turf.bookings.list",
										className: "space-y-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ListDisclosure, {
											storageKey: "turf.bookings",
											label: "Booking list",
											count: dateFilteredBookings.length,
											children: [
												bookingDate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "frost-soft flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-sm",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"Showing",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-medium",
															children: dateFilteredBookings.length
														}),
														" ",
														"booking",
														dateFilteredBookings.length === 1 ? "" : "s",
														" for",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-medium",
															children: formatDMY(bookingDate)
														})
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														variant: "ghost",
														size: "sm",
														onClick: () => setBookingDate(void 0),
														children: "Clear"
													})]
												}),
												bookings.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted-foreground",
													children: "No bookings yet."
												}),
												pageBookings.map((b) => {
													const rowState = pageBookingStates.get(b.id) ?? {
														paid: 0,
														due: 0,
														moved: false,
														onDues: 0,
														dueNo: null,
														paymentState: derivePaymentState({
															paid: 0,
															due: 0,
															moved: false
														})
													};
													const { paid, due, moved, paymentState, onDues, dueNo } = rowState;
													const breakdown = bookingPaymentBreakdown(b, paymentsByBooking.get(b.id) ?? [], tabEntries);
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: cn("frost-soft lift rounded-xl border p-3 text-sm", moved && "border-dashed saturate-50"),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap items-start justify-between gap-3",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "min-w-0 flex-1",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "flex flex-wrap items-center gap-2 font-semibold",
																		children: [
																			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																				b.booking_no,
																				" · ",
																				b.customer_name
																			] }),
																			moved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
																				variant: "secondary",
																				children: ["Moved to dues · ", dueNo]
																			}) : (() => {
																				const state = bookingStateLabel(b, tabEntries, b.merged_into_bill_id ? invoiceNoById.get(b.merged_into_bill_id) : null);
																				return state ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
																					variant: "outline",
																					children: state
																				}) : null;
																			})(),
																			breakdown.kind === "Turf only" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
																				variant: "secondary",
																				children: "Turf only"
																			})
																		]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-muted-foreground",
																		children: [
																			formatDMY(b.booking_date),
																			b.start_time && b.end_time ? ` · ${b.start_time}–${b.end_time}` : "",
																			" ",
																			"· ",
																			b.slot_name,
																			" · ",
																			hoursLabel(b.hours),
																			" ×",
																			" ",
																			b.courts ?? 1,
																			" court × ",
																			money(b.rate_per_hour),
																			savedCourtText(b) ? ` · ${savedCourtText(b)}` : ""
																		]
																	}),
																	(b.snacks ?? []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
																		className: "mt-1 text-muted-foreground",
																		children: b.snacks.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
																			"🍿 ",
																			it.item_name,
																			" · ",
																			it.qty,
																			" ×",
																			" ",
																			money(it.unit_price),
																			" =",
																			" ",
																			money(it.amount)
																		] }, i))
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
																		"Total ",
																		money(bookingGrossTotal(b)),
																		b.snacks_total > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "text-muted-foreground",
																			children: [
																				" ",
																				"· snacks ",
																				money(b.snacks_total)
																			]
																		}),
																		b.discount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "text-muted-foreground",
																			children: [
																				" ",
																				"· discount ",
																				money(b.discount)
																			]
																		}),
																		" ",
																		"· Paid ",
																		money(paid),
																		due > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "text-destructive",
																			children: [
																				" ",
																				"· Due ",
																				money(due)
																			]
																		}),
																		moved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "text-muted-foreground",
																			children: [
																				" ",
																				"· ",
																				money(onDues),
																				" on dues"
																			]
																		})
																	] }),
																	breakdown.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-xs text-muted-foreground",
																		children: breakdown.note
																	}),
																	breakdown.splitUsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-xs text-muted-foreground",
																		children: [
																			"Split pay",
																			breakdown.advanceSplit && ` · Advance ${breakdown.advanceSplit}`,
																			breakdown.balanceSplit && ` · Balance ${breakdown.balanceSplit}`,
																			!breakdown.balanceSplit && !breakdown.advanceSplit && ` · ${breakdown.splitDetail}`
																		]
																	}),
																	moved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-xs text-muted-foreground",
																		children: [
																			"This balance now sits on ",
																			b.customer_name,
																			"'s tab — collect it from Outstanding so the same money isn't counted twice."
																		]
																	}),
																	b.merged_into_bill_id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-xs text-muted-foreground",
																		children: "Now billed via the Bills tab — the total above is history only; don't count it again when adding up revenue here."
																	}),
																	b.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "mt-1 text-muted-foreground italic",
																		children: b.notes
																	})
																]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-col items-end gap-2",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: cn("rounded-full px-2 py-0.5 text-xs font-medium", b.status === "Confirmed" && "bg-primary/15 text-primary", b.status === "Arrived" && "bg-warning/15 text-warning-foreground dark:text-warning", b.status === "Completed" && "bg-success/15 text-success", b.status === "Cancelled" && "bg-destructive/15 text-destructive", b.status === "No-show" && "bg-muted text-muted-foreground"),
																		children: b.status
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
																		className: paymentStateBadgeClass(paymentState),
																		children: paymentStateLabel(paymentState, rowState.due + rowState.onDues)
																	}),
																	breakdown.status === "Remaining paid" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
																		variant: "outline",
																		children: "Remaining paid"
																	}),
																	b.merged_into_bill_id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground",
																		children: "Merged into bill"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "flex flex-wrap justify-end gap-1",
																		children: [
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordActionRow, {
																				doc: bookingReceipt(b),
																				phone: b.phone,
																				section: INVOICE_SECTIONS.turf,
																				noun: "booking receipt",
																				size: "touch"
																			}),
																			(() => {
																				const due = Math.max(0, bookingGrossTotal(b) - bookingCashCollected(b, tabEntries));
																				return due > 0 && upiId && !b.merged_into_bill_id && isLive(b) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																					size: "touch",
																					variant: "outline",
																					"aria-label": "Pay via UPI",
																					title: "Pay via UPI",
																					onClick: () => setQrFor({
																						b,
																						amount: due
																					}),
																					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "h-4 w-4" })
																				});
																			})(),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																				size: "touch",
																				variant: "outline",
																				"aria-label": "Reschedule booking",
																				disabled: !!b.merged_into_bill_id || moved,
																				onClick: () => startEdit(b),
																				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
																			}),
																			isCancelled(b) && b.is_refundable === true && !b.refunded_at && bookingRefundableAdvance(b, tabEntries) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefundAdvanceButton, {
																				booking: b,
																				amount: bookingRefundableAdvance(b, tabEntries)
																			}),
																			isLive(b) && !b.merged_into_bill_id && !moved && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CancelBookingButton, {
																				booking: b,
																				onConfirm: (isRefundable) => update.mutate({
																					id: b.id,
																					status: "Cancelled",
																					is_refundable: isRefundable
																				}, {
																					onSuccess: () => toast.success(isRefundable ? "Cancelled — advance marked refundable" : "Cancelled — advance forfeited as revenue"),
																					onError: (e) => toast.error(errorMessage(e))
																				})
																			}),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteButton, {
																				size: "touch",
																				disabled: !!b.merged_into_bill_id || moved,
																				ariaLabel: "Delete booking",
																				title: `Delete booking ${b.booking_no}?`,
																				description: `This permanently removes ${b.booking_no} for ${b.customer_name} and can't be undone.`,
																				onConfirm: () => del.mutate(b.id, {
																					onSuccess: () => toast.success("Deleted"),
																					onError: (e) => toast.error(errorMessage(e))
																				})
																			})
																		]
																	})
																]
															})]
														}), due > 0 && !moved && !b.merged_into_bill_id && isLive(b) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "mt-3",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TurfQuickPayRow, { booking: b })
														})]
													}, b.id);
												}),
												dateFilteredBookings.length > PAGE_SIZE && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between pt-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
															size: "sm",
															variant: "outline",
															disabled: page <= 1,
															onClick: () => setPage((p) => Math.max(1, p - 1)),
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "mr-1 h-4 w-4" }), " Prev"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-xs text-muted-foreground",
															children: [
																"Page ",
																page,
																" of ",
																pageCount,
																" ·",
																" ",
																dateFilteredBookings.length,
																" bookings",
																bookingDate ? ` (of ${bookings.length} total)` : ""
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
															size: "sm",
															variant: "outline",
															disabled: page >= pageCount,
															onClick: () => setPage((p) => Math.min(pageCount, p + 1)),
															children: ["Next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-1 h-4 w-4" })]
														})
													]
												})
											]
										})
									})
								]
							})
						}) })
					})
				]
			}),
			qrFor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpiPayDialog, {
				open: true,
				onOpenChange: (o) => {
					if (!o) setQrFor(null);
				},
				upiId,
				payeeName: settings.upiPayeeName?.trim() || settings.shopName,
				note: qrFor.b.booking_no ?? qrFor.b.id,
				amount: qrFor.amount
			}),
			confirmMove && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: !!confirmMove,
				onOpenChange: (o) => {
					if (!o) setConfirmMove(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Put balance on due?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
					"Move ",
					confirmMove.name,
					"'s booking balance to their due tab? This moves the amount to dues."
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: (e) => {
						e.preventDefault();
						confirmMove.run();
						setConfirmMove(null);
					},
					children: "Confirm"
				})] })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollectPaymentDialog, {
				open: advanceIncrease !== null,
				onOpenChange: (o) => {
					if (!o) setAdvanceIncrease(null);
				},
				title: "Extra advance",
				description: advanceIncrease ? `The advance on ${advanceIncrease.customerName}'s booking went up by ${money(advanceIncrease.delta)} — how was it paid?` : void 0,
				due: advanceIncrease?.delta ?? 0,
				requireFull: true,
				onConfirm: (entries) => finishAdvanceIncrease(entries)
			})
		]
	});
}
//#endregion
export { TurfTab };
