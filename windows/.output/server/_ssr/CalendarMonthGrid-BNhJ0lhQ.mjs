import { d as cn } from "./receipt-storage-Cfwc252O.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CalendarMonthGrid-BNhJ0lhQ.js
var import_jsx_runtime = require_jsx_runtime();
var WEEKDAYS = [
	{
		full: "Sunday",
		short: "Sun",
		letter: "S"
	},
	{
		full: "Monday",
		short: "Mon",
		letter: "M"
	},
	{
		full: "Tuesday",
		short: "Tue",
		letter: "T"
	},
	{
		full: "Wednesday",
		short: "Wed",
		letter: "W"
	},
	{
		full: "Thursday",
		short: "Thu",
		letter: "T"
	},
	{
		full: "Friday",
		short: "Fri",
		letter: "F"
	},
	{
		full: "Saturday",
		short: "Sat",
		letter: "S"
	}
];
var pad2 = (n) => String(n).padStart(2, "0");
var MAX_DOTS = 3;
/**
* One month grid for every calendar in the app.
*
* - Every day is a single button, so a tap always selects the day (no tiny
*   nested targets). Chips are plain text inside it, never nested buttons.
* - Phones (<640px): single-letter weekdays, number plus up to 3 colour dots
*   and a "+N" that is always `count - dots shown`. Fixed ~56px rows.
* - `sm` and up: "Sun…Sat" headers and, when `maxChips > 0`, short chips with
*   the same `+N` rule applied to the chips actually rendered.
* - Chips use theme colours with a coloured edge instead of white-on-colour
*   text, so contrast holds in light and dark mode.
*/
function CalendarMonthGrid({ month, selectedKey, todayKey, getDay, onSelect, maxChips = 0 }) {
	const year = month.getFullYear();
	const m = month.getMonth();
	const leading = new Date(year, m, 1).getDay();
	const daysInMonth = new Date(year, m + 1, 0).getDate();
	const monthLabel = month.toLocaleDateString("en-IN", { month: "long" });
	const withChips = maxChips > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground",
			children: WEEKDAYS.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 py-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: d.full
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "sm:hidden",
						children: d.letter
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "hidden sm:inline",
						children: d.short
					})
				]
			}, i))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-7 gap-1",
			children: [Array.from({ length: leading }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": "true" }, `blank-${i}`)), Array.from({ length: daysInMonth }, (_, i) => {
				const day = i + 1;
				const key = `${year}-${pad2(m + 1)}-${pad2(day)}`;
				const { items = [], summary } = getDay(key);
				const count = items.length;
				const selected = key === selectedKey;
				const chips = items.slice(0, maxChips);
				const dots = items.slice(0, MAX_DOTS);
				const detail = summary ?? (count ? `${count} item${count > 1 ? "s" : ""}` : "");
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onSelect(key),
					"aria-pressed": selected,
					"aria-current": key === todayKey ? "date" : void 0,
					"aria-label": `${day} ${monthLabel}${detail ? `, ${detail}` : ""}`,
					className: cn("lift flex min-w-0 flex-col items-center justify-start gap-0.5 overflow-hidden rounded-lg border px-0.5 py-1.5 text-sm transition-colors", withChips ? "h-14 sm:h-auto sm:min-h-[5.5rem]" : "h-14", count > 0 && "frost-soft border-primary/40 font-semibold", key === todayKey && "ring-1 ring-primary", selected && "bg-primary text-primary-foreground shadow-md"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: day }),
						summary ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("max-w-full truncate text-[11px] leading-tight", !selected && "opacity-80"),
							children: summary
						}) : null,
						!summary && count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							"aria-hidden": "true",
							className: cn("flex items-center justify-center gap-0.5", withChips && "sm:hidden"),
							children: [dots.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "size-1.5 rounded-full ring-1 ring-background/60",
								style: { backgroundColor: it.color }
							}, it.id)), count > MAX_DOTS ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] leading-none",
								children: ["+", count - MAX_DOTS]
							}) : null]
						}) : null,
						!summary && withChips && count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							"aria-hidden": "true",
							className: "hidden w-full min-w-0 flex-col gap-0.5 sm:flex",
							children: [chips.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block w-full truncate rounded border-l-[3px] bg-muted px-1 text-left text-[11px] font-normal leading-4 text-foreground",
								style: { borderLeftColor: it.color },
								children: it.label
							}, it.id)), count > chips.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-left text-[11px] font-normal leading-4",
								children: [
									"+",
									count - chips.length,
									" more"
								]
							}) : null]
						}) : null
					]
				}, key);
			})]
		})]
	});
}
//#endregion
export { CalendarMonthGrid as t };
