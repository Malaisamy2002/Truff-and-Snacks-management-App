import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as QrCode } from "../_libs/lucide-react42.mjs";
import { d as cn, m as errorMessage } from "./receipt-storage-Cfwc252O.mjs";
import { b as usePrintSettings } from "./print-DrmKwY7M.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { it as cleanAmountInput, un as money } from "./biz-PA5RPPvM.mjs";
import { n as Button } from "./arrange-mode-ga5NNdxy.mjs";
import { t as Input } from "./input-DyzPKzE4.mjs";
import { d as DialogContent, f as DialogDescription, h as DialogTitle, m as DialogHeader, p as DialogFooter, u as Dialog } from "./alert-dialog-BJZccZIv.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
import { a as draftAmounts, c as singleModeDraft, n as UpiPayDialog, o as planSplit, s as restOf, t as ONLINE_MODES_FOR_SPLIT } from "./split-payment-Cr8G_hQi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CollectPaymentDialog-unFXB9OV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* The shared "how was this paid?" control: a Cash amount and an Online
* amount (UPI or Card) that together make one collection. Used by every
* screen that takes money, so a ₹1000 due can be ₹500 cash + ₹500 UPI
* everywhere and always ends up as separate payment rows (lib/payments.ts).
*
* The boxes are NOT auto-balanced (typing 200 cash must not silently turn a
* part payment into a full one); the small "₹… rest" button fills the other
* box with what is still owed.
*/
function SplitPaymentFields({ due, value, onChange, disabled = false }) {
	const uid = (0, import_react.useId)();
	const plan = planSplit(due, value);
	const { settings } = usePrintSettings();
	const upiId = settings.upiId.trim();
	const [qr, setQr] = (0, import_react.useState)(null);
	const { cash, online } = draftAmounts(value);
	const anyTyped = cash > 0 || online > 0;
	const restForCash = restOf(due, String(online));
	const restForOnline = restOf(due, String(cash));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: `${uid}-cash`,
							children: "Cash"
						}), online > 0 && restForCash && restForCash !== String(cash) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							className: "h-6 px-1.5 text-xs text-primary",
							disabled,
							onClick: () => onChange({
								...value,
								cash: restForCash
							}),
							children: [
								"₹",
								restForCash,
								" rest"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: `${uid}-cash`,
						type: "text",
						inputMode: "decimal",
						placeholder: "0",
						disabled,
						value: value.cash,
						onChange: (e) => onChange({
							...value,
							cash: cleanAmountInput(e.target.value)
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: `${uid}-online`,
								children: value.onlineMode
							}),
							value.onlineMode === "UPI" && online > 0 && upiId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								size: "sm",
								className: "h-6 px-1.5 text-xs",
								"aria-label": "Show QR for the online part",
								onClick: () => setQr(online),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "size-3.5" })
							}),
							cash > 0 && restForOnline && restForOnline !== String(online) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "ghost",
								size: "sm",
								className: "h-6 px-1.5 text-xs text-primary",
								disabled,
								onClick: () => onChange({
									...value,
									online: restForOnline
								}),
								children: [
									"₹",
									restForOnline,
									" rest"
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: `${uid}-online`,
						type: "text",
						inputMode: "decimal",
						placeholder: "0",
						disabled,
						value: value.online,
						onChange: (e) => onChange({
							...value,
							online: cleanAmountInput(e.target.value)
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 text-xs text-muted-foreground",
				role: "group",
				"aria-label": "Online payment type",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Online paid by" }), ONLINE_MODES_FOR_SPLIT.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					size: "sm",
					variant: value.onlineMode === m ? "default" : "outline",
					className: cn("h-7 px-3 text-xs"),
					"aria-pressed": value.onlineMode === m,
					disabled,
					onClick: () => onChange({
						...value,
						onlineMode: m
					}),
					children: m
				}, m))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("text-sm", !plan.ok && anyTyped ? "text-destructive" : "text-muted-foreground"),
				"aria-live": "polite",
				children: !anyTyped ? `${money(due)} owed` : plan.ok ? `Collecting ${money(plan.total)} · ${plan.remaining > 0 ? `${money(plan.remaining)} still owed` : "settles it"}` : plan.error
			}),
			qr !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpiPayDialog, {
				open: true,
				onOpenChange: (o) => {
					if (!o) setQr(null);
				},
				upiId,
				payeeName: settings.upiPayeeName?.trim() || settings.shopName,
				note: "Split payment (online part)",
				amount: qr
			})
		]
	});
}
/**
* "Collect payment" with the cash/online split. Opens pre-filled with the
* whole amount in one mode (so the usual one-mode payment is two taps) and
* lets the person divide it — ₹500 cash + ₹500 UPI — or take only part.
* `onConfirm` receives ready-to-record entries; the caller records them
* through lib/collect.ts.
*/
function CollectPaymentDialog({ open, onOpenChange, title = "Collect payment", description, due, initialAmount, defaultMode = "Cash", requireFull = false, onConfirm }) {
	const start = () => singleModeDraft(initialAmount ?? due, defaultMode === "Card" ? "Card" : defaultMode);
	const [draft, setDraft] = (0, import_react.useState)(start);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const { settings } = usePrintSettings();
	const upiId = settings.upiId.trim();
	const [qrPay, setQrPay] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (open) setDraft(start());
	}, [
		open,
		due,
		initialAmount,
		defaultMode
	]);
	const plan = planSplit(due, draft);
	const ready = plan.ok && (!requireFull || plan.remaining <= 0);
	const submit = async () => {
		if (!ready || busy) return;
		setBusy(true);
		try {
			await onConfirm(plan.entries);
			onOpenChange(false);
		} catch (e) {
			toast.error(errorMessage(e, "Could not record payment"));
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: description ?? (requireFull ? `${money(due)} owed — settling needs the whole amount. Split it between cash and online if needed.` : `${money(due)} owed. Split it between cash and online if needed.`) })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitPaymentFields, {
					due,
					value: draft,
					onChange: setDraft,
					disabled: busy
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							disabled: busy,
							onClick: () => onOpenChange(false),
							children: "Cancel"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							disabled: busy || !upiId,
							title: upiId ? void 0 : "Set your UPI ID in Settings",
							onClick: () => setQrPay(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "mr-1 size-4" }), " Paid via QR"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							disabled: !ready || busy,
							onClick: submit,
							children: plan.ok ? `Collect ${money(plan.total)}` : "Collect"
						})
					]
				}),
				qrPay && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpiPayDialog, {
					open: qrPay,
					onOpenChange: setQrPay,
					upiId,
					payeeName: settings.upiPayeeName?.trim() || settings.shopName,
					note: title,
					amount: Number(draft.online) > 0 ? Number(draft.online) : due
				})
			]
		})
	});
}
//#endregion
export { SplitPaymentFields as n, CollectPaymentDialog as t };
