import { o as __toESM } from "../_runtime.mjs";
import { t as INVOICE_SECTIONS } from "./desktop-dn9qHbF3.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as ChevronLeft } from "../_libs/lucide-react3.mjs";
import { t as Ban } from "../_libs/lucide-react6.mjs";
import { i as Boxes, n as ShoppingBasket, r as ChevronsUpDown, t as Tags } from "../_libs/lucide-react10.mjs";
import { r as Eye, s as Check, t as X } from "../_libs/lucide-react16.mjs";
import { t as ChevronRight } from "../_libs/lucide-react17.mjs";
import { n as ClipboardList, t as Minus } from "../_libs/lucide-react22.mjs";
import { n as Cookie, t as History } from "../_libs/lucide-react23.mjs";
import { t as Download } from "../_libs/lucide-react25.mjs";
import { n as Pencil, t as Plus } from "../_libs/lucide-react38.mjs";
import { t as QrCode } from "../_libs/lucide-react42.mjs";
import { t as Receipt } from "../_libs/lucide-react43.mjs";
import { t as ReceiptText } from "../_libs/lucide-react44.mjs";
import { t as Repeat } from "../_libs/lucide-react45.mjs";
import { t as RotateCcw } from "../_libs/lucide-react46.mjs";
import { t as Search } from "../_libs/lucide-react49.mjs";
import { t as Trash2 } from "../_libs/lucide-react55.mjs";
import { t as TrendingUp } from "../_libs/lucide-react56.mjs";
import { t as TriangleAlert } from "../_libs/lucide-react57.mjs";
import { _ as localDateStr, d as cn, f as db, m as errorMessage } from "./receipt-storage-Cfwc252O.mjs";
import { b as usePrintSettings } from "./print-DrmKwY7M.mjs";
import { i as useQueryClient, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { $r as useCreateSnackSale, C as applySnackStockDelta, Di as useSaveStockTake, Fi as useSnackItems, G as bookingGrossTotal, Gi as useTurfBookings, Gt as freezeTax, Ht as formatDMY, Ii as useSnackSales, Jt as isCancelled, Li as useSnackStockHistory, Mr as snackSaleGrossTotal, Nt as dueNoForRef, Pi as useSnackCombos, Qn as refundPatch, Vn as readAppSettings, Xr as useBills, Yt as isFinancialBooking, Zi as useUpdateSnackSale, _ as VOID_QUERY_KEYS, _n as netTabAmountFor, _r as saleStateLabel, b as allocateWhole, ci as useDeleteSnackSale, d as SNACK_STOCK_REASON_LABELS, dr as rupees, h as TAB_REF_SNACK_SALE, it as cleanAmountInput, jr as snackSaleCollected, kn as pendingAmount, ni as useCustomers, p as TAB_PAYMENT_MODE, pr as saleMovedToDues, qr as useAdjustSnackStock, u as SNACK_PAYMENT_MODES, ua as writeTabEntries, un as money, xt as customerPhoneForName, yi as usePayments, zi as useTabEntries } from "./biz-PA5RPPvM.mjs";
import { n as exportToExcel } from "./xlsx-BlHpnSek.mjs";
import { n as Button, o as useArrangeMode } from "./arrange-mode-ga5NNdxy.mjs";
import { t as Input } from "./input-DyzPKzE4.mjs";
import { a as useCorrectSnackSaleMode } from "./collect-Dnv4ZZE2.mjs";
import { d as DialogContent, f as DialogDescription, h as DialogTitle, m as DialogHeader, p as DialogFooter, u as Dialog } from "./alert-dialog-BJZccZIv.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
import { n as UpiPayDialog, r as advanceEntries } from "./split-payment-Cr8G_hQi.mjs";
import { i as LayoutSections, n as LayoutParts, r as LayoutSection, t as LayoutPart } from "./LayoutSection-D1ObV2E3.mjs";
import { t as Badge } from "./badge-UKYNBZM-.mjs";
import { n as CardContent, t as Card } from "./card-vg7WUlyy.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-M3trfhPx.mjs";
import { n as buildPaymentModeLookup, r as mergedModeColumns } from "./payment-columns-D5mA89yV.mjs";
import { t as formatDistanceToNowStrict } from "../_libs/date-fns2.mjs";
import { a as SectionHeading, c as sortSuffix, i as PopoverTrigger, l as useSortState, n as Popover, o as SortMenu, r as PopoverContent, s as compareBy } from "./SortMenu-Ca643OH4.mjs";
import { d as printReceipt, g as snackSaleReceipt } from "./receipt-CoX3ty87.mjs";
import { n as MoneyDecisionDialog, r as usePrintPreview } from "./MoneyDecisionDialog-C_IXEIbV.mjs";
import { t as CustomerFields } from "./CustomerFields-3xNP2CC6.mjs";
import { t as RecordActionRow } from "./RecordActionRow-328DtT2N.mjs";
import { t as ConfirmDeleteButton } from "./ConfirmDeleteButton-jfjIKmQI.mjs";
import { t as Textarea } from "./textarea-BvCIbRO_.mjs";
import { t as ListDisclosure } from "./ListDisclosure-r53SEBRJ.mjs";
import { A as ResponsiveContainer, _ as LabelList, i as XAxis, j as Tooltip, k as Cell, p as Bar, r as YAxis, t as BarChart } from "../_libs/recharts~SnacksTab-D1C8YCBB~ReportsTab-BqfBBEYf~DashboardTab-De45xKv1+[...].mjs";
import { t as _e } from "../_libs/cmdk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SnacksTab-D1C8YCBB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Command$1 = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e, {
	ref,
	className: cn("flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground", className),
	...props
}));
Command$1.displayName = _e.displayName;
var CommandInput = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "flex items-center border-b px-3",
	"cmdk-input-wrapper": "",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "mr-2 h-4 w-4 shrink-0 opacity-50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Input, {
		ref,
		className: cn("flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	})]
}));
CommandInput.displayName = _e.Input.displayName;
var CommandList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.List, {
	ref,
	className: cn("max-h-[300px] overflow-y-auto overflow-x-hidden", className),
	...props
}));
CommandList.displayName = _e.List.displayName;
var CommandEmpty = import_react.forwardRef((props, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Empty, {
	ref,
	className: "py-6 text-center text-sm",
	...props
}));
CommandEmpty.displayName = _e.Empty.displayName;
var CommandGroup = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Group, {
	ref,
	className: cn("overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground", className),
	...props
}));
CommandGroup.displayName = _e.Group.displayName;
var CommandSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Separator, {
	ref,
	className: cn("-mx-1 h-px bg-border", className),
	...props
}));
CommandSeparator.displayName = _e.Separator.displayName;
var CommandItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Item, {
	ref,
	className: cn("relative flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled=true]:pointer-events-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", className),
	...props
}));
CommandItem.displayName = _e.Item.displayName;
var CommandShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest text-muted-foreground", className),
		...props
	});
};
CommandShortcut.displayName = "CommandShortcut";
/**
* Voiding a snack sale with the shared refund-or-keep model.
*
* (Cancelling an invoice lives in lib/merge.ts; both write the same optional
* refund fields - see "Refund model" in lib/dues.ts.)
*/
/** Money already received on a sale (an "On tab" sale received nothing). */
function saleMoneyAtStake(sale) {
	return sale.payment_mode === "On tab" ? 0 : rupees(snackSaleGrossTotal(sale));
}
/**
* Voids a snack sale: stock goes back on the shelf, a charge it left on the
* customer's tab is reversed (it used to be refused), and money already
* received follows the owner's decision. Payment rows are never deleted.
*/
async function voidSnackSale(id, money) {
	const stockChanges = [];
	await db.transaction("rw", [
		db.snack_sales,
		db.snack_items,
		db.snack_stock_history,
		db.tab_entries,
		db.customer_tabs,
		db.payments
	], async () => {
		const sale = await db.snack_sales.get(id);
		if (!sale) throw new Error("Snack bill not found");
		if (sale.merged_into_bill_id) throw new Error("Already merged into a bill");
		if (isCancelled(sale)) throw new Error("Already cancelled");
		const held = saleMoneyAtStake(sale);
		if (held > 0 && !money) throw new Error(`Rs ${held} was already received on ${sale.bill_no}. Choose whether to refund it or keep it.`);
		const timestamp = (/* @__PURE__ */ new Date()).toISOString();
		const stockRows = await db.snack_items.toArray();
		for (const line of sale.items ?? []) await applySnackStockDelta(line, line.qty, timestamp, stockRows, stockChanges, "sale_reversal");
		const entries = await db.tab_entries.where("ref_id").equals(id).toArray();
		const onTab = netTabAmountFor(entries, TAB_REF_SNACK_SALE, id);
		const charge = entries.find((e) => e.kind === "charge" && e.ref_type === "snack_sale");
		const tab = charge ? await db.customer_tabs.get(charge.tab_id) : void 0;
		const name = tab?.customer_name?.trim() || sale.customer_name?.trim() || "";
		if (onTab > 0 && name) await writeTabEntries([{
			name,
			phone: tab?.phone ?? null,
			kind: "payment",
			business: "Snacks",
			amount: onTab,
			note: `Voided ${sale.bill_no}`,
			ref_type: TAB_REF_SNACK_SALE,
			ref_id: id
		}]);
		await db.snack_sales.update(id, {
			cancelled: true,
			...held > 0 && money ? refundPatch(money, timestamp) : {}
		});
	});
	return stockChanges;
}
function useVoidSnackSale() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: (input) => typeof input === "string" ? voidSnackSale(input) : voidSnackSale(input.id, input.money),
		onSuccess: () => {
			for (const key of VOID_QUERY_KEYS) qc.invalidateQueries({ queryKey: [key] });
		}
	});
}
/**
* Status / Amount / Profit cells of one snack-sale item row in Excel. A voided
* sale is shown as "Cancelled" and contributes 0 to Amount and Profit, so a
* SUM over the sheet equals the Reports snack revenue (cancelled sales never
* count there). Money really received (Paid columns) is untouched.
*/
function snackExportLine(sale, line) {
	const dead = isCancelled(sale);
	return {
		Status: dead ? "Cancelled" : "Active",
		Amount: dead ? 0 : line.amount,
		Profit: dead ? 0 : rupees(line.amount - line.qty * line.cost_price)
	};
}
var PAGE_SIZE = 25;
var SNACK_SALE_SORT_OPTIONS = [
	{
		value: "date",
		label: "Date",
		defaultDir: "desc"
	},
	{
		value: "amount",
		label: "Amount",
		defaultDir: "desc"
	},
	{
		value: "customer",
		label: "Customer",
		defaultDir: "asc"
	}
];
/** Legacy snacks-only bills, kept visible inside the combined Turf & Snacks tab. */
function SnackSalesList() {
	const { data: sales = [] } = useSnackSales();
	const del = useDeleteSnackSale();
	const voidSale = useVoidSnackSale();
	const [voidAsk, setVoidAsk] = (0, import_react.useState)(null);
	const update = useUpdateSnackSale();
	const correctMode = useCorrectSnackSaleMode();
	const { settings } = usePrintSettings();
	const upiId = settings.upiId.trim();
	const [qrFor, setQrFor] = (0, import_react.useState)(null);
	const [editTarget, setEditTarget] = (0, import_react.useState)(null);
	const { data: bills = [] } = useBills();
	const { data: customers = [] } = useCustomers();
	const { data: tabEntries = [] } = useTabEntries();
	const { data: payments = [] } = usePayments();
	const invoiceNoById = (0, import_react.useMemo)(() => new Map(bills.map((b) => [b.id, b.invoice_no])), [bills]);
	const { openPreview, previewDialog } = usePrintPreview();
	const sort = useSortState("snack-sales", SNACK_SALE_SORT_OPTIONS, {
		field: "date",
		dir: "desc"
	});
	const sortedSales = (0, import_react.useMemo)(() => [...sales].sort((a, b) => {
		switch (sort.field) {
			case "amount": return compareBy(a.total, b.total, sort.dir);
			case "customer": return compareBy((a.customer_name ?? "").toLowerCase(), (b.customer_name ?? "").toLowerCase(), sort.dir);
			default: return compareBy(a.sale_date, b.sale_date, sort.dir);
		}
	}), [
		sales,
		sort.field,
		sort.dir
	]);
	/** Set by the calendar-popup on the "Date" sort control — narrows the
	* snack bills list to exactly one day. */
	const [saleDate, setSaleDate] = (0, import_react.useState)(void 0);
	const dateFilteredSales = (0, import_react.useMemo)(() => saleDate ? sortedSales.filter((s) => s.sale_date === saleDate) : sortedSales, [sortedSales, saleDate]);
	const [page, setPage] = (0, import_react.useState)(1);
	const pageCount = Math.max(1, Math.ceil(dateFilteredSales.length / PAGE_SIZE));
	(0, import_react.useEffect)(() => {
		setPage(1);
	}, [
		sales.length,
		sort.field,
		sort.dir,
		saleDate
	]);
	const pageSales = (0, import_react.useMemo)(() => dateFilteredSales.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [dateFilteredSales, page]);
	const saleModes = (0, import_react.useMemo)(() => {
		const settings = readAppSettings();
		return buildPaymentModeLookup("snack_sale", sales.map((s) => ({
			id: s.id,
			collected: snackSaleCollected(s, settings),
			mode: s.payment_mode ?? null,
			date: s.sale_date
		})), payments);
	}, [sales, payments]);
	const exportSales = () => exportToExcel(dateFilteredSales.flatMap((s) => {
		const modes = saleModes(s.id);
		const cols = s.merged_into_bill_id ? mergedModeColumns(modes) : modes;
		return s.items.map((it, i) => ({
			"Bill No": s.bill_no,
			Date: formatDMY(s.sale_date),
			Customer: s.customer_name ?? "",
			Item: it.item_name,
			Qty: it.qty,
			"Unit Price": it.unit_price,
			...snackExportLine(s, it),
			"Payment Mode": s.payment_mode,
			"Paid - Cash": i === 0 ? cols["Paid - Cash"] : 0,
			"Paid - Online": i === 0 ? cols["Paid - Online"] : 0,
			"Payment type": cols["Payment type"],
			"Split detail": cols["Split detail"],
			Notes: s.notes ?? ""
		}));
	}), `snack-sales-${sortSuffix(sort.field, sort.dir)}`, "Snack Sales", INVOICE_SECTIONS.snacks);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "space-y-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
				sectionId: "snacks.sales",
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "snacks.sales.toolbar",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						icon: Receipt,
						eyebrow: "Bills",
						title: "Saved snack bills",
						action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
								options: SNACK_SALE_SORT_OPTIONS,
								field: sort.field,
								dir: sort.dir,
								onFieldChange: sort.setField,
								onToggleDir: sort.toggleDir,
								dateField: "date",
								selectedDate: saleDate,
								onSelectDate: setSaleDate
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: exportSales,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1 h-4 w-4" }), " Excel"]
							})]
						})
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "snacks.sales.list",
					className: "space-y-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ListDisclosure, {
						storageKey: "snacks.sales",
						label: "Sales list",
						count: dateFilteredSales.length,
						children: [
							saleDate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "frost-soft flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Showing",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: dateFilteredSales.length
									}),
									" ",
									"snack bill",
									dateFilteredSales.length === 1 ? "" : "s",
									" for",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: formatDMY(saleDate)
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => setSaleDate(void 0),
									children: "Clear"
								})]
							}),
							sales.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "No snack bills yet."
							}),
							pageSales.map((s) => {
								const moved = saleMovedToDues(s, tabEntries);
								const dueNo = moved ? dueNoForRef(tabEntries, TAB_REF_SNACK_SALE, s.id, s.bill_no, s.sale_date) : null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: cn("frost-soft lift rounded-xl border p-3 text-sm", moved && "border-dashed saturate-50"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2 font-semibold",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [s.bill_no, s.customer_name ? ` · ${s.customer_name}` : ""] }), moved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
														variant: "secondary",
														children: ["Moved to dues · ", dueNo]
													}), moved && upiId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
														size: "sm",
														variant: "outline",
														className: "h-6 px-1.5 text-xs",
														"aria-label": "Pay via UPI",
														onClick: () => setQrFor({
															amount: pendingAmount(s, { tabEntries }),
															note: s.bill_no
														}),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "size-3.5" }), " Pay via UPI"]
													})] }) : (() => {
														const state = saleStateLabel(s, s.merged_into_bill_id ? invoiceNoById.get(s.merged_into_bill_id) : null, pendingAmount(s, { tabEntries }));
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [state ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
															variant: "outline",
															children: state
														}) : null, upiId && s.payment_mode !== "On tab" && s.payment_mode !== "Pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
															size: "sm",
															variant: "outline",
															className: "h-6 px-1.5 text-xs",
															"aria-label": "Pay via UPI",
															onClick: () => setQrFor({
																amount: snackSaleGrossTotal(s),
																note: s.bill_no
															}),
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "size-3.5" }), " Pay via UPI"]
														})] });
													})()]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-muted-foreground",
													children: [
														formatDMY(s.sale_date),
														" · ",
														s.payment_mode,
														s.booking_no ? ` · Linked to ${s.booking_no}` : ""
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
													className: "mt-1 text-muted-foreground",
													children: s.items.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
														it.item_name,
														" · ",
														it.qty,
														" ×",
														" ",
														money(it.unit_price),
														" = ",
														money(it.amount)
													] }, i))
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-1 font-medium",
													children: [
														"Total",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "stat-value",
															children: money(s.total)
														})
													]
												}),
												moved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-muted-foreground",
													children: [
														"On ",
														s.customer_name || "the customer",
														"'s tab — collect it from Outstanding so the same money isn't counted twice."
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex w-full flex-wrap gap-1 sm:w-auto sm:justify-end",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordActionRow, {
													doc: snackSaleReceipt(s),
													phone: customerPhoneForName(customers, s.customer_name),
													section: INVOICE_SECTIONS.snacks,
													noun: "snack bill",
													size: "sm"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "sm",
													variant: "outline",
													"aria-label": "Preview snack bill before printing",
													title: "Preview",
													onClick: () => openPreview(snackSaleReceipt(s), INVOICE_SECTIONS.snacks),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "sm",
													variant: "outline",
													"aria-label": "Edit snack bill",
													title: "Edit customer, payment mode, or notes",
													disabled: !!s.merged_into_bill_id || moved,
													onClick: () => {
														const cash = payments.filter((p) => p.parent_type === "snack_sale" && p.parent_id === s.id && p.mode === "Cash").reduce((sum, r) => sum + r.amount, 0);
														setEditTarget({
															id: s.id,
															customer_name: s.customer_name ?? "",
															payment_mode: s.payment_mode,
															original_mode: s.payment_mode,
															cash_part: s.payment_mode === "UPI" && cash > 0 ? String(cash) : "",
															original_cash_part: s.payment_mode === "UPI" && cash > 0 ? String(cash) : "",
															notes: s.notes ?? ""
														});
													},
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
												}),
												!isCancelled(s) && (saleMoneyAtStake(s) > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "ghost",
													size: "sm",
													className: "text-muted-foreground",
													"aria-label": "Void snack bill",
													disabled: !!s.merged_into_bill_id,
													onClick: () => setVoidAsk(s),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "h-4 w-4" })
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteButton, {
													size: "sm",
													className: "text-muted-foreground",
													icon: Ban,
													disabled: !!s.merged_into_bill_id,
													ariaLabel: "Void snack bill",
													confirmLabel: "Void snack bill",
													title: `Void snack bill ${s.bill_no}?`,
													description: `This cancels ${s.bill_no} for ${s.customer_name || "the customer"} — the sold items go back to stock, any amount still on the customer's tab for it is removed, and it stops counting toward revenue or dues. The record stays for history; this doesn't delete it.`,
													onConfirm: () => voidSale.mutate(s.id, {
														onSuccess: () => toast.success(`${s.bill_no} cancelled`),
														onError: (e) => toast.error(errorMessage(e))
													})
												})),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteButton, {
													size: "sm",
													disabled: !isCancelled(s) && (!!s.merged_into_bill_id || moved),
													ariaLabel: "Delete snack bill",
													title: `Delete snack bill ${s.bill_no}?`,
													description: isCancelled(s) ? `This permanently removes the cancelled record for ${s.bill_no} and can't be undone.` : `This permanently removes ${s.bill_no} (${money(s.total)}) and restores the sold items back to stock. This can't be undone.`,
													onConfirm: () => del.mutate(s.id, { onSuccess: () => toast.success("Deleted") })
												})
											]
										})]
									})
								}, s.id);
							}),
							dateFilteredSales.length > PAGE_SIZE && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between pt-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "outline",
										disabled: page <= 1,
										onClick: () => setPage((p) => Math.max(1, p - 1)),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "mr-1 h-4 w-4" }), " Prev"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground",
										children: [
											"Page ",
											page,
											" of ",
											pageCount,
											" · ",
											dateFilteredSales.length,
											" ",
											"bills",
											saleDate ? ` (of ${sales.length} total)` : ""
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "outline",
										disabled: page >= pageCount,
										onClick: () => setPage((p) => Math.min(pageCount, p + 1)),
										children: ["Next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-1 h-4 w-4" })]
									})
								]
							})
						]
					})
				})]
			})
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: editTarget != null,
			onOpenChange: (o) => !o && setEditTarget(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Edit snack bill" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Updates the customer, payment mode, and notes only — the items sold and stock are unchanged. To change what was sold, delete and re-ring up the sale instead." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "micro-label",
								children: "Customer"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: editTarget?.customer_name ?? "",
								onChange: (e) => setEditTarget((t) => t ? {
									...t,
									customer_name: e.target.value
								} : t),
								placeholder: "Walk-in customer"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "micro-label",
									children: "Payment mode"
								}),
								editTarget?.original_mode === "On tab" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "rounded-md border px-3 py-2 text-sm text-muted-foreground",
									children: "On tab — edit this sale from Outstanding to settle or correct its tab entry."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: editTarget?.payment_mode ?? "Cash",
									onValueChange: (v) => setEditTarget((t) => t ? {
										...t,
										payment_mode: v,
										cash_part: v === "UPI" ? t.cash_part : ""
									} : t),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: SNACK_PAYMENT_MODES.filter((m) => m !== TAB_PAYMENT_MODE).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: m,
										children: m
									}, m)) })]
								}),
								editTarget?.payment_mode === "UPI" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1 pt-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-xs",
											children: "Paid in cash (optional)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											inputMode: "decimal",
											placeholder: "0",
											value: editTarget.cash_part,
											onChange: (e) => setEditTarget((t) => t ? {
												...t,
												cash_part: cleanAmountInput(e.target.value)
											} : t)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "The rest is recorded as UPI."
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "micro-label",
								children: "Notes"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								value: editTarget?.notes ?? "",
								onChange: (e) => setEditTarget((t) => t ? {
									...t,
									notes: e.target.value
								} : t),
								placeholder: "Optional"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => setEditTarget(null),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: update.isPending || correctMode.isPending,
					onClick: async () => {
						if (!editTarget) return;
						const sale = sales.find((s) => s.id === editTarget.id);
						const modeChanged = editTarget.payment_mode !== editTarget.original_mode || editTarget.cash_part !== editTarget.original_cash_part;
						const isTabTransition = editTarget.payment_mode === "On tab" || editTarget.original_mode === "On tab";
						if (isTabTransition && modeChanged) throw new Error("On-tab snack sales must be settled or corrected from Outstanding.");
						try {
							if (sale && modeChanged && !isTabTransition) await correctMode.mutateAsync({
								id: editTarget.id,
								saleDate: sale.sale_date,
								entries: advanceEntries(snackSaleGrossTotal(sale), editTarget.payment_mode === "UPI" ? "UPI" : "Cash", editTarget.cash_part)
							});
							await update.mutateAsync({
								id: editTarget.id,
								customer_name: editTarget.customer_name.trim() || null,
								payment_mode: editTarget.payment_mode,
								notes: editTarget.notes.trim() || null
							});
							toast.success("Saved");
							setEditTarget(null);
						} catch (e) {
							toast.error(errorMessage(e, "Could not save"));
						}
					},
					children: "Save"
				})] })
			] })
		}),
		qrFor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpiPayDialog, {
			open: true,
			onOpenChange: (o) => {
				if (!o) setQrFor(null);
			},
			upiId,
			payeeName: settings.upiPayeeName?.trim() || settings.shopName,
			note: qrFor.note,
			amount: qrFor.amount
		}),
		previewDialog,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoneyDecisionDialog, {
			open: voidAsk !== null,
			onOpenChange: (o) => {
				if (!o) setVoidAsk(null);
			},
			title: `Void ${voidAsk?.bill_no ?? "snack bill"}?`,
			intro: "The sold items go back to stock. Money has already been received on this bill.",
			amount: voidAsk ? saleMoneyAtStake(voidAsk) : 0,
			confirmLabel: "Void snack bill",
			busy: voidSale.isPending,
			onConfirm: (money) => {
				const sale = voidAsk;
				if (!sale) return;
				voidSale.mutate({
					id: sale.id,
					money
				}, {
					onSuccess: () => toast.success(`${sale.bill_no} cancelled`),
					onError: (e) => toast.error(errorMessage(e)),
					onSettled: () => setVoidAsk(null)
				});
			}
		})
	] });
}
var norm = (v) => (v ?? "").trim().toLowerCase();
/**
* Ranks a customer's past snack purchases so the billing screen can offer a
* one-tap "usually orders" row. Pure function — no I/O — so it's trivial to
* unit-test and safe to reuse anywhere sales history + a customer name are
* available (SnacksTab, a future customer profile page, etc).
*
* Ranking: most-frequently-bought item first, ties broken by most recent.
*/
function frequentItemsForCustomer(sales, customerName, limit = 6) {
	const target = norm(customerName);
	if (!target) return [];
	const byItem = /* @__PURE__ */ new Map();
	for (const sale of sales) {
		if (norm(sale.customer_name) !== target) continue;
		for (const line of sale.items ?? []) {
			const row = byItem.get(line.item_name) ?? {
				item_name: line.item_name,
				timesBought: 0,
				lastBoughtOn: sale.sale_date
			};
			row.timesBought += 1;
			if (sale.sale_date > row.lastBoughtOn) row.lastBoughtOn = sale.sale_date;
			byItem.set(line.item_name, row);
		}
	}
	return [...byItem.values()].filter((r) => r.timesBought >= 1).sort((a, b) => b.timesBought - a.timesBought || (a.lastBoughtOn < b.lastBoughtOn ? 1 : -1)).slice(0, limit);
}
/**
* The customer's single most recent snack bill, for a one-tap "repeat last
* order" action (as opposed to `frequentItemsForCustomer` above, which
* ranks individual items across *all* their past orders).
*
* `sales` is expected pre-sorted newest-first (as `useSnackSales` already
* returns it — created_at desc, then sale_date desc), so the first matching
* row *is* the most recent order; this function doesn't re-sort.
*/
function lastOrderForCustomer(sales, customerName) {
	const target = norm(customerName);
	if (!target) return null;
	return sales.find((s) => norm(s.customer_name) === target) ?? null;
}
/**
* Cart-line logic for the snack bill builder — kept separate from the
* component so "how a repeat item behaves" is one small, testable place.
*/
/**
* Adds a line to the cart. If the same item at the same unit price is
* already in the cart, the quantities are merged into that one row instead
* of adding a duplicate — so buying 2 now and 3 more a bit later shows up as
* a single row with qty 5, not two rows.
*
* Rows are only merged when the unit price also matches: combo lines are
* deliberately priced differently from a plain add, so two "same item, two
* different prices" rows stay separate and each keeps its own correct total.
*/
function addCartLine(cart, line) {
	const idx = cart.findIndex((row) => row.item_name === line.item_name && row.unit_price === line.unit_price && row.combo_id === line.combo_id);
	if (idx === -1) return [...cart, line];
	const next = [...cart];
	const existing = next[idx];
	const qty = existing.qty + line.qty;
	next[idx] = {
		...existing,
		qty,
		amount: existing.amount + line.amount
	};
	return next;
}
/**
* Updates a plain cart row's quantity in place. Combo rows are fixed-price
* groups: their component shares use a rounded display unit_price, so
* multiplying that value would corrupt the combo total. A combo can instead
* be removed as a whole and re-added at its fixed price.
*/
function setCartLineQty(cart, index, qty) {
	const row = cart[index];
	if (!row) return cart;
	if (qty <= 0) return row.combo_id ? cart.filter((r) => r.combo_id !== row.combo_id) : cart.filter((_, i) => i !== index);
	if (row.combo_id) return cart;
	return cart.map((r, i) => i === index ? {
		...r,
		qty,
		amount: qty * r.unit_price
	} : r);
}
/**
* Splits a combo's price across its component lines as whole rupees that add
* back to the (whole-rupee) combo price exactly, with no share ever negative.
*
* Each line's raw share is proportional to its list value (qty x unit price).
* Uses the largest-remainder `allocateWhole()` rather than rounding each
* share on its own and dumping the leftover on the last line: with many
* near-equal components the independent roundings can overshoot the combo
* price and leave the last line negative (e.g. Rs 3 over 6 equal items).
*/
function splitComboPrice(lines, comboPrice) {
	const total = Math.max(0, rupees(comboPrice));
	const list = lines.map((l) => l.qty * l.unit_price);
	const weights = list.reduce((s, v) => s + v, 0) > 0 ? list : list.map(() => 1);
	const weightTotal = weights.reduce((s, v) => s + v, 0);
	return allocateWhole(weights.map((w) => w * total / weightTotal), total);
}
var ALL_CATEGORIES = "__all__";
/** Reasons a person can pick when adjusting stock by hand. "sale",
* "sale_reversal" and "stock_take" are applied automatically elsewhere
* (checkout, bill deletion, stock-take mode) and aren't offered here. */
var ADJUST_REASONS = [
	"purchase",
	"damage",
	"expired",
	"manual_correction",
	"opening_stock"
];
/** Whether a reason's default action adds to stock or removes from it —
* used to pick a sensible default when the reason changes, not to lock the
* action (the person can still flip it). */
var REASON_DEFAULT_ACTION = {
	purchase: "add",
	damage: "remove",
	expired: "remove",
	manual_correction: "set",
	opening_stock: "set"
};
var STOCK_SORT_OPTIONS = [
	{
		value: "stock",
		label: "Stock level",
		defaultDir: "asc"
	},
	{
		value: "name",
		label: "Name",
		defaultDir: "asc"
	},
	{
		value: "updated",
		label: "Recently updated",
		defaultDir: "desc"
	}
];
/** Stock counts per snack: quick +/- and an exact stock-take input, grouped
* by category with a filter, a last-updated timestamp, and a per-item
* change history popover. */
function SnackStockCard() {
	const { data: itemsData } = useSnackItems();
	const items = (0, import_react.useMemo)(() => itemsData ?? [], [itemsData]);
	const adjust = useAdjustSnackStock();
	const stockTake = useSaveStockTake();
	const [draft, setDraft] = (0, import_react.useState)({});
	const [pendingId, setPendingId] = (0, import_react.useState)(null);
	const [category, setCategory] = (0, import_react.useState)(ALL_CATEGORIES);
	const [takeMode, setTakeMode] = (0, import_react.useState)(false);
	const [takeCounts, setTakeCounts] = (0, import_react.useState)({});
	const sort = useSortState("snack-stock", STOCK_SORT_OPTIONS, {
		field: "stock",
		dir: "asc"
	});
	const active = (0, import_react.useMemo)(() => items.filter((i) => i.is_active), [items]);
	const low = (0, import_react.useMemo)(() => active.filter((i) => i.stock_quantity <= i.low_stock_threshold), [active]);
	const categories = (0, import_react.useMemo)(() => Array.from(new Set(active.map((i) => i.category || "General"))).sort(), [active]);
	const visible = (0, import_react.useMemo)(() => category === ALL_CATEGORIES ? active : active.filter((i) => (i.category || "General") === category), [active, category]);
	const groups = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const item of visible) {
			const key = item.category || "General";
			if (!map.has(key)) map.set(key, []);
			map.get(key).push(item);
		}
		const compareItems = (a, b) => {
			switch (sort.field) {
				case "name": return compareBy(a.item_name.toLowerCase(), b.item_name.toLowerCase(), sort.dir);
				case "updated": return compareBy(a.stock_updated_at ? new Date(a.stock_updated_at).getTime() : 0, b.stock_updated_at ? new Date(b.stock_updated_at).getTime() : 0, sort.dir);
				default: return compareBy(a.stock_quantity, b.stock_quantity, sort.dir);
			}
		};
		return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b)).map(([name, groupItems]) => [name, [...groupItems].sort(compareItems)]);
	}, [
		visible,
		sort.field,
		sort.dir
	]);
	const setStock = (item, next, previous, undoLabel, reason) => {
		setPendingId(item.id);
		adjust.mutate({
			id: item.id,
			stock_quantity: next,
			reason
		}, {
			onSuccess: () => {
				setDraft((d) => ({
					...d,
					[item.id]: ""
				}));
				if (undoLabel) toast(undoLabel, { action: {
					label: "Undo",
					onClick: () => adjust.mutate({
						id: item.id,
						stock_quantity: previous
					})
				} });
			},
			onError: (e) => toast.error(errorMessage(e)),
			onSettled: () => setPendingId((id) => id === item.id ? null : id)
		});
	};
	const addFromDraft = (item) => {
		const amount = Math.max(0, Number(draft[item.id]) || 0);
		if (!amount) return;
		setStock(item, item.stock_quantity + amount, item.stock_quantity);
	};
	const startTakeMode = () => {
		const counts = {};
		for (const item of active) counts[item.id] = String(item.stock_quantity);
		setTakeCounts(counts);
		setTakeMode(true);
	};
	const cancelTakeMode = () => {
		setTakeMode(false);
		setTakeCounts({});
	};
	const takeChanges = (0, import_react.useMemo)(() => active.map((item) => ({
		item,
		next: Number(takeCounts[item.id])
	})).filter(({ item, next }) => takeCounts[item.id] !== void 0 && takeCounts[item.id] !== "" && Number.isFinite(next) && Math.max(0, Math.round(next)) !== item.stock_quantity), [active, takeCounts]);
	const saveTakeMode = () => {
		if (takeChanges.length === 0) {
			toast("No counts changed — nothing to save.");
			cancelTakeMode();
			return;
		}
		stockTake.mutate(takeChanges.map(({ item, next }) => ({
			id: item.id,
			stock_quantity: next
		})), {
			onSuccess: ({ changed }) => {
				toast(`Stock take saved — ${changed} item${changed === 1 ? "" : "s"} updated.`);
				cancelTakeMode();
			},
			onError: (e) => toast.error(errorMessage(e))
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
		className: "space-y-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
			sectionId: "snacks.stock",
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
				id: "snacks.stock.heading",
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						icon: Boxes,
						eyebrow: "Inventory",
						title: "Stock counts",
						action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [!takeMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
									options: STOCK_SORT_OPTIONS,
									field: sort.field,
									dir: sort.dir,
									onFieldChange: sort.setField,
									onToggleDir: sort.toggleDir
								}),
								categories.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: category,
									onValueChange: setCategory,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: "h-8 w-40",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Category" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: ALL_CATEGORIES,
										children: "All categories"
									}), categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: c,
										children: c
									}, c))] })]
								}),
								active.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									className: "h-8 gap-1.5",
									onClick: startTakeMode,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "h-3.5 w-3.5" }), "Stock take"]
								})
							] }), takeMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-8 gap-1.5",
								onClick: cancelTakeMode,
								disabled: stockTake.isPending,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" }), "Cancel"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								className: "h-8 gap-1.5",
								onClick: saveTakeMode,
								disabled: stockTake.isPending,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }),
									"Save count",
									takeChanges.length > 0 && ` (${takeChanges.length})`
								]
							})] })]
						})
					}),
					active.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Add snack items in Settings first."
					}),
					takeMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2 rounded-xl border border-primary/30 bg-primary/5 p-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Stock take in progress — enter the counted amount for each item, then ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: "Save count"
							}),
							" to apply every change at once. Only items whose count actually changed are recorded."
						] })]
					}),
					!takeMode && low.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2 rounded-xl border border-destructive/40 bg-destructive/5 p-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-4 w-4 shrink-0 text-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Running low:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: low.map((i) => `${i.item_name} (${i.stock_quantity})`).join(", ")
							})
						] })]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "snacks.stock.table",
				className: "space-y-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListDisclosure, {
					storageKey: "snacks.stock",
					label: "Stock items",
					count: active.length,
					children: groups.map(([groupName, groupItems]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [category === ALL_CATEGORIES && categories.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "micro-label",
							children: groupName
						}), groupItems.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StockRow, {
							item: i,
							draftValue: draft[i.id] ?? "",
							pending: pendingId === i.id,
							onDraftChange: (value) => setDraft((d) => ({
								...d,
								[i.id]: value
							})),
							onAdd: () => addFromDraft(i),
							onIncrement: () => setStock(i, i.stock_quantity + 1, i.stock_quantity, `${i.item_name} stock increased to ${i.stock_quantity + 1}`, "manual_correction"),
							onDecrement: () => setStock(i, i.stock_quantity - 1, i.stock_quantity, `${i.item_name} stock reduced to ${i.stock_quantity - 1}`, "manual_correction"),
							onReasonAdjust: (next, reason) => setStock(i, next, i.stock_quantity, `${i.item_name} stock set to ${next} (${SNACK_STOCK_REASON_LABELS[reason]})`, reason),
							takeMode,
							takeValue: takeCounts[i.id] ?? "",
							onTakeChange: (value) => setTakeCounts((d) => ({
								...d,
								[i.id]: value
							}))
						}, i.id))]
					}, groupName))
				})
			})]
		})
	}) });
}
function StockRow({ item: i, draftValue, pending, onDraftChange, onAdd, onIncrement, onDecrement, onReasonAdjust, takeMode, takeValue, onTakeChange }) {
	if (takeMode) {
		const parsed = Number(takeValue);
		const changed = takeValue !== "" && Number.isFinite(parsed) && Math.max(0, Math.round(parsed)) !== i.stock_quantity;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lift frost-soft flex flex-col gap-2 rounded-xl border p-3 sm:flex-row sm:items-center sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate text-sm font-medium",
					children: i.item_name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: ["was ", i.stock_quantity]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				className: cn("h-9 w-full sm:w-24", changed && "border-primary"),
				type: "number",
				min: 0,
				value: takeValue,
				onChange: (e) => onTakeChange(e.target.value),
				"aria-label": `Counted stock for ${i.item_name}`
			})]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "lift frost-soft flex flex-col gap-3 rounded-xl border p-3 sm:flex-row sm:items-center sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "truncate text-sm font-medium",
				children: i.item_name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: cn("text-xs text-muted-foreground", i.stock_quantity <= i.low_stock_threshold && "text-destructive"),
				children: [
					i.stock_quantity,
					" left · alert at ",
					i.low_stock_threshold,
					i.stock_updated_at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						" ",
						"· updated",
						" ",
						formatDistanceToNowStrict(new Date(i.stock_updated_at), { addSuffix: true })
					] })
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex w-full min-w-0 flex-wrap items-center gap-1 sm:w-auto sm:flex-nowrap sm:shrink-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: "outline",
					className: "size-9",
					"aria-label": `Reduce ${i.item_name} stock`,
					disabled: pending,
					onClick: onDecrement,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-4 w-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: "outline",
					className: "size-9",
					"aria-label": `Add one to ${i.item_name} stock`,
					disabled: pending,
					onClick: onIncrement,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					className: "h-9 min-w-0 flex-1 sm:w-20 sm:flex-none",
					type: "number",
					min: 0,
					placeholder: "Add",
					value: draftValue,
					disabled: pending,
					onChange: (e) => {
						const raw = e.target.value;
						onDraftChange(raw === "" ? "" : String(Math.max(0, Number(raw) || 0)));
					},
					onKeyDown: (e) => {
						if (e.key === "Enter") onAdd();
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: "outline",
					className: "size-9",
					"aria-label": `Add entered amount to ${i.item_name} stock`,
					disabled: !draftValue || pending,
					onClick: onAdd,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReasonAdjustPopover, {
					item: i,
					pending,
					onApply: onReasonAdjust
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StockHistoryButton, { item: i })
			]
		})]
	});
}
/** Popover for a reasoned stock change (Purchase, Damage, Expired, Manual
* correction, Opening stock) — separate from the quick +/- taps and the
* plain "Add" box, which stay unreasoned/fast. */
function ReasonAdjustPopover({ item, pending, onApply }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [reason, setReason] = (0, import_react.useState)("purchase");
	const [action, setAction] = (0, import_react.useState)(REASON_DEFAULT_ACTION.purchase);
	const [qty, setQty] = (0, import_react.useState)("");
	const uid = (0, import_react.useId)();
	const reasonId = `${uid}-reason`;
	const actionId = `${uid}-action`;
	const qtyId = `${uid}-qty`;
	const handleReasonChange = (value) => {
		const r = value;
		setReason(r);
		setAction(REASON_DEFAULT_ACTION[r]);
		setQty("");
	};
	const amount = Math.max(0, Number(qty) || 0);
	const next = action === "set" ? amount : action === "add" ? item.stock_quantity + amount : Math.max(0, item.stock_quantity - amount);
	const canApply = qty !== "" && amount >= 0 && next !== item.stock_quantity;
	const apply = () => {
		if (!canApply) return;
		onApply(next, reason);
		setOpen(false);
		setQty("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: (next) => {
			setOpen(next);
			if (next) {
				setReason("purchase");
				setAction(REASON_DEFAULT_ACTION.purchase);
				setQty("");
			}
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "icon",
				variant: "ghost",
				className: "size-9",
				"aria-label": `Adjust ${item.item_name} stock with a reason`,
				disabled: pending,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tags, { className: "h-4 w-4" })
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
			className: "w-64 space-y-3",
			align: "end",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: item.item_name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: reasonId,
						className: "micro-label",
						children: "Reason"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: reason,
						onValueChange: handleReasonChange,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							id: reasonId,
							className: "h-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: ADJUST_REASONS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: r,
							children: SNACK_STOCK_REASON_LABELS[r]
						}, r)) })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: actionId,
							className: "micro-label",
							children: "Action"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: action,
							onValueChange: (v) => setAction(v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: actionId,
								className: "h-8 w-28",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "add",
									children: "Add"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "remove",
									children: "Remove"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "set",
									children: "Set to"
								})
							] })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: qtyId,
							className: "micro-label",
							children: action === "set" ? "New count" : "Quantity"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: qtyId,
							className: "h-8",
							type: "number",
							min: 0,
							value: qty,
							onChange: (e) => setQty(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "Enter") apply();
							}
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: qty === "" ? "Enter a quantity." : next === item.stock_quantity ? "No change from the current count." : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						item.stock_quantity,
						" →",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: next
						})
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					className: "w-full",
					disabled: !canApply,
					onClick: apply,
					children: "Apply"
				})
			]
		})]
	});
}
function StockHistoryButton({ item }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const { data: history = [], isLoading } = useSnackStockHistory(item.id, 10);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "icon",
				variant: "ghost",
				className: "size-9",
				"aria-label": `View ${item.item_name} stock history`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-4 w-4" })
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
			className: "w-72",
			align: "end",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mb-2 text-sm font-medium",
					children: [item.item_name, " — recent changes"]
				}),
				isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "Loading…"
				}),
				!isLoading && history.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "No changes recorded yet."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "max-h-64 space-y-1.5 overflow-y-auto text-xs",
					children: history.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center justify-between gap-x-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn(h.delta > 0 ? "text-success" : "text-destructive"),
								children: h.delta > 0 ? `+${h.delta}` : h.delta
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground",
								children: [
									h.previous_quantity,
									" → ",
									h.new_quantity
								]
							}),
							h.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: SNACK_STOCK_REASON_LABELS[h.reason]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-full text-right text-muted-foreground",
								children: formatDistanceToNowStrict(new Date(h.created_at), { addSuffix: true })
							})
						]
					}, h.id))
				})
			]
		})]
	});
}
var THEMES = {
	light: "",
	dark: ".dark"
};
var ChartContext = import_react.createContext(null);
function useChart() {
	const context = import_react.useContext(ChartContext);
	if (!context) throw new Error("useChart must be used within a <ChartContainer />");
	return context;
}
var ChartContainer = import_react.forwardRef(({ id, className, children, config, ...props }, ref) => {
	const uniqueId = import_react.useId();
	const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartContext.Provider, {
		value: { config },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-chart": chartId,
			ref,
			className: cn("flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-none [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-sector]:outline-none [&_.recharts-surface]:outline-none", className),
			...props,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartStyle, {
				id: chartId,
				config
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children })]
		})
	});
});
ChartContainer.displayName = "Chart";
var ChartStyle = ({ id, config }) => {
	const colorConfig = Object.entries(config).filter(([, config]) => config.theme || config.color);
	if (!colorConfig.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: Object.entries(THEMES).map(([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig.map(([key, itemConfig]) => {
		const color = itemConfig.theme?.[theme] || itemConfig.color;
		return color ? `  --color-${key}: ${color};` : null;
	}).join("\n")}
}
`).join("\n") } });
};
var ChartTooltip = Tooltip;
var ChartTooltipContent = import_react.forwardRef(({ active, payload, className, indicator = "dot", hideLabel = false, hideIndicator = false, label, labelFormatter, labelClassName, formatter, color, nameKey, labelKey }, ref) => {
	const { config } = useChart();
	const tooltipLabel = import_react.useMemo(() => {
		if (hideLabel || !payload?.length) return null;
		const [item] = payload;
		const key = `${labelKey || item?.dataKey || item?.name || "value"}`;
		const itemConfig = getPayloadConfigFromPayload(config, item, key);
		const value = !labelKey && typeof label === "string" ? config[label]?.label || label : itemConfig?.label;
		if (labelFormatter) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("font-medium", labelClassName),
			children: labelFormatter(value, payload)
		});
		if (!value) return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("font-medium", labelClassName),
			children: value
		});
	}, [
		label,
		labelFormatter,
		payload,
		hideLabel,
		labelClassName,
		config,
		labelKey
	]);
	if (!active || !payload?.length) return null;
	const nestLabel = payload.length === 1 && indicator !== "dot";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: cn("grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl", className),
		children: [!nestLabel ? tooltipLabel : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-1.5",
			children: payload.filter((item) => item.type !== "none").map((item, index) => {
				const key = `${nameKey || item.name || item.dataKey || "value"}`;
				const itemConfig = getPayloadConfigFromPayload(config, item, key);
				const indicatorColor = color || item.payload.fill || item.color;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground", indicator === "dot" && "items-center"),
					children: formatter && item?.value !== void 0 && item.name ? formatter(item.value, item.name, item, index, item.payload) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [itemConfig?.icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(itemConfig.icon, {}) : !hideIndicator && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("shrink-0 rounded-[2px] border-(--color-border) bg-(--color-bg)", {
							"h-2.5 w-2.5": indicator === "dot",
							"w-1": indicator === "line",
							"w-0 border-[1.5px] border-dashed bg-transparent": indicator === "dashed",
							"my-0.5": nestLabel && indicator === "dashed"
						}),
						style: {
							"--color-bg": indicatorColor,
							"--color-border": indicatorColor
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("flex flex-1 justify-between leading-none", nestLabel ? "items-end" : "items-center"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-1.5",
							children: [nestLabel ? tooltipLabel : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: itemConfig?.label || item.name
							})]
						}), item.value && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono font-medium tabular-nums text-foreground",
							children: item.value.toLocaleString()
						})]
					})] })
				}, item.dataKey);
			})
		})]
	});
});
ChartTooltipContent.displayName = "ChartTooltip";
var ChartLegendContent = import_react.forwardRef(({ className, hideIcon = false, payload, verticalAlign = "bottom", nameKey }, ref) => {
	const { config } = useChart();
	if (!payload?.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: cn("flex items-center justify-center gap-4", verticalAlign === "top" ? "pb-3" : "pt-3", className),
		children: payload.filter((item) => item.type !== "none").map((item) => {
			const key = `${nameKey || item.dataKey || "value"}`;
			const itemConfig = getPayloadConfigFromPayload(config, item, key);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground"),
				children: [itemConfig?.icon && !hideIcon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(itemConfig.icon, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-2 w-2 shrink-0 rounded-[2px]",
					style: { backgroundColor: item.color }
				}), itemConfig?.label]
			}, item.value);
		})
	});
});
ChartLegendContent.displayName = "ChartLegend";
function getPayloadConfigFromPayload(config, payload, key) {
	if (typeof payload !== "object" || payload === null) return;
	const payloadPayload = "payload" in payload && typeof payload.payload === "object" && payload.payload !== null ? payload.payload : void 0;
	let configLabelKey = key;
	if (key in payload && typeof payload[key] === "string") configLabelKey = payload[key];
	else if (payloadPayload && key in payloadPayload && typeof payloadPayload[key] === "string") configLabelKey = payloadPayload[key];
	return configLabelKey in config ? config[configLabelKey] : config[key];
}
var since = (range) => {
	const d = /* @__PURE__ */ new Date();
	d.setDate(d.getDate() - (range === "week" ? 7 : 30));
	return localDateStr(d);
};
/** Top 5 selling snacks by quantity for the last 7 or 30 days. */
function PopularSnacksCard() {
	const { data: sales = [] } = useSnackSales();
	const [range, setRange] = (0, import_react.useState)("week");
	const top = (0, import_react.useMemo)(() => {
		const from = since(range);
		const byItem = /* @__PURE__ */ new Map();
		for (const s of sales) {
			if (s.sale_date < from) continue;
			for (const line of s.items ?? []) {
				const row = byItem.get(line.item_name) ?? {
					name: line.item_name,
					qty: 0,
					revenue: 0
				};
				row.qty += Number(line.qty) || 0;
				row.revenue += Number(line.amount) || 0;
				byItem.set(line.item_name, row);
			}
		}
		return [...byItem.values()].sort((a, b) => b.qty - a.qty).slice(0, 5);
	}, [sales, range]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
		className: "space-y-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
			sectionId: "snacks.popular",
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "snacks.popular.heading",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					icon: TrendingUp,
					eyebrow: "Insights",
					title: "Popular items",
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "frost-soft flex gap-1 rounded-lg border p-1",
						children: ["week", "month"].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: range === r ? "default" : "ghost",
							className: "h-8",
							onClick: () => setRange(r),
							children: r === "week" ? "7 days" : "30 days"
						}, r))
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "snacks.popular.chart",
				children: top.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "No snack sales in this period yet."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartContainer, {
					className: "h-56 w-full",
					config: { qty: {
						label: "Qty sold",
						color: "var(--color-snacks)"
					} },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
						data: top,
						layout: "vertical",
						margin: {
							left: 8,
							right: 36
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "popularSnacksGradient",
								x1: "0",
								y1: "0",
								x2: "1",
								y2: "0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "var(--color-snacks)",
									stopOpacity: .35
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "var(--color-snacks)"
								})]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								type: "number",
								hide: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								type: "category",
								dataKey: "name",
								width: 110,
								tickLine: false,
								axisLine: false,
								className: "text-xs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, {
								wrapperStyle: { pointerEvents: "none" },
								offset: 16,
								content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltipContent, { formatter: (value, _n, item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									value,
									" sold ·",
									" ",
									money(Number(item?.payload?.revenue) || 0)
								] }) })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Bar, {
								isAnimationActive: false,
								dataKey: "qty",
								radius: 6,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabelList, {
									dataKey: "qty",
									position: "right",
									className: "fill-foreground text-xs"
								}), top.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: "url(#popularSnacksGradient)" }, row.name))]
							})
						]
					})
				})
			})]
		})
	}) });
}
var today = () => localDateStr();
/** Snacks-only billing: create a snack bill at the top, saved snack bills below. */
function SnacksTab({ prefillCustomer, onConsumePrefillCustomer, active = true } = {}) {
	const { data: snackItemsData } = useSnackItems();
	const { data: combosData } = useSnackCombos();
	const { data: bookingsData } = useTurfBookings();
	const { data: snackSalesData } = useSnackSales();
	const snackItems = (0, import_react.useMemo)(() => snackItemsData ?? [], [snackItemsData]);
	const combos = (0, import_react.useMemo)(() => combosData ?? [], [combosData]);
	const bookings = (0, import_react.useMemo)(() => bookingsData ?? [], [bookingsData]);
	const snackSales = (0, import_react.useMemo)(() => snackSalesData ?? [], [snackSalesData]);
	const create = useCreateSnackSale();
	const { settings: printSettings } = usePrintSettings();
	const activeSnacks = (0, import_react.useMemo)(() => snackItems.filter((i) => i.is_active), [snackItems]);
	const activeCombos = (0, import_react.useMemo)(() => combos.filter((c) => c.is_active), [combos]);
	const linkableBookings = (0, import_react.useMemo)(() => bookings.filter(isFinancialBooking).slice(0, 30), [bookings]);
	const [customer, setCustomer] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [saleDate, setSaleDate] = (0, import_react.useState)(today());
	const [paymentMode, setPaymentMode] = (0, import_react.useState)("Cash");
	/** Part of a UPI-paid bill that was handed over in cash (blank = none). */
	const [cashPart, setCashPart] = (0, import_react.useState)("");
	const [notes, setNotes] = (0, import_react.useState)("");
	const [itemName, setItemName] = (0, import_react.useState)("");
	const [qty, setQty] = (0, import_react.useState)("1");
	const [cart, setCart] = (0, import_react.useState)([]);
	const { on: arranging } = useArrangeMode();
	const cartBarShown = cart.length > 0 && active;
	(0, import_react.useEffect)(() => {
		if (!cartBarShown) return;
		document.documentElement.dataset["cartBar"] = "";
		return () => {
			delete document.documentElement.dataset["cartBar"];
		};
	}, [cartBarShown]);
	const [bookingId, setBookingId] = (0, import_react.useState)("none");
	/** Controls the searchable item picker's open/closed state. */
	const [itemPickerOpen, setItemPickerOpen] = (0, import_react.useState)(false);
	/** Category chip filter for the quick-add grid below. "All" shows every
	* active item; anything else narrows to that item's `category` field. */
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("All");
	/** Free-typed text for a cart row's qty box while it's being edited, keyed by
	* item+price so the field can be cleared and retyped without the row
	* disappearing mid-keystroke (a blank/zero value only commits on blur/Enter). */
	const [qtyDrafts, setQtyDrafts] = (0, import_react.useState)({});
	const cartRowKey = (r) => `${r.combo_id ?? "plain"}__${r.item_name}__${r.unit_price}`;
	const qtyInputRef = (0, import_react.useRef)(null);
	/** Scroll target for the sticky cart bar's "Generate bill" shortcut, so
	* tapping it while scrolled down in the catalogue brings the customer /
	* payment-mode / save card back into view. */
	const topCardRef = (0, import_react.useRef)(null);
	/**
	* Applies a pending Customers-tab hand-off: fills the new-sale form's
	* customer/phone fields and scrolls the sale card into view. Runs once
	* per hand-off (guarded by the `prefillCustomer` dependency going back to
	* null after `onConsumePrefillCustomer` fires), so it won't refire on
	* unrelated re-renders or clobber a sale already in progress.
	*/
	(0, import_react.useEffect)(() => {
		if (!prefillCustomer) return;
		setCustomer(prefillCustomer.name);
		setPhone(prefillCustomer.phone ?? "");
		topCardRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
		onConsumePrefillCustomer?.();
	}, [prefillCustomer, onConsumePrefillCustomer]);
	const picked = activeSnacks.find((i) => i.item_name === itemName);
	const lineAmount = (Number(qty) || 0) * (picked?.unit_price ?? 0);
	const total = cart.reduce((s, r) => s + r.amount, 0);
	const profit = cart.reduce((s, r) => s + (r.amount - r.qty * r.cost_price), 0);
	const linkedBooking = linkableBookings.find((b) => b.id === bookingId);
	/** Items this customer has bought before, most-repeated first — powers the
	* one-tap "usually orders" row below. Ranking logic lives in
	* lib/customer-favorites.ts, so tuning it never touches this component. */
	const frequentItems = (0, import_react.useMemo)(() => frequentItemsForCustomer(snackSales, customer), [snackSales, customer]);
	/** This customer's most recent bill, if any — powers the one-tap "Repeat
	* last order" button (whole order at once, vs. the per-item chips above). */
	const lastOrder = (0, import_react.useMemo)(() => lastOrderForCustomer(snackSales, customer), [snackSales, customer]);
	/** Distinct categories among active items, "All" first, so the quick-add
	* grid below can be filtered by chip instead of typed search. */
	const categories = (0, import_react.useMemo)(() => {
		const set = new Set(activeSnacks.map((i) => i.category || "General"));
		return ["All", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
	}, [activeSnacks]);
	const visibleSnacks = (0, import_react.useMemo)(() => activeCategory === "All" ? activeSnacks : activeSnacks.filter((i) => (i.category || "General") === activeCategory), [activeSnacks, activeCategory]);
	/** Top 6 items by quantity sold in the last 7 days, shop-wide (not
	* customer-specific — see `frequentItems` above for that). Same "most
	* sold" ranking `PopularSnacksCard`'s chart uses, just surfaced here as
	* one-tap buttons instead of a chart further down the page. */
	const popularThisWeek = (0, import_react.useMemo)(() => {
		const since = /* @__PURE__ */ new Date();
		since.setDate(since.getDate() - 7);
		const from = localDateStr(since);
		const byItem = /* @__PURE__ */ new Map();
		for (const s of snackSales) {
			if (s.sale_date < from) continue;
			for (const line of s.items ?? []) byItem.set(line.item_name, (byItem.get(line.item_name) ?? 0) + (Number(line.qty) || 0));
		}
		return Array.from(byItem.entries()).filter(([name]) => activeSnacks.some((i) => i.item_name === name)).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([name]) => name);
	}, [snackSales, activeSnacks]);
	/** Adds a past item straight to the cart at qty 1 — merges into an existing
	* row for the same item instead of creating a duplicate (see lib/cart.ts). */
	const quickAddItem = (name) => {
		const item = activeSnacks.find((i) => i.item_name === name);
		if (!item) {
			toast.error(`${name} isn't available right now`);
			return;
		}
		setCart((c) => addCartLine(c, {
			item_name: item.item_name,
			qty: 1,
			unit_price: item.unit_price,
			cost_price: item.cost_price,
			amount: item.unit_price
		}));
	};
	/** One-tap combo: adds each component, priced down to the combo price. */
	const addCombo = (combo) => {
		const lines = combo.items.map((ci) => {
			const item = activeSnacks.find((i) => i.item_name === ci.item_name);
			if (!item) return null;
			return {
				item,
				qty: Math.max(1, Number(ci.qty) || 1)
			};
		}).filter(Boolean);
		if (lines.length === 0) {
			toast.error(`${combo.name} has no available items`);
			return;
		}
		const shares = splitComboPrice(lines.map((l) => ({
			qty: l.qty,
			unit_price: l.item.unit_price
		})), combo.price);
		const comboInstanceId = `${combo.id}:${globalThis.crypto?.randomUUID?.() ?? `${Date.now()}:${Math.random()}`}`;
		const rows = lines.map((l, idx) => {
			const share = shares[idx];
			return {
				item_name: l.item.item_name,
				qty: l.qty,
				unit_price: l.qty ? rupees(share / l.qty) : share,
				cost_price: l.item.cost_price,
				amount: share,
				combo_id: comboInstanceId
			};
		});
		setCart((c) => rows.reduce((acc, row) => addCartLine(acc, row), c));
		toast.success(`${combo.name} added`);
	};
	/** One-tap "repeat last order": adds every line from this customer's most
	* recent bill to the cart at *current* prices/cost (never the historical
	* ones on the old bill, so a since-changed price doesn't silently
	* undercharge or overcharge). Items no longer in the active catalogue are
	* skipped rather than blocking the whole action. */
	const repeatLastOrder = () => {
		if (!lastOrder || lastOrder.items.length === 0) return;
		const matched = [];
		let skipped = 0;
		for (const line of lastOrder.items) {
			const item = activeSnacks.find((i) => i.item_name === line.item_name);
			if (!item) {
				skipped += 1;
				continue;
			}
			matched.push({
				item_name: item.item_name,
				qty: line.qty,
				unit_price: item.unit_price,
				cost_price: item.cost_price,
				amount: line.qty * item.unit_price
			});
		}
		if (matched.length === 0) {
			toast.error("None of the items from the last order are available now");
			return;
		}
		setCart((c) => matched.reduce((acc, row) => addCartLine(acc, row), c));
		toast.success(skipped > 0 ? `Last order added — ${skipped} item${skipped === 1 ? "" : "s"} no longer available` : `${lastOrder.bill_no}'s items added to cart`);
	};
	const addLine = () => {
		if (!picked) {
			toast.error("Pick an item");
			return;
		}
		const q = Number(qty) || 0;
		if (q <= 0) {
			toast.error("Qty must be more than 0");
			return;
		}
		setCart((c) => addCartLine(c, {
			item_name: picked.item_name,
			qty: q,
			unit_price: picked.unit_price,
			cost_price: picked.cost_price,
			amount: q * picked.unit_price
		}));
		setQty("1");
		requestAnimationFrame(() => {
			qtyInputRef.current?.focus();
			qtyInputRef.current?.select();
		});
	};
	/** Commits a typed cart-row qty on blur/Enter — clears the draft and either
	* updates the row or removes it (0/blank), same as the +/− steppers. */
	const commitQtyDraft = (idx, raw) => {
		const row = cart[idx];
		if (!row) return;
		const key = cartRowKey(row);
		setQtyDrafts((d) => {
			const { [key]: _omit, ...rest } = d;
			return rest;
		});
		const parsed = Math.floor(Number(raw));
		setCart((c) => setCartLineQty(c, idx, Number.isFinite(parsed) ? parsed : 0));
	};
	/** +/− steppers bypass any in-progress typed draft for that row. */
	const stepQty = (idx, next) => {
		const row = cart[idx];
		if (!row) return;
		const key = cartRowKey(row);
		setQtyDrafts((d) => {
			const { [key]: _omit, ...rest } = d;
			return rest;
		});
		setCart((c) => setCartLineQty(c, idx, next));
	};
	const generateBill = () => {
		if (cart.length === 0) {
			toast.error("Add at least one snack");
			return;
		}
		const billName = customer.trim() || linkedBooking?.customer_name || "";
		const billPhone = phone.trim() || linkedBooking?.phone || "";
		if (!billName) {
			toast.error("Enter customer name to generate the bill");
			return;
		}
		if (billPhone && !/^\d{10}$/.test(billPhone)) {
			toast.error("Phone must be 10 digits");
			return;
		}
		const onTab = paymentMode === TAB_PAYMENT_MODE;
		create.mutate({
			sale_date: saleDate,
			customer_name: billName || null,
			items: cart,
			total,
			profit,
			payment_mode: paymentMode,
			notes: notes.trim() || null,
			booking_id: linkedBooking?.id ?? null,
			booking_no: linkedBooking?.booking_no ?? null,
			...onTab ? { tabEntry: {
				name: billName,
				phone: billPhone,
				kind: "charge",
				business: "Snacks",
				note: "Snack bill",
				ref_type: "snack_sale",
				entry_date: saleDate
			} } : {},
			...!onTab ? { initialPayment: advanceEntries(freezeTax(total).gross, paymentMode === "UPI" ? "UPI" : "Cash", cashPart) } : {}
		}, {
			onSuccess: (saved) => {
				toast.success(`Bill ${saved.bill_no} created`);
				if (printSettings.autoPrint) printReceipt(snackSaleReceipt(saved), printSettings, INVOICE_SECTIONS.snacks);
				setCart([]);
				setCustomer("");
				setPhone("");
				setNotes("");
				setBookingId("none");
				setPaymentMode("Cash");
				setCashPart("");
			},
			onError: (e) => toast.error(errorMessage(e))
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "SELL",
				title: "Sell snacks",
				hint: "Quick-add from the catalogue, bill, stock and sales — all in one place",
				icon: Cookie
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutSections, {
				tabId: "snacks",
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "snacks.new-bill",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							ref: topCardRef,
							className: "frost lift border-primary/30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
									icon: ReceiptText,
									eyebrow: "New",
									title: "Generate snack bill"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
									sectionId: "snacks.new-bill",
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
											id: "snacks.new-bill.customer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerFields, {
												name: customer,
												phone,
												onChange: ({ name, phone: p }) => {
													setCustomer(name);
													setPhone(p);
												},
												nameLabel: "Customer name"
											}), !customer.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "outline",
												size: "sm",
												className: "mt-2",
												onClick: () => setCustomer("Walk-in"),
												children: "Walk-in customer"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
											id: "snacks.new-bill.frequent",
											children: [lastOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												type: "button",
												size: "sm",
												variant: "secondary",
												className: "mb-1.5",
												onClick: repeatLastOrder,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "mr-1 h-3.5 w-3.5" }),
													"Repeat last order · ",
													lastOrder.bill_no,
													" (",
													money(lastOrder.total),
													")"
												]
											}), frequentItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-xs text-muted-foreground",
													children: "Usually orders"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex flex-wrap gap-2",
													children: frequentItems.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
														type: "button",
														size: "sm",
														variant: "outline",
														onClick: () => quickAddItem(f.item_name),
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "mr-1 h-3.5 w-3.5" }),
															f.item_name,
															" · ",
															f.timesBought,
															"×"
														]
													}, f.item_name))
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
											sectionId: "snacks.new-bill",
											className: "grid gap-3 md:grid-cols-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
													id: "snacks.new-bill.date",
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														className: "text-xs",
														children: "Date"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														type: "date",
														value: saleDate,
														onChange: (e) => setSaleDate(e.target.value)
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
													id: "snacks.new-bill.payment-mode",
													className: "space-y-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
															className: "text-xs",
															children: "Payment mode"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
															value: paymentMode,
															onValueChange: setPaymentMode,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: SNACK_PAYMENT_MODES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																value: m,
																children: m
															}, m)) })]
														}),
														paymentMode === "UPI" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-1 pt-1",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																	className: "text-xs",
																	children: "Paid in cash (optional)"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																	inputMode: "decimal",
																	placeholder: "0",
																	value: cashPart,
																	onChange: (e) => setCashPart(cleanAmountInput(e.target.value))
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-xs text-muted-foreground",
																	children: "The rest is recorded as UPI."
																})
															]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
													id: "snacks.new-bill.total",
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														className: "text-xs",
														children: "Total (auto)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														readOnly: true,
														disabled: true,
														value: money(total),
														className: "font-semibold"
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
											id: "snacks.new-bill.link-booking",
											className: "space-y-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-xs",
													children: "Link to turf booking (optional)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: bookingId,
													onValueChange: setBookingId,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Not linked" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "none",
														children: "Not linked"
													}), linkableBookings.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
														value: b.id,
														children: [
															b.booking_no,
															" · ",
															b.customer_name,
															" ·",
															" ",
															formatDMY(b.booking_date),
															b.start_time ? ` ${b.start_time}` : ""
														]
													}, b.id))] })]
												}),
												linkedBooking && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-muted-foreground",
													children: [
														"Combined bill: turf",
														" ",
														money(bookingGrossTotal(linkedBooking)),
														" + snacks",
														" ",
														money(total),
														" =",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-medium text-foreground",
															children: money(bookingGrossTotal(linkedBooking) + total)
														})
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
											id: "snacks.new-bill.notes",
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												className: "text-xs",
												children: "Notes"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
												rows: 2,
												value: notes,
												onChange: (e) => setNotes(e.target.value),
												placeholder: "Optional note for this bill"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
											id: "snacks.new-bill.save",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												className: "h-12 w-full",
												onClick: generateBill,
												disabled: create.isPending,
												"data-shortcut": "save",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptText, { className: "mr-1 h-5 w-5" }),
													" Generate bill ·",
													" ",
													money(total)
												]
											})
										})
									]
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "snacks.catalogue",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
								icon: ShoppingBasket,
								eyebrow: "Catalogue",
								title: "Add snacks"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
								sectionId: "snacks.catalogue",
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
										id: "snacks.catalogue.popular",
										children: popularThisWeek.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												className: "text-xs text-muted-foreground",
												children: "Popular this week"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap gap-2",
												children: popularThisWeek.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													type: "button",
													size: "sm",
													variant: "outline",
													onClick: () => quickAddItem(name),
													children: name
												}, name))
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
										id: "snacks.catalogue.combos",
										children: activeCombos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "frost-soft space-y-2 rounded-xl border border-primary/30 p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "micro-label",
												children: "Combo deals — one tap"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap gap-2",
												children: activeCombos.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													size: "sm",
													variant: "secondary",
													onClick: () => addCombo(c),
													children: [
														c.name,
														" · ",
														money(c.price)
													]
												}, c.id))
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
										id: "snacks.catalogue.grid",
										className: "space-y-2",
										children: activeSnacks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											categories.length > 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap gap-1.5",
												children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													type: "button",
													size: "sm",
													variant: activeCategory === cat ? "default" : "outline",
													className: "h-7 px-3 text-xs",
													onClick: () => setActiveCategory(cat),
													children: cat
												}, cat))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4",
												children: visibleSnacks.map((i) => {
													const outOfStock = i.stock_quantity <= 0;
													const lowStock = !outOfStock && i.stock_quantity <= i.low_stock_threshold;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: outOfStock,
														onClick: () => quickAddItem(i.item_name),
														className: cn("frost-soft group flex flex-col items-start gap-0.5 rounded-xl border p-2.5 text-left transition-colors hover:border-primary/50 disabled:cursor-not-allowed"),
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "line-clamp-2 w-full break-words text-sm font-medium group-disabled:opacity-60",
																title: i.item_name,
																children: i.item_name
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs text-muted-foreground group-disabled:opacity-60",
																children: money(i.unit_price)
															}),
															outOfStock ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "rounded-full bg-destructive/15 px-1.5 py-0.5 text-[11px] font-semibold text-destructive",
																children: "Out of stock"
															}) : lowStock ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "rounded-full bg-warning/15 px-1.5 py-0.5 text-[11px] font-semibold text-warning-foreground dark:text-warning",
																children: [
																	"Low stock · ",
																	i.stock_quantity,
																	" left"
																]
															}) : null
														]
													}, i.id);
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-center text-[11px] text-muted-foreground",
												children: "Tap an item to add one. Need a specific quantity? Use the search box below."
											})
										] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
										id: "snacks.catalogue.picker",
										className: "space-y-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid items-end gap-3 md:grid-cols-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1 md:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														className: "text-xs",
														children: "Item"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
														open: itemPickerOpen,
														onOpenChange: setItemPickerOpen,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
															asChild: true,
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
																variant: "outline",
																role: "combobox",
																"aria-expanded": itemPickerOpen,
																className: "w-full justify-between font-normal",
																disabled: activeSnacks.length === 0,
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "truncate",
																	children: picked ? `${picked.item_name} — ${money(picked.unit_price)} · ${picked.stock_quantity} left` : activeSnacks.length ? "Select item" : "Add items in Settings"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsUpDown, { className: "ml-2 h-4 w-4 shrink-0 opacity-50" })]
															})
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
															className: "w-[--radix-popover-trigger-width] p-0",
															align: "start",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Command$1, {
																filter: (value, search) => value.toLowerCase().includes(search.toLowerCase()) ? 1 : 0,
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandInput, { placeholder: "Search snacks…" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "No snack found." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandGroup, { children: activeSnacks.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandItem, {
																	value: i.item_name,
																	onSelect: (value) => {
																		setItemName(value === itemName ? "" : value);
																		setItemPickerOpen(false);
																		requestAnimationFrame(() => {
																			qtyInputRef.current?.focus();
																			qtyInputRef.current?.select();
																		});
																	},
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: cn("mr-2 h-4 w-4", itemName === i.item_name ? "opacity-100" : "opacity-0") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "flex-1 break-words",
																		children: [
																			i.item_name,
																			" — ",
																			money(i.unit_price),
																			" ·",
																			" ",
																			i.stock_quantity,
																			" left"
																		]
																	})]
																}, i.id)) })] })]
															})
														})]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														className: "text-xs",
														children: "Qty"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														ref: qtyInputRef,
														type: "number",
														min: 0,
														step: 1,
														value: qty,
														onChange: (e) => setQty(e.target.value),
														onKeyDown: (e) => {
															if (e.key === "Enter") {
																e.preventDefault();
																addLine();
															}
														}
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														className: "text-xs",
														children: "Amount (auto)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														readOnly: true,
														disabled: true,
														value: money(lineAmount)
													})]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											className: "w-full",
											onClick: addLine,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1 h-4 w-4" }), " Add item"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
										id: "snacks.catalogue.tip",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-center text-[11px] text-muted-foreground",
											children: [
												"Tip: pick an item, type the qty, then press",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
													className: "rounded border bg-muted px-1.5 py-0.5 font-mono",
													children: "Enter"
												}),
												" ",
												"to add it instantly and keep going."
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
										id: "snacks.catalogue.cart",
										children: cart.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "frost-well space-y-2 rounded-xl border p-3",
											children: [cart.map((r, idx) => {
												const key = cartRowKey(r);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "min-w-0 basis-full break-words sm:basis-40 sm:flex-1",
															children: [
																r.item_name,
																" · ",
																money(r.unit_price),
																" each"
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																	size: "icon",
																	variant: "ghost",
																	"aria-label": "Decrease quantity",
																	disabled: Boolean(r.combo_id),
																	title: r.combo_id ? "Combo quantity is fixed; remove and re-add the combo to change it." : void 0,
																	onClick: () => stepQty(idx, r.qty - 1),
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-3.5 w-3.5" })
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																	type: "number",
																	min: 1,
																	disabled: Boolean(r.combo_id),
																	title: r.combo_id ? "Combo quantity is fixed; remove and re-add the combo to change it." : void 0,
																	value: qtyDrafts[key] ?? String(r.qty),
																	onFocus: () => setQtyDrafts((d) => ({
																		...d,
																		[key]: String(r.qty)
																	})),
																	onChange: (e) => setQtyDrafts((d) => ({
																		...d,
																		[key]: e.target.value
																	})),
																	onBlur: (e) => commitQtyDraft(idx, e.target.value),
																	onKeyDown: (e) => {
																		if (e.key === "Enter") e.target.blur();
																	},
																	className: "h-9 w-14 text-center"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																	size: "icon",
																	variant: "ghost",
																	"aria-label": "Increase quantity",
																	disabled: Boolean(r.combo_id),
																	title: r.combo_id ? "Combo quantity is fixed; remove and re-add the combo to change it." : void 0,
																	onClick: () => stepQty(idx, r.qty + 1),
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" })
																})
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "flex min-w-24 items-center justify-end gap-2 font-medium",
															children: [money(r.amount), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																size: "icon",
																variant: "ghost",
																"aria-label": "Remove item",
																onClick: () => setCart(r.combo_id ? cart.filter((x) => x.combo_id !== r.combo_id) : cart.filter((_, i) => i !== idx)),
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
															})]
														})
													]
												}, idx);
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between border-t pt-2 text-sm font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Snacks total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "stat-value",
													children: money(total)
												})]
											})]
										})
									})
								]
							})]
						}) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "snacks.stock",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SnackStockCard, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "snacks.popular",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopularSnacksCard, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "snacks.sales",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SnackSalesList, {})
					})
				]
			}),
			cart.length > 0 && !arranging && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom)+0.5rem)] z-30 flex justify-center px-3 md:inset-x-auto md:right-6 md:bottom-6 md:px-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "chrome-solid lift flex w-full max-w-md items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 shadow-lg md:w-auto md:min-w-[24rem]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex min-w-0 flex-col items-start text-left",
						onClick: () => topCardRef.current?.scrollIntoView({
							behavior: "smooth",
							block: "start"
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] uppercase tracking-wide text-muted-foreground",
							children: [
								cart.length,
								" item",
								cart.length === 1 ? "" : "s",
								" in cart"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "stat-value text-base font-semibold",
							children: money(total)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						className: "shrink-0",
						onClick: generateBill,
						disabled: create.isPending,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptText, { className: "mr-1 h-4 w-4" }), " Generate bill"]
					})]
				})
			}),
			cart.length > 0 && !arranging && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "h-20 md:hidden"
			})
		]
	});
}
//#endregion
export { SnacksTab };
