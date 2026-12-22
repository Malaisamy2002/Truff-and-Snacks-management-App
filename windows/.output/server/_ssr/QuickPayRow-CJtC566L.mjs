import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { n as IndianRupee, r as Banknote, t as Smartphone } from "../_libs/lucide-react7.mjs";
import { t as Split } from "../_libs/lucide-react54.mjs";
import { m as errorMessage } from "./receipt-storage-Cfwc252O.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { An as pendingLabel, N as billDue, U as bookingDue, dr as rupees, it as cleanAmountInput, un as money, zi as useTabEntries } from "./biz-DhCD0ju1.mjs";
import { n as Button } from "./arrange-mode-DuiNpMo2.mjs";
import { t as Input } from "./input-DyzPKzE4.mjs";
import { i as useCollectBookingPayment, r as useCollectBillPayment } from "./collect-B20h_0mw.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-CoIYVYhN.mjs";
import { t as CollectPaymentDialog } from "./CollectPaymentDialog-BJol_hhC.mjs";
import { n as LayoutParts, t as LayoutPart } from "./LayoutSection-CkVXA-dK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/QuickPayRow-CJtC566L.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function paymentStateLabel(state, pending) {
	switch (state) {
		case "paid": return "Paid";
		case "partial":
		case "unpaid":
		case "moved": return pending === void 0 ? "Pending" : pendingLabel(pending);
		case "cancelled": return "Cancelled";
	}
}
/** Same three colors `BillsTab` already used for paid/unpaid/partial —
* this doesn't change any existing visible color, only centralizes it so
* a second caller (turf bookings) can match exactly rather than picking
* its own palette. "moved" reuses the neutral `secondary`-style treatment
* bills already use for their own "Moved to dues"/"On tab" badge. */
function paymentStateBadgeClass(state) {
	switch (state) {
		case "paid": return "bg-success text-success-foreground";
		case "partial": return "bg-warning text-warning-foreground";
		case "unpaid": return "bg-destructive text-destructive-foreground";
		case "moved": return "bg-secondary text-secondary-foreground";
		case "cancelled": return "bg-muted text-muted-foreground line-through";
	}
}
/**
* Derives a payment state for a record that doesn't store one directly
* (a turf booking only stores `advance_paid`, not a paid/unpaid/partial
* enum the way a bill does). Callers pass in numbers/flags they've
* already computed via the existing `bookingCashCollected()` /
* `bookingDue()` / `bookingMovedToDues()` helpers in `dues.ts` — this
* function does no data lookups of its own, only the same three-way
* classification `BillsTab` already applies to a bill's stored status.
*/
function derivePaymentState(args) {
	if (args.moved) return "moved";
	if (args.due <= 0) return "paid";
	if (args.paid > 0) return "partial";
	return "unpaid";
}
/**
* One-tap payment shortcuts and partial payment entry for a single bill.
* Every collection is recorded as real payment rows (lib/collect.ts), so a
* bill can be paid part cash / part UPI and the cash drawer and the
* Cash/Online split see exactly which part arrived in which mode.
*
* Used for merged bills too — collecting further money against a bill that
* already carries over other records' merged-in payments works exactly the
* same way (recordPayment just appends more rows), so there is no reason to
* restrict a merged bill to cash-only the way this row used to.
*/
function QuickPayRow({ bill }) {
	const collect = useCollectBillPayment();
	const { data: tabEntries = [] } = useTabEntries();
	const due = billDue(bill, tabEntries);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickPayControls, {
		due,
		label: bill.invoice_no,
		onCollect: (entries) => collect.mutateAsync({
			bill,
			tabEntries,
			entries
		})
	});
}
/** Layout & arrangement ids of the four turf quick-pay buttons — registered
* in SECTION_PARTS["turf.bookings"] (lib/layout-parts.ts) so each can be
* shown or hidden from Layout & arrangement. */
var TURF_PAY_PARTS = {
	cash: "turf.bookings.pay-cash",
	upi: "turf.bookings.pay-upi",
	split: "turf.bookings.pay-split",
	part: "turf.bookings.pay-part"
};
/** The same four controls inside the Turf tab's "Pending dues" list — their
* own Layout & arrangement parts so each list can be arranged separately. */
var TURF_DUES_PAY_PARTS = {
	cash: "turf.pending-dues.pay-cash",
	upi: "turf.pending-dues.pay-upi",
	split: "turf.pending-dues.pay-split",
	part: "turf.pending-dues.pay-part"
};
/**
* Same Paid · Cash / Paid · UPI / Split / Part payment controls for a turf
* booking, shown on the booking card in the Turf section. Money goes through
* collectBookingPayment (lib/collect.ts) — real payment rows — exactly like
* the existing "Mark paid" button, so nothing here can drift from it.
*/
function TurfQuickPayRow({ booking, placement = "card" }) {
	const collect = useCollectBookingPayment();
	const { data: tabEntries = [] } = useTabEntries();
	const due = bookingDue(booking, tabEntries);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickPayControls, {
		due,
		label: booking.booking_no,
		description: booking.customer_name,
		confirmSummary: true,
		parts: placement === "dues" ? TURF_DUES_PAY_PARTS : TURF_PAY_PARTS,
		onCollect: (entries) => collect.mutateAsync({
			booking,
			tabEntries,
			entries,
			markCompleted: true
		})
	});
}
/** Wraps a control in its Layout & arrangement part when it has an id. */
function Slot({ id, children }) {
	return id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
		id,
		children
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
/** The shared one-tap payment controls (see QuickPayRow / TurfQuickPayRow). */
function QuickPayControls({ due, label, description, onCollect, confirmSummary = false, parts }) {
	const [part, setPart] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [dialog, setDialog] = (0, import_react.useState)(null);
	const [confirmFull, setConfirmFull] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(null);
	const record = async (entries) => {
		const total = entries.reduce((s, e) => s + e.amount, 0);
		await onCollect(entries);
		const modes = [...new Set(entries.map((e) => e.mode))].join(" + ");
		toast.success(total >= due ? `Paid via ${modes}` : `Recorded ${money(total)} via ${modes} · Due ${money(Math.max(0, due - total))}`);
	};
	const payEntries = async (entries) => {
		if (busy) return;
		setBusy(true);
		try {
			await record(entries);
			setPart("");
		} catch (e) {
			toast.error(errorMessage(e, "Could not record payment"));
		} finally {
			setBusy(false);
		}
	};
	const payFull = (mode) => payEntries([{
		amount: due,
		mode
	}]);
	const askFull = (mode) => {
		if (confirmSummary) setPending([{
			amount: due,
			mode
		}]);
		else setConfirmFull(mode);
	};
	const payPart = async () => {
		if (busy) return;
		const amt = rupees(Number(part));
		if (!amt || amt <= 0) {
			toast.error("Enter an amount");
			return;
		}
		setDialog({ amount: Math.min(amt, due) });
	};
	const pendingTotal = (pending ?? []).reduce((s, e) => s + e.amount, 0);
	const dueAfter = Math.max(0, due - pendingTotal);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			due > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slot, {
					id: parts?.cash,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "lift h-12",
						disabled: busy,
						onClick: () => askFull("Cash"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, { className: "size-4" }), " Paid · Cash"]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slot, {
					id: parts?.upi,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "lift h-12",
						variant: "secondary",
						disabled: busy,
						onClick: () => askFull("UPI"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "size-4" }), " Paid · UPI"]
					})
				})]
			}),
			due > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slot, {
				id: parts?.split,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					size: "sm",
					className: "w-full justify-center text-primary",
					disabled: busy,
					onClick: () => setDialog({ amount: due }),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Split, { className: "size-4" }), " Split cash + online"]
				})
			}),
			due > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slot, {
				id: parts?.part,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndianRupee, { className: "absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-12 pl-9",
							type: "text",
							inputMode: "decimal",
							placeholder: `Part payment (due ${due})`,
							value: part,
							onChange: (e) => setPart(cleanAmountInput(e.target.value))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						className: "h-12",
						disabled: busy,
						onClick: payPart,
						children: "Record"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: confirmFull !== null,
				onOpenChange: (o) => {
					if (!o) setConfirmFull(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Confirm payment" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
					"Record ",
					money(due),
					" for ",
					label,
					" as paid in ",
					confirmFull,
					"? This writes payment rows and updates reports."
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: (e) => {
						e.preventDefault();
						const m = confirmFull;
						setConfirmFull(null);
						if (m) payFull(m);
					},
					children: "Confirm"
				})] })] })
			}),
			confirmSummary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: pending !== null,
				onOpenChange: (o) => {
					if (!o && !busy) setPending(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Confirm payment" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
					surfaceId: "surface.turf-pay-confirm",
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
							id: "surface.turf-pay-confirm.summary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1 text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"Record",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-foreground",
											children: money(pendingTotal)
										}),
										" ",
										"for ",
										label,
										description ? ` · ${description}` : "",
										"?"
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: (pending ?? []).map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										e.mode,
										" · ",
										money(e.amount)
									] }, i)) })]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
							id: "surface.turf-pay-confirm.due-after",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									dueAfter > 0 ? `Still due after this: ${money(dueAfter)}` : "This clears the booking — it will be marked paid.",
									" ",
									"This writes payment rows and updates reports."
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
							id: "surface.turf-pay-confirm.actions",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
								disabled: busy,
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
								disabled: busy,
								onClick: (e) => {
									e.preventDefault();
									const entries = pending;
									if (!entries) return;
									payEntries(entries).finally(() => setPending(null));
								},
								children: "Confirm"
							})] })
						})
					]
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollectPaymentDialog, {
				open: dialog !== null,
				onOpenChange: (o) => {
					if (!o) setDialog(null);
				},
				title: `Collect for ${label}`,
				description,
				due,
				initialAmount: dialog?.amount ?? due,
				onConfirm: async (entries) => {
					if (confirmSummary) {
						setPending(entries);
						return;
					}
					await record(entries);
					setPart("");
				}
			})
		]
	});
}
//#endregion
export { paymentStateLabel as a, paymentStateBadgeClass as i, TurfQuickPayRow as n, derivePaymentState as r, QuickPayRow as t };
