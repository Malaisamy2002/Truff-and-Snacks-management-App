import { o as __toESM } from "../_runtime.mjs";
import { u as isAndroid } from "./desktop-dn9qHbF3.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as Download } from "../_libs/lucide-react25.mjs";
import { n as Printer } from "../_libs/lucide-react41.mjs";
import { a as PAPER_TYPES, b as usePrintSettings, s as PRINT_METHOD_OPTIONS } from "./print-DrmKwY7M.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { Hr as toMoneyDecision, un as money } from "./biz-PA5RPPvM.mjs";
import { n as Button } from "./arrange-mode-ga5NNdxy.mjs";
import { d as DialogContent, f as DialogDescription, h as DialogTitle, m as DialogHeader, p as DialogFooter, u as Dialog } from "./alert-dialog-BJZccZIv.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
import { n as LayoutParts, t as LayoutPart } from "./LayoutSection-D1ObV2E3.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-M3trfhPx.mjs";
import { d as printReceipt, i as buildReceiptPdf, s as downloadReceipt } from "./receipt-CoX3ty87.mjs";
import { n as ToggleGroupItem, t as ToggleGroup } from "./toggle-group-CM3dbYdq.mjs";
import { n as RadioGroupItem, t as RadioGroup } from "./radio-group-COn1MPfT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/MoneyDecisionDialog-C_IXEIbV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Windows-only "preview before printing" flow. Renders the *actual* document
* (not a sample, unlike the Settings → Print "Preview layout" button) with
* quick, per-print overrides for paper, copies, and print method.
*
* Deliberately not wired into the existing Print buttons across the app —
* those stay a single click, unchanged, for the operator who already knows
* their setup. This is an additional "Preview" action next to them for
* anyone who wants to check a layout or try a different paper size for one
* receipt without leaving the screen or touching their saved defaults.
*
* Overrides made here are never written back to Settings → Print — closing
* or printing from this dialog discards them. That is a deliberate choice:
* a customer who wants an A4 copy "just this once" shouldn't silently
* change what every future thermal receipt prints on.
*/
function PrintPreviewDialog({ request, onOpenChange }) {
	const { settings: savedSettings } = usePrintSettings();
	const [paper, setPaper] = (0, import_react.useState)(savedSettings.paper);
	const [copies, setCopies] = (0, import_react.useState)(savedSettings.copies);
	const [printMethod, setPrintMethod] = (0, import_react.useState)(savedSettings.printMethod);
	const [previewUrl, setPreviewUrl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!request) return;
		setPaper(savedSettings.paper);
		setCopies(savedSettings.copies);
		setPrintMethod(savedSettings.printMethod);
	}, [request]);
	const effectiveSettings = (0, import_react.useMemo)(() => ({
		...savedSettings,
		paper,
		copies,
		printMethod
	}), [
		savedSettings,
		paper,
		copies,
		printMethod
	]);
	(0, import_react.useEffect)(() => {
		if (!request) {
			setPreviewUrl(null);
			return;
		}
		try {
			const pdf = buildReceiptPdf(request.doc, effectiveSettings);
			const url = URL.createObjectURL(pdf.output("blob"));
			setPreviewUrl(url);
			return () => URL.revokeObjectURL(url);
		} catch {
			setPreviewUrl(null);
			return;
		}
	}, [request, effectiveSettings]);
	const close = () => onOpenChange(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: request !== null,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "grid h-[85dvh] max-w-4xl grid-rows-[auto_auto_minmax(0,1fr)] gap-3 p-4 sm:rounded-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "pr-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: request ? `Preview — ${request.doc.docNo}` : "Preview" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "This is the actual receipt, laid out with the paper and copies chosen below. Changes here apply to this print only — Settings → Print keeps its own saved defaults." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end gap-3 rounded-lg border bg-muted/40 p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							htmlFor: "preview-paper",
							className: "flex flex-col gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "Paper / printer type"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: paper,
								onValueChange: (v) => setPaper(v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									id: "preview-paper",
									className: "w-56",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: PAPER_TYPES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: p.id,
									children: p.label
								}, p.id)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							htmlFor: "preview-copies",
							className: "flex flex-col gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "Copies"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: String(copies),
								onValueChange: (v) => setCopies(Number(v)),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									id: "preview-copies",
									className: "w-20",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: [
									1,
									2,
									3,
									4,
									5
								].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: String(n),
									children: n
								}, n)) })]
							})]
						}),
						!isAndroid() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "Print method"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroup, {
								type: "single",
								variant: "outline",
								value: printMethod,
								onValueChange: (v) => v && setPrintMethod(v),
								children: PRINT_METHOD_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroupItem, {
									value: opt.id,
									className: "text-xs",
									children: opt.label
								}, opt.id))
							})]
						})
					]
				}),
				previewUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("object", {
					"aria-label": "Receipt preview",
					className: "h-full min-h-0 w-full rounded-md border bg-muted",
					data: previewUrl,
					type: "application/pdf",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "p-4 text-sm text-muted-foreground",
						children: "PDF preview is unavailable on this device."
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full min-h-0 w-full rounded-md border bg-muted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "gap-2 sm:justify-end",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: close,
							children: "Cancel"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: () => {
								if (!request) return;
								downloadReceipt(request.doc, effectiveSettings, request.section);
								close();
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1 h-4 w-4" }), " Download PDF"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: () => {
								if (!request) return;
								printReceipt(request.doc, effectiveSettings, request.section);
								close();
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "mr-1 h-4 w-4" }), " Print"]
						})
					]
				})
			]
		})
	});
}
/**
* Windows-only "preview before printing" flow. See `PrintPreviewDialog.tsx`
* for the dialog itself and the design notes; this hook just owns the
* open/closed request state so callers get `openPreview()` + a
* ready-to-render `previewDialog` element.
*/
function usePrintPreview() {
	const [request, setRequest] = (0, import_react.useState)(null);
	return {
		openPreview: (doc, section) => setRequest({
			doc,
			section
		}),
		previewDialog: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrintPreviewDialog, {
			request,
			onOpenChange: (open) => {
				if (!open) setRequest(null);
			}
		})
	};
}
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
export { MoneyDecisionDialog as n, usePrintPreview as r, MoneyChoice as t };
