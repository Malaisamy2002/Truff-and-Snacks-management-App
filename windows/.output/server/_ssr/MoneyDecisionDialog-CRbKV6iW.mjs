import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { Hr as toMoneyDecision, un as money } from "./biz-DhCD0ju1.mjs";
import { n as Button } from "./arrange-mode-DuiNpMo2.mjs";
import { d as DialogContent, f as DialogDescription, h as DialogTitle, m as DialogHeader, p as DialogFooter, u as Dialog } from "./alert-dialog-CoIYVYhN.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
import { n as LayoutParts, t as LayoutPart } from "./LayoutSection-CkVXA-dK.mjs";
import { n as RadioGroupItem, t as RadioGroup } from "./radio-group-COn1MPfT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/MoneyDecisionDialog-CRbKV6iW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* The refund-or-keep question, shared by every cancel path (invoice, snack
* bill, a paid bill moved back to unpaid): the owner either pays the money
* back (a drawer outflow, never income) or keeps it (forfeited income).
*/
function MoneyChoice({ amount, choice, mode, onChoice, onMode, refundText = "Refund it - the money is paid back to the customer", keepText = "Keep it - counted as your income", idPrefix = "money" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 rounded-2xl border p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
				className: "text-sm font-medium",
				children: [money(amount), " was already received. What happens to it?"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioGroup, {
				value: choice ?? "",
				onValueChange: (v) => onChoice(v),
				className: "gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
						id: `${idPrefix}-refund`,
						value: "refund",
						className: "mt-0.5"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: `${idPrefix}-refund`,
						className: "flex-1",
						children: refundText
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
						id: `${idPrefix}-keep`,
						value: "keep",
						className: "mt-0.5"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: `${idPrefix}-keep`,
						className: "flex-1",
						children: keepText
					})]
				})]
			}),
			choice === "refund" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
				value: mode,
				onValueChange: (v) => onMode(v),
				className: "flex gap-4 pl-6",
				"aria-label": "Refund paid by",
				children: ["Cash", "UPI"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
						id: `${idPrefix}-mode-${m}`,
						value: m
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						htmlFor: `${idPrefix}-mode-${m}`,
						children: ["Paid back by ", m]
					})]
				}, m))
			})
		]
	});
}
/**
* Pop-up for a single record that already received money (a snack bill being
* voided, a paid bill being marked unpaid). The caller supplies the wording.
*/
function MoneyDecisionDialog({ open, onOpenChange, title, intro, amount, refundText, keepText, confirmLabel, busy, onConfirm }) {
	const [choice, setChoice] = (0, import_react.useState)(null);
	const [mode, setMode] = (0, import_react.useState)("Cash");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (next) => {
			if (next) {
				setChoice(null);
				setMode("Cash");
			}
			onOpenChange(next);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: intro })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
			surfaceId: "surface.money-decision",
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "surface.money-decision.summary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Nothing is deleted. The receipts stay on file either way."
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "surface.money-decision.choice",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoneyChoice, {
						amount,
						choice,
						mode,
						onChoice: setChoice,
						onMode: setMode,
						...refundText ? { refundText } : {},
						...keepText ? { keepText } : {},
						idPrefix: "md"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "surface.money-decision.actions",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "h-12 w-full",
						disabled: !choice || busy,
						onClick: () => choice && onConfirm(toMoneyDecision(choice, mode)),
						children: confirmLabel
					}) })
				})
			]
		})] })
	});
}
//#endregion
export { MoneyDecisionDialog as n, MoneyChoice as t };
