import { o as __toESM } from "../_runtime.mjs";
import { t as INVOICE_SECTIONS, u as isAndroid, y as saveExportFile } from "./desktop-dn9qHbF3.mjs";
import { t as describeError } from "./ssr.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as ChevronLeft } from "../_libs/lucide-react3.mjs";
import { t as X } from "../_libs/lucide-react16.mjs";
import { t as ChevronRight } from "../_libs/lucide-react17.mjs";
import { t as Download } from "../_libs/lucide-react25.mjs";
import { i as ExternalLink, n as ZoomIn, r as Paperclip, t as ZoomOut } from "../_libs/lucide-react27.mjs";
import { t as Image } from "../_libs/lucide-react33.mjs";
import { n as ListTree, t as Power } from "../_libs/lucide-react35.mjs";
import { n as Pencil, t as Plus } from "../_libs/lucide-react38.mjs";
import { t as PiggyBank } from "../_libs/lucide-react40.mjs";
import { n as Printer, t as Share2 } from "../_libs/lucide-react41.mjs";
import { t as ReceiptText } from "../_libs/lucide-react44.mjs";
import { t as Repeat } from "../_libs/lucide-react45.mjs";
import { t as RotateCw } from "../_libs/lucide-react47.mjs";
import { t as Wallet } from "../_libs/lucide-react61.mjs";
import { A as pendingReceiptPaths, N as readReceiptBytes, _ as localDateStr, m as errorMessage } from "./receipt-storage-Cfwc252O.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { Ar as shortDate, Gi as useTurfBookings, Gr as useAddExpenseV2, Ht as formatDMY, Ii as useSnackSales, Xi as useUpdateExpenseV2, Xr as useBills, a as EXPENSE_CATEGORIES_V2, ai as useDeleteExpenseV2, it as cleanAmountInput, mi as useExpensesV2, n as BUSINESSES, o as EXPENSE_PAYMENT_MODES, oa as whatsappUrl, un as money, zi as useTabEntries } from "./biz-DhCD0ju1.mjs";
import { C as statsForMonth, p as monthLabel } from "./analytics-DO3DYQ98.mjs";
import { n as exportToExcel } from "./xlsx-Cl01RGXa.mjs";
import { n as Button } from "./arrange-mode-DuiNpMo2.mjs";
import { t as Input } from "./input-DyzPKzE4.mjs";
import { d as DialogContent, f as DialogDescription, h as DialogTitle, m as DialogHeader, p as DialogFooter, u as Dialog } from "./alert-dialog-CoIYVYhN.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
import { i as LayoutSections, n as LayoutParts, r as LayoutSection, t as LayoutPart } from "./LayoutSection-CkVXA-dK.mjs";
import { n as CardContent, t as Card } from "./card-BGOM0LDw.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-M3trfhPx.mjs";
import { a as SectionHeading, c as sortSuffix, l as useSortState, o as SortMenu, s as compareBy } from "./SortMenu-CeHPDn0q.mjs";
import { a as downloadReceipt, d as receiptText, m as shareReceipt, u as printReceipt } from "./receipt-Dw513j6P.mjs";
import { t as ConfirmDeleteButton } from "./ConfirmDeleteButton-C_-fmVIM.mjs";
import { t as usePersistedState } from "./ui-prefs-QlVgAG00.mjs";
import { t as ListDisclosure } from "./ListDisclosure-r53SEBRJ.mjs";
import { C as useRecurringExpenses, D as useToggleRecurringExpense, E as useSetBudget, _ as useAddRecurringExpense, a as deleteReceipt, b as useDeleteRecurringExpense, d as monthKey, g as uploadReceipt, i as categoryIcon, m as receiptUrl, p as receiptPreviewUrl, u as missingReceiptMessage, v as useBudgets, w as useRunRecurringExpenses } from "./investments-BC-Swz47.mjs";
import { t as Progress } from "./progress-C3vKYFcx.mjs";
import { t as expenseReceiptDoc } from "./expense-receipt-CYiMeh5v.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ExpensesTab-QGiGazYs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** 44 px tall on touch screens (Android), a compact 36 px with a mouse. */
var BTN = "h-11 flex-1 gap-1.5 px-3 [@media(pointer:fine)]:sm:h-9";
/**
* Print / PDF / Share for one expense. The receipt photo attached to the
* expense (when there is one) is added after the receipt as the last page of
* the printout, the saved PDF and the shared PDF alike.
*/
function ExpenseActions({ e }) {
	const [busy, setBusy] = (0, import_react.useState)(null);
	const run = async (kind, failure, fn) => {
		if (busy) return;
		setBusy(kind);
		try {
			await fn();
		} catch (err) {
			toast.error(failure, { description: describeError(err) });
		} finally {
			setBusy(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex w-full items-center gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: BTN,
				"aria-label": "Print expense receipt",
				disabled: busy !== null,
				onClick: () => run("print", "Couldn't print", () => printReceipt(expenseReceiptDoc(e), void 0, INVOICE_SECTIONS.expenses)),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4" }), "Print"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: BTN,
				"aria-label": "Create expense PDF",
				title: e.receipt_path ? "PDF with the receipt photo" : "PDF",
				disabled: busy !== null,
				onClick: () => run("pdf", "Couldn't create the expense PDF", () => downloadReceipt(expenseReceiptDoc(e), void 0, INVOICE_SECTIONS.expenses)),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), busy === "pdf" ? "Creating…" : "PDF"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: BTN,
				"aria-label": "Share expense on WhatsApp",
				title: e.receipt_path ? "Share the PDF with its photo" : "Share the PDF",
				disabled: busy !== null,
				onClick: () => run("share", "Couldn't share", async () => {
					const doc = expenseReceiptDoc(e);
					if (await shareReceipt(doc, whatsappUrl(receiptText(doc, "whatsapp"), null), void 0, INVOICE_SECTIONS.expenses) === "fallback") toast.info("PDF saved — attach it in WhatsApp");
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4" }), "Share"]
			})
		]
	});
}
var today = () => localDateStr();
var EXPENSE_SORT_OPTIONS = [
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
		value: "category",
		label: "Category",
		defaultDir: "asc"
	}
];
var RECURRING_SORT_OPTIONS = [
	{
		value: "amount",
		label: "Amount",
		defaultDir: "desc"
	},
	{
		value: "name",
		label: "Name (A–Z)",
		defaultDir: "asc"
	},
	{
		value: "category",
		label: "Category",
		defaultDir: "asc"
	},
	{
		value: "day",
		label: "Day of month",
		defaultDir: "asc"
	},
	{
		value: "lastAdded",
		label: "Last added",
		defaultDir: "desc"
	}
];
var CATEGORY_BREAKDOWN_SORT_OPTIONS = [{
	value: "amount",
	label: "Amount",
	defaultDir: "desc"
}, {
	value: "name",
	label: "Name (A–Z)",
	defaultDir: "asc"
}];
function ExpensesTab() {
	const { data: expenses = [] } = useExpensesV2();
	const { data: bills = [] } = useBills();
	const { data: bookings = [] } = useTurfBookings();
	const { data: sales = [] } = useSnackSales();
	const { data: budgets = [] } = useBudgets();
	const { data: recurring = [] } = useRecurringExpenses();
	const { data: tabEntries = [] } = useTabEntries();
	const addExpense = useAddExpenseV2();
	const updateExpense = useUpdateExpenseV2();
	const deleteExpense = useDeleteExpenseV2();
	const [editingExpenseId, setEditingExpenseId] = (0, import_react.useState)(null);
	const setBudget = useSetBudget();
	const addRecurring = useAddRecurringExpense();
	const toggleRecurring = useToggleRecurringExpense();
	const deleteRecurring = useDeleteRecurringExpense();
	const runRecurring = useRunRecurringExpenses();
	const month = monthKey();
	const monthBudget = budgets.find((b) => b.month === month)?.amount ?? 0;
	const [budgetInput, setBudgetInput] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setBudgetInput(monthBudget ? String(monthBudget) : "");
	}, [monthBudget]);
	const [lastCategory, setLastCategory] = usePersistedState("expenses-last-category", "Raw Material");
	const [lastBusiness, setLastBusiness] = usePersistedState("expenses-last-business", "Shared");
	const [form, setForm] = (0, import_react.useState)({
		spent_at: today(),
		business: lastBusiness,
		category: lastCategory,
		description: "",
		amount: "",
		note: "",
		payment_mode: "Cash",
		cash_part: ""
	});
	const amountRef = (0, import_react.useRef)(null);
	const expenseShortcuts = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const e of expenses) {
			const desc = e.description?.trim();
			if (!desc) continue;
			const key = `${e.category}::${desc.toLowerCase()}`;
			const cur = map.get(key);
			if (cur) cur.count += 1;
			else map.set(key, {
				business: e.business,
				category: e.category,
				description: desc,
				count: 1
			});
		}
		return Array.from(map.values()).filter((s) => s.count >= 2).sort((a, b) => b.count - a.count).slice(0, 6);
	}, [expenses]);
	const applyExpenseShortcut = (s) => {
		setForm({
			...form,
			business: s.business,
			category: s.category,
			description: s.description
		});
		requestAnimationFrame(() => amountRef.current?.focus());
	};
	const [receipt, setReceipt] = (0, import_react.useState)(null);
	const [receiptPath, setReceiptPath] = (0, import_react.useState)(null);
	const [uploadingReceipt, setUploadingReceipt] = (0, import_react.useState)(false);
	const pendingReceiptPath = (0, import_react.useRef)(null);
	const fileRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		pendingReceiptPath.current = receiptPath;
	}, [receiptPath]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (pendingReceiptPath.current) deleteReceipt(pendingReceiptPath.current);
		};
	}, []);
	const handleReceiptChange = async (file) => {
		if (!file) return;
		const previous = receiptPath;
		setUploadingReceipt(true);
		try {
			const path = await uploadReceipt(file, form.spent_at);
			setReceipt(file);
			setReceiptPath(path);
			pendingReceiptPath.current = path;
			if (previous) await deleteReceipt(previous).catch(() => {});
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setUploadingReceipt(false);
		}
	};
	const clearReceipt = () => {
		if (receiptPath) deleteReceipt(receiptPath);
		setReceipt(null);
		setReceiptPath(null);
		pendingReceiptPath.current = null;
		if (fileRef.current) fileRef.current.value = "";
	};
	const [rule, setRule] = (0, import_react.useState)({
		title: "",
		business: "Shared",
		category: "Rent",
		amount: "",
		day_of_month: "1"
	});
	const ran = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (ran.current || recurring.length === 0) return;
		ran.current = true;
		runRecurring.mutate(recurring, {
			onSuccess: (count) => {
				if (count) toast.success(`${count} recurring expense${count > 1 ? "s" : ""} added`);
			},
			onError: (e) => toast.error(errorMessage(e))
		});
	}, [recurring, runRecurring]);
	const monthStats = (0, import_react.useMemo)(() => statsForMonth({
		bills,
		bookings,
		sales,
		expenses,
		tabEntries
	}, month), [
		bills,
		bookings,
		sales,
		expenses,
		tabEntries,
		month
	]);
	const spent = (0, import_react.useMemo)(() => expenses.reduce((s, e) => s + e.amount, 0), [expenses]);
	const monthExpenses = (0, import_react.useMemo)(() => expenses.filter((e) => monthKey(e.spent_at) === month), [expenses, month]);
	const monthSpent = (0, import_react.useMemo)(() => monthExpenses.reduce((s, e) => s + e.amount, 0), [monthExpenses]);
	const categorySort = useSortState("expenses-by-category", CATEGORY_BREAKDOWN_SORT_OPTIONS, {
		field: "amount",
		dir: "desc"
	});
	const byCategory = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const e of expenses) map.set(e.category, (map.get(e.category) ?? 0) + e.amount);
		return [...map.entries()].sort(([nameA, valueA], [nameB, valueB]) => categorySort.field === "name" ? compareBy(nameA.toLowerCase(), nameB.toLowerCase(), categorySort.dir) : compareBy(valueA, valueB, categorySort.dir));
	}, [
		expenses,
		categorySort.field,
		categorySort.dir
	]);
	const expenseSort = useSortState("expenses", EXPENSE_SORT_OPTIONS, {
		field: "date",
		dir: "desc"
	});
	const recurringSort = useSortState("recurring-expenses", RECURRING_SORT_OPTIONS, {
		field: "amount",
		dir: "desc"
	});
	const sortedRecurring = (0, import_react.useMemo)(() => [...recurring].sort((a, b) => {
		switch (recurringSort.field) {
			case "name": return compareBy(a.title.toLowerCase(), b.title.toLowerCase(), recurringSort.dir);
			case "category": return compareBy(a.category.toLowerCase(), b.category.toLowerCase(), recurringSort.dir);
			case "day": return compareBy(a.day_of_month, b.day_of_month, recurringSort.dir);
			case "lastAdded": return compareBy(a.last_posted_month ?? "", b.last_posted_month ?? "", recurringSort.dir);
			default: return compareBy(a.amount, b.amount, recurringSort.dir);
		}
	}), [
		recurring,
		recurringSort.field,
		recurringSort.dir
	]);
	const sortedExpenses = (0, import_react.useMemo)(() => [...expenses].sort((a, b) => {
		switch (expenseSort.field) {
			case "amount": return compareBy(a.amount, b.amount, expenseSort.dir);
			case "category": return compareBy(a.category.toLowerCase(), b.category.toLowerCase(), expenseSort.dir);
			default: return compareBy(a.spent_at, b.spent_at, expenseSort.dir);
		}
	}), [
		expenses,
		expenseSort.field,
		expenseSort.dir
	]);
	/** Set by the calendar-popup on the "Date" sort control — narrows the
	* expenses list to exactly one day. */
	const [expenseDate, setExpenseDate] = (0, import_react.useState)(void 0);
	const dateFilteredExpenses = (0, import_react.useMemo)(() => expenseDate ? sortedExpenses.filter((e) => e.spent_at === expenseDate) : sortedExpenses, [sortedExpenses, expenseDate]);
	const EXPENSES_PAGE_SIZE = 25;
	const [expensePage, setExpensePage] = (0, import_react.useState)(1);
	const expensePageCount = Math.max(1, Math.ceil(dateFilteredExpenses.length / EXPENSES_PAGE_SIZE));
	const safeExpensePage = Math.min(expensePage, expensePageCount);
	const pageExpenses = (0, import_react.useMemo)(() => dateFilteredExpenses.slice((safeExpensePage - 1) * EXPENSES_PAGE_SIZE, safeExpensePage * EXPENSES_PAGE_SIZE), [dateFilteredExpenses, safeExpensePage]);
	(0, import_react.useEffect)(() => {
		setExpensePage(1);
	}, [
		expenseDate,
		expenseSort.field,
		expenseSort.dir,
		expenses.length
	]);
	const budgetPct = monthBudget > 0 ? Math.min(100, monthSpent / monthBudget * 100) : 0;
	const overBudget = monthBudget > 0 && monthSpent > monthBudget;
	const submit = async () => {
		const amount = Number(form.amount) || 0;
		if (!amount) {
			toast.error("Enter an amount");
			return;
		}
		try {
			const payload = {
				...form,
				amount,
				receipt_path: receiptPath,
				cash_part: form.payment_mode === "UPI" || form.payment_mode === "Card" ? Math.max(0, Number(form.cash_part) || 0) : null
			};
			if (editingExpenseId) await updateExpense.mutateAsync({
				id: editingExpenseId,
				...payload
			});
			else await addExpense.mutateAsync(payload);
			setLastCategory(form.category);
			setLastBusiness(form.business);
			setForm({
				...form,
				description: "",
				amount: "",
				note: "",
				cash_part: ""
			});
			if (receiptPath) pendingReceiptPaths.delete(receiptPath);
			setReceipt(null);
			setReceiptPath(null);
			pendingReceiptPath.current = null;
			if (fileRef.current) fileRef.current.value = "";
			toast.success(editingExpenseId ? "Expense updated" : "Expense added");
			setEditingExpenseId(null);
		} catch (e) {
			toast.error(errorMessage(e));
		}
	};
	/**
	* `expenseNo` is the expense's reference number (`expense_no`), carried
	* through purely so a missing-photo error can name *which* receipt is
	* missing — see `missingReceiptMessage` below. It's not used to look
	* anything up; `path` is still the only lookup key.
	*/
	const [receiptPreview, setReceiptPreview] = (0, import_react.useState)(null);
	const [receiptPreviewPath, setReceiptPreviewPath] = (0, import_react.useState)(null);
	const receiptPreviewRef = (0, import_react.useRef)(null);
	const [receiptZoom, setReceiptZoom] = (0, import_react.useState)(1);
	const [receiptRotation, setReceiptRotation] = (0, import_react.useState)(0);
	const [receiptViewerNo, setReceiptViewerNo] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => () => {
		if (receiptPreviewRef.current) URL.revokeObjectURL(receiptPreviewRef.current);
	}, []);
	const closeReceiptPreview = () => {
		if (receiptPreviewRef.current) URL.revokeObjectURL(receiptPreviewRef.current);
		receiptPreviewRef.current = null;
		setReceiptPreview(null);
		setReceiptPreviewPath(null);
		setReceiptViewerNo(null);
		setReceiptZoom(1);
		setReceiptRotation(0);
	};
	const receiptErrorText = (e, expenseNo) => {
		const err = e instanceof Error ? e : new Error(typeof e === "string" ? e : "");
		return missingReceiptMessage(err, expenseNo) || "Could not open the receipt photo.";
	};
	/** "Open with device": hand the photo to the platform viewer. */
	const openReceiptWithDevice = async () => {
		const path = receiptPreviewPath;
		if (!path) return;
		try {
			const url = await receiptUrl(path);
			if (url) {
				window.open(url, "_blank", "noopener");
				setTimeout(() => URL.revokeObjectURL(url), 6e4);
			}
		} catch (e) {
			toast.error(receiptErrorText(e, receiptViewerNo));
		}
	};
	/** Download: Android -> Downloads folder; desktop/web -> save the file. */
	const downloadReceipt = async () => {
		const path = receiptPreviewPath;
		if (!path) return;
		try {
			const bytes = await readReceiptBytes(path);
			if (!bytes) throw new Error("Receipt not found on this device");
			const name = path.split("/").pop() || "expense-receipt.jpg";
			if (isAndroid()) {
				await saveExportFile(bytes, name, "image/jpeg");
				return;
			}
			const url = URL.createObjectURL(new Blob([bytes], { type: "image/jpeg" }));
			const a = document.createElement("a");
			a.href = url;
			a.download = name;
			document.body.appendChild(a);
			a.click();
			a.remove();
			setTimeout(() => URL.revokeObjectURL(url), 6e4);
		} catch (e) {
			toast.error(receiptErrorText(e, receiptViewerNo));
		}
	};
	const openReceipt = async (path, expenseNo) => {
		setReceiptViewerNo(expenseNo);
		setReceiptZoom(1);
		setReceiptRotation(0);
		try {
			const url = await receiptPreviewUrl(path);
			if (!url) throw new Error("Receipt not found on this device");
			if (receiptPreviewRef.current) URL.revokeObjectURL(receiptPreviewRef.current);
			receiptPreviewRef.current = url;
			setReceiptPreview(url);
			setReceiptPreviewPath(path);
		} catch (e) {
			toast.error(receiptErrorText(e, expenseNo));
		}
	};
	const saveBudget = async () => {
		try {
			await setBudget.mutateAsync({
				month,
				amount: Number(budgetInput) || 0
			});
			toast.success("Budget saved");
		} catch (e) {
			toast.error(errorMessage(e));
		}
	};
	const submitRule = async () => {
		const amount = Number(rule.amount) || 0;
		if (!rule.title.trim() || !amount) {
			toast.error("Enter a name and amount");
			return;
		}
		const day = Math.min(28, Math.max(1, Number(rule.day_of_month) || 1));
		try {
			await addRecurring.mutateAsync({
				title: rule.title.trim(),
				business: rule.business,
				category: rule.category,
				amount,
				day_of_month: day
			});
			setRule({
				...rule,
				title: "",
				amount: ""
			});
			toast.success("Recurring expense saved");
		} catch (e) {
			toast.error(errorMessage(e));
		}
	};
	const exportExpenses = () => exportToExcel(dateFilteredExpenses.map((e) => ({
		"Expense ID": e.expense_no ?? "",
		Date: formatDMY(e.spent_at.slice(0, 10)),
		Business: e.business,
		Category: e.category,
		Description: e.description ?? "",
		Amount: e.amount,
		Notes: e.note ?? "",
		Receipt: e.receipt_path ? "Yes" : ""
	})), `expenses-${sortSuffix(expenseSort.field, expenseSort.dir)}`, "Expenses", INVOICE_SECTIONS.expenses);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "BILLS & MONEY",
				title: "Expenses",
				icon: Wallet
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutSections, {
				tabId: "money",
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "money.month-summary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
								eyebrow: "THIS MONTH",
								title: "Money in vs money out"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
								sectionId: "money.month-summary",
								className: "grid grid-cols-1 gap-2 min-[420px]:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
										id: "money.month-summary.in",
										className: "frost-well rounded-2xl border p-3.5 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "micro-label whitespace-nowrap",
											children: "Income"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "stat-value mt-1 text-lg text-success",
											children: money(monthStats.netRevenue)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
										id: "money.month-summary.out",
										className: "frost-well rounded-2xl border p-3.5 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "micro-label whitespace-nowrap",
											children: "Expenses"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "stat-value mt-1 text-lg text-destructive",
											children: money(monthStats.expenses)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
										id: "money.month-summary.net",
										className: "frost-well rounded-2xl border border-primary/30 p-3.5 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "micro-label whitespace-nowrap",
											children: "Net profit"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "stat-value mt-1 text-lg text-primary",
											children: money(monthStats.profit)
										})]
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "money.budget",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
								eyebrow: "BUDGET",
								title: "Monthly budget",
								icon: PiggyBank
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "frost",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
									className: "space-y-3 pt-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
										sectionId: "money.budget",
										className: "space-y-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
											id: "money.budget.amount",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-end gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex-1 space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
														className: "text-xs",
														htmlFor: "exp-budget-for",
														children: ["Budget for ", monthLabel(month)]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "exp-budget-for",
														inputMode: "decimal",
														value: budgetInput,
														onChange: (e) => setBudgetInput(e.target.value),
														placeholder: "0"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "outline",
													onClick: saveBudget,
													disabled: setBudget.isPending,
													children: "Save"
												})]
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
											id: "money.budget.progress",
											className: "space-y-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: budgetPct }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-muted-foreground",
													children: [
														"Spent ",
														money(monthSpent),
														" of ",
														money(monthBudget)
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: overBudget ? "font-semibold text-destructive" : "text-muted-foreground",
													children: overBudget ? `Over by ${money(monthSpent - monthBudget)}` : monthBudget > 0 ? `${money(monthBudget - monthSpent)} left` : "No budget set"
												})]
											})]
										})]
									})
								})
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "money.add-expense",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
								eyebrow: "LOG",
								title: editingExpenseId ? "Edit expense" : "Add expense",
								icon: editingExpenseId ? Pencil : Plus
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "frost",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
									className: "pt-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
										sectionId: "money.add-expense",
										className: "grid gap-3 md:grid-cols-3",
										children: [
											expenseShortcuts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
												id: "money.add-expense.shortcuts",
												className: "space-y-1 md:col-span-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-xs",
													children: "Quick add"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex flex-wrap gap-2",
													children: expenseShortcuts.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														type: "button",
														variant: "outline",
														size: "sm",
														className: "lift",
														onClick: () => applyExpenseShortcut(s),
														children: s.description
													}, `${s.category}::${s.description}`))
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
												id: "money.add-expense.date",
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-xs",
													htmlFor: "exp-date",
													children: "Date"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "exp-date",
													type: "date",
													value: form.spent_at,
													onChange: (e) => setForm({
														...form,
														spent_at: e.target.value
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
												id: "money.add-expense.business",
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-xs",
													htmlFor: "exp-business",
													children: "Business"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: form.business,
													onValueChange: (v) => setForm({
														...form,
														business: v
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
														id: "exp-business",
														className: "w-full",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: BUSINESSES.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: b,
														children: b
													}, b)) })]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
												id: "money.add-expense.category",
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-xs",
													htmlFor: "exp-category",
													children: "Category"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: form.category,
													onValueChange: (v) => setForm({
														...form,
														category: v
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
														id: "exp-category",
														className: "w-full",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: EXPENSE_CATEGORIES_V2.map((c) => {
														const Icon = categoryIcon(c);
														return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: c,
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "flex items-center gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }), c]
															})
														}, c);
													}) })]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
												id: "money.add-expense.description",
												className: "space-y-1 md:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-xs",
													htmlFor: "exp-description",
													children: "Description"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "exp-description",
													value: form.description,
													onChange: (e) => setForm({
														...form,
														description: e.target.value
													}),
													placeholder: "What was it for?"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
												id: "money.add-expense.amount",
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-xs",
													htmlFor: "exp-amount",
													children: "Amount"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "exp-amount",
													ref: amountRef,
													inputMode: "decimal",
													value: form.amount,
													onChange: (e) => setForm({
														...form,
														amount: e.target.value
													}),
													placeholder: "0"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
												id: "money.add-expense.payment-mode",
												className: "space-y-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														className: "text-xs",
														htmlFor: "exp-paid-via",
														children: "Paid via"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
														value: form.payment_mode,
														onValueChange: (v) => setForm({
															...form,
															payment_mode: v,
															cash_part: v === "UPI" || v === "Card" ? form.cash_part : ""
														}),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
															id: "exp-paid-via",
															className: "w-full",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: EXPENSE_PAYMENT_MODES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: m,
															children: m
														}, m)) })]
													}),
													(form.payment_mode === "UPI" || form.payment_mode === "Card") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1 pt-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																className: "text-xs",
																htmlFor: "exp-paid-in-cash-optional",
																children: "Paid in cash (optional)"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																id: "exp-paid-in-cash-optional",
																inputMode: "decimal",
																placeholder: "0",
																value: form.cash_part,
																onChange: (e) => setForm({
																	...form,
																	cash_part: cleanAmountInput(e.target.value)
																})
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-xs text-muted-foreground",
																children: [
																	"The rest counts as ",
																	form.payment_mode,
																	" in the cash drawer."
																]
															})
														]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
												id: "money.add-expense.notes",
												className: "space-y-1 md:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-xs",
													htmlFor: "exp-notes",
													children: "Notes"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "exp-notes",
													value: form.note,
													onChange: (e) => setForm({
														...form,
														note: e.target.value
													}),
													placeholder: "Optional"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
												id: "money.add-expense.receipt",
												className: "space-y-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														className: "text-xs",
														htmlFor: "exp-receipt-photo",
														children: "Receipt photo"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														id: "exp-receipt-photo",
														ref: fileRef,
														type: "file",
														accept: "image/*",
														className: "hidden",
														onChange: (e) => void handleReceiptChange(e.target.files?.[0] ?? null)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex min-w-0 gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
																variant: "outline",
																className: "lift min-w-0 flex-1",
																disabled: uploadingReceipt,
																onClick: () => fileRef.current?.click(),
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "mr-1 size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "min-w-0 truncate",
																	children: uploadingReceipt ? "Saving…" : receipt ? receipt.name : "Attach photo"
																})]
															}),
															receiptPath && !uploadingReceipt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																variant: "outline",
																size: "icon",
																"aria-label": "View attached photo",
																title: "View attached photo",
																onClick: () => void openReceipt(receiptPath, null),
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "size-4" })
															}),
															receiptPath && !uploadingReceipt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																variant: "outline",
																size: "icon",
																"aria-label": "Remove attached photo",
																onClick: clearReceipt,
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
															})
														]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
												id: "money.add-expense.save",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: editingExpenseId ? "grid grid-cols-2 gap-2" : "",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
														className: "lift w-full",
														onClick: submit,
														disabled: addExpense.isPending || updateExpense.isPending,
														"data-shortcut": "save",
														children: [
															editingExpenseId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "mr-1 size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1 size-4" }),
															" ",
															editingExpenseId ? "Save changes" : "Add expense"
														]
													}), editingExpenseId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
														type: "button",
														variant: "outline",
														className: "w-full",
														onClick: () => {
															setEditingExpenseId(null);
															setReceipt(null);
															setReceiptPath(null);
															pendingReceiptPath.current = null;
														},
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mr-1 size-4" }), " Cancel"]
													})]
												})
											})
										]
									})
								})
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "money.recurring",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "space-y-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
								sectionId: "money.recurring",
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
										id: "money.recurring.heading",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
											eyebrow: "AUTOMATION",
											title: "Recurring expenses",
											icon: Repeat,
											action: recurring.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
												options: RECURRING_SORT_OPTIONS,
												field: recurringSort.field,
												dir: recurringSort.dir,
												onFieldChange: recurringSort.setField,
												onToggleDir: recurringSort.toggleDir
											}) : void 0
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
										id: "money.recurring.form",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
											className: "frost",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
												className: "space-y-4 pt-5",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid gap-3 md:grid-cols-3",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-1 md:col-span-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																className: "text-xs",
																htmlFor: "exp-rule-name",
																children: "Name"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																id: "exp-rule-name",
																value: rule.title,
																onChange: (e) => setRule({
																	...rule,
																	title: e.target.value
																}),
																placeholder: "Shop rent / Staff salary"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																className: "text-xs",
																htmlFor: "exp-rule-amount",
																children: "Amount"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																id: "exp-rule-amount",
																inputMode: "decimal",
																value: rule.amount,
																onChange: (e) => setRule({
																	...rule,
																	amount: e.target.value
																}),
																placeholder: "0"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																className: "text-xs",
																htmlFor: "exp-rule-category",
																children: "Category"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
																value: rule.category,
																onValueChange: (v) => setRule({
																	...rule,
																	category: v
																}),
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
																	id: "exp-rule-category",
																	className: "w-full",
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: EXPENSE_CATEGORIES_V2.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																	value: c,
																	children: c
																}, c)) })]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																className: "text-xs",
																htmlFor: "exp-rule-business",
																children: "Business"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
																value: rule.business,
																onValueChange: (v) => setRule({
																	...rule,
																	business: v
																}),
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
																	id: "exp-rule-business",
																	className: "w-full",
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: BUSINESSES.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																	value: b,
																	children: b
																}, b)) })]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																className: "text-xs",
																htmlFor: "exp-rule-day-of-month",
																children: "Day of month"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																id: "exp-rule-day-of-month",
																inputMode: "numeric",
																value: rule.day_of_month,
																onChange: (e) => setRule({
																	...rule,
																	day_of_month: e.target.value
																})
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
															className: "lift",
															onClick: submitRule,
															disabled: addRecurring.isPending,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1 size-4" }), " Save recurring"]
														})
													]
												})
											})
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
										id: "money.recurring.list",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListDisclosure, {
											storageKey: "money.recurring",
											label: "Saved recurring items",
											count: recurring.length,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
												className: "frost",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
													className: "space-y-4 pt-5",
													children: recurring.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "py-2 text-center text-sm text-muted-foreground",
														children: "Nothing recurring yet. Rent and salaries get added automatically each month."
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
														className: "space-y-2",
														children: sortedRecurring.map((r) => {
															const Icon = categoryIcon(r.category);
															return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
																className: "frost-soft lift flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex min-w-0 flex-1 basis-40 items-center gap-3",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "frost-well grid size-9 shrink-0 place-items-center rounded-xl border",
																		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-primary" })
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "min-w-0",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																			className: "break-words text-sm font-medium",
																			children: [r.title, !r.is_active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																				className: "ml-2 text-xs text-muted-foreground",
																				children: "(paused)"
																			})]
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																			className: "break-words text-xs text-muted-foreground",
																			children: [
																				r.category,
																				" · day ",
																				r.day_of_month,
																				" ·",
																				" ",
																				r.last_posted_month ? `last added ${r.last_posted_month}` : "not added yet"
																			]
																		})]
																	})]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "ml-auto flex shrink-0 items-center gap-1",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "stat-value text-sm",
																			children: money(r.amount)
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																			variant: "ghost",
																			size: "icon",
																			className: "size-10",
																			"aria-label": r.is_active ? "Pause" : "Resume",
																			onClick: () => toggleRecurring.mutate({
																				id: r.id,
																				is_active: !r.is_active
																			}),
																			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { className: r.is_active ? "size-4 text-success" : "size-4" })
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteButton, {
																			size: "icon",
																			className: "size-10 text-destructive",
																			ariaLabel: "Delete recurring expense",
																			title: `Delete "${r.title}"?`,
																			description: "This stops the recurring expense from being added each month. Past entries it already created are not removed.",
																			onConfirm: () => deleteRecurring.mutate(r.id)
																		})
																	]
																})]
															}, r.id);
														})
													})
												})
											})
										})
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "money.by-category",
						children: byCategory.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "space-y-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
								sectionId: "money.by-category",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "money.by-category.heading",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
										eyebrow: "BREAKDOWN",
										title: "By category",
										icon: ListTree,
										action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
											options: CATEGORY_BREAKDOWN_SORT_OPTIONS,
											field: categorySort.field,
											dir: categorySort.dir,
											onFieldChange: categorySort.setField,
											onToggleDir: categorySort.toggleDir
										})
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "money.by-category.chart",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
										className: "frost",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
											className: "pt-5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "space-y-3 text-sm",
												children: byCategory.map(([c, v]) => {
													const Icon = categoryIcon(c);
													const pct = spent > 0 ? v / spent * 100 : 0;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-between",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "flex items-center gap-2 text-muted-foreground",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }), c]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "stat-value text-sm",
																children: [
																	money(v),
																	" ",
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "text-xs font-normal text-muted-foreground",
																		children: [
																			"(",
																			Math.round(pct),
																			"%)"
																		]
																	})
																]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
															value: pct,
															className: "h-1.5"
														})]
													}, c);
												})
											})
										})
									})
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "money.recent",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "space-y-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
								sectionId: "money.recent",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "money.recent.toolbar",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
										eyebrow: "LEDGER",
										title: "Recent expenses",
										icon: ReceiptText,
										action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
												options: EXPENSE_SORT_OPTIONS,
												field: expenseSort.field,
												dir: expenseSort.dir,
												onFieldChange: expenseSort.setField,
												onToggleDir: expenseSort.toggleDir,
												dateField: "date",
												selectedDate: expenseDate,
												onSelectDate: setExpenseDate
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "outline",
												onClick: exportExpenses,
												disabled: expenses.length === 0,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1 size-4" }), " Excel"]
											})]
										})
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "money.recent.list",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListDisclosure, {
										storageKey: "money.recent",
										label: "Expense list",
										count: dateFilteredExpenses.length,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
											className: "frost",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
												className: "pt-5",
												children: [
													expenseDate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "frost-soft mb-3 flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-sm",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															"Showing",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-medium",
																children: dateFilteredExpenses.length
															}),
															" ",
															"expense",
															dateFilteredExpenses.length === 1 ? "" : "s",
															" for",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-medium",
																children: formatDMY(expenseDate)
															})
														] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															variant: "ghost",
															size: "sm",
															onClick: () => setExpenseDate(void 0),
															children: "Clear"
														})]
													}),
													expenses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "py-6 text-center text-sm text-muted-foreground",
														children: "No expenses logged."
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
														className: "space-y-2",
														children: pageExpenses.map((e) => {
															const Icon = categoryIcon(e.category);
															return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
																className: "frost-soft lift flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "flex min-w-0 flex-1 basis-40 items-center gap-3",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "frost-well grid size-9 shrink-0 place-items-center rounded-xl border",
																			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-primary" })
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																			className: "min-w-0",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																				className: "break-words text-sm font-medium",
																				children: [
																					e.expense_no ? `${e.expense_no} · ` : "",
																					e.category,
																					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																						className: "font-normal text-muted-foreground",
																						children: [
																							" ",
																							"· ",
																							e.business
																						]
																					})
																				]
																			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																				className: "break-words text-xs text-muted-foreground",
																				children: [
																					e.description || e.note || "—",
																					" ·",
																					" ",
																					shortDate(e.spent_at)
																				]
																			})]
																		})]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "ml-auto flex shrink-0 items-center gap-1",
																		children: [
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																				className: "stat-value text-sm",
																				children: money(e.amount)
																			}),
																			e.receipt_path && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																				variant: "ghost",
																				size: "icon",
																				className: "size-10",
																				"aria-label": "View receipt",
																				onClick: () => openReceipt(e.receipt_path, e.expense_no),
																				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "size-4" })
																			}),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteButton, {
																				size: "icon",
																				className: "size-10 text-destructive",
																				ariaLabel: "Delete expense",
																				title: `Delete this ${e.category.toLowerCase()} expense?`,
																				description: `This permanently removes the ${money(e.amount)} expense from ${shortDate(e.spent_at)} and can't be undone.`,
																				onConfirm: () => deleteExpense.mutate(e.id)
																			})
																		]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpenseActions, { e })
																]
															}, e.id);
														})
													}),
													dateFilteredExpenses.length > EXPENSES_PAGE_SIZE && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-2 pt-3",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
																variant: "outline",
																className: "h-12",
																disabled: safeExpensePage <= 1,
																onClick: () => setExpensePage(safeExpensePage - 1),
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }), " Prev"]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-sm text-muted-foreground",
																children: [
																	"Page ",
																	safeExpensePage,
																	" of ",
																	expensePageCount,
																	" ·",
																	" ",
																	dateFilteredExpenses.length,
																	" expenses"
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
																variant: "outline",
																className: "h-12",
																disabled: safeExpensePage >= expensePageCount,
																onClick: () => setExpensePage(safeExpensePage + 1),
																children: ["Next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })]
															})
														]
													})
												]
											})
										})
									})
								})]
							})
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: receiptPreview !== null,
				onOpenChange: (o) => {
					if (!o) closeReceiptPreview();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-w-5xl grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden p-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
							className: "border-b px-4 py-3 pr-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Expense receipt ", receiptViewerNo ? `· ${receiptViewerNo}` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Zoom, pan, rotate, and use the platform viewer or Downloads flow." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex min-h-0 overflow-auto bg-muted/30 p-4",
							children: receiptPreview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: receiptPreview,
								alt: `Expense receipt ${receiptViewerNo ?? ""}`.trim(),
								className: "m-auto max-w-none object-contain transition-transform",
								style: {
									width: `${receiptZoom * 100}%`,
									maxHeight: receiptZoom === 1 ? "60dvh" : void 0,
									transform: `rotate(${receiptRotation}deg)`
								}
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
							className: "flex-row flex-wrap justify-end gap-2 border-t px-4 py-3 sm:space-x-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => setReceiptZoom((z) => Math.min(4, z + .25)),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "mr-1 size-4" }), "Zoom in"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => setReceiptZoom((z) => Math.max(.5, z - .25)),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { className: "mr-1 size-4" }), "Zoom out"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => setReceiptRotation((r) => r + 90),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "mr-1 size-4" }), "Rotate"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => void openReceiptWithDevice(),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "mr-1 size-4" }), "Open with device"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => void downloadReceipt(),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1 size-4" }), "Download"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: closeReceiptPreview,
									children: "Close"
								})
							]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { ExpensesTab };
