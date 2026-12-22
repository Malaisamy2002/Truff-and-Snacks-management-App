import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { o as ChevronDown } from "../_libs/lucide-react16.mjs";
import { d as cn } from "./receipt-storage-Cfwc252O.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { a as AccordionTrigger$1, i as AccordionItem$1, n as AccordionContent$1, r as AccordionHeader, t as Accordion$1 } from "../_libs/radix-ui__react-accordion.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SettingsSection-vjbfdHBL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Accordion = Accordion$1;
var AccordionItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionItem$1, {
	ref,
	className: cn("border-b", className),
	...props
}));
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionHeader, {
	className: "flex min-w-0 flex-1",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionTrigger$1, {
		ref,
		className: cn("flex flex-1 items-center justify-between py-4 text-sm font-medium cursor-pointer transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" })]
	})
}));
AccordionTrigger.displayName = AccordionTrigger$1.displayName;
var AccordionContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent$1, {
	ref,
	className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("pb-4 pt-0", className),
		children
	})
}));
AccordionContent.displayName = AccordionContent$1.displayName;
/**
* One collapsible block inside the Settings accordion — a tap-to-expand
* dropdown per section (Appearance, Pricing, Backup, …) instead of one long
* scroll. `action` (e.g. a sort menu) renders next to the chevron, outside
* the trigger's own click target, so tapping it doesn't also toggle the
* section open/closed.
*/
function SettingsSection({ value, eyebrow, title, hint, icon: Icon, action, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
		value,
		id: `settings-section-${value}`,
		className: cn("frost overflow-hidden rounded-2xl border px-4", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
				className: "py-4 hover:no-underline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex min-w-0 items-center gap-3",
					children: [Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "frost-soft grid size-9 shrink-0 place-items-center rounded-xl border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-primary" })
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "block min-w-0",
						children: [
							eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "micro-label block truncate",
								children: eyebrow
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "page-title block",
								children: title
							}),
							hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-xs text-muted-foreground",
								children: hint
							}) : null
						]
					})]
				})
			}), action ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0 self-end pb-2 sm:self-auto sm:pb-0",
				role: "presentation",
				onClick: (e) => e.stopPropagation(),
				children: action
			}) : null]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
			className: "pt-1",
			children
		})]
	});
}
//#endregion
export { SettingsSection as n, Accordion as t };
