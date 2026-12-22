import { o as __toESM } from "../_runtime.mjs";
import { t as INVOICE_SECTIONS } from "./desktop-dn9qHbF3.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as BookOpen } from "../_libs/lucide-react9.mjs";
import { o as ChevronDown, t as X } from "../_libs/lucide-react16.mjs";
import { t as CircleCheck } from "../_libs/lucide-react19.mjs";
import { a as CirclePlus, i as ClipboardPaste, r as HandCoins, t as Phone } from "../_libs/lucide-react20.mjs";
import { t as EllipsisVertical } from "../_libs/lucide-react26.mjs";
import { t as MessageCircle } from "../_libs/lucide-react37.mjs";
import { n as Pencil, t as Plus } from "../_libs/lucide-react38.mjs";
import { t as QrCode } from "../_libs/lucide-react42.mjs";
import { t as RotateCcw } from "../_libs/lucide-react46.mjs";
import { t as Search } from "../_libs/lucide-react49.mjs";
import { t as Split } from "../_libs/lucide-react54.mjs";
import { t as Trash2 } from "../_libs/lucide-react55.mjs";
import { t as UserPlus } from "../_libs/lucide-react59.mjs";
import { t as Users } from "../_libs/lucide-react60.mjs";
import { t as Wallet } from "../_libs/lucide-react61.mjs";
import { D as nowIso, f as db, m as errorMessage, x as newId } from "./receipt-storage-Cfwc252O.mjs";
import { y as usePrintSettings } from "./print-VttmTxbZ.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { F as billGrossTotal, Gi as useTurfBookings, H as bookingCashCollected, Hi as useTeamPlayerCount, Ht as formatDMY, I as billMovedToDues, Ii as useSnackSales, Kn as receiptModeLabel, Kr as useAddTabEntry, Kt as hasDuplicateTeamPhone, Lr as tabKey, M as billCollected, Mi as useSettleAndCloseTab, N as billDue, Nt as dueNoForRef, Oi as useSaveTeam, Qr as useCloseTab, Si as useReopenTab, St as customerTag, U as bookingDue, Ui as useTeamPlayers, Vi as useTabSummaries, Vr as telUrl, Wi as useTeams, Xr as useBills, Xt as isFinancialSale, Yt as isFinancialBooking, Zt as isLive, _r as saleStateLabel, aa as whatsappNumber, br as searchTeams, di as useDeleteTeamPlayer, f as TAB_BUSINESSES, ia as waMeUrl, jr as snackSaleCollected, ki as useSaveTeamPlayer, kt as describePaymentSplit, li as useDeleteTabEntry, m as TAB_REF_BILL, ni as useCustomers, rn as matchesCustomer, ti as useCustomerTeams, ui as useDeleteTeam, un as money, vt as customerOutstanding, yn as normalizePlayerPhone, zi as useTabEntries } from "./biz-DhCD0ju1.mjs";
import { n as Button } from "./arrange-mode-DuiNpMo2.mjs";
import { t as Input } from "./input-DyzPKzE4.mjs";
import { i as useCollectBookingPayment, r as useCollectBillPayment } from "./collect-B20h_0mw.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, d as DialogContent, f as DialogDescription, h as DialogTitle, i as AlertDialogContent, m as DialogHeader, n as AlertDialogAction, o as AlertDialogFooter, p as DialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog, u as Dialog } from "./alert-dialog-CoIYVYhN.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
import { i as allocateAcrossDues, n as UpiPayDialog } from "./split-payment-ICekWuYw.mjs";
import { t as CollectPaymentDialog } from "./CollectPaymentDialog-BJol_hhC.mjs";
import { n as LayoutParts, t as LayoutPart } from "./LayoutSection-CkVXA-dK.mjs";
import { t as Badge } from "./badge-UKYNBZM-.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-BGOM0LDw.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-M3trfhPx.mjs";
import { l as useSortState, o as SortMenu, s as compareBy } from "./SortMenu-CeHPDn0q.mjs";
import { r as customerStatementReceipt, s as paymentReceipt, u as printReceipt } from "./receipt-Dw513j6P.mjs";
import { n as openWhatsApp, t as callNumber } from "./contact-BaoF_CHl.mjs";
import { t as RecordActionRow } from "./RecordActionRow-CBdZ9Nmc.mjs";
import { t as ConfirmDeleteButton } from "./ConfirmDeleteButton-C_-fmVIM.mjs";
import { a as DropdownMenuSeparator, n as DropdownMenuContent, o as DropdownMenuTrigger, r as DropdownMenuItem, t as DropdownMenu } from "./dropdown-menu-BIiYwm3Q.mjs";
import { t as Textarea } from "./textarea-BvCIbRO_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CustomerDetailDialog-DjH2lVsS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function customerCallUrl(phone) {
	return telUrl(phone);
}
function customerWhatsappUrl(phone) {
	return whatsappNumber(phone) ? waMeUrl(phone) : null;
}
/**
* Settle-all for one customer — collects every open booking and bill (plus
* the running tab) for what it still owes, in ONE combined cash/online split
* the person chooses once (see `entries`, built by `CollectPaymentDialog`
* with `requireFull`). Pulled out here so a second caller (`OutstandingTab`'s
* row-level context menu) can trigger the same action without re-deriving or
* duplicating the math. `CustomerDetailContent` itself calls this too, so
* there is exactly one place this logic lives.
*
* Callers must pass bookings/bills already filtered to this one customer
* (e.g. via `matchesCustomer`) — this hook does no identity matching of its
* own, same division of responsibility `collectLine` already had.
*/
function useSettleCustomer() {
	const collectBookingMut = useCollectBookingPayment();
	const collectBillMut = useCollectBillPayment();
	const settleTab = useSettleAndCloseTab();
	const tabSummaries = useTabSummaries();
	const settleAll = async (params) => {
		const { name, phone, myBookings, myBills, myEntries, tabBalance, entries = [] } = params;
		const bookingDues = myBookings.map((b) => Math.max(0, bookingDue(b, myEntries)));
		const billDues = myBills.map((b) => Math.max(0, billDue(b, myEntries)));
		const tabDue = Math.max(0, tabBalance);
		const total = bookingDues.reduce((s, d) => s + d, 0) + billDues.reduce((s, d) => s + d, 0) + tabDue;
		const cashEntry = entries.find((e) => e.mode === "Cash");
		const onlineEntry = entries.find((e) => e.mode === "UPI" || e.mode === "Card");
		const cash = entries.length > 0 ? cashEntry?.amount ?? 0 : total;
		const onlineMode = onlineEntry?.mode ?? "UPI";
		const allocations = allocateAcrossDues([
			...bookingDues,
			...billDues,
			tabDue
		], cash, onlineMode);
		const bookingAllocations = allocations.slice(0, bookingDues.length);
		const billAllocations = allocations.slice(bookingDues.length, bookingDues.length + billDues.length);
		const tabAllocation = allocations[bookingDues.length + billDues.length] ?? [];
		let settledTotal = 0;
		let anyFailed = false;
		for (let i = 0; i < myBookings.length; i++) {
			const b = myBookings[i];
			const due = bookingDues[i];
			const parts = bookingAllocations[i] ?? [];
			if (due <= 0 || parts.length === 0) continue;
			try {
				await collectBookingMut.mutateAsync({
					booking: b,
					tabEntries: myEntries,
					entries: parts,
					markCompleted: true
				});
				settledTotal += due;
				toast.success("Booking marked paid");
			} catch (e) {
				anyFailed = true;
				toast.error(errorMessage(e, "Could not settle booking"));
			}
		}
		for (let i = 0; i < myBills.length; i++) {
			const bill = myBills[i];
			const due = billDues[i];
			const parts = billAllocations[i] ?? [];
			if (due <= 0 || parts.length === 0) continue;
			try {
				await collectBillMut.mutateAsync({
					bill,
					tabEntries: myEntries,
					entries: parts
				});
				settledTotal += due;
				toast.success("Bill marked paid");
			} catch (e) {
				anyFailed = true;
				toast.error(errorMessage(e, "Could not settle bill"));
			}
		}
		const tab = tabSummaries.get(tabKey(name, phone))?.tab;
		if (tab && tabDue > 0 && tabAllocation.length > 0) try {
			await settleTab.mutateAsync({
				tabId: tab.id,
				payments: tabAllocation
			});
			settledTotal += tabDue;
		} catch (e) {
			anyFailed = true;
			toast.error(errorMessage(e, "Could not settle tab"));
		}
		const modeLabel = describePaymentSplit(entries.length > 0 ? entries : [{
			amount: total,
			mode: "Cash"
		}]) ?? entries[0]?.mode ?? "Cash";
		if (anyFailed) {
			toast.warning(settledTotal > 0 ? `Settled ${money(settledTotal)} of ${money(total)} — see the errors above for what's still outstanding` : "Nothing was settled — see the errors above", { action: settledTotal > 0 ? {
				label: "Print receipt",
				onClick: () => printReceipt(paymentReceipt({
					customer: name,
					phone,
					against: "Partial balance",
					amount: settledTotal,
					mode: modeLabel,
					balanceAfter: Math.max(0, total - settledTotal)
				}), void 0, INVOICE_SECTIONS.dues)
			} : void 0 });
			return;
		}
		toast.success("Settling full balance…", { action: total > 0 ? {
			label: "Print receipt",
			onClick: () => printReceipt(paymentReceipt({
				customer: name,
				phone,
				against: "Full balance",
				amount: total,
				mode: modeLabel,
				balanceAfter: 0
			}), void 0, INVOICE_SECTIONS.dues)
		} : void 0 });
	};
	return {
		settleAll,
		isPending: collectBookingMut.isPending || collectBillMut.isPending || settleTab.isPending
	};
}
/**
* The running tab for one customer: add a due, record a payment, and close the
* tab once it hits ₹0. Tab dues are separate from bill/booking balances so the
* same amount is never owed twice — see lib/tabs.ts.
*/
function CustomerTabCard({ name, phone, autoDue = 0 }) {
	const summary = useTabSummaries().get(tabKey(name, phone));
	const tab = summary?.tab ?? null;
	const entries = summary?.entries ?? [];
	const balance = summary?.balance ?? 0;
	const addEntry = useAddTabEntry();
	const delEntry = useDeleteTabEntry();
	const closeTab = useCloseTab();
	const settle = useSettleAndCloseTab();
	const [splitOpen, setSplitOpen] = (0, import_react.useState)(false);
	const reopen = useReopenTab();
	const [dueAmount, setDueAmount] = (0, import_react.useState)("");
	const [dueBusiness, setDueBusiness] = (0, import_react.useState)("Turf");
	const [dueNote, setDueNote] = (0, import_react.useState)("");
	const [payAmount, setPayAmount] = (0, import_react.useState)("");
	const [payMode, setPayMode] = (0, import_react.useState)("Cash");
	const { settings } = usePrintSettings();
	const upiId = settings.upiId.trim();
	const [qrPay, setQrPay] = (0, import_react.useState)(false);
	const [confirm, setConfirm] = (0, import_react.useState)(null);
	const closed = tab?.status === "closed";
	const addDue = () => {
		addEntry.mutate({
			name,
			phone,
			kind: "charge",
			business: dueBusiness,
			amount: Number(dueAmount),
			note: dueNote
		}, {
			onSuccess: () => {
				setDueAmount("");
				setDueNote("");
				toast.success("Due added to tab");
			},
			onError: (e) => toast.error(errorMessage(e))
		});
	};
	const addPayment = () => {
		const amount = Number(payAmount);
		if (amount > balance) {
			toast.error(`Payment is more than the ${money(balance)} balance`);
			return;
		}
		addEntry.mutate({
			name,
			phone,
			kind: "payment",
			business: "Shared",
			amount,
			note: "Payment received",
			payment_mode: payMode
		}, {
			onSuccess: () => {
				setPayAmount("");
				toast.success("Payment recorded");
			},
			onError: (e) => toast.error(errorMessage(e))
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "micro-label flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "size-3.5" }), " Running tab"]
			}), tab && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
				variant: closed ? "outline" : balance > 0 ? "destructive" : "secondary",
				children: closed ? "Closed" : balance > 0 ? `Open · ${money(balance)}` : "Open · settled"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "frost-soft space-y-3 rounded-xl border p-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-2 text-center min-[420px]:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "micro-label",
							children: "Charged"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "stat-value text-sm",
							children: money(summary?.charged ?? 0)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "micro-label",
							children: "Paid"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "stat-value text-sm",
							children: money(summary?.paid ?? 0)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "micro-label",
							children: "Balance"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: balance > 0 ? "stat-value text-sm text-destructive" : "stat-value text-sm",
							children: money(balance)
						})] })
					]
				}),
				!closed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2 md:grid-cols-[6rem_7rem_1fr_auto] md:items-end",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "micro-label",
								children: "Add due"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								inputMode: "decimal",
								value: dueAmount,
								onChange: (e) => setDueAmount(e.target.value),
								placeholder: "₹0"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "micro-label",
								children: "For"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: dueBusiness,
								onValueChange: setDueBusiness,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: TAB_BUSINESSES.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: b,
									children: b
								}, b)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "micro-label",
								children: "Note"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: dueNote,
								onChange: (e) => setDueNote(e.target.value),
								placeholder: "Optional"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: addDue,
							disabled: addEntry.isPending,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlus, { className: "mr-1 size-4" }), " Add"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2 md:grid-cols-[6rem_7rem_auto_1fr] md:items-end",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "micro-label",
								children: "Payment"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								inputMode: "decimal",
								value: payAmount,
								onChange: (e) => setPayAmount(e.target.value),
								placeholder: "₹0"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "micro-label",
								children: "Via"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: payMode,
								onValueChange: (v) => setPayMode(v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "Cash",
										children: "Cash"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "UPI",
										children: "UPI"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "Card",
										children: "Card"
									})
								] })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: () => setConfirm({
								label: `Record collection of ${money(payAmount ? Number(payAmount) : balance)} via ${payMode}?`,
								run: addPayment
							}),
							disabled: balance <= 0 || addEntry.isPending,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "mr-1 size-4" }), " Collect"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							className: "lift h-12 flex-1",
							disabled: balance <= 0,
							title: "Pay via UPI",
							onClick: () => {
								if (!upiId) {
									toast.error("Set your UPI ID first: Settings > Printer & receipt format");
									return;
								}
								setQrPay(true);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "mr-1 size-4" }), " Pay via UPI"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							disabled: !payAmount && balance <= 0,
							onClick: () => setPayAmount(String(balance)),
							children: ["Pay full ", money(balance)]
						})
					]
				})] }),
				entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-1 py-1 text-xs text-muted-foreground",
					children: "No tab activity yet. Add a due above, or bill a snack order as \"On tab\"."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-h-48 space-y-1 overflow-y-auto",
					children: entries.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 rounded-lg px-1.5 py-1 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 break-words",
							children: [formatDMY(e.entry_date), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground",
								children: [
									" · ",
									e.kind === "charge" ? `Due · ${e.business}` : "Payment",
									e.kind === "payment" && e.payment_mode ? ` · ${e.payment_mode}` : "",
									e.note ? ` · ${e.note}` : ""
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex shrink-0 items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: e.kind === "charge" ? "stat-value text-sm text-destructive" : "stat-value text-sm",
								children: [e.kind === "charge" ? "+" : "−", money(e.amount)]
							}), !closed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteButton, {
								size: "sm",
								ariaLabel: "Remove entry",
								title: "Remove this entry?",
								description: `This removes the ${e.kind === "charge" ? "charge" : "payment"} of ${money(e.amount)} from ${name}'s tab — the balance above will update immediately. This can't be undone.`,
								onConfirm: () => delEntry.mutate(e.id, { onSuccess: () => toast.success("Entry removed") })
							})]
						})]
					}, e.id))
				}),
				tab && !closed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "flex-1",
							disabled: balance > 0 || closeTab.isPending,
							onClick: () => closeTab.mutate(tab.id, {
								onSuccess: () => toast.success("Tab closed — fully paid"),
								onError: (err) => toast.error(errorMessage(err))
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mr-1 size-4" }), " Close tab"]
						}),
						balance > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							className: "flex-1",
							disabled: settle.isPending,
							onClick: () => setConfirm({
								label: `Settle ${money(balance)} via ${payMode} and close the tab?`,
								run: () => settle.mutate({
									tabId: tab.id,
									payment_mode: payMode
								}, {
									onSuccess: () => toast.success(`Settled via ${payMode} and closed`),
									onError: (err) => toast.error(errorMessage(err))
								})
							}),
							children: [
								"Settle ",
								money(balance),
								" & close"
							]
						}),
						balance > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "sm",
							className: "w-full justify-center text-primary",
							disabled: settle.isPending,
							onClick: () => setSplitOpen(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Split, { className: "size-4" }), " Settle in cash + online"]
						})
					]
				}),
				tab && !closed && balance > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollectPaymentDialog, {
					open: splitOpen,
					onOpenChange: setSplitOpen,
					title: "Settle tab",
					description: `${money(balance)} settles this tab and closes it.`,
					due: balance,
					onConfirm: async (entries) => {
						if (entries.reduce((s, e) => s + e.amount, 0) !== balance) throw new Error(`Settling closes the tab, so the full ${money(balance)} is needed`);
						await settle.mutateAsync({
							tabId: tab.id,
							payments: entries
						});
						toast.success(`Settled via ${[...new Set(entries.map((e) => e.mode))].join(" + ")} and closed`);
					}
				}),
				tab && closed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					className: "w-full",
					onClick: () => reopen.mutate(tab.id, { onSuccess: () => toast.success("Tab reopened") }),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "mr-1 size-4" }), " Reopen tab"]
				}),
				autoDue > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						"Plus ",
						money(autoDue),
						" pending on bills / turf bookings — collect that from the Turf and Bills tabs so it isn't counted twice here."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
					open: !!confirm,
					onOpenChange: (o) => {
						if (!o) setConfirm(null);
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Confirm collection" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: confirm?.label })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
						onClick: (e) => {
							e.preventDefault();
							confirm?.run();
							setConfirm(null);
						},
						children: "Confirm"
					})] })] })
				}),
				qrPay && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpiPayDialog, {
					open: qrPay,
					onOpenChange: setQrPay,
					upiId,
					payeeName: settings.upiPayeeName?.trim() || settings.shopName,
					note: `Due collection - ${tab?.customer_name ?? "customer"}`,
					amount: payAmount ? Number(payAmount) : balance
				})
			]
		})]
	});
}
/**
* Parses pasted player lines — "Name, phone" (phone optional, same as the
* single-player form) — into valid players plus per-line errors, without
* touching the database. Blank lines are skipped, duplicate phones inside the
* paste are reported once (the first occurrence wins), and the phone is
* normalised exactly like a single add (10-digit Indian mobile).
*/
function parsePlayerLines(text) {
	const players = [];
	const errors = [];
	const seenPhones = /* @__PURE__ */ new Set();
	for (const [index, raw] of text.split(/\r?\n/).entries()) {
		const line = raw.trim();
		if (!line) continue;
		const comma = line.search(/[,\t;]/);
		const name = (comma === -1 ? line : line.slice(0, comma)).trim();
		const phoneText = comma === -1 ? "" : line.slice(comma + 1).trim();
		if (!name) {
			errors.push({
				line: index + 1,
				text: line,
				message: "Name is missing"
			});
			continue;
		}
		let phone = null;
		try {
			phone = normalizePlayerPhone(phoneText);
		} catch (e) {
			errors.push({
				line: index + 1,
				text: line,
				message: e instanceof Error ? e.message : "Invalid phone"
			});
			continue;
		}
		if (phone) {
			if (seenPhones.has(phone)) {
				errors.push({
					line: index + 1,
					text: line,
					message: "Same phone appears twice in this list"
				});
				continue;
			}
			seenPhones.add(phone);
		}
		players.push({
			name,
			phone
		});
	}
	return {
		players,
		errors
	};
}
/** Case-insensitive team-name clash within one customer's teams. */
function teamNameExists(teams, name, exceptId) {
	const key = name.trim().toLowerCase();
	if (!key) return false;
	return teams.some((t) => t.id !== exceptId && t.name.trim().toLowerCase() === key);
}
/** Two-letter avatar initials for a player or team name. */
function initialsOf(name) {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	if (!parts.length) return "?";
	return ((parts[0][0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] ?? "" : "")).toUpperCase();
}
/** Adds many players to one team in a single transaction and a single cache
* refresh (the old paste box saved and refreshed once per line). Returns how
* many reused a phone already present in the team so the UI can mention it. */
function useAddTeamPlayers() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (p) => {
			const now = nowIso();
			const existing = await db.team_players.where("team_id").equals(p.team_id).toArray();
			const have = new Set(existing.map((x) => x.phone).filter(Boolean));
			let duplicates = 0;
			const rows = p.players.map((pl) => {
				if (pl.phone && have.has(pl.phone)) duplicates++;
				return {
					id: newId(),
					team_id: p.team_id,
					name: pl.name.trim(),
					phone: pl.phone,
					notes: null,
					created_at: now,
					updated_at: now
				};
			});
			if (rows.length) await db.team_players.bulkPut(rows);
			return {
				added: rows.length,
				duplicates
			};
		},
		onSuccess: (_, p) => {
			qc.invalidateQueries({ queryKey: ["team_players", p.team_id] });
			qc.invalidateQueries({ queryKey: ["team_players_count", p.team_id] });
			qc.invalidateQueries({ queryKey: ["teams"] });
		}
	});
}
/**
* Canonical phone key used ONLY for sorting/search-independent ordering.
*
* The app stores Indian customer numbers as 10 digits, but imported/legacy
* data can contain +91, 0091, a leading 0, spaces, dashes, brackets, or
* Unicode decimal digits. For a reliable contact-number sort we normalize all
* of those representations to the last 10 digits when at least 10 digits are
* present. Shorter values are kept as-is instead of being silently changed.
*/
function normalizePhoneSortKey(value) {
	if (!value) return "";
	const ascii = value.replace(/\p{Nd}/gu, (d) => {
		const cp = d.codePointAt(0);
		const base = [
			1632,
			1776,
			2406,
			3046,
			3174,
			3302,
			3430
		].find((start) => cp >= start && cp <= start + 9);
		return base === void 0 ? d : String(cp - base);
	}).replace(/\D/g, "");
	if (!ascii) return "";
	return ascii.length >= 10 ? ascii.slice(-10) : ascii;
}
function comparePhoneForSort(a, b, dir = "asc") {
	const da = normalizePhoneSortKey(a);
	const db = normalizePhoneSortKey(b);
	if (!da && !db) return 0;
	if (!da) return 1;
	if (!db) return -1;
	const cmp = da.length !== db.length ? da.length - db.length : da < db ? -1 : da > db ? 1 : 0;
	return dir === "asc" ? cmp : -cmp;
}
/** 44 px fields/buttons on a phone, regular size with a mouse. */
var FIELD = "h-11 text-base [@media(pointer:fine)]:h-10 [@media(pointer:fine)]:text-sm";
var ACTION = "h-11 [@media(pointer:fine)]:h-10";
/** Pasted "Name, phone" lines with a live count so mistakes show before saving. */
function PlayerPasteField({ value, onChange, id }) {
	const parsed = (0, import_react.useMemo)(() => parsePlayerLines(value), [value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
			id,
			rows: 5,
			value,
			onChange: (e) => onChange(e.target.value),
			placeholder: "Ravi, 9876543210\nSuresh, 9123456780\nKumar",
			className: "min-h-28 text-base [@media(pointer:fine)]:text-sm"
		}), value.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-1 text-xs",
			"aria-live": "polite",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: parsed.players.length ? "text-foreground" : "text-muted-foreground",
					children: [
						parsed.players.length,
						" player",
						parsed.players.length === 1 ? "" : "s",
						" ready",
						parsed.errors.length ? ` · ${parsed.errors.length} line${parsed.errors.length === 1 ? "" : "s"} need fixing` : ""
					]
				}),
				parsed.errors.slice(0, 4).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-destructive",
					children: [
						"Line ",
						e.line,
						": ",
						e.message
					]
				}, e.line)),
				parsed.errors.length > 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-muted-foreground",
					children: [
						"+",
						parsed.errors.length - 4,
						" more"
					]
				}) : null
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted-foreground",
			children: "One player per line: name, then phone (phone is optional)."
		})]
	});
}
/** Create a team (optionally with its first players) or rename one. */
function TeamDialog({ open, onOpenChange, customerId, customerName, siblings, team }) {
	const saveTeam = useSaveTeam();
	const addPlayers = useAddTeamPlayers();
	const [name, setName] = (0, import_react.useState)("");
	const [paste, setPaste] = (0, import_react.useState)("");
	const [showPaste, setShowPaste] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const nameRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setName(team?.name ?? "");
		setPaste("");
		setShowPaste(false);
		setError(null);
		setBusy(false);
	}, [open, team]);
	const submit = async () => {
		if (busy) return;
		const clean = name.trim();
		if (!clean) {
			setError("Enter a team name");
			nameRef.current?.focus();
			return;
		}
		if (teamNameExists(siblings, clean, team?.id)) {
			setError("This customer already has a team with that name");
			nameRef.current?.focus();
			return;
		}
		const parsed = showPaste ? parsePlayerLines(paste) : null;
		if (parsed && parsed.errors.length) {
			toast.error("Fix the player lines first", { description: `Line ${parsed.errors[0].line}: ${parsed.errors[0].message}` });
			return;
		}
		setBusy(true);
		try {
			const row = await saveTeam.mutateAsync({
				...team ? {
					id: team.id,
					notes: team.notes
				} : {},
				customer_id: customerId,
				name: clean
			});
			let extra = "";
			if (parsed?.players.length) {
				const r = await addPlayers.mutateAsync({
					team_id: row.id,
					players: parsed.players
				});
				extra = ` with ${r.added} player${r.added === 1 ? "" : "s"}`;
			}
			toast.success(team ? "Team renamed" : `Team “${row.name}” added${extra}`);
			onOpenChange(false);
		} catch (e) {
			setError(e instanceof Error ? e.message : "Could not save the team");
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			onOpenAutoFocus: (e) => {
				e.preventDefault();
				nameRef.current?.focus();
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: team ? "Rename team" : "Add team" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: team ? "The players stay in the team." : customerName ? `A team under ${customerName}.` : "Create a team and, if you like, paste its players." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-4",
				onSubmit: (e) => {
					e.preventDefault();
					submit();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "team-name",
								children: "Team name"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "team-name",
								ref: nameRef,
								className: FIELD,
								value: name,
								maxLength: 60,
								autoComplete: "off",
								enterKeyHint: team || !showPaste ? "done" : "next",
								"aria-invalid": error ? true : void 0,
								"aria-describedby": error ? "team-name-error" : void 0,
								onChange: (e) => {
									setName(e.target.value);
									if (error) setError(null);
								}
							}),
							error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								id: "team-name-error",
								className: "text-xs text-destructive",
								role: "alert",
								children: error
							}) : null
						]
					}),
					!team ? showPaste ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "team-paste",
							children: "Players (optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayerPasteField, {
							id: "team-paste",
							value: paste,
							onChange: setPaste
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						className: `${ACTION} -ml-3 text-primary`,
						onClick: () => setShowPaste(true),
						children: "+ Add players now"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
						className: "gap-2 sm:gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							className: ACTION,
							onClick: () => onOpenChange(false),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: ACTION,
							disabled: busy,
							children: busy ? "Saving…" : team ? "Save name" : "Add team"
						})]
					})
				]
			})]
		})
	});
}
/** Add or edit one player — replaces the cramped three-field inline row. */
function PlayerDialog({ open, onOpenChange, team, player }) {
	const save = useSaveTeamPlayer();
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [nameErr, setNameErr] = (0, import_react.useState)(null);
	const [phoneErr, setPhoneErr] = (0, import_react.useState)(null);
	const [dupAsk, setDupAsk] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const nameRef = (0, import_react.useRef)(null);
	const phoneRef = (0, import_react.useRef)(null);
	const reset = () => {
		setName("");
		setPhone("");
		setNameErr(null);
		setPhoneErr(null);
		setDupAsk(false);
		setBusy(false);
	};
	(0, import_react.useEffect)(() => {
		if (!open) return;
		reset();
		if (player) {
			setName(player.name);
			setPhone(player.phone ?? "");
		}
	}, [open, player]);
	const submit = async (another) => {
		if (busy) return;
		if (!name.trim()) {
			setNameErr("Enter the player's name");
			nameRef.current?.focus();
			return;
		}
		let normalized = null;
		try {
			normalized = normalizePlayerPhone(phone);
		} catch (e) {
			setPhoneErr(e instanceof Error ? e.message : "Invalid phone");
			phoneRef.current?.focus();
			return;
		}
		if (normalized && !dupAsk && await hasDuplicateTeamPhone(team.id, normalized, player?.id)) {
			setDupAsk(true);
			return;
		}
		setBusy(true);
		try {
			await save.mutateAsync({
				...player ? { id: player.id } : {},
				team_id: team.id,
				name,
				phone: normalized
			});
			toast.success(player ? "Player updated" : `${name.trim()} added`);
			if (another && !player) {
				reset();
				nameRef.current?.focus();
			} else onOpenChange(false);
		} catch (e) {
			toast.error(errorMessage(e, "Could not save the player"));
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			onOpenAutoFocus: (e) => {
				e.preventDefault();
				nameRef.current?.focus();
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: player ? "Edit player" : "Add player" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: team.name })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-4",
				onSubmit: (e) => {
					e.preventDefault();
					submit(false);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "player-name",
								children: "Name"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "player-name",
								ref: nameRef,
								className: FIELD,
								value: name,
								maxLength: 60,
								autoComplete: "off",
								enterKeyHint: "next",
								"aria-invalid": nameErr ? true : void 0,
								onChange: (e) => {
									setName(e.target.value);
									setNameErr(null);
								}
							}),
							nameErr ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-destructive",
								role: "alert",
								children: nameErr
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "player-phone",
								children: "Phone (optional)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "player-phone",
								ref: phoneRef,
								className: FIELD,
								value: phone,
								inputMode: "tel",
								autoComplete: "off",
								placeholder: "10-digit mobile number",
								enterKeyHint: "done",
								"aria-invalid": phoneErr ? true : void 0,
								onChange: (e) => {
									setPhone(e.target.value);
									setPhoneErr(null);
									setDupAsk(false);
								}
							}),
							phoneErr ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-destructive",
								role: "alert",
								children: phoneErr
							}) : null,
							dupAsk ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-amber-600 dark:text-amber-400",
								role: "alert",
								children: [
									"This number is already in ",
									team.name,
									". Save again to keep both."
								]
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
						className: "gap-2 sm:gap-2",
						children: [!player ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							className: ACTION,
							disabled: busy,
							onClick: () => void submit(true),
							children: "Save & add another"
						}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: ACTION,
							disabled: busy,
							children: busy ? "Saving…" : dupAsk ? "Save anyway" : "Save"
						})]
					})
				]
			})]
		})
	});
}
/** Paste many players into an existing team. */
function PastePlayersDialog({ open, onOpenChange, team }) {
	const add = useAddTeamPlayers();
	const [text, setText] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (open) setText("");
	}, [open]);
	const parsed = (0, import_react.useMemo)(() => parsePlayerLines(text), [text]);
	const submit = async () => {
		if (!parsed.players.length) {
			toast.error("Nothing to add yet");
			return;
		}
		try {
			const r = await add.mutateAsync({
				team_id: team.id,
				players: parsed.players
			});
			toast.success(`${r.added} player${r.added === 1 ? "" : "s"} added`, r.duplicates ? { description: `${r.duplicates} used a phone already in this team.` } : {});
			if (parsed.errors.length) setText(text.split(/\r?\n/).filter((_, i) => parsed.errors.some((e) => e.line === i + 1)).join("\n"));
			else onOpenChange(false);
		} catch (e) {
			toast.error(errorMessage(e, "Could not add the players"));
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Paste players" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: team.name })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayerPasteField, {
				id: "paste-players",
				value: text,
				onChange: setText
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
				className: "gap-2 sm:gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					className: ACTION,
					onClick: () => onOpenChange(false),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: ACTION,
					disabled: !parsed.players.length || add.isPending,
					onClick: () => void submit(),
					children: [
						"Add ",
						parsed.players.length || "",
						" player",
						parsed.players.length === 1 ? "" : "s"
					]
				})]
			})
		] })
	});
}
/** 44 px on touch screens, compact with a mouse. */
var ICONBTN = "h-11 w-11 shrink-0 [@media(pointer:fine)]:h-9 [@media(pointer:fine)]:w-9";
var ITEM = "min-h-11 gap-2 text-sm [@media(pointer:fine)]:min-h-9";
var TEAM_SORT_OPTIONS = [{
	value: "name",
	label: "Name (A–Z)",
	defaultDir: "asc"
}, {
	value: "number",
	label: "Number (0–9)",
	defaultDir: "asc"
}];
function Avatar({ name, tone = "player" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": true,
		className: "flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold " + (tone === "team" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"),
		children: initialsOf(name)
	});
}
function PlayerRow({ p, onEdit, onDelete }) {
	const call = customerCallUrl(p.phone);
	const wa = customerWhatsappUrl(p.phone);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex min-h-14 items-center gap-3 py-1.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: p.name }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "truncate text-sm font-medium",
					children: p.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "truncate text-xs text-muted-foreground",
					children: p.phone || "No phone"
				})]
			}),
			call ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "icon",
				variant: "ghost",
				className: ICONBTN,
				"aria-label": `Call ${p.name}`,
				onClick: () => void callNumber(p.phone),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" })
			}) : null,
			wa ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "icon",
				variant: "ghost",
				className: ICONBTN,
				"aria-label": `WhatsApp ${p.name}`,
				onClick: () => void openWhatsApp(p.phone),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" })
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: "ghost",
					className: ICONBTN,
					"aria-label": `More for ${p.name}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, { className: "size-4" })
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
				align: "end",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
						className: ITEM,
						onSelect: () => onEdit(p),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }), "Edit player"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
						className: `${ITEM} text-destructive focus:text-destructive`,
						onSelect: () => onDelete(p),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), "Remove from team"]
					})
				]
			})] })
		]
	});
}
function TeamBlock({ team, siblings, customerId, defaultOpen = false }) {
	const [limit, setLimit] = (0, import_react.useState)(50);
	const { data: rawPlayers = [] } = useTeamPlayers(team.id, limit, 0);
	const { data: count = 0 } = useTeamPlayerCount(team.id);
	const delPlayer = useDeleteTeamPlayer();
	const delTeam = useDeleteTeam();
	const [open, setOpen] = (0, import_react.useState)(defaultOpen);
	const [playerDialog, setPlayerDialog] = (0, import_react.useState)(null);
	const [pasteOpen, setPasteOpen] = (0, import_react.useState)(false);
	const [renameOpen, setRenameOpen] = (0, import_react.useState)(false);
	const [confirmTeam, setConfirmTeam] = (0, import_react.useState)(false);
	const [confirmPlayer, setConfirmPlayer] = (0, import_react.useState)(null);
	const players = (0, import_react.useMemo)(() => [...rawPlayers].sort((a, b) => a.name.localeCompare(b.name)), [rawPlayers]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1 pr-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "flex min-h-14 min-w-0 flex-1 items-center gap-3 rounded-xl p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
					"aria-expanded": open,
					onClick: () => setOpen((v) => !v),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: team.name,
							tone: "team"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate font-medium",
								children: team.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block text-xs text-muted-foreground",
								children: [
									count,
									" player",
									count === 1 ? "" : "s"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `size-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}` })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						className: ICONBTN,
						"aria-label": `More for team ${team.name}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, { className: "size-4" })
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
					align: "end",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
							className: ITEM,
							onSelect: () => setRenameOpen(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }), "Rename team"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
							className: `${ITEM} text-destructive focus:text-destructive`,
							onSelect: () => setConfirmTeam(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), "Delete team"]
						})
					]
				})] })]
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t px-3 pb-3 pt-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2 sm:flex",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "h-11 gap-1.5 [@media(pointer:fine)]:h-9",
							onClick: () => setPlayerDialog({ player: null }),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "size-4" }), "Add player"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							className: "h-11 gap-1.5 [@media(pointer:fine)]:h-9",
							onClick: () => setPasteOpen(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardPaste, { className: "size-4" }), "Paste list"]
						})]
					}),
					players.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 divide-y",
						children: players.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayerRow, {
							p,
							onEdit: (pl) => setPlayerDialog({ player: pl }),
							onDelete: setConfirmPlayer
						}, p.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-6 text-center text-sm text-muted-foreground",
						children: "No players yet. Add one, or paste a list."
					}),
					count > limit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "mt-2 h-11 w-full [@media(pointer:fine)]:h-9",
						onClick: () => setLimit((n) => n + 50),
						children: [
							"Show 50 more (",
							count - limit,
							" left)"
						]
					}) : null
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayerDialog, {
				open: playerDialog !== null,
				onOpenChange: (o) => !o && setPlayerDialog(null),
				team,
				player: playerDialog?.player ?? null
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PastePlayersDialog, {
				open: pasteOpen,
				onOpenChange: setPasteOpen,
				team
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamDialog, {
				open: renameOpen,
				onOpenChange: setRenameOpen,
				customerId,
				siblings,
				team
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: confirmTeam,
				onOpenChange: setConfirmTeam,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					"Delete “",
					team.name,
					"”?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
					"The team and its ",
					count,
					" player",
					count === 1 ? "" : "s",
					" will be removed. This can't be undone."
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
					onClick: () => delTeam.mutate(team.id, {
						onSuccess: () => toast.success(`Team “${team.name}” deleted`),
						onError: (e) => toast.error(errorMessage(e, "Could not delete the team"))
					}),
					children: "Delete team"
				})] })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: confirmPlayer !== null,
				onOpenChange: (o) => !o && setConfirmPlayer(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					"Remove ",
					confirmPlayer?.name,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
					"They will be removed from ",
					team.name,
					"."
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
					onClick: () => confirmPlayer && delPlayer.mutate(confirmPlayer),
					children: "Remove"
				})] })] })
			})
		]
	});
}
function CustomerTeams({ name, phone, customerId }) {
	const { data: customers = [] } = useCustomers();
	const customer = customerId ? customers.find((c) => c.id === customerId) : customers.find((c) => c.name === name && (phone ? c.phone === phone : !c.phone));
	const { data: teams = [] } = useCustomerTeams(customer?.id);
	const [adding, setAdding] = (0, import_react.useState)(false);
	if (!customer) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
			className: "flex-row items-center justify-between gap-2 space-y-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
				className: "flex items-center gap-2 text-base",
				children: ["Teams", teams.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "secondary",
					children: teams.length
				}) : null]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "h-11 gap-1.5 [@media(pointer:fine)]:h-9",
				onClick: () => setAdding(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Add team"]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-3",
			children: [teams.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamBlock, {
				team: t,
				siblings: teams,
				customerId: customer.id,
				defaultOpen: teams.length === 1
			}, t.id)), teams.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center gap-2 rounded-xl border border-dashed py-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-8 text-muted-foreground" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"No teams for ",
							customer.name,
							" yet."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						className: "h-11 [@media(pointer:fine)]:h-9",
						onClick: () => setAdding(true),
						children: "Add the first team"
					})
				]
			}) : null]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamDialog, {
			open: adding,
			onOpenChange: setAdding,
			customerId: customer.id,
			customerName: customer.name,
			siblings: teams
		})
	] });
}
function CustomerTeamsDirectory() {
	const { data: teams = [] } = useTeams();
	const { data: customers = [] } = useCustomers();
	const [q, setQ] = (0, import_react.useState)("");
	const { data: searched } = useQuery({
		queryKey: ["teams-search", q],
		initialData: [],
		queryFn: () => searchTeams(q),
		enabled: q.trim().length > 0
	});
	const [counts, setCounts] = (0, import_react.useState)({});
	const sort = useSortState("customers.teams", TEAM_SORT_OPTIONS, {
		field: "name",
		dir: "asc"
	});
	const rows = (0, import_react.useMemo)(() => {
		return [...(q.trim() ? searched : teams).filter((t) => !t.deleted_at)].sort((a, b) => {
			if (sort.field === "number") {
				const customerA = customers.find((c) => c.id === a.customer_id);
				const customerB = customers.find((c) => c.id === b.customer_id);
				return comparePhoneForSort(customerA?.phone, customerB?.phone, sort.dir) || compareBy(a.name.toLowerCase(), b.name.toLowerCase(), "asc");
			}
			return compareBy(a.name.toLowerCase(), b.name.toLowerCase(), sort.dir);
		});
	}, [
		searched,
		teams,
		q,
		customers,
		sort.field,
		sort.dir
	]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		(async () => {
			const entries = await Promise.all(rows.map(async (t) => [t.id, await db.team_players.where("team_id").equals(t.id).count()]));
			if (!cancelled) setCounts(Object.fromEntries(entries));
		})();
		return () => {
			cancelled = true;
		};
	}, [rows]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
		className: "flex-row items-center justify-between space-y-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
			className: "flex items-center gap-2",
			children: ["Teams & Players", teams.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
				variant: "secondary",
				children: teams.length
			}) : null]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mb-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					"aria-label": "Search teams and players",
					className: "h-11 pl-9 pr-11 text-base [@media(pointer:fine)]:h-10 [@media(pointer:fine)]:text-sm",
					placeholder: "Search team, customer, player or phone",
					value: q,
					onChange: (e) => setQ(e.target.value)
				}),
				q ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: "ghost",
					className: "absolute right-0 top-0 h-11 w-11 [@media(pointer:fine)]:h-10 [@media(pointer:fine)]:w-10",
					"aria-label": "Clear search",
					onClick: () => setQ(""),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-3 flex items-center justify-end",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
				options: TEAM_SORT_OPTIONS,
				field: sort.field,
				dir: sort.dir,
				onFieldChange: sort.setField,
				onToggleDir: sort.toggleDir
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y",
			children: rows.map((t) => {
				const customer = customers.find((c) => c.id === t.customer_id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "flex min-h-14 w-full items-center gap-3 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
					onClick: () => customer && window.dispatchEvent(new CustomEvent("customer:open", { detail: {
						name: customer.name,
						phone: customer.phone ?? null,
						teamId: t.id
					} })),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: t.name,
							tone: "team"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate font-medium",
								children: t.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-xs text-muted-foreground",
								children: customer?.name || "Unknown customer"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
							variant: "outline",
							className: "shrink-0",
							children: [
								counts[t.id] ?? 0,
								" player",
								(counts[t.id] ?? 0) === 1 ? "" : "s"
							]
						})
					]
				}) }, t.id);
			})
		}),
		rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-6 text-center text-sm text-muted-foreground",
			children: q.trim() ? "No matching teams or players." : "No teams yet. Open a customer and tap Add team."
		}) : null
	] })] });
}
/** Name-only fallback for records with no phone field of their own (snack
* sales — see SnackSale's shape). Case/whitespace-insensitive. */
var sameName = (a, b) => (a ?? "").trim().toLowerCase() === b.trim().toLowerCase();
/**
* One pending line with its own collect actions when it's backed by a real
* record (booking/bill) — a partial-amount input plus "Mark paid", so a
* balance can be settled right here instead of sending the operator back to
* the Turf or Bills tab for the same rupee.
*/
function PendingLineRow({ line, onOpenCollect, busy }) {
	const [amount, setAmount] = (0, import_react.useState)("");
	const actionable = line.kind !== "tab" && Boolean(line.id);
	const entered = Math.min(Math.max(Number(amount) || 0, 0), line.amount);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5 border-b pb-1.5 last:border-b-0 last:pb-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-2 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0 break-words text-muted-foreground",
				children: [line.label, line.date ? ` · ${formatDMY(line.date)}` : ""]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "stat-value shrink-0 text-sm text-destructive",
				children: money(line.amount)
			})]
		}), actionable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					inputMode: "decimal",
					className: "h-8 min-w-0 flex-1 text-xs",
					placeholder: `Part payment (max ${money(line.amount)})`,
					value: amount,
					onChange: (e) => setAmount(e.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "outline",
					className: "h-8",
					disabled: entered <= 0 || busy,
					onClick: () => {
						onOpenCollect(line, entered);
						setAmount("");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandCoins, { className: "mr-1 size-3.5" }), " Collect"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					className: "h-8",
					disabled: busy,
					onClick: () => onOpenCollect(line, line.amount),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mr-1 size-3.5" }), " Mark paid"]
				})
			]
		})]
	});
}
/**
* Everything about one customer: bills, bookings, snack orders and dues.
* Self-contained (fetches its own data) so it can be dropped in either
* place that needs a customer's full picture — inside the `CustomerDetailDialog`
* modal (narrow windows) or directly in `OutstandingTab`'s desktop two-pane
* detail column (md+ windows) — without either caller re-fetching or
* re-deriving anything.
*/
function CustomerDetailContent({ name, phone }) {
	const { data: customers = [] } = useCustomers();
	const customerId = customers.find((c) => c.name === name && (phone ? c.phone === phone : !c.phone))?.id;
	const { data: bills = [] } = useBills();
	const { data: bookings = [] } = useTurfBookings();
	const { data: sales = [] } = useSnackSales();
	const { data: tabEntries = [] } = useTabEntries();
	const tabSummaries = useTabSummaries();
	const tabBalance = name ? tabSummaries.get(tabKey(name, phone))?.balance ?? 0 : 0;
	const myEntries = (0, import_react.useMemo)(() => name ? tabEntries.filter((e) => e.customer_key === tabKey(name, phone)) : [], [
		name,
		phone,
		tabEntries
	]);
	const collectBooking = useCollectBookingPayment();
	const collectBill = useCollectBillPayment();
	const { settleAll: settleCustomer, isPending: settlingAll } = useSettleCustomer();
	const [lineDialog, setLineDialog] = (0, import_react.useState)(null);
	const [settleAllOpen, setSettleAllOpen] = (0, import_react.useState)(false);
	const data = (0, import_react.useMemo)(() => {
		if (!name) return null;
		const matches = (n, p) => matchesCustomer({
			name,
			phone
		}, n, p);
		const myBills = bills.filter((b) => matches(b.customer_name, b.customer_phone));
		const myBookings = bookings.filter((b) => matches(b.customer_name, b.phone) && isLive(b));
		const myFinancialBookings = myBookings.filter(isFinancialBooking);
		const mySales = sales.filter((s) => sameName(s.customer_name, name));
		const myFinancialSales = mySales.filter(isFinancialSale);
		return {
			myBills,
			myBookings,
			mySales,
			spent: myBills.reduce((s, b) => s + (Number(b.total) || 0), 0) + myFinancialBookings.reduce((s, b) => s + (Number(b.total_amount) || 0), 0) + myFinancialSales.reduce((s, b) => s + (Number(b.total) || 0), 0),
			dues: customerOutstanding({
				name,
				phone
			}, {
				bills: myBills,
				bookings: myBookings,
				tabEntries: myEntries,
				tabBalance,
				match: matches
			}),
			visits: myBills.length + myFinancialBookings.length + myFinancialSales.length
		};
	}, [
		bills,
		bookings,
		sales,
		name,
		phone,
		tabBalance,
		tabEntries
	]);
	/** Full transaction history as one printable/shareable document — the
	* "Customer statement" template from Section 5 of the UX plan. Reuses the
	* exact same due/state text each record's own row below already shows
	* (billDue/bookingDue/saleStateLabel), so the statement can never disagree
	* with what the screen displays for the same record. `totalPaid` is
	* `spent - dues.total` rather than a separately-tracked figure — an
	* approximation that's exactly right whenever every unpaid item is
	* captured by `dues` (true for every current due type), so it only drifts
	* if a future due type isn't added to `customerOutstanding()` too. */
	const statementDoc = (0, import_react.useMemo)(() => {
		if (!name || !data) return null;
		const billLines = data.myBills.map((b) => {
			const due = billDue(b, myEntries);
			const onTab = billMovedToDues(b, myEntries);
			const paid = billCollected(b);
			return {
				label: `Bill ${b.invoice_no}`,
				date: b.bill_date,
				amount: billGrossTotal(b),
				status: due > 0 ? `Due ${money(due)}` : onTab ? `On tab · ${dueNoForRef(myEntries, TAB_REF_BILL, b.id, b.invoice_no, b.bill_date)}` : paid > 0 ? `Paid · ${receiptModeLabel("bill", b.id, b.payment_mode ?? "Cash")}` : b.status
			};
		});
		const bookingLines = data.myBookings.map((b) => {
			const due = bookingDue(b, myEntries);
			const paid = bookingCashCollected(b, myEntries);
			return {
				label: `Booking ${b.booking_no}`,
				date: b.booking_date,
				amount: b.total_amount,
				status: b.merged_into_bill_id ? "Merged into bill" : due > 0 ? `Due ${money(due)}` : paid > 0 ? `Paid · ${receiptModeLabel("turf_booking", b.id, b.payment_mode ?? "Cash")}` : b.status
			};
		});
		const saleLines = data.mySales.map((s) => ({
			label: `Snacks ${s.bill_no}`,
			date: s.sale_date,
			amount: s.total,
			status: saleStateLabel(s) ?? (snackSaleCollected(s) > 0 ? `Paid · ${receiptModeLabel("snack_sale", s.id, s.payment_mode)}` : s.payment_mode)
		}));
		return customerStatementReceipt({
			customer: name,
			phone,
			lines: [
				...billLines,
				...bookingLines,
				...saleLines
			].sort((a, b) => a.date < b.date ? 1 : -1),
			totalSpent: data.spent,
			totalPaid: Math.max(0, data.spent - data.dues.total),
			totalOutstanding: data.dues.total
		});
	}, [
		data,
		name,
		phone,
		myEntries
	]);
	/** `mode` reflects whatever was actually recorded — the split ("Cash
	* ₹500 + UPI ₹200") when it was mixed, otherwise the one mode used —
	* rather than a hardcoded "Cash", now that every collection here goes
	* through the shared split dialog. */
	const printPaymentReceipt = (against, entries, after) => printReceipt(paymentReceipt({
		customer: name ?? "",
		phone,
		against,
		amount: entries.reduce((s, e) => s + e.amount, 0),
		mode: describePaymentSplit(entries) ?? entries[0]?.mode ?? "Cash",
		balanceAfter: Math.max(0, after)
	}), void 0, INVOICE_SECTIONS.dues);
	/** Records `entries` (built by the shared `CollectPaymentDialog`, so
	* already cash/online split and clamped to what's owed) against one
	* booking/bill line — the exact same math the Turf and Bills tabs use for
	* their own "Collect" / "Mark paid" actions, just triggerable from here so
	* the operator doesn't have to leave. Every successful collection also
	* offers a "Print receipt" toast action for a payment-receipt slip of
	* exactly this event. */
	const collectLineEntries = async (line, entries) => {
		if (!line.id || !data) return;
		const amount = entries.reduce((s, e) => s + e.amount, 0);
		if (amount <= 0) return;
		try {
			if (line.kind === "booking") {
				const booking = data.myBookings.find((b) => b.id === line.id);
				if (!booking) return;
				const due = bookingDue(booking, myEntries);
				await collectBooking.mutateAsync({
					booking,
					tabEntries: myEntries,
					entries,
					markCompleted: true
				});
				toast.success(amount >= due ? "Booking marked paid" : `Collected ${money(amount)}`, { action: {
					label: "Print receipt",
					onClick: () => printPaymentReceipt(`Booking ${booking.booking_no}`, entries, due - amount)
				} });
			} else if (line.kind === "bill") {
				const bill = data.myBills.find((b) => b.id === line.id);
				if (!bill) return;
				const due = billDue(bill, myEntries);
				await collectBill.mutateAsync({
					bill,
					tabEntries: myEntries,
					entries
				});
				toast.success(amount >= due ? "Bill marked paid" : `Collected ${money(amount)}`, { action: {
					label: "Print receipt",
					onClick: () => printPaymentReceipt(`Bill ${bill.invoice_no}`, entries, due - amount)
				} });
			}
		} catch (e) {
			toast.error(errorMessage(e, "Could not collect"));
		}
	};
	/** Settles every open booking/bill line at once, plus the running tab —
	* the "Settle all" action the plan calls for on the unified Outstanding
	* view, so a customer's whole balance clears in one collection. Asks how
	* that whole balance was received (cash, online, or a mix) via the shared
	* split dialog, then delegates the actual mutation sequence to
	* `useSettleCustomer()` so `OutstandingTab`'s row context menu can trigger
	* the identical action. */
	const settleAll = (entries) => {
		if (!name || !data) return;
		settleCustomer({
			name,
			phone,
			myBookings: data.myBookings,
			myBills: data.myBills,
			myEntries,
			tabBalance,
			entries
		});
	};
	if (!name || !data) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
		surfaceId: "surface.customer-detail",
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "surface.customer-detail.identity",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate text-lg font-semibold leading-tight",
							children: name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: data.visits >= 5 ? "default" : "secondary",
							className: "shrink-0",
							children: customerTag(data.visits)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: phone || "No phone saved"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "surface.customer-detail.teams",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerTeams, {
					name,
					phone,
					...customerId ? { customerId } : {}
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "surface.customer-detail.totals",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-2 min-[420px]:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
							label: "Visits",
							value: String(data.visits)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
							label: "Total spent",
							value: money(data.spent)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
							label: "Pending",
							value: money(data.dues.total),
							danger: data.dues.total > 0
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "surface.customer-detail.statement",
				children: statementDoc && data.visits > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "frost-well flex items-center justify-between gap-2 rounded-xl border p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "micro-label",
						children: "Customer statement"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-1.5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordActionRow, {
							doc: statementDoc,
							phone,
							section: INVOICE_SECTIONS.dues,
							noun: "customer statement",
							size: "sm"
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
				id: "surface.customer-detail.dues",
				children: [data.dues.total > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "w-full",
					variant: "outline",
					disabled: collectBooking.isPending || collectBill.isPending || settlingAll,
					onClick: () => setSettleAllOpen(true),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mr-1 size-4" }),
						" Settle all",
						" ",
						money(data.dues.total)
					]
				}), data.dues.lines.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "frost-well space-y-2 rounded-xl border p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "micro-label",
						children: "Pending breakdown"
					}), data.dues.lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PendingLineRow, {
						line: l,
						busy: collectBooking.isPending || collectBill.isPending,
						onOpenCollect: (line, amount) => setLineDialog({
							line,
							amount
						})
					}, `${l.kind}-${l.id ?? l.label}-${i}`))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollectPaymentDialog, {
				open: lineDialog !== null,
				onOpenChange: (o) => {
					if (!o) setLineDialog(null);
				},
				title: `Collect ${lineDialog?.line.label ?? ""}`,
				due: lineDialog?.line.amount ?? 0,
				initialAmount: lineDialog?.amount,
				onConfirm: async (entries) => {
					if (lineDialog) await collectLineEntries(lineDialog.line, entries);
					setLineDialog(null);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollectPaymentDialog, {
				open: settleAllOpen,
				onOpenChange: setSettleAllOpen,
				title: "Settle all",
				description: `${money(data.dues.total)} across every open booking, bill and running tab. Settling needs the whole amount — split it between cash and online if needed.`,
				due: data.dues.total,
				requireFull: true,
				onConfirm: (entries) => settleAll(entries)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "surface.customer-detail.tab",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerTabCard, {
					name: name ?? "",
					phone,
					autoDue: data.dues.bookings + data.dues.bills
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "surface.customer-detail.actions",
				children: phone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						className: "h-12 flex-1",
						onClick: () => void callNumber(phone),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "mr-1 size-4" }), " Call"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						className: "h-12 flex-1",
						onClick: () => void openWhatsApp(phone, data.dues.total > 0 ? `Hi ${name}, your pending balance is ${money(data.dues.total)}. Thank you!` : `Hi ${name}, thanks for visiting!`),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "mr-1 size-4" }), " WhatsApp"]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "surface.customer-detail.history",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
							title: "Bills",
							children: data.myBills.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {}) : data.myBills.slice(0, 20).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								left: `${b.invoice_no} · ${formatDMY(b.bill_date)}`,
								right: money(billGrossTotal(b)),
								note: billDue(b, myEntries) > 0 ? `Paid ${money(b.status === "paid" ? billGrossTotal(b) : b.amount_paid)} · Due ${money(billDue(b, myEntries))}` : billMovedToDues(b, myEntries) ? `On tab · ${dueNoForRef(myEntries, TAB_REF_BILL, b.id, b.invoice_no, b.bill_date)}` : b.status
							}, b.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
							title: "Turf bookings",
							children: data.myBookings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {}) : data.myBookings.slice(0, 20).map((b) => {
								const due = bookingDue(b, myEntries);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									left: `${b.booking_no} · ${formatDMY(b.booking_date)}${b.start_time ? ` · ${b.start_time}` : ""}`,
									right: money(b.total_amount),
									note: b.merged_into_bill_id ? "Merged into bill" : due > 0 ? `Paid ${money(bookingCashCollected(b, myEntries))} · Due ${money(due)}` : b.status
								}, b.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
							title: "Snack orders",
							children: data.mySales.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {}) : data.mySales.slice(0, 20).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								left: `${s.bill_no} · ${formatDMY(s.sale_date)}`,
								right: money(s.total),
								note: saleStateLabel(s) ?? s.payment_mode
							}, s.id))
						})
					]
				})
			})
		]
	});
}
/**
* Modal wrapper around `CustomerDetailContent` — used on narrow windows
* (below the two-pane breakpoint) where there's no room for a persistent
* detail column, so tapping a customer instead pops this dialog open, same
* as it always has. The visible name/phone heading lives inside
* `CustomerDetailContent` itself now (so the desktop pane gets it too);
* the header here exists only for the dialog's own accessible
* title/description and is visually hidden to avoid showing the name twice.
*/
function CustomerDetailDialog({ name, phone, onOpenChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: !!name,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85dvh] overflow-y-auto sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
				className: "sr-only",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: name ?? "Customer details" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: phone || "No phone saved" })]
			}), name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerDetailContent, {
				name,
				phone
			})]
		})
	});
}
function Metric({ label, value, danger }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "frost-well rounded-xl border p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "micro-label truncate",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: danger ? "stat-value truncate text-sm text-destructive" : "stat-value truncate text-sm text-primary",
			children: value
		})]
	});
}
function Section({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "micro-label",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "frost-soft space-y-1 rounded-xl border p-2",
			children
		})]
	});
}
function Empty() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-1 py-2 text-xs text-muted-foreground",
		children: "Nothing yet."
	});
}
function Row({ left, right, note }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "lift grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg px-1.5 py-1 text-sm sm:flex sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0 break-words",
			children: [left, note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-muted-foreground",
				children: [" · ", note]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "stat-value shrink-0 text-sm",
			children: right
		})]
	});
}
//#endregion
export { comparePhoneForSort as i, CustomerDetailDialog as n, CustomerTeamsDirectory as r, CustomerDetailContent as t };
