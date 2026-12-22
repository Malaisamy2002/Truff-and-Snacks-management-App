import { o as __toESM } from "../_runtime.mjs";
import { t as INVOICE_SECTIONS } from "./desktop-dn9qHbF3.mjs";
import { t as describeError } from "./ssr.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as ChevronLeft } from "../_libs/lucide-react3.mjs";
import { t as Ban } from "../_libs/lucide-react6.mjs";
import { n as IndianRupee } from "../_libs/lucide-react7.mjs";
import { t as CalendarDays } from "../_libs/lucide-react12.mjs";
import { r as Eye } from "../_libs/lucide-react16.mjs";
import { t as ChevronRight } from "../_libs/lucide-react17.mjs";
import { n as Merge } from "../_libs/lucide-react20.mjs";
import { t as Copy } from "../_libs/lucide-react24.mjs";
import { t as Download } from "../_libs/lucide-react25.mjs";
import { t as FileDown } from "../_libs/lucide-react29.mjs";
import { n as Printer, t as Share2 } from "../_libs/lucide-react41.mjs";
import { t as QrCode } from "../_libs/lucide-react42.mjs";
import { t as Receipt } from "../_libs/lucide-react43.mjs";
import { t as ReceiptText } from "../_libs/lucide-react44.mjs";
import { t as TrendingUp } from "../_libs/lucide-react56.mjs";
import { t as Users } from "../_libs/lucide-react60.mjs";
import { _ as localDateStr, d as cn, m as errorMessage } from "./receipt-storage-Cfwc252O.mjs";
import { b as usePrintSettings } from "./print-DrmKwY7M.mjs";
import { i as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { $i as useVoidBill, A as balanceOf, At as distinctMergeCustomers, F as billGrossTotal, Fn as previewMerge, Gi as useTurfBookings, Hr as toMoneyDecision, Ht as formatDMY, I as billMovedToDues, Ii as useSnackSales, Ji as useUpdateBill, Jt as isCancelled, Kn as receiptModeLabel, L as billPaidAmount, Lr as tabKey, M as billCollected, N as billDue, Nt as dueNoForRef, Pn as previewCancelInvoice, Vn as readAppSettings, Xr as useBills, Xt as isFinancialSale, Yt as isFinancialBooking, Zt as isLive, an as mergeIntoBill, bt as customerOutstandingIndex, et as buildMergedItems, in as mergeCandidateKey, ir as resolveMergeCustomer, kn as pendingAmount, m as TAB_REF_BILL, oa as whatsappUrl, qi as useUnmergeBill, ri as useDeleteBill, st as copyText, tt as cancelInvoiceEffects, un as money, xn as orderCandidates, yi as usePayments, zi as useTabEntries } from "./biz-PA5RPPvM.mjs";
import { S as statsForDay, o as dayKey } from "./analytics-BKm2_qH3.mjs";
import { t as billExportStatus } from "./bill-export-CX93Qukw.mjs";
import { n as exportToExcel } from "./xlsx-BlHpnSek.mjs";
import { n as Button } from "./arrange-mode-ga5NNdxy.mjs";
import { t as Input } from "./input-DyzPKzE4.mjs";
import { s as useSettleBill, t as collectBillPayment } from "./collect-Dnv4ZZE2.mjs";
import { d as DialogContent, f as DialogDescription, g as DialogTrigger, h as DialogTitle, m as DialogHeader, p as DialogFooter, u as Dialog } from "./alert-dialog-BJZccZIv.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
import { n as UpiPayDialog, o as planSplit } from "./split-payment-Cr8G_hQi.mjs";
import { n as SplitPaymentFields } from "./CollectPaymentDialog-unFXB9OV.mjs";
import { i as LayoutSections, n as LayoutParts, r as LayoutSection, t as LayoutPart } from "./LayoutSection-D1ObV2E3.mjs";
import { a as paymentStateLabel, i as paymentStateBadgeClass, t as QuickPayRow } from "./QuickPayRow-Bd0IghEe.mjs";
import { t as Badge } from "./badge-UKYNBZM-.mjs";
import { t as Checkbox } from "./checkbox-D_yCynNz.mjs";
import { n as CardContent, t as Card } from "./card-vg7WUlyy.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-M3trfhPx.mjs";
import { n as buildPaymentModeLookup } from "./payment-columns-D5mA89yV.mjs";
import { a as SectionHeading, c as sortSuffix, l as useSortState, o as SortMenu, s as compareBy } from "./SortMenu-Ca643OH4.mjs";
import { m as shareBillPdf, n as billShareText, o as downloadBillPdf, t as billReceipt, u as printBillPdf } from "./receipt-CoX3ty87.mjs";
import { n as RadioGroupItem, t as RadioGroup } from "./radio-group-COn1MPfT.mjs";
import { n as MoneyDecisionDialog, r as usePrintPreview, t as MoneyChoice } from "./MoneyDecisionDialog-C_IXEIbV.mjs";
import { t as CustomerFields } from "./CustomerFields-3xNP2CC6.mjs";
import { t as ConfirmDeleteButton } from "./ConfirmDeleteButton-jfjIKmQI.mjs";
import { n as CustomerDetailDialog } from "./CustomerDetailDialog-v4bgizNT.mjs";
import { t as ListDisclosure } from "./ListDisclosure-r53SEBRJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/BillsTab-DM-vnrK0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function BillActions({ bill, section = INVOICE_SECTIONS.bills, restricted = false }) {
	const { settings } = usePrintSettings();
	const [upiOpen, setUpiOpen] = (0, import_react.useState)(false);
	const upiId = settings.upiId.trim();
	const { data: tabEntries = [] } = useTabEntries();
	const due = bill ? billDue(bill, tabEntries) : 0;
	const { openPreview, previewDialog } = usePrintPreview();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					className: "lift h-12",
					onClick: async () => {
						try {
							await downloadBillPdf(bill, section);
						} catch (e) {
							toast.error("Couldn't download PDF", { description: describeError(e) });
						}
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), " PDF"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					className: "lift h-12",
					"aria-label": "Print bill",
					title: "Print",
					onClick: async () => {
						try {
							await printBillPdf(bill, section);
						} catch (e) {
							toast.error("Couldn't print", { description: describeError(e) });
						}
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4" }), " Print"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					className: "lift h-12",
					"aria-label": "Preview bill before printing",
					title: "Preview",
					onClick: () => {
						try {
							openPreview(billReceipt(bill), section);
						} catch (e) {
							toast.error("Couldn't open preview", { description: describeError(e) });
						}
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" }), " Preview"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "lift h-12",
					"aria-label": "Share on WhatsApp",
					title: "Share on WhatsApp",
					disabled: restricted,
					onClick: async () => {
						try {
							if (await shareBillPdf(bill, whatsappUrl(billShareText(bill, "whatsapp"), bill.customer_phone), section) === "fallback") toast.info("PDF downloaded — attach it in WhatsApp");
						} catch (e) {
							toast.error("Couldn't share", { description: describeError(e) });
						}
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4" }), " WhatsApp"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					className: "lift h-12",
					"aria-label": "Copy bill",
					title: "Copy",
					disabled: restricted,
					onClick: async () => {
						if (await copyText(billShareText(bill))) toast.success("Bill copied");
						else toast.error("Copy failed");
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					className: "lift h-12",
					"aria-label": "Pay via UPI",
					title: "Pay via UPI",
					onClick: () => {
						if (!upiId) {
							toast.error("Set your UPI ID first: Settings > Printer & receipt format");
							return;
						}
						setUpiOpen(true);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "size-4" }), " Pay via UPI"]
				})
			]
		}),
		upiOpen && upiId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpiPayDialog, {
			open: upiOpen,
			onOpenChange: setUpiOpen,
			upiId,
			payeeName: settings.upiPayeeName?.trim() || settings.shopName,
			note: bill.invoice_no ?? bill.id,
			amount: due
		}),
		previewDialog
	] });
}
var EMPTY_DRAFT = {
	cash: "",
	online: "",
	onlineMode: "UPI"
};
/**
* Merge recent turf bookings + snack bills into ONE bill saved in Bills.
*
* All the money math and every write lives in lib/merge.ts: this dialog only
* picks the sources and shows what will happen. `previewMerge()` and
* `mergeIntoBill()` share the same math function, so the summary line below
* can never disagree with what is actually written.
*/
function MergeBillDialog() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const { data: bookings = [] } = useTurfBookings();
	const { data: sales = [] } = useSnackSales();
	const { data: tabEntries = [] } = useTabEntries();
	const { data: payments = [] } = usePayments();
	const { settings: printSettings } = usePrintSettings();
	const qc = useQueryClient();
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [turfIds, setTurfIds] = (0, import_react.useState)([]);
	const [snackIds, setSnackIds] = (0, import_react.useState)([]);
	const [dueMode, setDueMode] = (0, import_react.useState)("pending");
	const [draft, setDraft] = (0, import_react.useState)(EMPTY_DRAFT);
	const [turfShown, setTurfShown] = (0, import_react.useState)(5);
	const [snackShown, setSnackShown] = (0, import_react.useState)(5);
	const [anchor, setAnchor] = (0, import_react.useState)(null);
	const [allCustomers, setAllCustomers] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const toggle = (ids, set, id, who) => {
		const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
		set(next);
		if (next.length === 0 && (ids === turfIds ? snackIds.length === 0 : turfIds.length === 0)) setAnchor(null);
		else if (!anchor && !ids.includes(id)) setAnchor({
			name: who.name ?? "",
			phone: who.phone
		});
	};
	const openBookings = (0, import_react.useMemo)(() => bookings.filter(isFinancialBooking), [bookings]);
	const openSales = (0, import_react.useMemo)(() => sales.filter(isFinancialSale), [sales]);
	const anchorKey = anchor ? mergeCandidateKey(anchor) : null;
	const bookingRows = (0, import_react.useMemo)(() => orderCandidates(openBookings.map((b) => ({
		...b,
		name: b.customer_name
	})), anchorKey, !allCustomers), [
		openBookings,
		anchorKey,
		allCustomers
	]);
	const saleRows = (0, import_react.useMemo)(() => orderCandidates(openSales.map((s) => ({
		...s,
		name: s.customer_name,
		phone: null
	})), anchorKey, !allCustomers), [
		openSales,
		anchorKey,
		allCustomers
	]);
	const pickedBookings = (0, import_react.useMemo)(() => openBookings.filter((b) => turfIds.includes(b.id)), [openBookings, turfIds]);
	const pickedSales = (0, import_react.useMemo)(() => openSales.filter((s) => snackIds.includes(s.id)), [openSales, snackIds]);
	const customersPicked = (0, import_react.useMemo)(() => distinctMergeCustomers([...pickedBookings.map((b) => ({
		name: b.customer_name,
		phone: b.phone
	})), ...pickedSales.map((s) => ({
		name: s.customer_name,
		phone: null
	}))]), [pickedBookings, pickedSales]);
	const resolved = (0, import_react.useMemo)(() => resolveMergeCustomer({
		name,
		phone
	}, [
		...anchor ? [anchor] : [],
		...pickedBookings.map((b) => ({
			name: b.customer_name,
			phone: b.phone
		})),
		...pickedSales.map((s) => ({
			name: s.customer_name,
			phone: null
		}))
	]), [
		name,
		phone,
		anchor,
		pickedBookings,
		pickedSales
	]);
	const { items, subtotal: grossTotal, discount: mergedDiscount, total } = (0, import_react.useMemo)(() => buildMergedItems(pickedBookings, pickedSales), [pickedBookings, pickedSales]);
	const preview = (0, import_react.useMemo)(() => previewMerge({
		total,
		bookings: pickedBookings.map((b) => ({
			id: b.id,
			advance_paid: Number(b.advance_paid) || 0,
			payment_mode: b.payment_mode,
			booking_date: b.booking_date
		})),
		sales: pickedSales.map((s) => ({
			id: s.id,
			total: Number(s.total) || 0,
			payment_mode: s.payment_mode,
			sale_date: s.sale_date,
			tax_amount: s.tax_amount,
			tax_lines: s.tax_lines
		})),
		tabEntries,
		payments
	}), [
		total,
		pickedBookings,
		pickedSales,
		tabEntries,
		payments
	]);
	const reset = () => {
		setName("");
		setPhone("");
		setTurfIds([]);
		setSnackIds([]);
		setDueMode("pending");
		setDraft(EMPTY_DRAFT);
		setTurfShown(5);
		setSnackShown(5);
		setAnchor(null);
		setAllCustomers(false);
		setSaving(false);
	};
	const save = async () => {
		if (items.length === 0) {
			toast.error("Select at least one turf booking or snack bill");
			return;
		}
		let received = null;
		if (dueMode === "paid" && preview.outstanding > 0) {
			received = planSplit(preview.outstanding, draft);
			if (!received.ok || received.total <= 0) {
				toast.error(received.ok || received.total > 0 ? "Enter the amount received now, or choose Pending" : received.error);
				return;
			}
		}
		setSaving(true);
		try {
			const bill = await mergeIntoBill({
				name: resolved.name,
				phone: resolved.phone,
				bookingIds: pickedBookings.map((b) => b.id),
				saleIds: pickedSales.map((s) => s.id),
				items,
				subtotal: grossTotal,
				discount: mergedDiscount,
				total,
				dueMode
			});
			let paidNow = 0;
			let payError = "";
			if (received?.ok) try {
				await collectBillPayment({
					bill,
					entries: received.entries
				});
				paidNow = received.total;
			} catch (e) {
				payError = errorMessage(e);
			}
			for (const key of [
				"bills",
				"turf_bookings",
				"snack_sales",
				"tab_entries",
				"customer_tabs",
				"payments"
			]) qc.invalidateQueries({ queryKey: [key] });
			const stillOwed = Math.max(0, preview.outstanding - paidNow);
			if (payError) toast.error(`Bill ${bill.invoice_no} saved as Pending ${money(preview.outstanding)}, but the payment was not recorded: ${payError}`);
			else toast.success(stillOwed > 0 ? `Bill ${bill.invoice_no} saved \u00b7 Pending ${money(stillOwed)}` : `Bill ${bill.invoice_no} saved \u00b7 fully paid`);
			if (printSettings.autoPrint) printBillPdf(bill, INVOICE_SECTIONS.merged);
			setOpen(false);
			reset();
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: (next) => {
			if (next) reset();
			setOpen(next);
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: "h-12 w-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Merge, { className: "size-4" }), " Merge turf + snacks bill"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85dvh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Merge into one bill" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
				surfaceId: "surface.merge-bill",
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.merge-bill.explainer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Pick turf bookings and snack bills, then generate a single bill saved here. Nothing has to be paid first: choose Pending and the customer pays later." })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.merge-bill.customer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerFields, {
							name,
							phone,
							onChange: ({ name: n, phone: p }) => {
								setName(n);
								setPhone(p);
							}
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.merge-bill.candidates",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								anchor && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											checked: allCustomers,
											onCheckedChange: (v) => setAllCustomers(Boolean(v))
										}),
										"Show every customer, not only ",
										anchor.name || "this customer"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-xs text-muted-foreground",
											children: "Turf bookings"
										}),
										bookingRows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Nothing left to merge."
										}),
										bookingRows.slice(0, turfShown).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2 text-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													checked: turfIds.includes(b.id),
													onCheckedChange: () => toggle(turfIds, setTurfIds, b.id, {
														name: b.customer_name,
														phone: b.phone
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "min-w-0 flex-1 truncate",
													children: [
														b.booking_no,
														" · ",
														b.customer_name,
														" ·",
														" ",
														formatDMY(b.booking_date)
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium",
													children: money(b.total_amount)
												})
											]
										}, b.id)),
										bookingRows.length > turfShown && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "outline",
											size: "sm",
											className: "w-full",
											onClick: () => setTurfShown((n) => n + 5),
											children: "Show 5 more bookings"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-xs text-muted-foreground",
											children: "Snack bills"
										}),
										saleRows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Nothing left to merge."
										}),
										saleRows.slice(0, snackShown).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2 text-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													checked: snackIds.includes(s.id),
													onCheckedChange: () => toggle(snackIds, setSnackIds, s.id, {
														name: s.customer_name,
														phone: null
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "min-w-0 flex-1 truncate",
													children: [
														s.bill_no,
														s.customer_name ? ` · ${s.customer_name}` : "",
														" ·",
														" ",
														formatDMY(s.sale_date)
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium",
													children: money(s.total)
												})
											]
										}, s.id)),
										saleRows.length > snackShown && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "outline",
											size: "sm",
											className: "w-full",
											onClick: () => setSnackShown((n) => n + 5),
											children: "Show 5 more snack bills"
										})
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.merge-bill.warning",
						children: customersPicked.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							role: "alert",
							className: "rounded-2xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive",
							children: [
								"These belong to different customers (",
								customersPicked.map((c) => c.name).join(", "),
								"). One bill goes to one customer, so untick the others unless that is intended."
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.merge-bill.due-mode",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 rounded-2xl border p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-sm font-medium",
									children: "Generate bill as"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioGroup, {
									value: dueMode,
									onValueChange: (v) => setDueMode(v),
									className: "gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
											id: "merge-due-pending",
											value: "pending",
											className: "mt-0.5"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											htmlFor: "merge-due-pending",
											className: "flex-1",
											children: ["Pending (customer pays later)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-xs text-muted-foreground",
												children: "An UNPAID invoice. Only money already collected on the bookings and bills counts as paid; the rest shows once as Pending in Outstanding."
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
											id: "merge-due-paid",
											value: "paid",
											className: "mt-0.5"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											htmlFor: "merge-due-paid",
											className: "flex-1",
											children: ["Paid / partly paid", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-xs text-muted-foreground",
												children: "The customer pays now. Enter what was received."
											})]
										})]
									})]
								}),
								dueMode === "paid" && preview.outstanding > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitPaymentFields, {
									due: preview.outstanding,
									value: draft,
									onChange: setDraft
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.merge-bill.preview",
						children: items.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "rounded-2xl border p-3 text-xs text-muted-foreground",
							children: [
								"Bill for ",
								resolved.name,
								" · ",
								money(preview.total),
								" total ·",
								" ",
								money(preview.collected),
								" already collected",
								preview.turfBalance > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									" ",
									"(turf advance ",
									money(preview.turfAdvance),
									preview.turfAdvanceSplit ? ` [${preview.turfAdvanceSplit}]` : "",
									" ",
									"+ turf balance ",
									money(preview.turfBalance),
									preview.turfBalanceSplit ? ` [${preview.turfBalanceSplit}]` : "",
									")"
								] }),
								preview.received.total > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									" ",
									"(Cash ",
									money(preview.received.cash),
									" · Online",
									" ",
									money(preview.received.online),
									preview.received.split ? ` · Split ${preview.received.split}` : "",
									")"
								] }),
								" ",
								"· Pending ",
								money(preview.outstanding),
								preview.alreadyOnTab > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									" ",
									"· ",
									money(preview.alreadyOnTab),
									" of it was on the tab and moves onto this bill"
								] })
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.merge-bill.actions",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "h-12 w-full",
							onClick: save,
							disabled: saving,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptText, { className: "size-5" }),
								" Generate bill ·",
								" ",
								money(total)
							]
						}) })
					})
				]
			})]
		})]
	});
}
var todayISO = () => localDateStr();
/** Compact "how did today go" card shown at the top of the Bills tab. */
function TodaySummaryCard() {
	const { data: bills = [] } = useBills();
	const { data: bookings = [] } = useTurfBookings();
	const { data: sales = [] } = useSnackSales();
	const { data: tabEntries = [] } = useTabEntries();
	const stats = (0, import_react.useMemo)(() => {
		const day = todayISO();
		const s = statsForDay({
			bills,
			bookings,
			sales,
			expenses: [],
			tabEntries
		}, day);
		const todayBills = bills.filter((b) => dayKey(b.bill_date) === day);
		const todayBookings = bookings.filter((b) => dayKey(b.booking_date) === day && isFinancialBooking(b));
		const todaySales = sales.filter((x) => dayKey(x.sale_date) === day && isFinancialSale(x));
		return {
			count: todayBills.length + todayBookings.length + todaySales.length,
			bookings: todayBookings.length,
			billed: s.revenue,
			collected: s.collected,
			due: s.dues
		};
	}, [
		bills,
		bookings,
		sales,
		tabEntries
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "frost",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-4 p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "TODAY",
				title: "Today at a glance",
				icon: CalendarDays
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
				sectionId: "bills.today-summary",
				className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "bills.today-summary.count",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptText, { className: "size-4 text-primary" }),
							label: "Bills today",
							value: String(stats.count),
							hint: `${stats.bookings} turf booking${stats.bookings === 1 ? "" : "s"}`
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "bills.today-summary.billed",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndianRupee, { className: "size-4 text-primary" }),
							label: "Billed",
							value: money(stats.billed)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "bills.today-summary.collected",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-4 text-success" }),
							label: "Collected",
							value: money(stats.collected),
							good: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "bills.today-summary.pending",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndianRupee, { className: "size-4 text-destructive" }),
							label: "Pending",
							value: money(stats.due),
							danger: true
						})
					})
				]
			})]
		})
	});
}
function Stat({ icon, label, value, hint, danger, good }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "frost-soft rounded-xl border p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "micro-label flex items-center gap-1.5",
				children: [icon, label]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("stat-value mt-1 text-lg", danger ? "text-destructive" : good ? "text-success" : "text-primary"),
				children: value
			}),
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: hint
			})
		]
	});
}
/**
* Cancel an invoice. A merged invoice asks whether to cancel only the invoice
* (its turf and snack bills come back as separate bills) or the invoice AND
* its bills, shows what each does, and requires a confirm. Money already
* received is never dropped silently: the owner refunds it or keeps it.
* Reads nothing until opened (no extra listeners on the Bills screen).
*/
function CancelInvoiceDialog({ billId, onOpenChange }) {
	const voidBill = useVoidBill();
	const closeRef = (0, import_react.useRef)(onOpenChange);
	closeRef.current = onOpenChange;
	const [preview, setPreview] = (0, import_react.useState)(null);
	const [scope, setScope] = (0, import_react.useState)(null);
	const [choice, setChoice] = (0, import_react.useState)(null);
	const [mode, setMode] = (0, import_react.useState)("Cash");
	(0, import_react.useEffect)(() => {
		setPreview(null);
		setScope(null);
		setChoice(null);
		setMode("Cash");
		if (!billId) return;
		let live = true;
		previewCancelInvoice(billId).then((p) => live && setPreview(p)).catch((e) => {
			toast.error(errorMessage(e));
			closeRef.current(false);
		});
		return () => {
			live = false;
		};
	}, [billId]);
	const effectiveScope = preview ? preview.merged ? scope : "invoice-only" : null;
	const effects = preview && effectiveScope ? cancelInvoiceEffects(preview, effectiveScope) : null;
	const ready = !!effects && !effects.blocked && (!effects.needsMoneyDecision || choice !== null) && !voidBill.isPending;
	const confirm = () => {
		if (!billId || !preview || !effectiveScope || !effects) return;
		voidBill.mutate({
			id: billId,
			scope: effectiveScope,
			...effects.needsMoneyDecision && choice ? { money: toMoneyDecision(choice, mode) } : {}
		}, {
			onSuccess: () => {
				toast.success(`${preview.invoiceNo} cancelled`);
				onOpenChange(false);
			},
			onError: (e) => toast.error(errorMessage(e))
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: billId !== null,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85dvh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [
				"Cancel ",
				preview?.invoiceNo ?? "invoice",
				"?"
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "The record stays for history; it stops counting toward revenue and dues." })] }), preview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
				surfaceId: "surface.cancel-invoice",
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.cancel-invoice.summary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"Total ",
								money(preview.total),
								" · received",
								" ",
								money(preview.collected),
								preview.merged && ` · ${preview.bookings.length} turf booking(s), ${preview.sales.length} snack bill(s)`
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.cancel-invoice.scope",
						children: preview.merged && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioGroup, {
							value: scope ?? "",
							onValueChange: (v) => setScope(v),
							className: "gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
									id: "ci-only",
									value: "invoice-only",
									className: "mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "ci-only",
									className: "flex-1",
									children: "Cancel invoice only - bring the turf and snack bills back as separate bills"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
									id: "ci-all",
									value: "invoice-and-sources",
									className: "mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "ci-all",
									className: "flex-1",
									children: "Cancel invoice and its turf and snack bills"
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.cancel-invoice.effects",
						children: effects ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "list-disc space-y-1 pl-5 text-sm text-muted-foreground",
							children: [
								effects.blocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "font-medium text-destructive",
									children: effects.blocked
								}),
								effects.sourcesReleased > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [effects.sourcesReleased, " bill(s) become separate bills again and keep their own payments."] }),
								effects.tabDueRestored > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [money(effects.tabDueRestored), " goes back on the customer's tab against those bills."] }),
								effects.sourcesCancelled > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [effects.sourcesCancelled, " turf/snack bill(s) are cancelled with the invoice."] }),
								effects.stockUnitsRestored > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [effects.stockUnitsRestored, " snack unit(s) go back into stock."] }),
								effects.billTabReversed > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [money(effects.billTabReversed), " is taken off the customer's tab."] }),
								effects.needsMoneyDecision ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [money(effects.moneyAtStake), " already received is refunded or kept - you choose below."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No money has to be refunded or kept." })
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Choose an option to see what it does."
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.cancel-invoice.money",
						children: effects?.needsMoneyDecision && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoneyChoice, {
							amount: effects.moneyAtStake,
							choice,
							mode,
							onChoice: setChoice,
							onMode: setMode,
							idPrefix: "ci-money"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.cancel-invoice.actions",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "destructive",
							className: "h-12 w-full",
							disabled: !ready,
							onClick: confirm,
							children: "Confirm cancel"
						}) })
					})
				]
			})]
		})
	});
}
var BILL_SORT_OPTIONS = [
	{
		value: "date",
		label: "Date",
		defaultDir: "desc"
	},
	{
		value: "customer",
		label: "Customer",
		defaultDir: "asc"
	},
	{
		value: "balance",
		label: "Pending",
		defaultDir: "desc"
	},
	{
		value: "total",
		label: "Total",
		defaultDir: "desc"
	}
];
var LEDGER_SORT_OPTIONS = [
	{
		value: "due",
		label: "Pending",
		defaultDir: "desc"
	},
	{
		value: "name",
		label: "Name (A–Z)",
		defaultDir: "asc"
	},
	{
		value: "date",
		label: "Most recent bill",
		defaultDir: "desc"
	}
];
function BillsTab() {
	const { data: bills = [] } = useBills();
	const updateBill = useUpdateBill();
	const settleBill = useSettleBill();
	const deleteBill = useDeleteBill();
	const unmergeBillMut = useUnmergeBill();
	const [cancelBillId, setCancelBillId] = (0, import_react.useState)(null);
	const [unpaidAsk, setUnpaidAsk] = (0, import_react.useState)(null);
	const { data: tabEntries = [] } = useTabEntries();
	const { data: payments = [] } = usePayments();
	const { data: allBookings = [] } = useTurfBookings();
	const { data: allSales = [] } = useSnackSales();
	/** Bill ids that own merged source records — those can be un-merged. */
	const mergedBillIds = (0, import_react.useMemo)(() => {
		const ids = /* @__PURE__ */ new Set();
		for (const b of allBookings) if (b.merged_into_bill_id) ids.add(b.merged_into_bill_id);
		for (const s of allSales) if (s.merged_into_bill_id) ids.add(s.merged_into_bill_id);
		return ids;
	}, [allBookings, allSales]);
	const [q, setQ] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("all");
	const [openCustomer, setOpenCustomer] = (0, import_react.useState)(null);
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	/** Set by the calendar-popup on the "Date" sort control — narrows the
	* invoice list to exactly one day, regardless of the From/To range above. */
	const [pickedDate, setPickedDate] = (0, import_react.useState)(void 0);
	const sort = useSortState("bills", BILL_SORT_OPTIONS, {
		field: "date",
		dir: "desc"
	});
	const ledgerSort = useSortState("bills-ledger", LEDGER_SORT_OPTIONS, {
		field: "due",
		dir: "desc"
	});
	const deferredQ = (0, import_react.useDeferredValue)(q.trim().toLowerCase());
	const filtered = (0, import_react.useMemo)(() => bills.filter((b) => {
		if (deferredQ && !b.customer_name.toLowerCase().includes(deferredQ) && !b.invoice_no.toLowerCase().includes(deferredQ)) return false;
		if (status !== "all" && b.status !== status) return false;
		const d = dayKey(b.bill_date);
		if (pickedDate && d !== pickedDate) return false;
		if (from && d < from) return false;
		if (to && d > to) return false;
		return true;
	}).map((b) => ({
		b,
		customerKey: b.customer_name.toLowerCase(),
		balanceKey: billDue(b, tabEntries),
		totalKey: billGrossTotal(b),
		dateKey: dayKey(b.bill_date)
	})).sort((a, b) => {
		switch (sort.field) {
			case "customer": return compareBy(a.customerKey, b.customerKey, sort.dir);
			case "balance": return compareBy(a.balanceKey, b.balanceKey, sort.dir);
			case "total": return compareBy(a.totalKey, b.totalKey, sort.dir);
			default: return compareBy(a.dateKey, b.dateKey, sort.dir);
		}
	}).map(({ b }) => b), [
		bills,
		tabEntries,
		deferredQ,
		status,
		from,
		to,
		pickedDate,
		sort.field,
		sort.dir
	]);
	const PAGE_SIZE = 25;
	const [page, setPage] = (0, import_react.useState)(1);
	const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
	const safePage = Math.min(page, pageCount);
	const pageBills = (0, import_react.useMemo)(() => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE), [filtered, safePage]);
	(0, import_react.useEffect)(() => {
		setPage(1);
	}, [
		q,
		status,
		from,
		to,
		pickedDate,
		sort.field,
		sort.dir,
		bills.length
	]);
	/**
	* Per-customer outstanding, from the ONE dues engine (lib/dues.ts) so this
	* list agrees with Turf, Dues and Reports: a bill settled "On tab" is owed
	* on the tab, not here, and is never counted twice.
	*/
	const ledger = (0, import_react.useMemo)(() => {
		const seen = /* @__PURE__ */ new Map();
		for (const b of bills) {
			const key = b.customer_name.toLowerCase();
			const existing = seen.get(key);
			if (!existing) seen.set(key, {
				name: b.customer_name,
				phone: b.customer_phone,
				lastBillDate: b.bill_date
			});
			else if (b.bill_date > existing.lastBillDate) existing.lastBillDate = b.bill_date;
		}
		const duesByKey = customerOutstandingIndex([...seen.values()], {
			bills,
			bookings: allBookings,
			tabEntries
		});
		return [...seen.values()].map((c) => ({
			...c,
			due: duesByKey.get(tabKey(c.name, c.phone ?? null))?.total ?? 0
		})).filter((c) => c.due > 0).sort((a, b) => {
			switch (ledgerSort.field) {
				case "name": return compareBy(a.name.toLowerCase(), b.name.toLowerCase(), ledgerSort.dir);
				case "date": return compareBy(a.lastBillDate, b.lastBillDate, ledgerSort.dir);
				default: return compareBy(a.due, b.due, ledgerSort.dir);
			}
		});
	}, [
		bills,
		allBookings,
		tabEntries,
		ledgerSort.field,
		ledgerSort.dir
	]);
	const [selected, setSelected] = (0, import_react.useState)([]);
	const toggleSelect = (id) => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);
	const OVERDUE_DAYS = 7;
	const isOverdue = (b) => billDue(b, tabEntries) > 0 && (Date.now() - new Date(b.bill_date).getTime()) / 864e5 > OVERDUE_DAYS;
	const billModes = (0, import_react.useMemo)(() => {
		const settings = readAppSettings();
		return buildPaymentModeLookup("bill", bills.filter((b) => isLive(b)).map((b) => ({
			id: b.id,
			collected: billCollected(b, settings),
			mode: b.payment_mode ?? null,
			date: b.bill_date
		})), payments);
	}, [bills, payments]);
	const billsToRows = (list) => list.map((b) => ({
		Invoice: b.invoice_no,
		Date: formatDMY(b.bill_date),
		Customer: b.customer_name,
		Phone: b.customer_phone ?? "",
		Total: billGrossTotal(b),
		...billExportStatus(b, tabEntries),
		...billModes(b.id)
	}));
	const bulkMarkPaid = async () => {
		const list = bills.filter((b) => selected.includes(b.id));
		let done = 0;
		try {
			for (const b of list) {
				await settleBill.mutateAsync({
					bill: b,
					tabEntries
				});
				done += 1;
			}
			setSelected([]);
			toast.success(`${list.length} bills marked paid`);
		} catch (e) {
			setSelected((prev) => prev.filter((id) => !list.slice(0, done).some((b) => b.id === id)));
			toast.error(done > 0 ? `Marked ${done} of ${list.length} paid, then stopped: ${errorMessage(e)}` : `Couldn't mark bills paid: ${errorMessage(e)}`);
		}
	};
	const bulkExport = () => {
		exportToExcel(billsToRows(bills.filter((b) => selected.includes(b.id))), "bills-selected", "Bills", INVOICE_SECTIONS.bills);
	};
	const setPayment = async (bill, next) => {
		try {
			if (next === "paid") await settleBill.mutateAsync({
				bill,
				tabEntries
			});
			else {
				if (next === "unpaid" && billCollected(bill) > 0) {
					setUnpaidAsk(bill);
					return;
				}
				await updateBill.mutateAsync({
					id: bill.id,
					status: next,
					amount_paid: next === "unpaid" ? 0 : bill.amount_paid
				});
			}
			toast.success(`Marked ${next}`);
		} catch (e) {
			toast.error(`Couldn't update status: ${errorMessage(e)}`);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "BILLS & MONEY",
				title: "Bills",
				icon: Receipt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MergeBillDialog, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerDetailDialog, {
				name: openCustomer?.name ?? null,
				phone: openCustomer?.phone ?? null,
				onOpenChange: (o) => !o && setOpenCustomer(null)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutSections, {
				tabId: "bills",
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "bills.today-summary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TodaySummaryCard, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "bills.search-filter",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
								eyebrow: "FILTER",
								title: "Search & filter"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "frost",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
									className: "space-y-3 pt-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
										sectionId: "bills.search-filter",
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
												id: "bills.search-filter.search",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													className: "h-12",
													placeholder: "Search customer or invoice no.",
													value: q,
													onChange: (e) => setQ(e.target.value),
													"data-shortcut": "search"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
												sectionId: "bills.search-filter",
												className: "grid gap-2 sm:grid-cols-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
													id: "bills.search-filter.status",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														className: "text-xs text-muted-foreground",
														children: "Status"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
														value: status,
														onValueChange: (v) => setStatus(v),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
															className: "h-12! w-full",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																value: "all",
																children: "All"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																value: "paid",
																children: "Paid"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																value: "unpaid",
																children: "Unpaid"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																value: "partial",
																children: "Partial"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																value: "cancelled",
																children: "Cancelled"
															})
														] })]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
													id: "bills.search-filter.date",
													className: "grid gap-2 min-[420px]:grid-cols-2 sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														className: "text-xs text-muted-foreground",
														children: "From"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														className: "h-12",
														type: "date",
														value: from,
														onChange: (e) => setFrom(e.target.value)
													})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														className: "text-xs text-muted-foreground",
														children: "To"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														className: "h-12",
														type: "date",
														value: to,
														onChange: (e) => setTo(e.target.value)
													})] })]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
												id: "bills.search-filter.sort",
												className: "space-y-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														className: "text-xs text-muted-foreground",
														children: "Sort by"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
														options: BILL_SORT_OPTIONS,
														field: sort.field,
														dir: sort.dir,
														onFieldChange: sort.setField,
														onToggleDir: sort.toggleDir,
														dateField: "date",
														selectedDate: pickedDate,
														onSelectDate: setPickedDate
													})]
												}), pickedDate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "frost-soft flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-sm",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"Showing",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-medium",
															children: filtered.length
														}),
														" ",
														"invoice",
														filtered.length === 1 ? "" : "s",
														" for",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-medium",
															children: formatDMY(pickedDate)
														})
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														variant: "ghost",
														size: "sm",
														onClick: () => setPickedDate(void 0),
														children: "Clear"
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
												id: "bills.search-filter.export",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: "outline",
													className: "h-12 w-full",
													onClick: () => exportToExcel(filtered.map((b) => ({
														Invoice: b.invoice_no,
														Date: formatDMY(b.bill_date),
														Customer: b.customer_name,
														Phone: b.customer_phone ?? "",
														Subtotal: Number(b.subtotal) || 0,
														Discount: Number(b.discount) || 0,
														Total: billGrossTotal(b),
														...billExportStatus(b, tabEntries),
														...billModes(b.id)
													})), `bills-${sortSuffix(sort.field, sort.dir)}`, "Bills", INVOICE_SECTIONS.bills),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }), " Export to Excel"]
												})
											})
										]
									})
								})
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "bills.ledger",
						children: ledger.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "space-y-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
								sectionId: "bills.ledger",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "bills.ledger.heading",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
										eyebrow: "LEDGER",
										title: "Pending by customer",
										icon: Users,
										action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
											options: LEDGER_SORT_OPTIONS,
											field: ledgerSort.field,
											dir: ledgerSort.dir,
											onFieldChange: ledgerSort.setField,
											onToggleDir: ledgerSort.toggleDir
										})
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "bills.ledger.table",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
										className: "frost",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
											className: "pt-5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "space-y-2",
												children: ledger.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													className: "frost-soft lift flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-sm",
													onClick: () => setOpenCustomer({
														name: c.name,
														phone: c.phone
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "min-w-0 truncate",
														children: [c.name, c.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-muted-foreground",
															children: [
																" ",
																"· ",
																c.phone
															]
														}) : null]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "stat-value shrink-0 text-sm text-destructive",
														children: money(c.due)
													})]
												}) }, c.name))
											})
										})
									})
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "bills.list",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "py-10 text-center text-sm text-muted-foreground",
							children: "No bills yet."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
							sectionId: "bills.list",
							className: "space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "bills.list.bulk",
									children: selected.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
										className: "frost border-primary/40",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
											className: "flex flex-wrap items-center gap-2 pt-5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-sm font-medium",
													children: [selected.length, " selected"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													className: "h-10",
													onClick: bulkMarkPaid,
													children: "Mark paid"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: "outline",
													className: "h-10",
													onClick: bulkExport,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }), " Export"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "ghost",
													className: "h-10",
													onClick: () => setSelected([]),
													children: "Clear"
												})
											]
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "bills.list.heading",
									children: pageBills.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
										eyebrow: "INVOICES",
										title: "All bills"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "bills.list.items",
									className: "space-y-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ListDisclosure, {
										storageKey: "bills.all",
										label: "Bill list",
										count: filtered.length,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
											className: "space-y-3",
											children: pageBills.map((bill) => {
												const moved = billMovedToDues(bill, tabEntries);
												const cancelled = isCancelled(bill);
												const dueNo = moved ? dueNoForRef(tabEntries, TAB_REF_BILL, bill.id, bill.invoice_no, bill.bill_date) : null;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
													className: `${isOverdue(bill) ? "lift border-destructive/50 bg-destructive/5" : "lift"} ${moved || cancelled ? "border-dashed saturate-50" : ""}`,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
														className: "space-y-3 pt-5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-start justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex items-start gap-2",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
																		className: "mt-1 relative after:absolute after:-inset-3",
																		"aria-label": "Select bill",
																		checked: selected.includes(bill.id),
																		disabled: moved || cancelled,
																		onCheckedChange: () => toggleSelect(bill.id)
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "font-semibold",
																		children: [
																			bill.invoice_no,
																			" ·",
																			" ",
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																				type: "button",
																				className: "relative underline decoration-dotted underline-offset-2 after:absolute after:inset-x-0 after:-inset-y-2",
																				onClick: () => setOpenCustomer({
																					name: bill.customer_name,
																					phone: bill.customer_phone
																				}),
																				children: bill.customer_name
																			})
																		]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-xs text-muted-foreground",
																		children: formatDMY(bill.bill_date)
																	})] })]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex flex-col items-end gap-1",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
																			className: paymentStateBadgeClass(bill.status),
																			children: paymentStateLabel(bill.status, pendingAmount(bill, { tabEntries }))
																		}),
																		isOverdue(bill) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
																			variant: "outline",
																			className: "border-destructive text-destructive",
																			children: "Overdue"
																		}),
																		moved && dueNo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
																			variant: "secondary",
																			children: ["Moved to dues · ", dueNo]
																		}) : null,
																		mergedBillIds.has(bill.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
																			variant: "outline",
																			children: "Merged"
																		})
																	]
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
																className: "space-y-1 text-sm",
																children: bill.items.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
																	className: "flex justify-between text-muted-foreground",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																		it.item,
																		" · ",
																		it.qty,
																		" ",
																		it.unit ?? "kg",
																		" ×",
																		" ",
																		money(it.rate)
																	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-foreground",
																		children: money(it.total)
																	})]
																}, i))
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "frost-well flex items-center justify-between rounded-xl border p-3",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-sm text-muted-foreground",
																	children: bill.discount > 0 ? `Offer -${money(bill.discount)}` : "Payable"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "stat-value text-xl text-primary",
																	children: money(billGrossTotal(bill))
																})]
															}),
															billGrossTotal(bill) > bill.total && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-right text-xs text-muted-foreground",
																children: [
																	"incl. tax",
																	" ",
																	money(billGrossTotal(bill) - bill.total)
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-sm text-muted-foreground",
																children: [
																	"Paid ",
																	money(billPaidAmount(bill)),
																	billDue(bill, tabEntries) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "font-medium text-destructive",
																		children: [
																			" ",
																			"· Due ",
																			money(billDue(bill, tabEntries))
																		]
																	}),
																	billDue(bill, tabEntries) === 0 && balanceOf(bill) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [" ", "· balance owed on the customer's tab"] })
																]
															}),
															bill.payment_mode && bill.status === "paid" && !mergedBillIds.has(bill.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-sm text-muted-foreground",
																children: [
																	"Paid via",
																	" ",
																	receiptModeLabel("bill", bill.id, bill.payment_mode)
																]
															}),
															cancelled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "frost-soft rounded-xl border px-3 py-2 text-xs text-muted-foreground",
																children: "This bill was cancelled — it doesn't count toward revenue or any customer's due."
															}) : moved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "frost-soft rounded-xl border px-3 py-2 text-xs text-muted-foreground",
																children: "This bill's balance is on the customer's tab — collect it from Outstanding."
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickPayRow, { bill }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillActions, {
																bill,
																section: mergedBillIds.has(bill.id) ? INVOICE_SECTIONS.merged : INVOICE_SECTIONS.bills,
																restricted: moved || cancelled
															}),
															mergedBillIds.has(bill.id) && !cancelled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
																variant: "outline",
																className: "w-full",
																disabled: moved || unmergeBillMut.isPending,
																onClick: () => unmergeBillMut.mutate(bill.id, {
																	onSuccess: () => toast.success("Un-merged · dues are back on the original records"),
																	onError: (e) => toast.error(errorMessage(e))
																}),
																children: ["Un-merge ", bill.invoice_no]
															}),
															cancelled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteButton, {
																className: "w-full text-destructive",
																ariaLabel: "Delete cancelled bill",
																title: `Delete ${bill.invoice_no}?`,
																description: `This permanently removes the cancelled record for ${bill.customer_name} and can't be undone.`,
																onConfirm: () => deleteBill.mutate(bill.id, {
																	onSuccess: () => toast.success("Bill deleted"),
																	onError: (e) => toast.error(errorMessage(e))
																})
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex gap-2",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
																		value: bill.status,
																		disabled: moved,
																		onValueChange: (v) => setPayment(bill, v),
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
																			className: "h-12! flex-1",
																			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																			value: "paid",
																			children: "Mark paid"
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																			value: "unpaid",
																			children: "Mark unpaid"
																		})] })]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																		variant: "ghost",
																		size: "icon",
																		className: "size-12 text-muted-foreground",
																		"aria-label": "Cancel bill",
																		disabled: moved,
																		onClick: () => setCancelBillId(bill.id),
																		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "size-5" })
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteButton, {
																		size: "icon",
																		className: "size-12 text-destructive",
																		iconClassName: "size-5",
																		ariaLabel: "Delete bill",
																		title: `Delete bill ${bill.invoice_no}?`,
																		description: `This permanently removes ${bill.invoice_no} for ${bill.customer_name} and can't be undone.`,
																		disabled: moved,
																		onConfirm: () => deleteBill.mutate(bill.id, {
																			onSuccess: () => toast.success("Bill deleted"),
																			onError: (e) => toast.error(errorMessage(e))
																		})
																	})
																]
															})
														]
													})
												}, bill.id);
											})
										}), filtered.length > PAGE_SIZE && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 pt-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: "outline",
													className: "h-12",
													disabled: safePage <= 1,
													onClick: () => setPage(safePage - 1),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }), " Prev"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-sm text-muted-foreground",
													children: [
														"Page ",
														safePage,
														" of ",
														pageCount,
														" · ",
														filtered.length,
														" bills"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: "outline",
													className: "h-12",
													disabled: safePage >= pageCount,
													onClick: () => setPage(safePage + 1),
													children: ["Next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })]
												})
											]
										})]
									})
								})
							]
						})] })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CancelInvoiceDialog, {
				billId: cancelBillId,
				onOpenChange: (open) => {
					if (!open) setCancelBillId(null);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoneyDecisionDialog, {
				open: unpaidAsk !== null,
				onOpenChange: (open) => {
					if (!open) setUnpaidAsk(null);
				},
				title: `Mark ${unpaidAsk?.invoice_no ?? "bill"} unpaid?`,
				intro: "Money has already been received on this bill.",
				amount: unpaidAsk ? billCollected(unpaidAsk) : 0,
				refundText: "Refund it - mark the bill unpaid and pay the money back",
				keepText: "Keep it - leave the bill as it is",
				confirmLabel: "Confirm",
				busy: updateBill.isPending,
				onConfirm: async (d) => {
					const bill = unpaidAsk;
					if (!bill) return;
					if (d.decision === "keep") {
						setUnpaidAsk(null);
						toast.message("Kept - the bill was left as it is");
						return;
					}
					try {
						await updateBill.mutateAsync({
							id: bill.id,
							status: "unpaid",
							amount_paid: 0,
							refund: d.refund_mode ? { refund_mode: d.refund_mode } : {}
						});
						toast.success("Marked unpaid - the money was refunded");
					} catch (e) {
						toast.error(`Couldn't update status: ${errorMessage(e)}`);
					} finally {
						setUnpaidAsk(null);
					}
				}
			})
		]
	});
}
//#endregion
export { BillsTab };
