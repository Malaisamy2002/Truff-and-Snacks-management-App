import { n as ArrowRight, r as ArrowDownRight, t as ArrowUpRight } from "../_libs/lucide-react4.mjs";
import { d as cn } from "./receipt-storage-Cfwc252O.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { n as CardContent, t as Card } from "./card-vg7WUlyy.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/HeroStat-DeZkYZjp.js
var import_jsx_runtime = require_jsx_runtime();
/** Small "% vs previous period" indicator with a direction arrow. */
function DeltaStat({ change, invert = false, label = "vs last month" }) {
	if (change === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-[11px] text-muted-foreground",
		children: [
			"No ",
			label,
			" data"
		]
	});
	const flat = Math.abs(change) < .05;
	const up = change > 0;
	const good = invert ? !up : up;
	const Icon = flat ? ArrowRight : up ? ArrowUpRight : ArrowDownRight;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: cn("flex items-center gap-1 text-[11px] font-medium", flat ? "text-muted-foreground" : good ? "text-success" : "text-destructive"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3.5 w-3.5" }),
			flat ? "0.0" : `${up ? "+" : ""}${change.toFixed(1)}`,
			"% ",
			label
		]
	});
}
var TONE_RING = {
	primary: "before:bg-primary",
	good: "before:bg-success",
	warn: "before:bg-warning",
	bad: "before:bg-destructive"
};
var TONE_TEXT = {
	primary: "text-foreground",
	good: "text-success",
	warn: "text-warning-foreground dark:text-warning",
	bad: "text-destructive"
};
var TONE_ICON_WRAP = {
	primary: "bg-primary/10 text-primary",
	good: "bg-success/10 text-success",
	warn: "bg-warning/15 text-warning-foreground dark:text-warning",
	bad: "bg-destructive/10 text-destructive"
};
/** Large hero figure — reserved for the one or two numbers that matter most. */
function HeroStat({ label, value, hint, icon: Icon, tone = "primary", footer }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: cn("lift relative overflow-hidden before:absolute before:inset-y-0 before:left-0 before:w-1", TONE_RING[tone]),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 sm:flex sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "micro-label min-w-0 truncate",
						children: label
					}), Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("grid size-9 shrink-0 place-items-center rounded-xl", TONE_ICON_WRAP[tone]),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: cn("stat-hero mt-3", TONE_TEXT[tone]),
					children: value
				}),
				hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: hint
				}) : null,
				footer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: footer
				}) : null
			]
		})
	});
}
/** Compact supporting figure for the demoted metric strip. */
function MiniStat({ label, value, hint, icon: Icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "frost-soft lift border-none p-0 shadow-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "flex h-full flex-col p-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-1 sm:flex sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "micro-label min-w-0 break-words leading-snug",
						children: label
					}), Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3.5 w-3.5 shrink-0 text-muted-foreground" }) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "stat-value mt-auto break-words pt-1 text-base leading-tight",
					children: value
				}),
				hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-muted-foreground",
					children: hint
				}) : null
			]
		})
	});
}
//#endregion
export { HeroStat as n, MiniStat as r, DeltaStat as t };
