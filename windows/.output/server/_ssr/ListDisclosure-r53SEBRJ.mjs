import { o as ChevronDown } from "../_libs/lucide-react16.mjs";
import { d as cn } from "./receipt-storage-Cfwc252O.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { t as usePersistedState } from "./ui-prefs-QlVgAG00.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ListDisclosure-r53SEBRJ.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Collapsible wrapper for the long record lists (bills, dues, snack sales,
* expenses, bookings, stock, customers). Closed by default so a screen opens
* short and tidy; the open/closed choice is remembered per list via
* `ks:ui:list:<storageKey>`.
*/
function ListDisclosure({ storageKey, label, count, hint, defaultOpen = false, className, children }) {
	const [open, setOpen] = usePersistedState(`list:${storageKey}`, defaultOpen, (v) => typeof v === "boolean");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("space-y-3", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			"aria-expanded": open,
			onClick: () => setOpen(!open),
			className: "frost-soft flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors hover:bg-accent/50",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex min-w-0 items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: cn("size-4 shrink-0 transition-transform", !open && "-rotate-90") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate text-sm font-medium",
						children: label
					}),
					typeof count === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "shrink-0 rounded-full border px-2 py-0.5 text-xs text-muted-foreground",
						children: count.toLocaleString("en-IN")
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "shrink-0 text-xs text-muted-foreground",
				children: hint ?? (open ? "Hide" : "Show")
			})]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-3",
			children
		})]
	});
}
//#endregion
export { ListDisclosure as t };
