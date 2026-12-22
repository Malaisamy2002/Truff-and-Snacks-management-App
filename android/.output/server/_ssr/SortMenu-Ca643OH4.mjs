import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { i as ArrowDownAZ, n as Calendar$1, r as ArrowUpAZ, t as ChevronLeft } from "../_libs/lucide-react3.mjs";
import { o as ChevronDown, t as X } from "../_libs/lucide-react16.mjs";
import { t as ChevronRight } from "../_libs/lucide-react17.mjs";
import { d as cn } from "./receipt-storage-Cfwc252O.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { Ht as formatDMY } from "./biz-PA5RPPvM.mjs";
import { i as buttonVariants, n as Button } from "./arrange-mode-ga5NNdxy.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-M3trfhPx.mjs";
import { n as getDefaultClassNames, t as DayPicker } from "../_libs/react-day-picker.mjs";
import { i as PopoverTrigger$1, n as PopoverContent$1, r as PopoverPortal, t as Popover$1 } from "../_libs/radix-ui__react-popover.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SortMenu-Ca643OH4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PREFIX = "ks:sort:";
function readSortState(storageKey, fallback) {
	if (typeof window === "undefined") return fallback;
	try {
		const raw = window.localStorage.getItem(PREFIX + storageKey);
		if (!raw) return fallback;
		const parsed = JSON.parse(raw);
		if (!parsed.field || parsed.dir !== "asc" && parsed.dir !== "desc") return fallback;
		return {
			field: parsed.field,
			dir: parsed.dir
		};
	} catch {
		return fallback;
	}
}
function writeSortState(storageKey, value) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(PREFIX + storageKey, JSON.stringify(value));
}
/**
* Shared sort-state hook: persists { field, dir } to localStorage under a
* per-section key, so a user's sort choice (e.g. on Bills) survives a reload.
*
* @param storageKey unique key for this section, e.g. "bills", "turf-bookings"
* @param options the sortable fields for this section (used to look up defaultDir)
* @param initial the field/dir to use the very first time (before anything is saved)
*/
function useSortState(storageKey, options, initial) {
	const [state, setState] = (0, import_react.useState)(() => {
		const saved = readSortState(storageKey, initial);
		return options.some((o) => o.value === saved.field) ? saved : initial;
	});
	(0, import_react.useEffect)(() => {
		writeSortState(storageKey, state);
	}, [storageKey, state]);
	const setField = (0, import_react.useCallback)((field) => {
		setState((prev) => {
			if (prev.field === field) return prev;
			return {
				field,
				dir: options.find((o) => o.value === field)?.defaultDir ?? "desc"
			};
		});
	}, [options]);
	const toggleDir = (0, import_react.useCallback)(() => {
		setState((prev) => ({
			...prev,
			dir: prev.dir === "asc" ? "desc" : "asc"
		}));
	}, []);
	/** Cycle to a specific field, useful for single-button "sort by X" UIs. */
	const cycle = (0, import_react.useCallback)((field, dir) => {
		setState({
			field,
			dir
		});
	}, []);
	return {
		field: state.field,
		dir: state.dir,
		setField,
		toggleDir,
		cycle
	};
}
/** Generic comparator helper: compares two values honoring asc/desc. */
function compareBy(a, b, dir) {
	const cmp = typeof a === "string" ? a.localeCompare(b) : a - b;
	return dir === "asc" ? cmp : -cmp;
}
/**
* A short filename-safe suffix describing the current sort, e.g. "date-desc".
* Append to export filenames so an exported file's row order isn't a mystery
* later (e.g. `bills-${sortSuffix(sort.field, sort.dir)}`).
*/
function sortSuffix(field, dir) {
	return `${field}-${dir}`;
}
/**
* A calendar `Date` (picked in the user's local timezone, e.g. from the
* calendar-popup date picker) rendered as a plain `YYYY-MM-DD` key — the
* same shape the app already stores for booking_date/sale_date/spent_at and
* derives (via dayKey) for bill_date. Deliberately uses local getters, not
* UTC, so the day the user clicked is the day that comes back.
*/
function dateKeyFromDate(d) {
	const pad = (n) => String(n).padStart(2, "0");
	return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
/**
* Frosted section heading used to group content inside every tab:
* mono micro-label, display title, optional hint and right-side action.
*/
function SectionHeading({ eyebrow, title, hint, icon: Icon, action, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 items-center gap-3",
			children: [Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "frost-soft grid size-9 shrink-0 place-items-center rounded-xl border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-primary" })
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [
					eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "micro-label truncate",
						children: eyebrow
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "page-title line-clamp-2",
						children: title
					}),
					hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "line-clamp-2 text-xs text-muted-foreground",
						children: hint
					}) : null
				]
			})]
		}), action ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-w-0 max-w-full sm:ml-auto",
			children: action
		}) : null]
	});
}
function Calendar({ className, classNames, showOutsideDays = true, captionLayout = "label", buttonVariant = "ghost", formatters, components, ...props }) {
	const defaultClassNames = getDefaultClassNames();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayPicker, {
		showOutsideDays,
		className: cn("bg-background group/calendar p-3 [--cell-size:2rem] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent", String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`, String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`, className),
		captionLayout,
		formatters: {
			formatMonthDropdown: (date) => date.toLocaleString("default", { month: "short" }),
			...formatters
		},
		classNames: {
			root: cn("w-fit", defaultClassNames.root),
			months: cn("relative flex flex-col gap-4 md:flex-row", defaultClassNames.months),
			month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
			nav: cn("absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1", defaultClassNames.nav),
			button_previous: cn(buttonVariants({ variant: buttonVariant }), "h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50", defaultClassNames.button_previous),
			button_next: cn(buttonVariants({ variant: buttonVariant }), "h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50", defaultClassNames.button_next),
			month_caption: cn("flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)", defaultClassNames.month_caption),
			dropdowns: cn("flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium", defaultClassNames.dropdowns),
			dropdown_root: cn("has-focus:border-ring border-input shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] relative rounded-md border", defaultClassNames.dropdown_root),
			dropdown: cn("bg-popover absolute inset-0 opacity-0", defaultClassNames.dropdown),
			caption_label: cn("select-none font-medium", captionLayout === "label" ? "text-sm" : "[&>svg]:text-muted-foreground flex h-8 items-center gap-1 rounded-md pl-2 pr-1 text-sm [&>svg]:size-3.5", defaultClassNames.caption_label),
			table: "w-full border-collapse",
			weekdays: cn("flex", defaultClassNames.weekdays),
			weekday: cn("text-muted-foreground flex-1 select-none rounded-md text-[0.8rem] font-normal", defaultClassNames.weekday),
			week: cn("mt-2 flex w-full", defaultClassNames.week),
			week_number_header: cn("w-(--cell-size) select-none", defaultClassNames.week_number_header),
			week_number: cn("text-muted-foreground select-none text-[0.8rem]", defaultClassNames.week_number),
			day: cn("group/day relative aspect-square h-full w-full select-none p-0 text-center [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md", defaultClassNames.day),
			range_start: cn("bg-accent rounded-l-md", defaultClassNames.range_start),
			range_middle: cn("rounded-none", defaultClassNames.range_middle),
			range_end: cn("bg-accent rounded-r-md", defaultClassNames.range_end),
			today: cn("bg-accent text-accent-foreground rounded-md data-[selected=true]:rounded-none", defaultClassNames.today),
			outside: cn("text-muted-foreground aria-selected:text-muted-foreground", defaultClassNames.outside),
			disabled: cn("text-muted-foreground opacity-50", defaultClassNames.disabled),
			hidden: cn("invisible", defaultClassNames.hidden),
			...classNames
		},
		components: {
			Root: ({ className, rootRef, ...props }) => {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-slot": "calendar",
					ref: rootRef,
					className: cn(className),
					...props
				});
			},
			Chevron: ({ className, orientation, ...props }) => {
				if (orientation === "left") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
					className: cn("size-4", className),
					...props
				});
				if (orientation === "right") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
					className: cn("size-4", className),
					...props
				});
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					className: cn("size-4", className),
					...props
				});
			},
			DayButton: CalendarDayButton,
			WeekNumber: ({ children, ...props }) => {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					...props,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex size-(--cell-size) items-center justify-center text-center",
						children
					})
				});
			},
			...components
		},
		...props
	});
}
function CalendarDayButton({ className, day, modifiers, ...props }) {
	const defaultClassNames = getDefaultClassNames();
	const ref = import_react.useRef(null);
	import_react.useEffect(() => {
		if (modifiers["focused"]) ref.current?.focus();
	}, [modifiers]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		ref,
		variant: "ghost",
		size: "icon",
		"data-day": day.date.toLocaleDateString(),
		"data-selected-single": modifiers["selected"] && !modifiers["range_start"] && !modifiers["range_end"] && !modifiers["range_middle"],
		"data-range-start": modifiers["range_start"],
		"data-range-end": modifiers["range_end"],
		"data-range-middle": modifiers["range_middle"],
		className: cn("data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 flex aspect-square h-auto w-full min-w-(--cell-size) flex-col gap-1 font-normal leading-none data-[range-end=true]:rounded-md data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-md group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] [&>span]:text-xs [&>span]:opacity-70", defaultClassNames.day, className),
		...props
	});
}
var Popover = Popover$1;
var PopoverTrigger = PopoverTrigger$1;
var PopoverContent = import_react.forwardRef(({ className, align = "center", sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent$1, {
	ref,
	align,
	sideOffset,
	className: cn("z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)", className),
	...props
}) }));
PopoverContent.displayName = PopoverContent$1.displayName;
/**
* One consistent "Sort by [field] [asc/desc]" control for card headers.
* Pairs with the useSortState hook in src/lib/sort.ts.
*/
function SortMenu({ options, field, dir, onFieldChange, onToggleDir, className, dateField, selectedDate, onSelectDate }) {
	const showDatePopup = dateField !== void 0 && field === dateField && !!onSelectDate;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex flex-wrap items-center gap-1.5 ${className ?? ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: field,
				onValueChange: (v) => onFieldChange(v),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
					className: "h-8 w-[9.5rem]",
					"aria-label": "Sort by",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Sort by" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: o.value,
					children: o.label
				}, o.value)) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "icon",
				variant: "outline",
				className: "h-8 w-8 shrink-0",
				onClick: onToggleDir,
				"aria-label": dir === "asc" ? "Sort ascending" : "Sort descending",
				title: dir === "asc" ? "Ascending" : "Descending",
				children: dir === "asc" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpAZ, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownAZ, { className: "h-4 w-4" })
			}),
			showDatePopup && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: selectedDate ? "default" : "outline",
					className: "h-8 w-8 shrink-0",
					"aria-label": "Pick a date",
					title: selectedDate ? `Showing ${formatDMY(selectedDate)}` : "Pick a date",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, { className: "h-4 w-4" })
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
				className: "w-auto p-0",
				align: "end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
					mode: "single",
					selected: selectedDate ? /* @__PURE__ */ new Date(`${selectedDate}T00:00:00`) : void 0,
					onSelect: (d) => onSelectDate?.(d ? dateKeyFromDate(d) : void 0),
					autoFocus: true
				}), selectedDate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t p-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						size: "sm",
						className: "w-full",
						onClick: () => onSelectDate?.(void 0),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mr-1 h-3.5 w-3.5" }), " Clear date"]
					})
				})]
			})] })
		]
	});
}
//#endregion
export { SectionHeading as a, sortSuffix as c, PopoverTrigger as i, useSortState as l, Popover as n, SortMenu as o, PopoverContent as r, compareBy as s, Calendar as t };
