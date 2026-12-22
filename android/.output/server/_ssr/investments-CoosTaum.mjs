import { _ as removeAppDocument, b as saveToAppDocuments, d as isDesktop, g as readAppDocument, i as appDocumentExists, m as openPrivateAndroidFile, r as appDocumentAbsPath, t as INVOICE_SECTIONS, u as isAndroid, v as revealInFolder, x as saveToInvoicesFolder, y as saveExportFile } from "./desktop-dn9qHbF3.mjs";
import { a as Dumbbell, i as House, n as Truck, o as Bolt, r as Package, t as Wrench } from "../_libs/lucide-react8.mjs";
import { t as Receipt } from "../_libs/lucide-react43.mjs";
import { t as Users } from "../_libs/lucide-react60.mjs";
import { A as pendingReceiptPaths, C as nextInvestmentBillNo, D as nowIso, R as sha256Hex, S as nextExpenseNo, f as db, j as purgeReceiptIfUnreferenced, x as newId, z as sortBy } from "./receipt-storage-Cfwc252O.mjs";
import { _ as readPrintSettings } from "./print-DrmKwY7M.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { Hn as readCache, Ht as formatDMY, ea as useYearWindow, la as writeCache, lr as rowsForYears, ur as rupeePaise, wt as decimalRupees } from "./biz-PA5RPPvM.mjs";
import { f as monthKey$1, o as dayKey } from "./analytics-BKm2_qH3.mjs";
import { r as exportWorkbook } from "./xlsx-BlHpnSek.mjs";
import { n as safeFilePart } from "./merge-breakdown-LodUGC4Y.mjs";
import { i as sniffImageMimeType, n as isLikelyImageFile, t as compressReceiptImage } from "./image-CHtnQOG3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/investments-CoosTaum.js
/** Icon shown next to each expense category. */
var CATEGORY_ICONS = {
	Electricity: Bolt,
	Maintenance: Wrench,
	"Raw Material": Package,
	Rent: House,
	"Staff Wages": Users,
	Transport: Truck,
	Equipment: Dumbbell,
	Other: Receipt
};
var categoryIcon = (category) => CATEGORY_ICONS[category] ?? Receipt;
/**
* "2026-08" for the month a date falls in, read off the LOCAL calendar.
* Defaults to the current month when called with no argument.
*
* This is a thin wrapper around `monthKey` in `analytics.ts` — that used to
* be a separate, buggy re-implementation here (using `.toISOString()`,
* which reads UTC and misreads the month for ~5.5 hours after local
* midnight on the 1st of every month in IST). Kept as a local export, with
* its default-argument convenience, so existing call sites don't change.
*/
var monthKey = (d = /* @__PURE__ */ new Date()) => monthKey$1(d);
function useBudgets() {
	return useQuery({
		queryKey: ["expense_budgets"],
		initialDataUpdatedAt: 0,
		initialData: () => readCache("expense_budgets", []),
		queryFn: async () => {
			const rows = sortBy(await db.expense_budgets.toArray(), "month", "desc").map((b) => ({
				id: b.id,
				month: b.month,
				amount: Number(b.amount)
			}));
			writeCache("expense_budgets", rows);
			return rows;
		}
	});
}
function useSetBudget() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (payload) => {
			const existing = await db.expense_budgets.where("month").equals(payload.month).first();
			if (existing) await db.expense_budgets.update(existing.id, { amount: payload.amount });
			else await db.expense_budgets.add({
				id: newId(),
				month: payload.month,
				amount: payload.amount,
				created_at: nowIso()
			});
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["expense_budgets"] })
	});
}
function useRecurringExpenses() {
	return useQuery({
		queryKey: ["recurring_expenses"],
		initialDataUpdatedAt: 0,
		initialData: () => readCache("recurring_expenses", []),
		queryFn: async () => {
			const rows = sortBy(await db.recurring_expenses.toArray(), "created_at", "desc").map((r) => ({
				id: r.id,
				title: r.title,
				business: r.business,
				category: r.category,
				amount: Number(r.amount),
				day_of_month: r.day_of_month,
				is_active: r.is_active,
				last_posted_month: r.last_posted_month
			}));
			writeCache("recurring_expenses", rows);
			return rows;
		}
	});
}
function useAddRecurringExpense() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (payload) => {
			await db.recurring_expenses.add({
				id: newId(),
				...payload,
				is_active: true,
				last_posted_month: null,
				created_at: nowIso()
			});
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["recurring_expenses"] })
	});
}
function useToggleRecurringExpense() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (payload) => {
			await db.recurring_expenses.update(payload.id, { is_active: payload.is_active });
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["recurring_expenses"] })
	});
}
function useDeleteRecurringExpense() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			await db.recurring_expenses.delete(id);
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["recurring_expenses"] })
	});
}
/**
* Pure plan for one auto-posting run: which rules are due on `now`, and the
* plain "YYYY-MM-DD" each post should carry. Extracted from the mutation so
* the date rules are unit-testable without a database.
*
* Date rules:
* - Month and day-of-month come from the IST calendar (monthKey/dayKey), NOT
*   `now.getDate()` — that reads the runtime's local timezone and disagrees
*   with monthKey() anywhere not already set to IST.
* - `spent_at` is a plain local date, matching every other expense row. It
*   used to be `spent.toISOString()` — a full UTC timestamp that plain-date
*   equality filters (ExpensesTab day filter, uploadReceipt folder) silently
*   never matched.
* - A rule for "the 31st" posts on the LAST day of shorter months (clamped),
*   never rolls over into the next month like the Date constructor did.
*/
function planRecurringPosts(rules, now = /* @__PURE__ */ new Date()) {
	const month = monthKey(now);
	const todayDay = Number(dayKey(now).slice(8, 10));
	const lastDayOf = (m) => {
		const [y = 0, mo = 1] = m.split("-").map(Number);
		return new Date(Date.UTC(y, mo, 0)).getUTCDate();
	};
	const nextMonth = (m) => {
		const [y = 0, mo = 1] = m.split("-").map(Number);
		return mo === 12 ? `${y + 1}-01` : `${y}-${String(mo + 1).padStart(2, "0")}`;
	};
	const planned = [];
	for (const rule of rules) {
		if (!rule.is_active) continue;
		let m = rule.last_posted_month ? nextMonth(rule.last_posted_month) : month;
		while (m <= month) {
			const dueDay = Math.min(rule.day_of_month, lastDayOf(m));
			if (m !== month || todayDay >= dueDay) planned.push({
				rule,
				spent_at: `${m}-${String(dueDay).padStart(2, "0")}`
			});
			if (m === month) break;
			m = nextMonth(m);
		}
	}
	return planned;
}
/**
* Atomically posts a planned recurring-expense catch-up batch. Keeping this
* separate from the React mutation makes the transaction boundary explicit
* and directly testable.
*/
async function postRecurringExpenses(due, month, now) {
	if (due.length === 0) return 0;
	return db.transaction("rw", db.expenses, db.recurring_expenses, db.counters, async () => {
		for (const { rule: r, spent_at } of due) {
			const expense_no = await nextExpenseNo();
			await db.expenses.add({
				id: newId(),
				expense_no,
				business: r.business,
				category: r.category,
				description: r.title,
				note: "Auto-added recurring expense",
				amount: r.amount,
				spent_at,
				receipt_path: null,
				created_at: nowIso()
			});
			await db.recurring_expenses.update(r.id, { last_posted_month: month });
		}
		return due.length;
	});
}
/**
* Posts every active recurring expense whose day has arrived this month and
* which hasn't been posted yet. Returns how many were added.
*/
function useRunRecurringExpenses() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (rules) => {
			const now = /* @__PURE__ */ new Date();
			const month = monthKey(now);
			const due = planRecurringPosts(rules, now);
			if (due.length === 0) return 0;
			return postRecurringExpenses(due, month, now);
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["expenses_v2"] });
			qc.invalidateQueries({ queryKey: ["expenses"] });
			qc.invalidateQueries({ queryKey: ["recurring_expenses"] });
		}
	});
}
/**
* Stores a receipt photo for the given expense date and returns its
* relative path (`Receipts/<date>/<id>.<ext>`).
*
* `date` should be the expense's `spent_at` (YYYY-MM-DD); it's only used to
* pick the subfolder name on desktop and is ignored on web.
*/
async function uploadReceipt(file, date = dayKey(/* @__PURE__ */ new Date()), onWarning, alreadyCompressed = false) {
	if (file.size > 10485760) throw new Error(`Receipt image is too large. Maximum size is ${Math.round(MAX_RECEIPT_BYTES / 1024 / 1024)} MB.`);
	if (!await isLikelyImageFile(file)) throw new Error("That file doesn't look like an image and can't be saved as a receipt.");
	const stored = alreadyCompressed ? file : await compressReceiptImage(file);
	const sniffedMime = sniffImageMimeType(new Uint8Array(await stored.slice(0, 32).arrayBuffer()));
	if (sniffedMime === "image/heic") throw new Error("This HEIC receipt could not be safely sanitized. Please enable HEIC image decoding or convert it to JPEG before saving.");
	const nameExt = stored.name.includes(".") ? stored.name.split(".").pop().toLowerCase() : "";
	const ext = {
		"image/jpeg": "jpg",
		"image/png": "png",
		"image/gif": "gif",
		"image/webp": "webp",
		"image/heic": "heic"
	}[sniffedMime ?? ""] ?? (/^[a-z0-9]{2,5}$/.test(nameExt) ? nameExt : "jpg");
	const path = `Receipts/${date}/${newId()}.${ext}`;
	const bytes = new Uint8Array(await stored.arrayBuffer());
	const sha256 = await sha256Hex(bytes);
	await db.receipt_hashes.put({
		path,
		sha256,
		created_at: nowIso()
	});
	const blob = stored.slice(0, stored.size, stored.type || "image/jpeg");
	if (isDesktop()) try {
		await saveToAppDocuments(path, bytes);
		if (await sha256Hex(await readAppDocument(path)) !== sha256) throw new Error("The receipt photo failed its write-time checksum — not saved.");
		await db.receipts.put({
			path,
			size: bytes.length,
			created_at: nowIso()
		});
	} catch (e) {
		try {
			await removeAppDocument(path);
		} catch {}
		await db.receipt_hashes.delete(path);
		await db.receipts.delete(path);
		throw e;
	}
	else try {
		await db.receipts.put({
			path,
			blob,
			size: bytes.length,
			created_at: nowIso()
		});
	} catch (e) {
		await db.receipt_hashes.delete(path);
		await db.receipts.delete(path);
		throw e;
	}
	pendingReceiptPaths.add(path);
	return path;
}
/**
* Removes a photo `uploadReceipt` wrote straight to the database but that
* never ended up attached to a saved expense — the person picked a
* different photo before submitting the form, or closed it without
* submitting at all. Clears every copy `uploadReceipt` could have made:
* `receipts`, `receipt_hashes`, and — on desktop/Android — the on-disk file
* under `Documents/TurfApp`. The disk removal is best-effort and never
* throws (see `removeAppDocument`'s doc comment), so a failed native fs
* call there can't block the Dexie cleanup, which is the part that matters
* for `db.receipts` no longer holding a photo nothing points to.
*/
async function deleteReceipt(path) {
	pendingReceiptPaths.delete(path);
	const expenseRef = await db.expenses.filter((e) => e.receipt_path === path).first();
	const investmentRef = await db.investments.filter((i) => i.receipt_path === path).first();
	const billRef = await db.bills.filter((b) => b.receipt_path === path).first();
	if (expenseRef || investmentRef || billRef) return;
	await db.receipts.delete(path);
	await db.receipt_hashes.delete(path);
	if (isDesktop()) await removeAppDocument(path);
}
/**
* Opens a stored receipt for viewing.
*
* Desktop (excluding Android): hands the absolute file path to the OS's
* default photo viewer (via `tauri-plugin-opener`) — no browser tab/popup
* involved, so it can't get silently blocked the way `window.open` can.
*
* Android: `tauri-plugin-opener`'s `openPath()` only supports opening URLs
* on Android, not local file paths — calling it with a path there throws
* every time (confirmed against Tauri's own platform-support docs), so
* "View receipt" would otherwise error out unconditionally. The receipt
* photo also lives in the app's private storage (see `uploadReceipt`
* above), which isn't something `ACTION_VIEW` can open directly without a
* content provider anyway. Both problems are solved the same way exports
* solve theirs: read the private bytes back out and hand them to the
* `android-save` plugin with `openAfterSave`, which writes a copy into the
* public Downloads folder via MediaStore and immediately opens it through
* the OS viewer via a `content://` URI it already knows how to grant.
*
* Web: returns a blob Object URL for the caller to `window.open`/render;
* revoke it when done.
*/
/**
* The exact message `openReceipt` throws when the photo simply isn't on
* this device (as opposed to some other failure, e.g. a save-plugin error
* on Android). Exported so callers — and `missingReceiptMessage` below —
* can tell that specific case apart from any other error without guessing
* at string contents.
*/
var MAX_RECEIPT_BYTES = 10485760;
async function receiptPreviewUrl(path) {
	const row = await db.receipts.get(path);
	if (row?.blob) {
		if (!row.blob.type) {
			const head = new Uint8Array(await row.blob.slice(0, 32).arrayBuffer());
			const sniffed = sniffImageMimeType(head);
			if (sniffed) return URL.createObjectURL(row.blob.slice(0, row.blob.size, sniffed));
		}
		return URL.createObjectURL(row.blob);
	}
	if (isDesktop() && await appDocumentExists(path)) {
		const bytes = await readAppDocument(path);
		const ext = path.split(".").pop()?.toLowerCase();
		const type = sniffImageMimeType(bytes.subarray(0, 32)) ?? (ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg");
		return URL.createObjectURL(new Blob([bytes], { type }));
	}
	return null;
}
var RECEIPT_NOT_FOUND_MESSAGE = "Receipt not found on this device";
/**
* Reads a receipt's bytes back out of the Dexie fallback copy `uploadReceipt`
* always writes (see its doc comment). Used below when the on-disk file is
* missing — e.g. right after restoring a `.db` backup that included photos,
* before this specific device has ever written that file itself.
*/
async function readReceiptFromDexie(path) {
	const row = await db.receipts.get(path);
	if (!row?.blob) return null;
	return new Uint8Array(await row.blob.arrayBuffer());
}
async function openReceipt(path) {
	if (isAndroid()) {
		const bytes = await appDocumentExists(path) ? await readAppDocument(path) : await readReceiptFromDexie(path);
		if (!bytes) throw new Error(RECEIPT_NOT_FOUND_MESSAGE);
		const ext = path.split(".").pop()?.toLowerCase() || "jpg";
		const mimeType = sniffImageMimeType(bytes.subarray(0, 32)) ?? (ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg");
		const fileName = path.split("/").pop() || `receipt.${ext}`;
		await openPrivateAndroidFile(bytes, fileName, mimeType);
		return null;
	}
	if (isDesktop()) {
		if (!await appDocumentExists(path)) {
			const bytes = await readReceiptFromDexie(path);
			if (!bytes) throw new Error(RECEIPT_NOT_FOUND_MESSAGE);
			await saveToAppDocuments(path, bytes);
		}
		const abs = await appDocumentAbsPath(path);
		const { openPath } = await import("../_libs/tauri-apps__plugin-opener.mjs").then((n) => n.t);
		await openPath(abs);
		return null;
	}
	const row = await db.receipts.get(path);
	if (!row?.blob) throw new Error(RECEIPT_NOT_FOUND_MESSAGE);
	return URL.createObjectURL(row.blob);
}
/** @deprecated use `openReceipt`, which now handles both platforms. */
var receiptUrl = openReceipt;
/**
* Turns an `openReceipt` failure into a toast message. When the failure is
* specifically "the photo isn't on this device" (see
* `RECEIPT_NOT_FOUND_MESSAGE`), the message names the expense's reference
* number so the person knows which receipt to look for, and points at the
* two ways a photo can actually come back: restoring the single-file `.db`
* backup (Settings → Backup & restore) or the Telegram full backup
* (Settings → Cloud backup (Telegram)) — both embed every receipt photo, so
* either one can recover it if it was ever backed up from a device that had
* it. There's no separate "import receipts" step anymore; a single restore
* covers photos too (see backup.ts / telegram-backup.ts).
* Any other error (e.g. a genuine Android save-plugin failure) is passed
* through unchanged, since it isn't a missing-photo case.
*/
function missingReceiptMessage(error, expenseNo) {
	if (error.message !== "Receipt not found on this device") return error.message;
	return `${expenseNo ? `Receipt ${expenseNo}` : "This receipt"} — photo not on this device. Restoring a backup that has it (Settings → Backup & restore, or Cloud backup (Telegram)) will bring it back.`;
}
var INVESTMENT_CATEGORIES = [
	"Equipment",
	"Furniture",
	"Infrastructure",
	"Technology",
	"Supplies",
	"Other"
];
var INVESTMENT_PAYMENT_MODES = [
	"Cash",
	"UPI",
	"Card"
];
function sortInvestments(rows, key, direction) {
	const sign = direction === "asc" ? 1 : -1;
	return [...rows].sort((a, b) => {
		const av = key === "date" ? a.investment_date : key === "amount" ? a.amount : key === "category" ? a.category ?? "" : key === "payment_mode" ? a.payment_mode ?? "" : a.bill_no ?? "";
		const bv = key === "date" ? b.investment_date : key === "amount" ? b.amount : key === "category" ? b.category ?? "" : key === "payment_mode" ? b.payment_mode ?? "" : b.bill_no ?? "";
		if (typeof av === "number" && typeof bv === "number") return (av - bv) * sign;
		return String(av).localeCompare(String(bv), "en", {
			numeric: true,
			sensitivity: "base"
		}) * sign;
	});
}
function investmentsToExportRows(rows) {
	return rows.map((row) => ({
		"Bill number": row.bill_no ?? "",
		ID: row.id,
		Date: row.investment_date,
		Amount: row.amount,
		Category: row.category ?? "",
		Purpose: row.note ?? "",
		"Payment mode": row.payment_mode ?? "",
		"Bill photo": row.receipt_path ? "Attached" : ""
	}));
}
async function exportInvestmentsToExcel(rows) {
	const source = rows ?? (await db.investments.toArray()).filter((row) => !row.deleted_at);
	return exportWorkbook([{
		name: "Investments",
		rows: investmentsToExportRows(source),
		moneyColumns: ["Amount"],
		title: "Investments"
	}], "investments", INVOICE_SECTIONS.reports);
}
function useInvestments() {
	const { years } = useYearWindow();
	return useQuery({
		queryKey: ["investments", years],
		initialData: [],
		queryFn: async () => (await rowsForYears("investments", years)).filter((x) => !x.deleted_at)
	});
}
function useAllInvestments() {
	return useQuery({
		queryKey: ["investments", "all"],
		initialData: [],
		queryFn: async () => (await db.investments.toArray()).filter((x) => !x.deleted_at)
	});
}
function useInvestmentTotals() {
	const { data = [] } = useInvestments();
	const { data: all = [] } = useAllInvestments();
	return {
		period: Number(data.reduce((sum, x) => sum + rupeePaise(x.amount), 0n)) / 100,
		allTime: Number(all.reduce((sum, x) => sum + rupeePaise(x.amount), 0n)) / 100
	};
}
function useSaveInvestment() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (payload) => {
			const amount = decimalRupees(payload.amount);
			if (amount <= 0) throw new Error("Investment amount must be greater than zero");
			if (!/^\d{4}-\d{2}-\d{2}$/.test(payload.investment_date)) throw new Error("Investment date is required");
			if (payload.payment_mode && !INVESTMENT_PAYMENT_MODES.includes(payload.payment_mode)) throw new Error("Payment method must be Cash, UPI or Card");
			const existing = payload.id ? await db.investments.get(payload.id) : void 0;
			const previousReceiptPath = existing?.receipt_path ?? null;
			const billNo = existing?.bill_no ?? await nextInvestmentBillNo(payload.investment_date);
			const row = {
				...payload,
				id: payload.id ?? newId(),
				amount,
				bill_no: billNo,
				category: payload.category ?? existing?.category ?? null,
				created_at: existing?.created_at ?? nowIso(),
				updated_at: nowIso(),
				deleted_at: existing?.deleted_at ?? null,
				note: payload.note ?? null,
				payment_mode: payload.payment_mode ?? null,
				receipt_path: payload.receipt_path ?? null
			};
			await db.investments.put(row);
			if (previousReceiptPath && previousReceiptPath !== row.receipt_path) await purgeReceiptIfUnreferenced(previousReceiptPath);
			return row;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["investments"] });
		}
	});
}
function useDeleteInvestment() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (row) => db.investments.update(row.id, {
			deleted_at: nowIso(),
			updated_at: nowIso()
		}),
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["investments"] });
		}
	});
}
async function addInvestmentPhoto(file, date) {
	return uploadReceipt(file, date);
}
/** Paise-exact amount in the receipt's own style ("Rs 1,25,000.50"): the
* currency symbol from Print Settings and Indian digit grouping like every
* other receipt figure. (moneyDecimal prints a rupee sign the PDF font can't
* draw, so the total used to print with no currency at all.) */
function investmentAmountText(amount) {
	const sym = (readPrintSettings().currencySymbol || "Rs").trim();
	const paise = rupeePaise(amount);
	const whole = Number(paise / 100n).toLocaleString("en-IN");
	const minor = String(paise % 100n).padStart(2, "0");
	return `${sym ? `${sym} ` : ""}${whole}${minor === "00" ? "" : `.${minor}`}`;
}
/** The receipt document for an investment — shared by the PDF export and the
* Print / WhatsApp / Copy row actions so all of them show the same content.
*
* One line (the purpose, with its category underneath) carrying the real
* amount; category / payment method are printed as totals rows above the
* Amount bar instead of a tiny italic footnote. No quantity column value —
* an investment is always a single item, and a blank qty used to print "1"
* next to "Rs 0". */
function investmentReceiptDoc(row) {
	const amountText = investmentAmountText(row.amount);
	const docNo = row.bill_no || `INVES-${row.id.slice(0, 8).toUpperCase()}`;
	const dateText = formatDMY(row.investment_date);
	return {
		kind: "Investment",
		variant: "investment",
		title: "Investment statement",
		details: [
			{
				label: "Statement No.",
				value: docNo
			},
			{
				label: "Date",
				value: dateText
			},
			...row.category ? [{
				label: "Category",
				value: row.category
			}] : [],
			{
				label: "Purpose",
				value: row.note?.trim() || "Business investment"
			},
			...row.payment_mode ? [{
				label: "Paid via",
				value: row.payment_mode
			}] : [],
			...row.receipt_path ? [{
				label: "Bill photo",
				value: "Attached (last page)"
			}] : []
		],
		docNo,
		dateText,
		lines: [{
			label: row.note?.trim() || "Business investment",
			...row.category ? { sub: row.category } : {},
			amount: Number(row.amount),
			amountText
		}],
		totals: [
			...row.category ? [{
				label: "Category",
				value: row.category
			}] : [],
			...row.payment_mode ? [{
				label: "Payment method",
				value: row.payment_mode
			}] : [],
			...row.receipt_path ? [{
				label: "Receipt photo",
				value: "Attached"
			}] : [],
			{
				label: "Amount",
				value: amountText,
				strong: true
			}
		],
		fileName: `investment-${safeFilePart(row.bill_no ?? row.id.slice(0, 8))}`,
		photoPath: row.receipt_path ?? null
	};
}
async function investmentInvoice(row) {
	const { buildReceiptPdfWithPhoto } = await import("./receipt-CoX3ty87.mjs").then((n) => n.p).then((n) => n.f);
	const doc = investmentReceiptDoc(row);
	const pdf = await buildReceiptPdfWithPhoto(doc, void 0, { strict: true });
	const bytesOut = new Uint8Array(pdf.output("arraybuffer"));
	if (isAndroid()) return (await saveExportFile(bytesOut, `${doc.fileName}.pdf`, "application/pdf")).saved;
	if (isDesktop()) {
		const path = await saveToInvoicesFolder(bytesOut, `${doc.fileName}.pdf`, INVOICE_SECTIONS.investments);
		await revealInFolder(path);
		return true;
	}
	pdf.save(`${doc.fileName}.pdf`);
	return true;
}
//#endregion
export { useRecurringExpenses as C, useToggleRecurringExpense as D, useSetBudget as E, useInvestments as S, useSaveInvestment as T, useAddRecurringExpense as _, deleteReceipt as a, useDeleteRecurringExpense as b, investmentInvoice as c, monthKey as d, openReceipt as f, uploadReceipt as g, sortInvestments as h, categoryIcon as i, investmentReceiptDoc as l, receiptUrl as m, INVESTMENT_PAYMENT_MODES as n, exportInvestmentsToExcel as o, receiptPreviewUrl as p, addInvestmentPhoto as r, investmentAmountText as s, INVESTMENT_CATEGORIES as t, missingReceiptMessage as u, useBudgets as v, useRunRecurringExpenses as w, useInvestmentTotals as x, useDeleteInvestment as y };
