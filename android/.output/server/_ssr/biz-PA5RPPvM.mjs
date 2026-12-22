import { o as __toESM } from "../_runtime.mjs";
import { _ as removeAppDocument, a as base64ToBytes, b as saveToAppDocuments, d as isDesktop, f as moveAppDocument, g as readAppDocument, i as appDocumentExists, o as beginAndroidExportStream, u as isAndroid, y as saveExportFile } from "./desktop-dn9qHbF3.mjs";
import { n as init_worker_threads, r as BroadcastChannel, t as Dexie } from "../_libs/dexie+unenv.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { D as nowIso, E as nextTurfBookingNo, I as resyncCounters, L as sequentialTimestamps, O as parseMinutes, P as receiptMimeType, R as sha256Hex, S as nextExpenseNo, T as nextSnackBillNo, V as table, _ as localDateStr, b as moveEarlyMorningToPreviousDay, c as backfillInvestmentBillNumbers, f as db, g as istTimestampKey, j as purgeReceiptIfUnreferenced, r as DATA_TABLES, u as businessMinutes, w as nextInvoiceNo, x as newId$1, z as sortBy } from "./receipt-storage-Cfwc252O.mjs";
import { a as encryptFullBackupBytes, i as decryptFullBackupBytes } from "./backup-crypto-B3vkNlrP.mjs";
import { _ as readPrintSettings } from "./print-DrmKwY7M.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { r as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/biz-PA5RPPvM.js
init_worker_threads();
var import_react = /* @__PURE__ */ __toESM(require_react());
var DEAD_STATUSES = /* @__PURE__ */ new Set(["cancelled", "no-show"]);
/** True for a cancelled, voided or no-show record. */
function isCancelled(r) {
	if (r.cancelled === true) return true;
	return DEAD_STATUSES.has(String(r.status ?? "").toLowerCase());
}
/** True for a record that still counts: anything not cancelled/no-show. */
var isLive = (r) => !isCancelled(r);
/** The optional refund fields written onto the cancelled record. */
function refundPatch(d, nowIso) {
	return d.decision === "refund" ? {
		is_refundable: true,
		refunded_at: nowIso,
		refund_mode: d.refund_mode ?? "Cash"
	} : {
		is_refundable: false,
		refunded_at: null,
		refund_mode: null
	};
}
/** Builds the decision from the pop-up's two radio groups. */
var toMoneyDecision = (choice, mode) => choice === "refund" ? {
	decision: "refund",
	refund_mode: mode
} : { decision: "keep" };
/**
* The one on-screen wording for money still owed: "Pending Rs 1,100". Plain
* ASCII so it is also safe in WhatsApp text and exports. (Printed statements
* keep their own "Remaining to be paid" line label.)
*/
var pendingLabel = (amount) => `Pending Rs ${Math.round(Math.max(0, amount)).toLocaleString("en-IN")}`;
var INDIC_DIGIT_RANGES = [[2406, 2415], [3046, 3055]];
function toAsciiDigits(s) {
	let out = "";
	for (const ch of s) {
		const cp = ch.codePointAt(0);
		const r = INDIC_DIGIT_RANGES.find(([a, b]) => cp >= a && cp <= b);
		out += r ? String(cp - r[0]) : ch;
	}
	return out;
}
function build(kind, digits) {
	let display = `+${digits}`;
	if (digits.startsWith("91") && digits.length === 12) display = `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
	return {
		kind,
		digits,
		e164: `+${digits}`,
		display
	};
}
/** Returns null when the value can't be a dialable number. */
function parsePhone(raw) {
	if (raw == null) return null;
	let s = toAsciiDigits(String(raw)).replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, "").replace(/\u00a0/g, " ").trim();
	if (!s) return null;
	s = s.replace(/\s*(?:ext\.?|x|#)\s*\d+\s*$/i, "");
	const hasPlus = s.startsWith("+");
	let d = s.replace(/\D/g, "");
	if (!d) return null;
	let international = hasPlus;
	if (!international && d.startsWith("00")) {
		d = d.slice(2);
		international = true;
	}
	if (international) {
		if (d.startsWith("91")) return indian(d.slice(2));
		if (d.length < 8 || d.length > 15) return null;
		return build("international", d);
	}
	if (d.length === 13 && d.startsWith("091")) return indian(d.slice(3));
	if (d.length === 12 && d.startsWith("91")) return indian(d.slice(2));
	if (d.length === 11 && d.startsWith("0")) return indian(d.slice(1));
	if (d.length === 10) return indian(d);
	return null;
}
/** `n` = national number WITHOUT the country code / trunk 0. */
function indian(n) {
	if (n.length !== 10) return null;
	if (/^[6-9]/.test(n)) return build("mobile", `91${n}`);
	if (/^[1-5]/.test(n)) return build("landline", `91${n}`);
	return null;
}
/** tel: URI, or null when the number is unusable. */
function telUrl(raw) {
	const p = parsePhone(raw);
	return p ? `tel:${p.e164}` : null;
}
/**
* WhatsApp number (digits + country code). Null for landlines and invalid
* numbers — WhatsApp accounts need a mobile.
*/
function whatsappNumber(raw) {
	const p = parsePhone(raw);
	if (!p || p.kind === "landline") return null;
	return p.digits;
}
function waMeUrl(raw, text) {
	const to = whatsappNumber(raw) ?? "";
	return text ? `https://wa.me/${to}?text=${encodeURIComponent(text)}` : `https://wa.me/${to}`;
}
/**
* The ONE rounding + formatting rule for every rupee in the app.
*
* Policy (agreed before the live trial):
* - Every payable / displayed amount is a WHOLE rupee. No paise anywhere.
* - Rounding happens once, at the point an amount becomes payable
*   (line total, discount, each tax line, grand total) — never twice on the
*   same money, so a bill's parts always add up to its total on screen.
* - Discounts are applied BEFORE tax: taxable = subtotal - discount.
*
* Anything that formats or totals money must use these helpers instead of
* `toFixed`, `Math.round(x*100)/100`, or its own `toLocaleString` call.
*/
/** Whole-rupee value, rounded half away from zero (so -0.5 -> -1, 0.5 -> 1). */
function rupees(n) {
	const v = Number(n) || 0;
	return v < 0 ? -Math.round(-v) : Math.round(v);
}
/**
* For free-text money fields (`type="text" inputMode="decimal"`): keeps only
* digits and a single decimal point. Used instead of `type="number"`, whose
* spinner, arrow keys and mouse wheel can silently change an amount that is
* merely focused.
*/
function cleanAmountInput(raw) {
	const cleaned = raw.replace(/[^0-9.]/g, "");
	const dot = cleaned.indexOf(".");
	if (dot === -1) return cleaned;
	return cleaned.slice(0, dot + 1) + cleaned.slice(dot + 1).replace(/\./g, "");
}
/** Parse an investment amount with at most two decimal places. Currency math
* is performed in integer paise internally; the persisted value remains a
* decimal rupee number so existing data shape stays compatible. */
function decimalRupees(raw) {
	const text = String(raw ?? "").trim();
	if (!/^\d+(?:\.\d{1,2})?$/.test(text)) throw new Error("Amount must be a positive number with at most 2 decimal places");
	const [whole, fraction = ""] = text.split(".");
	const paise = BigInt(whole ?? "0") * 100n + BigInt((fraction + "00").slice(0, 2));
	if (paise <= 0n) throw new Error("Amount must be greater than zero");
	if (paise > 10000000000000n) throw new Error("Amount is too large");
	return Number(paise) / 100;
}
/** Convert a finite two-decimal rupee value to integer paise without floating
* point arithmetic. Values outside the supported money grammar are rejected. */
function rupeePaise(value) {
	const text = String(value ?? "").trim();
	if (!/^\d+(?:\.\d{1,2})?$/.test(text)) throw new Error("Invalid rupee amount");
	const [whole, fraction = ""] = text.split(".");
	return BigInt(whole ?? "0") * 100n + BigInt((fraction + "00").slice(0, 2));
}
function moneyDecimal(n) {
	const paise = rupeePaise(n);
	const whole = paise / 100n;
	const minor = String(paise % 100n).padStart(2, "0");
	return `₹${whole.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}.${minor}`;
}
/** Display string: whole rupees, Indian digit grouping. */
function money(n) {
	const v = rupees(n);
	return (v < 0 ? "-₹" : "₹") + Math.abs(v).toLocaleString("en-IN");
}
/**
* Short chart-axis tick in Indian units: 1500 → "₹1.5k", 360000 → "₹3.6L",
* 25000000 → "₹2.5Cr". Raw "360000" ticks read as a different number system
* than every ₹ figure on the page (and wide ticks clip on a phone).
*/
function moneyAxis(n) {
	const v = Number(n);
	if (!Number.isFinite(v)) return "";
	const a = Math.abs(v);
	const sign = v < 0 ? "-" : "";
	const f = (x) => String(Math.round(x * 10) / 10);
	if (a >= 1e7) return `${sign}₹${f(a / 1e7)}Cr`;
	if (a >= 1e5) return `${sign}₹${f(a / 1e5)}L`;
	if (a >= 1e3) return `${sign}₹${f(a / 1e3)}k`;
	return `${sign}₹${f(a)}`;
}
/**
* How much of an expense's amount actually left the drawer as CASH — the
* whole amount for a plain Cash expense, `cash_part` (clamped to the
* total) for a UPI/Card expense with an optional cash part carved out of
* it. The rest (`amount - expenseCashPart(e)`) went out online.
*
* An expense with no `payment_mode` at all (every one recorded before this
* field existed) is read as Cash — the same assumption the cash-drawer
* reconciliation already made for every expense before this, so old rows
* keep counting exactly as they always did.
*/
function expenseCashPart(e) {
	const amount = Math.max(0, rupees(e.amount));
	if (e.payment_mode !== "UPI" && e.payment_mode !== "Card") return amount;
	return Math.min(amount, Math.max(0, rupees(e.cash_part ?? 0)));
}
/** Sum a list of amounts as whole rupees (each already rounded once). */
var sumRupees = (values) => values.reduce((s, v) => s + rupees(v), 0);
/**
* Round several real-valued shares of one total into whole rupees that add
* back to that total exactly — the many-bucket generalisation of
* `splitHalf()`. Rounding N independent fractional buckets with plain
* `rupees()` can drift a rupee or two from the true total purely from
* rounding noise (e.g. a booking's revenue sliced across the hours of the
* day it spans): each bucket looks right on its own, but 24 independent
* roundings don't have to sum to the same whole rupee as rounding the
* total once. The "largest remainder" method fixes that: floor every
* share, then hand out the leftover rupees one at a time to the buckets
* with the biggest fractional part, largest first — so every bucket stays
* within one rupee of its raw share AND the buckets sum to exactly
* `rupees(total)`.
*
* `total` is normally the sum of `shares` itself (pass it through
* `rupees()` first, or omit it to have this derive it) — pass a different
* total only when the shares deliberately don't cover the whole amount
* (e.g. some records couldn't be bucketed at all), in which case the
* buckets legitimately sum to less than the grand total, and that gap is
* real, not rounding noise.
*/
function allocateWhole(shares, total = shares.reduce((s, v) => s + v, 0)) {
	if (shares.length === 0) return [];
	const floors = shares.map((s) => Math.floor(s));
	const base = floors.reduce((s, v) => s + v, 0);
	const remainder = rupees(total) - base;
	const order = shares.map((s, i) => ({
		i,
		frac: s - floors[i]
	})).sort((a, b) => b.frac - a.frac);
	const out = [...floors];
	if (remainder > 0) for (let k = 0; k < remainder; k++) {
		const idx = order[k % order.length].i;
		out[idx] = (out[idx] ?? 0) + 1;
	}
	else if (remainder < 0) for (let k = 0; k < -remainder; k++) {
		const idx = order[order.length - 1 - k % order.length].i;
		out[idx] = (out[idx] ?? 0) - 1;
	}
	return out;
}
var DEFAULT_APP_SETTINGS = {
	gstEnabled: false,
	gstRate: 18,
	gstinEnabled: false,
	gstin: "",
	fssaiEnabled: false,
	fssaiNumber: "",
	customTaxes: [],
	billPrefix: "INV-",
	billStartNo: 1,
	whatsappOwner: "",
	backupReminder: "off",
	automaticBackup: false,
	lastBackupAt: null,
	lastBackupError: null,
	lastBackupErrorAt: null,
	monthlyReportEnabled: false,
	monthlyReportLastSentKey: null,
	summaryImageLogo: true,
	dailyOldCash: {},
	dailyCashAfterExpenses: {}
};
var KEY$2 = "ks:app-settings";
var EVENT$1 = "ks:app-settings";
var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
/** Keeps only well-formed "YYYY-MM-DD" -> non-negative whole rupee entries,
* newest DAILY_OLD_CASH_KEEP days. Anything else in storage is dropped. */
function savedOldCashMap(value) {
	if (!isRecord(value)) return {};
	const days = Object.keys(value).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k)).sort().slice(-120);
	const out = {};
	for (const k of days) {
		const n = Number(value[k]);
		if (Number.isFinite(n) && n >= 0) out[k] = Math.round(n);
	}
	return out;
}
/** Same as savedOldCashMap but ALLOWS negative rupees (cash after expenses can
* be below zero). A missing / non-object value (a settings file from before
* this key existed) loads as {}. */
function savedSignedRupeeMap(value) {
	if (!isRecord(value)) return {};
	const days = Object.keys(value).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k)).sort().slice(-120);
	const out = {};
	for (const k of days) {
		const raw = value[k];
		if (raw === null || raw === "" || typeof raw === "boolean") continue;
		const n = Number(raw);
		if (!Number.isFinite(n)) continue;
		out[k] = Math.round(n) || 0;
	}
	return out;
}
var savedString = (value, fallback) => typeof value === "string" ? value : fallback;
var savedBoolean = (value, fallback) => typeof value === "boolean" ? value : fallback;
var savedNumber = (value, fallback, min, max) => {
	const number = typeof value === "number" ? value : Number(value);
	return Number.isFinite(number) ? Math.max(min, Math.min(max, number)) : fallback;
};
/** Validates persisted data so an older or malformed value cannot break a Settings card. */
function normalizeAppSettings(value) {
	const saved = isRecord(value) ? value : {};
	const customTaxes = Array.isArray(saved["customTaxes"]) ? saved["customTaxes"].flatMap((tax) => {
		if (!isRecord(tax)) return [];
		return [{
			id: savedString(tax["id"], newCustomTaxId()),
			label: savedString(tax["label"], ""),
			rate: savedNumber(tax["rate"], 0, 0, 100),
			enabled: savedBoolean(tax["enabled"], false)
		}];
	}) : DEFAULT_APP_SETTINGS.customTaxes;
	const backupReminder = saved["backupReminder"] === "daily" || saved["backupReminder"] === "weekly" || saved["backupReminder"] === "off" ? saved["backupReminder"] : DEFAULT_APP_SETTINGS.backupReminder;
	return {
		gstEnabled: savedBoolean(saved["gstEnabled"], DEFAULT_APP_SETTINGS.gstEnabled),
		gstRate: savedNumber(saved["gstRate"], DEFAULT_APP_SETTINGS.gstRate, 0, 100),
		gstinEnabled: savedBoolean(saved["gstinEnabled"], DEFAULT_APP_SETTINGS.gstinEnabled),
		gstin: savedString(saved["gstin"], DEFAULT_APP_SETTINGS.gstin),
		fssaiEnabled: savedBoolean(saved["fssaiEnabled"], DEFAULT_APP_SETTINGS.fssaiEnabled),
		fssaiNumber: savedString(saved["fssaiNumber"], DEFAULT_APP_SETTINGS.fssaiNumber),
		customTaxes,
		billPrefix: savedString(saved["billPrefix"], DEFAULT_APP_SETTINGS.billPrefix).trim() || DEFAULT_APP_SETTINGS.billPrefix,
		billStartNo: Math.floor(savedNumber(saved["billStartNo"], DEFAULT_APP_SETTINGS.billStartNo, 1, 9999999)),
		whatsappOwner: savedString(saved["whatsappOwner"], DEFAULT_APP_SETTINGS.whatsappOwner),
		backupReminder,
		automaticBackup: savedBoolean(saved["automaticBackup"], DEFAULT_APP_SETTINGS.automaticBackup),
		lastBackupAt: typeof saved["lastBackupAt"] === "string" ? saved["lastBackupAt"] : null,
		lastBackupError: typeof saved["lastBackupError"] === "string" ? saved["lastBackupError"] : null,
		lastBackupErrorAt: typeof saved["lastBackupErrorAt"] === "string" ? saved["lastBackupErrorAt"] : null,
		monthlyReportEnabled: savedBoolean(saved["monthlyReportEnabled"], DEFAULT_APP_SETTINGS.monthlyReportEnabled),
		monthlyReportLastSentKey: typeof saved["monthlyReportLastSentKey"] === "string" ? saved["monthlyReportLastSentKey"] : null,
		summaryImageLogo: savedBoolean(saved["summaryImageLogo"], DEFAULT_APP_SETTINGS.summaryImageLogo),
		dailyOldCash: savedOldCashMap(saved["dailyOldCash"]),
		dailyCashAfterExpenses: savedSignedRupeeMap(saved["dailyCashAfterExpenses"])
	};
}
var cachedAppSettings = null;
function invalidateAppSettingsCache() {
	cachedAppSettings = null;
}
function readAppSettings() {
	if (typeof window === "undefined") return DEFAULT_APP_SETTINGS;
	if (cachedAppSettings) return cachedAppSettings;
	try {
		const raw = window.localStorage.getItem(KEY$2);
		cachedAppSettings = Object.freeze(raw ? normalizeAppSettings(JSON.parse(raw)) : DEFAULT_APP_SETTINGS);
	} catch {
		cachedAppSettings = DEFAULT_APP_SETTINGS;
	}
	return cachedAppSettings;
}
function writeAppSettings(value) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(KEY$2, JSON.stringify(value));
	invalidateAppSettingsCache();
	window.dispatchEvent(new CustomEvent(EVENT$1));
}
if (typeof window !== "undefined") {
	window.addEventListener(EVENT$1, invalidateAppSettingsCache);
	window.addEventListener("storage", (event) => {
		if (event.key === KEY$2) invalidateAppSettingsCache();
	});
}
function useAppSettings() {
	const [settings, setSettings] = (0, import_react.useState)(DEFAULT_APP_SETTINGS);
	(0, import_react.useEffect)(() => {
		const sync = () => setSettings(readAppSettings());
		sync();
		window.addEventListener(EVENT$1, sync);
		return () => window.removeEventListener(EVENT$1, sync);
	}, []);
	return {
		settings,
		save: writeAppSettings
	};
}
var formatInvoiceNo = (prefix, n) => `${prefix}${String(Math.max(1, Math.floor(n))).padStart(4, "0")}`;
/** True when the user has customised numbering away from the built-in INV- sequence. */
var hasCustomNumbering = (s) => s.billPrefix !== DEFAULT_APP_SETTINGS.billPrefix || s.billStartNo > 1;
/** Next invoice number for a custom prefix/start, given all existing invoice numbers. */
function nextCustomInvoiceNo(existing, s) {
	let max = s.billStartNo - 1;
	for (const no of existing) {
		if (!no.startsWith(s.billPrefix)) continue;
		const n = Number(no.slice(s.billPrefix.length).replace(/\D/g, ""));
		if (Number.isFinite(n) && n > max) max = n;
	}
	return formatInvoiceNo(s.billPrefix, max + 1);
}
/** Random-enough id for a new custom tax row — no backend, so this only
* needs to be unique within one device's settings. */
var newCustomTaxId = () => `tax_${Date.now()}_${Math.floor(Math.random() * 1e3)}`;
/** Every tax currently switched on — GST plus any enabled custom tax with a
* positive rate — normalised to one shape so the receipt can total and
* itemise them without caring which is which. */
function activeTaxes(s) {
	const list = [];
	if (s.gstEnabled && s.gstRate > 0) list.push({
		label: "GST",
		rate: s.gstRate,
		isGst: true
	});
	for (const t of s.customTaxes) if (t.enabled && t.rate > 0) list.push({
		label: t.label.trim() || "Tax",
		rate: t.rate,
		isGst: false
	});
	return list;
}
/**
* Adds each active tax on top of the bill's TAXABLE amount (subtotal minus
* discount — discounts always come before tax) — a tax that's off contributes
* nothing at all. Every tax line is rounded once to a whole rupee, and
* `taxAmount` is the sum of those printed lines, so the receipt's lines always
* add up to its grand total. GST keeps its conventional CGST/SGST split, each
* half rounded independently so CGST and SGST are always exactly equal.
*/
function taxBreakdown(taxableAmount, s) {
	const taxes = activeTaxes(s);
	const taxable = rupees(taxableAmount);
	const lines = [];
	let taxAmount = 0;
	for (const t of taxes) if (t.isGst) {
		const half = rupees(taxable * t.rate / 200);
		taxAmount += half * 2;
		lines.push({
			label: `CGST @${t.rate / 2}%`,
			value: half
		});
		lines.push({
			label: `SGST @${t.rate / 2}%`,
			value: half
		});
	} else {
		const amount = rupees(taxable * t.rate / 100);
		taxAmount += amount;
		lines.push({
			label: `${t.label} @${t.rate}%`,
			value: amount
		});
	}
	return {
		taxAmount,
		lines
	};
}
var REMINDER_MS = {
	daily: 864e5,
	weekly: 6048e5
};
var SHORT_MONTHS = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
function backupReminderDue(s) {
	if (s.backupReminder === "off") return false;
	const interval = REMINDER_MS[s.backupReminder];
	if (!s.lastBackupAt) return true;
	const last = Date.parse(s.lastBackupAt);
	return !Number.isFinite(last) || Date.now() - last > interval;
}
/**
* Human "Backed up …" text for the always-visible app-shell status strip
* (AppStatusStrip.tsx). Kept as a pure function of `lastBackupAt` and `now`
* so the thresholds are unit-testable without mocking the clock inside a
* component. Falls back to a plain date once it's been over a week, rather
* than an ever-growing "23 days ago".
*/
function backupAgeLabel(lastBackupAt, now = /* @__PURE__ */ new Date()) {
	if (!lastBackupAt) return "Never backed up";
	const last = Date.parse(lastBackupAt);
	if (!Number.isFinite(last)) return "Never backed up";
	const ms = now.getTime() - last;
	if (ms < 0) return "Backed up just now";
	const mins = Math.floor(ms / 6e4);
	if (mins < 1) return "Backed up just now";
	if (mins < 60) return `Backed up ${mins}m ago`;
	const hours = Math.floor(mins / 60);
	if (hours < 24) return `Backed up ${hours}h ago`;
	const days = Math.floor(hours / 24);
	if (days < 7) return `Backed up ${days}d ago`;
	const d = new Date(last);
	const month = SHORT_MONTHS[d.getMonth()];
	const year = d.getFullYear() === now.getFullYear() ? "" : ` ${d.getFullYear()}`;
	return `Backed up ${String(d.getDate()).padStart(2, "0")} ${month}${year}`;
}
/**
* "Monthly summary on the 1st" — there's no backend to run a real cron job
* against, so this runs on app open instead: once a new calendar month
* starts, the just-completed month becomes "due" and stays due (the
* dashboard keeps offering it) until `monthlyReportLastSentKey` is updated,
* which happens when the owner shares or dismisses the banner. Returns the
* month key to report on, or null when nothing is due.
*/
function monthlyReportDueKey(s, now = /* @__PURE__ */ new Date()) {
	if (!s.monthlyReportEnabled) return null;
	const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
	const targetKey = `${prevMonth.getFullYear()}-${String(prevMonth.getMonth() + 1).padStart(2, "0")}`;
	return s.monthlyReportLastSentKey === targetKey ? null : targetKey;
}
var TAB_BUSINESSES = ["Turf", "Snacks"];
/**
* Typed `ref_type` values. Every ledger row that came from a record in the app
* carries one of these, so `netTabAmountFor()` (see lib/dues.ts) can net a
* source's charges and payments exactly instead of guessing from notes.
*/
var TAB_REF_TURF_BOOKING = "turf_booking";
var TAB_REF_SNACK_SALE = "snack_sale";
var TAB_REF_BILL = "bill";
/** A source charge taken off the tab because a merged bill now owns it. */
var TAB_REF_MERGE_REVERSE = "merge_reverse";
/**
* Identity key for a tab. Phone (digits only) wins when present so a name typo
* still lands on the same tab; otherwise the lowercased name is used.
*/
function tabKey(name, phone) {
	const digits = String(phone ?? "").replace(/\D/g, "");
	if (digits.length >= 10) return `p:${digits.slice(-10)}`;
	return `n:${String(name ?? "").trim().toLowerCase()}`;
}
var tabBalanceOf = (entries) => rupees(entries.reduce((s, e) => s + (e.kind === "charge" ? rupees(e.amount) : -rupees(e.amount)), 0));
/** All tabs, newest activity first. */
function useCustomerTabs() {
	return useQuery({
		queryKey: ["customer_tabs"],
		queryFn: async () => sortBy(await db.customer_tabs.toArray(), "opened_at", "desc"),
		initialDataUpdatedAt: 0,
		initialData: []
	});
}
/** Every tab entry (the ledger is small — one row per due/payment). */
function useTabEntries() {
	return useQuery({
		queryKey: ["tab_entries"],
		queryFn: async () => sortBy(await db.tab_entries.toArray(), "created_at", "desc"),
		initialDataUpdatedAt: 0,
		initialData: []
	});
}
/** Balance + entries per customer_key, ready for search results and dialogs. */
function useTabSummaries() {
	const { data: tabs = [] } = useCustomerTabs();
	const { data: entries = [] } = useTabEntries();
	return (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const tab of tabs) map.set(tab.customer_key, {
			tab,
			entries: [],
			balance: 0,
			charged: 0,
			paid: 0
		});
		for (const e of entries) {
			let s = map.get(e.customer_key);
			if (!s) {
				s = {
					tab: null,
					entries: [],
					balance: 0,
					charged: 0,
					paid: 0
				};
				map.set(e.customer_key, s);
			}
			s.entries.push(e);
			if (e.kind === "charge") s.charged += rupees(e.amount);
			else s.paid += rupees(e.amount);
		}
		for (const s of map.values()) s.balance = Math.max(0, rupees(s.charged - s.paid));
		return map;
	}, [tabs, entries]);
}
/** Finds an open tab or opens a new one, returning its id. */
async function ensureTab(name, phone) {
	const key = tabKey(name, phone);
	const open = (await db.customer_tabs.where("customer_key").equals(key).toArray()).find((t) => t.status === "open");
	if (open) {
		if (open.customer_name !== name || phone && open.phone !== phone) await db.customer_tabs.update(open.id, {
			customer_name: name || open.customer_name,
			phone: phone ?? open.phone
		});
		return open.id;
	}
	const id = newId$1();
	const now = nowIso();
	await db.customer_tabs.add({
		id,
		customer_key: key,
		customer_name: name,
		phone: phone ?? null,
		status: "open",
		opened_at: now,
		closed_at: null,
		created_at: now
	});
	return id;
}
/**
* Builds one ledger row. Callers inside a Dexie transaction use this (via
* `writeTabEntries`) so a multi-entry write — e.g. a merge that reverses three
* source charges and adds one bill charge — either lands whole or not at all.
*/
async function buildTabEntry(input) {
	const name = input.name.trim();
	if (!name) throw new Error("Customer name is required for a tab");
	const amount = rupees(input.amount);
	if (amount <= 0) throw new Error("Amount must be more than 0");
	const phone = input.phone?.trim() || null;
	const tabId = await ensureTab(name, phone);
	return {
		id: newId$1(),
		tab_id: tabId,
		customer_key: tabKey(name, phone),
		kind: input.kind,
		business: input.business || "Turf",
		amount,
		note: input.note?.trim() || null,
		ref_type: input.ref_type ?? null,
		ref_id: input.ref_id ?? null,
		source_ref_type: input.source_ref_type ?? null,
		source_ref_id: input.source_ref_id ?? null,
		payment_mode: input.payment_mode ?? null,
		entry_date: input.entry_date || localDateStr(),
		created_at: nowIso()
	};
}
/**
* Writes several ledger rows as one unit. MUST be called from inside a
* `db.transaction("rw", db.customer_tabs, db.tab_entries, …)` block (merges do
* exactly that) so a failure can never leave a half-reversed tab.
*/
async function writeTabEntries(inputs) {
	const entries = [];
	for (const input of inputs) entries.push(await buildTabEntry(input));
	if (entries.length) await db.tab_entries.bulkAdd(entries);
	return entries;
}
/** Adds a due (charge) or a collection (payment) to the customer's tab. */
async function addTabEntry(input) {
	return db.transaction("rw", db.customer_tabs, db.tab_entries, async () => {
		const entry = await buildTabEntry(input);
		await db.tab_entries.add(entry);
		return entry;
	});
}
function useAddTabEntry() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: addTabEntry,
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["tab_entries"] });
			qc.invalidateQueries({ queryKey: ["customer_tabs"] });
		}
	});
}
/**
* Source-linked ledger rows are part of another record's money trail. They
* must not be manually deleted from the tab, or the source record can retain
* a balance while its corresponding tab charge disappears.
*/
async function assertTabEntryDeletable(id) {
	const entry = await db.tab_entries.get(id);
	if (!entry) throw new Error("Tab entry not found");
	if (entry.ref_type && entry.ref_id) throw new Error("This tab entry is linked to a source record and cannot be deleted here");
	if (entry.source_ref_type && entry.source_ref_id) throw new Error("This tab entry is part of a source record history and cannot be deleted here");
	return entry;
}
/** Removes a manually-entered ledger row; source-linked rows are immutable here. */
function useDeleteTabEntry() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			await db.transaction("rw", db.tab_entries, async () => {
				await assertTabEntryDeletable(id);
				await db.tab_entries.delete(id);
			});
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["tab_entries"] });
			qc.invalidateQueries({ queryKey: ["customer_tabs"] });
		}
	});
}
/** Settles the whole balance of a tab (in one or several modes) and closes it. */
async function settleAndCloseTab(input) {
	await db.transaction("rw", db.customer_tabs, db.tab_entries, async () => {
		const tab = await db.customer_tabs.get(input.tabId);
		if (!tab) throw new Error("Tab not found");
		const balance = tabBalanceOf(await db.tab_entries.where("tab_id").equals(tab.id).toArray());
		if (balance > 0) {
			const parts = (input.payments && input.payments.length > 0 ? input.payments.filter((p) => p.amount > 0) : [{
				amount: balance,
				mode: input.payment_mode ?? null
			}]).map((p) => ({
				...p,
				amount: rupees(p.amount)
			}));
			const paid = parts.reduce((s, p) => s + p.amount, 0);
			if (Math.abs(paid - balance) > .001) throw new Error(`Settling closes the tab, so the full ₹${balance} is needed`);
			for (const part of parts) await db.tab_entries.add({
				id: newId$1(),
				tab_id: tab.id,
				customer_key: tab.customer_key,
				kind: "payment",
				business: "Shared",
				amount: part.amount,
				note: input.note?.trim() || "Final settlement",
				ref_type: null,
				ref_id: null,
				payment_mode: part.mode,
				entry_date: localDateStr(),
				created_at: nowIso()
			});
		}
		await db.customer_tabs.update(tab.id, {
			status: "closed",
			closed_at: nowIso()
		});
	});
}
function useSettleAndCloseTab() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: settleAndCloseTab,
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["tab_entries"] });
			qc.invalidateQueries({ queryKey: ["customer_tabs"] });
		}
	});
}
/** Closes a tab that is already fully paid; refuses while money is owed. */
async function closeTab(tabId) {
	await db.transaction("rw", db.customer_tabs, db.tab_entries, async () => {
		const tab = await db.customer_tabs.get(tabId);
		if (!tab) throw new Error("Tab not found");
		if (tab.status === "closed") throw new Error("Tab is already closed");
		if (tabBalanceOf(await db.tab_entries.where("tab_id").equals(tabId).toArray()) > 0) throw new Error("Tab still has a balance — collect or settle it first");
		await db.customer_tabs.update(tabId, {
			status: "closed",
			closed_at: nowIso()
		});
	});
}
function useCloseTab() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: closeTab,
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["customer_tabs"] });
		}
	});
}
/** Re-opens a closed tab (customer starts a fresh running balance). */
function useReopenTab() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (tabId) => {
			await db.customer_tabs.update(tabId, {
				status: "open",
				closed_at: null
			});
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["customer_tabs"] })
	});
}
/** Atomically moves a turf booking balance onto the customer's tab.
* The tab charge and the booking settlement marker must commit together;
* otherwise a failed second write can leave the same rupee owed nowhere or
* in two places. */
function useMoveBookingToTab() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (input) => {
			let entry;
			await db.transaction("rw", db.turf_bookings, db.customer_tabs, db.tab_entries, async () => {
				const booking = await db.turf_bookings.get(input.bookingId);
				if (!booking) throw new Error("Booking not found");
				const due = rupees(input.amount);
				if (due <= 0) throw new Error("Booking has no balance to move");
				entry = await buildTabEntry({
					name: input.customerName,
					phone: input.phone ?? null,
					kind: "charge",
					business: "Turf",
					amount: due,
					note: `Turf booking ${input.bookingNo}`,
					ref_type: "turf_booking",
					ref_id: input.bookingId,
					entry_date: input.bookingDate
				});
				await db.tab_entries.add(entry);
				await db.turf_bookings.update(input.bookingId, {
					advance_paid: input.grossTotal,
					status: input.status ?? "Completed",
					notes: [booking.notes, `₹${rupees(due).toLocaleString("en-IN")} moved to tab`].filter(Boolean).join(" · ")
				});
			});
			return entry;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["turf_bookings"] });
			qc.invalidateQueries({ queryKey: ["tab_entries"] });
			qc.invalidateQueries({ queryKey: ["customer_tabs"] });
		}
	});
}
/** A parent row may still carry an operational mode such as "Pending" or
* "On tab". Those are not payment methods; when legacy data needs to be
* represented as a real/implied payment, the app's unknown-mode convention is
* to treat it as Cash. */
function normalizeReceivedPaymentMode(mode) {
	return mode === "UPI" || mode === "Card" ? mode : "Cash";
}
var PARENT_CONFIG = {
	bill: {
		table: "bills",
		amountField: "amount_paid",
		modeField: "payment_mode",
		dateField: "bill_date"
	},
	turf_booking: {
		table: "turf_bookings",
		amountField: "advance_paid",
		modeField: "payment_mode",
		dateField: "booking_date"
	},
	snack_sale: {
		table: "snack_sales",
		amountField: null,
		modeField: "payment_mode",
		dateField: "sale_date"
	}
};
/** Reads the parent row's already-collected amount/mode/date, for building
* the implied payment of a record that predates this table. Returns null
* for a parent type with no amount field (nothing collected to imply) or a
* missing row. */
function impliedFromParent(parentType, row) {
	const cfg = PARENT_CONFIG[parentType];
	if (!row || !cfg.amountField) return null;
	const amount = Number(row[cfg.amountField]);
	if (!Number.isFinite(amount) || amount <= 0) return null;
	return {
		amount,
		mode: normalizeReceivedPaymentMode(row[cfg.modeField]),
		date: String(row[cfg.dateField] ?? "")
	};
}
/**
* Every real payment row on file for one parent record, oldest first. Does
* NOT synthesize the implied payment for old data — use `paymentsForParent`
* for that; this is the low-level "what's actually stored" view, used by
* `recordPayment` to decide whether a backfill is needed.
*/
async function storedPayments(parentType, parentId) {
	return (await db.payments.where("parent_id").equals(parentId).toArray()).filter((r) => r.parent_type === parentType).sort((a, b) => a.created_at.localeCompare(b.created_at));
}
/** Cash vs online totals for a list of payments — the one place that
* decides which of THESE rows count as online, reusing the same
* Cash-vs-Online rule (`isOnlinePaymentMode`) already used for expenses and
* the drawer, so a payment split never disagrees with the rest of the app
* about what "online" means. */
function cashOnlineSplit(payments) {
	let cash = 0;
	let online = 0;
	for (const p of payments) if (isOnlinePaymentMode(p.mode)) online += p.amount;
	else cash += p.amount;
	return {
		cash,
		online
	};
}
/**
* Records one collection (one or more entries) against a bill, turf
* booking, or snack sale, in a single database transaction:
*
* 1. If this parent has no payment rows yet but already shows something
*    collected on its own record, that implied payment is saved first —
*    so the record's history reads correctly from here on, without a
*    separate migration step.
* 2. This call's entries are inserted.
* 3. The parent's `amount_paid`/`advance_paid` field (when it has one) is
*    set to the new sum of all its payment rows, so every existing
*    dues/receipt/profit calculation — which reads that field, not this
*    table — keeps seeing the right number.
*
* Throws if any entry's amount isn't a positive number; does not clamp
* against the parent's total/due, since that check has to know the
* parent's total, discount, and tax, which differ by parent type. Callers
* that need "don't let the collected amount exceed the due" enforce it
* before calling this (e.g. the shared split-payment control's own check).
*/
async function recordPayment(input) {
	const { parentType, parentId, entries } = input;
	const receivedAt = input.receivedAt ?? nowIso();
	const cfg = PARENT_CONFIG[parentType];
	if (entries.length === 0) throw new Error("recordPayment: at least one entry is required.");
	for (const e of entries) if (!Number.isFinite(e.amount) || e.amount <= 0) throw new Error(`recordPayment: entry amounts must be positive (got ${e.amount}).`);
	return db.transaction("rw", [db.payments, db[cfg.table]], async () => {
		const parent = await db[cfg.table].get(parentId);
		if (!parent) throw new Error(`Cannot record payment: ${parentType} ${parentId} not found.`);
		const existing = await storedPayments(parentType, parentId);
		const added = [];
		if (existing.length === 0) {
			const rawImplied = impliedFromParent(parentType, parent);
			const implied = rawImplied && input.impliedAmount !== void 0 ? {
				...rawImplied,
				amount: input.impliedAmount
			} : rawImplied;
			if (implied && implied.amount > 0) {
				const impliedRow = {
					id: newId$1(),
					parent_type: parentType,
					parent_id: parentId,
					amount: implied.amount,
					mode: implied.mode,
					received_at: implied.date || receivedAt,
					created_at: implied.date || receivedAt
				};
				await db.payments.add(impliedRow);
				added.push(impliedRow);
			}
		}
		const entryTimestamps = sequentialTimestamps(entries.length);
		for (let i = 0; i < entries.length; i++) {
			const entry = entries[i];
			const row = {
				id: newId$1(),
				parent_type: parentType,
				parent_id: parentId,
				amount: entry.amount,
				mode: entry.mode,
				received_at: receivedAt,
				created_at: entryTimestamps[i]
			};
			await db.payments.add(row);
			added.push(row);
		}
		const all = [...existing, ...added].sort((a, b) => a.created_at.localeCompare(b.created_at));
		const total = all.reduce((s, p) => s + p.amount, 0);
		const grossOf = (taxable, tax) => {
			const base = rupees(Number(taxable));
			return typeof tax === "number" ? rupees(base + tax) : rupees(base + taxBreakdown(base, readAppSettings()).taxAmount);
		};
		const gross = parentType === "bill" ? grossOf(parent.total, parent.tax_amount) : parentType === "turf_booking" ? grossOf(parent.total_amount, parent.tax_amount) : grossOf(parent.total, parent.tax_amount);
		if (total > gross + .001) throw new Error(`Payment would exceed the ${parentType.replace("_", " ")} total of ₹${rupees(gross)}`);
		const patch = typeof input.parentPatch === "function" ? input.parentPatch(total) : input.parentPatch ?? {};
		if (cfg.amountField || Object.keys(patch).length > 0) await db[cfg.table].update(parentId, {
			...cfg.amountField ? { [cfg.amountField]: total } : {},
			...patch
		});
		return {
			added,
			all,
			total
		};
	});
}
/**
* Bulk, DB-free counterpart to `paymentsForParent`: expands every bill/
* turf-booking/snack-sale in `sources` into one entry per real payment row
* on file for it, or — for a parent with no real rows yet — one synthetic
* entry built from its own collected amount/mode/date, exactly like
* `paymentsForParent`'s implied fallback. `paymentsForParent` does one
* DB round trip per parent, which is fine for a single record but not for
* the thousands analytics.ts (paymentSplit, the cash drawer, reports) has
* to fold over at once — this takes the already-loaded arrays instead.
*
* A record with nothing collected (`collected <= 0`) contributes no
* entries, same as `paymentsForParent` returning `[]` for it.
*/
function effectivePaymentEntries(sources, payments) {
	const byParent = /* @__PURE__ */ new Map();
	for (const p of payments) {
		const key = `${p.parent_type}:${p.parent_id}`;
		const list = byParent.get(key);
		if (list) list.push(p);
		else byParent.set(key, [p]);
	}
	const entries = [];
	for (const parentType of Object.keys(sources)) for (const rec of sources[parentType] ?? []) {
		if (!(rec.collected > 0)) continue;
		const real = byParent.get(`${parentType}:${rec.id}`);
		if (real && real.length > 0) {
			const rowsTotal = real.reduce((s, r) => s + r.amount, 0);
			const diff = rupees(rec.collected - rowsTotal);
			const kept = real.map((row) => ({
				row,
				amount: row.amount
			}));
			if (diff < 0) {
				let excess = -diff;
				const newestFirst = [...kept].sort((a, b) => b.row.received_at.localeCompare(a.row.received_at));
				for (const k of newestFirst) {
					if (excess <= 0) break;
					const cut = Math.min(k.amount, excess);
					k.amount -= cut;
					excess -= cut;
				}
			}
			for (const { row, amount } of kept) {
				if (amount <= 0) continue;
				entries.push({
					parent_type: parentType,
					parent_id: rec.id,
					amount,
					mode: normalizeReceivedPaymentMode(row.mode),
					received_at: row.received_at
				});
			}
			if (diff > 0) entries.push({
				parent_type: parentType,
				parent_id: rec.id,
				amount: diff,
				mode: normalizeReceivedPaymentMode(rec.mode),
				received_at: rec.date
			});
		} else entries.push({
			parent_type: parentType,
			parent_id: rec.id,
			amount: rec.collected,
			mode: normalizeReceivedPaymentMode(rec.mode),
			received_at: rec.date
		});
	}
	return entries;
}
/** The mode a parent record's own single `payment_mode` field should show
* after a collection: the mode that carried the most money (first one wins a
* tie). Receipts and the legacy readers that only know one mode keep working;
* the exact split lives in the payment rows. */
function primaryMode(entries) {
	let best = entries[0];
	for (const e of entries) if (best && e.amount > best.amount) best = e;
	return best?.mode ?? "Cash";
}
/** Deletes every payment row for the given parents WITHOUT touching the
* parents themselves — for flows that delete or void the parent row. Call it
* inside the transaction that already includes `db.payments`. */
async function removePaymentsForParents(parentType, parentIds) {
	if (parentIds.length === 0) return 0;
	const ids = new Set(parentIds);
	const rows = await db.payments.filter((r) => r.parent_type === parentType && ids.has(r.parent_id)).toArray();
	if (rows.length > 0) await db.payments.bulkDelete(rows.map((r) => r.id));
	return rows.length;
}
/**
* Writes the payment rows for money taken WHEN a record is created (a booking
* advance, a snack sale paid on the spot). The parent already carries the
* paid amount, so unlike `recordPayment` this touches only the rows; it does
* nothing if the record already has some. `receivedAt` defaults to now, i.e.
* the day the money really arrived — not the booking's play date.
*/
async function recordInitialPayments(parentType, parentId, entries, receivedAt = nowIso()) {
	const positive = entries.filter((e) => Number.isFinite(e.amount) && e.amount > 0);
	if (positive.length === 0) return [];
	const cfg = PARENT_CONFIG[parentType];
	return db.transaction("rw", db.payments, db[cfg.table], async () => {
		if (!await db[cfg.table].get(parentId)) throw new Error(`Cannot record initial payment: ${parentType} ${parentId} not found.`);
		if ((await storedPayments(parentType, parentId)).length > 0) return [];
		const timestamps = sequentialTimestamps(positive.length);
		const rows = positive.map((e, i) => ({
			id: newId$1(),
			parent_type: parentType,
			parent_id: parentId,
			amount: e.amount,
			mode: e.mode,
			received_at: receivedAt,
			created_at: timestamps[i]
		}));
		await db.payments.bulkAdd(rows);
		return rows;
	});
}
/**
* Wholesale-replaces the payment rows for one parent — for correcting the
* MODE of money already collected (not new money: the parent's own amount
* field doesn't change), e.g. fixing a snack sale rung up as Cash that was
* actually paid half in UPI. Deletes every existing row for that parent and
* inserts `entries` fresh, keeping `receivedAt` (normally the sale's own
* date, not today, since this corrects the ORIGINAL event rather than
* recording a new one) so day-based reports don't shift the money to a
* different day than it actually happened. Unlike `recordPayment`, never
* touches the parent row itself — a caller that also needs a mode-summary
* field updated does that with its own separate write.
*/
async function replacePaymentsForParent(parentType, parentId, entries, receivedAt) {
	const positive = entries.filter((e) => Number.isFinite(e.amount) && e.amount > 0);
	return db.transaction("rw", db.payments, async () => {
		await removePaymentsForParents(parentType, [parentId]);
		if (positive.length === 0) return [];
		const timestamps = sequentialTimestamps(positive.length);
		const rows = positive.map((e, i) => ({
			id: newId$1(),
			parent_type: parentType,
			parent_id: parentId,
			amount: e.amount,
			mode: e.mode,
			received_at: receivedAt,
			created_at: timestamps[i]
		}));
		await db.payments.bulkAdd(rows);
		return rows;
	});
}
/**
* "Cash ₹700 + UPI ₹300" for a record paid in more than one mode, or null when
* it was paid in one mode (or not at all) so the caller keeps showing the plain
* mode. Used on receipts.
*/
function describePaymentSplit(rows) {
	const byMode = /* @__PURE__ */ new Map();
	for (const r of rows) {
		if (!(r.amount > 0)) continue;
		const mode = r.mode || "Cash";
		byMode.set(mode, (byMode.get(mode) ?? 0) + r.amount);
	}
	if (byMode.size < 2) return null;
	return [...byMode].map(([mode, amount]) => `${mode} ${money(amount)}`).join(" + ");
}
var receiptIndex = /* @__PURE__ */ new Map();
function setReceiptPayments(rows) {
	const next = /* @__PURE__ */ new Map();
	for (const r of rows) {
		const key = `${r.parent_type}:${r.parent_id}`;
		const list = next.get(key);
		if (list) list.push(r);
		else next.set(key, [r]);
	}
	receiptIndex = next;
}
/** The payment rows on file for one record (empty when none), from the same
* in-memory index receipts use. Display only. */
function receiptPaymentRows(parentType, parentId) {
	return receiptIndex.get(`${parentType}:${parentId}`) ?? [];
}
/** The "Mode" a receipt should print: the split when the record was paid in
* several modes, otherwise the record's own mode. */
function receiptModeLabel(parentType, parentId, fallback) {
	const rows = receiptIndex.get(`${parentType}:${parentId}`);
	return rows && describePaymentSplit(rows) || fallback;
}
var ADVANCE_BATCH_MS = 1e3;
/**
* The FIRST collection on a record (everything stamped within a second of the
* earliest row, so each part of a Cash + UPI split is included). This is the
* advance; later rows are balance payments. Pure and display-only.
*/
function firstBatchRows(rows) {
	const sorted = rows.filter((r) => Number(r.amount) > 0).slice().sort((a, b) => a.created_at.localeCompare(b.created_at));
	const first = sorted[0];
	if (!first) return [];
	const t0 = Date.parse(first.created_at);
	return sorted.filter((r) => !Number.isFinite(t0) || Math.abs(Date.parse(r.created_at) - t0) <= ADVANCE_BATCH_MS);
}
/** Sum of the first collection, or `fallback` when there are no rows. */
function advanceOfRows(rows, fallback) {
	const sum = firstBatchRows(rows).reduce((n, r) => n + Number(r.amount), 0);
	return sum > 0 ? Math.round(sum * 100) / 100 : fallback;
}
/**
* The advance a receipt's "Advance paid" line should print: the money the
* customer actually handed over up front (the first receipt, including each
* part of a split such as Cash + UPI), NOT the running total collected so far.
* A balance settled later is stored as its own later payment row, so it is left
* out here and the line no longer turns into the remaining amount once the
* record is marked paid.
*
* DISPLAY ONLY — nothing reads this for a calculation. `fallback` (the
* caller's existing figure) is returned when no payment rows are on file, so
* older records print exactly what they did before.
*/
function receiptAdvanceAmount(parentType, parentId, fallback) {
	return advanceOfRows(receiptIndex.get(`${parentType}:${parentId}`) ?? [], fallback);
}
/**
* Court text for bills, messages and exports, using the venue settings cached
* on this device. The rules themselves live in courts.ts.
*/
var venue = () => readCache("slot_durations", {});
var savedCourtText = (b) => bookingCourtText(b, venue());
/** `{ Courts: … }` for a spreadsheet row; nothing on a one-court venue. */
var courtColumns = (b) => (venue().total_courts ?? 1) > 1 ? { Courts: savedCourtText(b) } : {};
function modeBreakdown(rows) {
	const byMode = /* @__PURE__ */ new Map();
	for (const r of rows) {
		const amount = Number(r.amount) || 0;
		if (!(amount > 0)) continue;
		const mode = r.mode || "Cash";
		byMode.set(mode, (byMode.get(mode) ?? 0) + amount);
	}
	const modes = [...byMode].map(([mode, amount]) => ({
		mode,
		amount
	})).sort((a, b) => Number(b.mode === "Cash") - Number(a.mode === "Cash"));
	const { cash, online } = cashOnlineSplit(modes);
	const detail = modes.map((m) => `${m.mode} ${money(m.amount)}`).join(" + ");
	const onlineModes = modes.filter((m) => cashOnlineSplit([m]).online > 0).map((m) => m.mode).join(" + ");
	return {
		total: cash + online,
		cash,
		online,
		modes,
		onlineModes,
		split: modes.length > 1 ? detail : null,
		detail
	};
}
/** Same grouping from already-aggregated per-mode amounts. */
var modeBreakdownOf = (modes) => modeBreakdown(modes ?? []);
/**
* Receipt / summary lines: "Cash received", "Online received (UPI)" and, when
* more than one mode was used, "Split payment". Empty when nothing was
* received. `fmt` lets receipts use their own currency formatter.
*/
function modeLines(b, fmt = money) {
	if (!(b.total > 0)) return [];
	return [
		...b.cash > 0 ? [{
			label: "Cash received",
			value: fmt(b.cash)
		}] : [],
		...b.online > 0 ? [{
			label: `Online received (${b.onlineModes || "Online"})`,
			value: fmt(b.online)
		}] : [],
		...b.split ? [{
			label: "Split payment",
			value: b.split
		}] : []
	];
}
/**
* Merging turf bookings + snack sales into ONE bill, and putting everything
* back when that bill is un-merged or deleted.
*
* The whole merge is a single Dexie transaction: the bill row, the
* merged_into_bill_id flags and every ledger write land together or not at
* all, so a failure can never leave a half-reversed tab.
*
* Money rules (see lib/dues.ts for the read side):
* - Each source's *net remaining* tab charge is reversed against the exact
*   amount that source put on the tab (never capped at the live tab balance),
*   tagged `merge_reverse` + the source ref so it can be put back exactly.
* - When "on tab" is ticked the merged bill posts ONE charge for the whole
*   outstanding amount. Net effect on the tab is `outstanding - alreadyOnTab`,
*   but as two traceable rows instead of one silently netted figure.
* - The bill's `amount_paid` is what was actually COLLECTED on the sources —
*   an "On tab" bill is not revenue received.
*/
var num$1 = (v) => Number(v) || 0;
/** Merged bills are whole rupees like every other amount (lib/money.ts). */
var round2$1 = rupees;
/**
* The customer a merged bill is issued to. What the owner typed wins; any
* blank part is taken from the FIRST picked record that has a name or phone
* (both from the same record, so a name is never paired with another
* customer's number); no name anywhere falls back to "Walk-in customer".
* Pure, shared by the dialog and mergeIntoBill.
*/
function resolveMergeCustomer(typed, picked) {
	const first = picked.find((p) => p.name?.trim() || p.phone?.trim());
	return {
		name: typed.name?.trim() || first?.name?.trim() || "Walk-in customer",
		phone: typed.phone?.trim() || first?.phone?.trim() || null
	};
}
/** True for a record that carries no customer identity at all. */
var isNamelessCandidate = (c) => !c.name?.trim() && !(c.phone ?? "").replace(/\D/g, "");
/** Customer identity of a candidate: phone first, then name (lib/tabs.ts). */
var mergeCandidateKey = (c) => tabKey(c.name ?? "", c.phone ?? null);
/**
* Distinct customers among the picked records, in pick order. More than one
* means the owner mixed two customers onto one bill (the dialog warns).
*/
function distinctMergeCustomers(picked) {
	const seen = /* @__PURE__ */ new Map();
	for (const c of picked) {
		if (isNamelessCandidate(c)) continue;
		const key = mergeCandidateKey(c);
		if (!seen.has(key)) seen.set(key, c.name?.trim() || "Walk-in customer");
	}
	return [...seen].map(([key, name]) => ({
		key,
		name
	}));
}
/**
* Filter THEN order candidates: the anchor customer's records first (most
* recent first is kept from the input order), everyone else after. With no
* anchor the list is returned untouched. Filtering before sorting keeps the
* cost proportional to the visible customer, not the whole year.
*/
function orderCandidates(rows, anchorKey, onlyAnchor) {
	if (!anchorKey) return [...rows];
	const isMine = (r) => isNamelessCandidate(r) || mergeCandidateKey(r) === anchorKey;
	const mine = rows.filter(isMine);
	if (onlyAnchor) return mine;
	const others = rows.filter((r) => !isMine(r));
	return [...mine, ...others];
}
/**
* Real cash collected on a booking — NOT just `advance_paid` at face value.
*
* "Put balance on tab" (TurfTab.tsx) zeroes out a booking's own due by
* setting `advance_paid` to the FULL `total_amount`, even though only part of
* that was ever collected in cash — the rest is a charge sitting on the
* customer's tab. Reading `advance_paid` alone here would count that tab
* charge as cash TWICE: once as "collected" and again as "already on tab",
* making `outstanding` (and therefore the merged bill's status/amount_paid)
* understate — or even zero out — a real due. Subtracting `onTab` undoes
* exactly that inflation and leaves the genuine cash figure, whether it came
* from the original advance or from later tab payments.
*/
var bookingCollected = (b, onTab) => Math.max(0, num$1(b.advance_paid) - onTab);
var saleCollected = (s) => s.payment_mode === "On tab" ? 0 : snackSaleGrossTotal(s);
/** Shared money math, used by both the dialog preview and the merge itself. */
function mergeMath(total, sources) {
	const collectedRaw = sources.reduce((s, x) => s + x.collected, 0);
	const collected = round2$1(Math.min(total, collectedRaw));
	const alreadyOnTab = round2$1(sources.reduce((s, x) => s + x.onTab, 0));
	const outstanding = round2$1(Math.max(0, total - collected));
	return {
		total: round2$1(total),
		collected,
		alreadyOnTab,
		outstanding,
		tabDelta: round2$1(outstanding - alreadyOnTab),
		received: modeBreakdown([]),
		turfAdvance: 0,
		turfBalance: 0,
		turfAdvanceSplit: "",
		turfBalanceSplit: ""
	};
}
/**
* The payment entries a merged bill inherits from its sources (real rows with
* their own modes/dates, or one implied entry for a source with no rows).
* ONE function shared by the dialog preview and mergeIntoBill.
*/
function carriedPaymentEntries(bookings, sales, sourceRows) {
	return effectivePaymentEntries({
		turf_booking: bookings.map((b) => ({
			id: b.id,
			collected: b.collected,
			mode: b.mode,
			date: b.date
		})),
		snack_sale: sales.map((x) => ({
			id: x.id,
			collected: x.collected,
			mode: x.mode,
			date: x.date
		}))
	}, sourceRows);
}
/**
* How the turf bookings' collected money splits into the ADVANCE (each
* booking's first collection) and the BALANCE paid after it, with the Cash /
* UPI split of each. Display only. Null when no booking has payment rows to
* tell the stages apart (the whole amount then prints as before).
*/
function turfAdvanceBalance(bookings, sourceRows) {
	const firstE = [];
	const restE = [];
	let any = false;
	for (const b of bookings) {
		if (!(b.collected > 0)) continue;
		const rows = sourceRows.filter((r) => r.parent_type === "turf_booking" && r.parent_id === b.id);
		const firstRows = firstBatchRows(rows);
		if (firstRows.length === 0) {
			firstE.push(...effectivePaymentEntries({ turf_booking: [{
				id: b.id,
				collected: b.collected,
				mode: b.mode,
				date: b.date
			}] }, []));
			continue;
		}
		any = true;
		const firstSum = Math.min(b.collected, firstRows.reduce((n, r) => n + Number(r.amount), 0));
		let left = firstSum;
		for (const r of firstRows) {
			const take = Math.min(left, Number(r.amount));
			if (take > 0) firstE.push({
				parent_type: "turf_booking",
				parent_id: b.id,
				amount: take,
				mode: normalizeReceivedPaymentMode(r.mode),
				received_at: r.received_at
			});
			left -= take;
		}
		const ids = new Set(firstRows.map((r) => r.id));
		const laterTotal = rupees(b.collected - firstSum);
		if (laterTotal > 0) restE.push(...effectivePaymentEntries({ turf_booking: [{
			id: b.id,
			collected: laterTotal,
			mode: b.mode,
			date: b.date
		}] }, rows.filter((r) => !ids.has(r.id))));
	}
	if (!any) return null;
	return {
		first: rupees(firstE.reduce((n, e) => n + e.amount, 0)),
		balance: rupees(restE.reduce((n, e) => n + e.amount, 0)),
		firstModes: modeBreakdown(firstE).modes,
		balanceModes: modeBreakdown(restE).modes,
		firstEntries: firstE,
		balanceEntries: restE
	};
}
var modeParts = (entries, parent) => modeBreakdown(entries.filter((e) => e.parent_id === parent)).modes;
/**
* A merged bill's tax, computed exactly the way a normal bill's is: on the
* post-discount taxable amount, one rounding per tax line, CGST/SGST split
* equally. Merge math (outstanding, tab charge) runs on `gross` so the amount
* posted to the customer's tab is the same tax-inclusive figure the printed
* invoice shows as Balance due — never the bare pre-tax total.
*/
function mergeTax(total, s = readAppSettings()) {
	const taxable = round2$1(total);
	const { taxAmount, lines } = taxBreakdown(taxable, s);
	return {
		taxable,
		taxAmount,
		taxLines: lines,
		gross: taxable + taxAmount
	};
}
/** Preview figures for the merge dialog (no writes). */
function previewMerge(args) {
	const base = mergeMath(mergeTax(args.total, args.settings ?? readAppSettings()).gross, [...args.bookings.map((b) => {
		const onTab = netTabAmountFor(args.tabEntries, TAB_REF_TURF_BOOKING, b.id);
		return {
			collected: bookingCollected(b, onTab),
			onTab
		};
	}), ...args.sales.map((s) => ({
		collected: saleCollected(s),
		onTab: netTabAmountFor(args.tabEntries, TAB_REF_SNACK_SALE, s.id)
	}))]);
	const collectedOf = (id, kind) => {
		if (kind === "b") return bookingCollected(args.bookings.find((x) => x.id === id), netTabAmountFor(args.tabEntries, TAB_REF_TURF_BOOKING, id));
		return saleCollected(args.sales.find((x) => x.id === id));
	};
	const entries = carriedPaymentEntries(args.bookings.map((b) => ({
		id: b.id,
		mode: b.payment_mode ?? null,
		date: b.booking_date ?? "",
		collected: collectedOf(b.id, "b")
	})), args.sales.map((s) => ({
		id: s.id,
		mode: s.payment_mode,
		date: s.sale_date ?? "",
		collected: collectedOf(s.id, "s")
	})), args.payments ?? []);
	const stages = turfAdvanceBalance(args.bookings.map((b) => ({
		id: b.id,
		mode: b.payment_mode ?? null,
		date: b.booking_date ?? "",
		collected: collectedOf(b.id, "b")
	})), (args.payments ?? []).filter((p) => p.parent_type === "turf_booking"));
	return {
		...base,
		received: modeBreakdown(entries),
		turfAdvance: stages?.first ?? 0,
		turfBalance: stages?.balance ?? 0,
		turfAdvanceSplit: stages ? modeBreakdown(stages.firstEntries).detail : "",
		turfBalanceSplit: stages ? modeBreakdown(stages.balanceEntries).detail : ""
	};
}
/**
* Builds the merged bill's line items plus subtotal/discount/total from the
* picked turf bookings + snack bills. Shared by the dialog's live preview and
* the actual save, so the number shown before merging can never disagree with
* what gets written.
*
* `turf_amount` is every booking's pre-discount gross under the current
* schema. A row restored from a backup taken before that field existed has it
* as 0/undefined; `storedTurfAmount()` rebuilds exactly that case as
* `hours × rate_per_hour × courts`, the ONE legacy rule shared with
* receipts, exports, booking tax/dues and analytics (see
* docs/calculation-rules.md §5b). Falling back to `total_amount` would be
* wrong here, since total_amount is already NET of the booking's discount
* and the discount gets pulled back in again below.
*/
function buildMergedItems(bookings, sales) {
	const items = [];
	for (const b of bookings) {
		const turfGross = storedTurfAmount(b);
		const hours = Math.max(1, Number(b.hours) || 1);
		const courts = Math.max(1, Math.round(Number(b.courts) || 1));
		const qty = hours * courts;
		const courtText = savedCourtText(b);
		const rate = qty > 0 ? round2$1(turfGross / qty) : turfGross;
		items.push({
			item: `Turf · ${b.slot_name} (${b.booking_no}) · ${courts} court${courts === 1 ? "" : "s"}${courtText ? ` (${courtText})` : ""}`,
			qty,
			rate,
			total: round2$1(qty * rate),
			unit: "hr"
		});
	}
	for (const sale of sales) for (const it of sale.items) items.push({
		item: it.item_name,
		qty: it.qty,
		rate: it.unit_price,
		total: it.amount,
		unit: "pcs"
	});
	const subtotal = round2$1(items.reduce((s, i) => s + i.total, 0));
	const discount = round2$1(bookings.reduce((s, b) => s + (Number(b.discount) || 0), 0));
	return {
		items,
		subtotal,
		discount,
		total: round2$1(Math.max(0, subtotal - discount))
	};
}
async function issueInvoiceNo() {
	const appSettings = readAppSettings();
	if (hasCustomNumbering(appSettings)) return nextCustomInvoiceNo(await db.bills.orderBy("invoice_no").keys(), appSettings);
	return nextInvoiceNo();
}
/**
* Creates the merged bill and re-points every source due at it, in one
* transaction. Refuses to merge a record that is already on another bill.
*/
async function mergeIntoBill(input) {
	if (input.bookingIds.length + input.saleIds.length === 0) throw new Error("Select at least one turf booking or snack bill");
	return db.transaction("rw", [
		db.bills,
		db.counters,
		db.turf_bookings,
		db.snack_sales,
		db.customer_tabs,
		db.tab_entries,
		db.payments
	], async () => {
		const bookings = [];
		for (const id of input.bookingIds) {
			const row = await db.turf_bookings.get(id);
			if (!row) throw new Error("A selected booking no longer exists");
			if (row.merged_into_bill_id) throw new Error(`Booking ${row.booking_no} is already on another bill`);
			bookings.push(row);
		}
		const sales = [];
		for (const id of input.saleIds) {
			const row = await db.snack_sales.get(id);
			if (!row) throw new Error("A selected snack bill no longer exists");
			if (row.merged_into_bill_id) throw new Error(`Snack bill ${row.bill_no} is already on another bill`);
			sales.push(row);
		}
		const { name, phone } = resolveMergeCustomer(input, [...bookings.map((b) => ({
			name: b.customer_name,
			phone: b.phone
		})), ...sales.map((s) => ({
			name: s.customer_name,
			phone: null
		}))]);
		const putOnTab = input.dueMode ? false : Boolean(input.putOnTab);
		const ledger = await db.tab_entries.where("ref_id").anyOf([...bookings.map((b) => b.id), ...sales.map((s) => s.id)]).toArray();
		const sources = [...bookings.map((b) => {
			const onTab = netTabAmountFor(ledger, TAB_REF_TURF_BOOKING, b.id);
			return {
				kind: TAB_REF_TURF_BOOKING,
				id: b.id,
				label: b.booking_no,
				collected: bookingCollected(b, onTab),
				onTab
			};
		}), ...sales.map((s) => ({
			kind: TAB_REF_SNACK_SALE,
			id: s.id,
			label: s.bill_no,
			collected: saleCollected(s),
			onTab: netTabAmountFor(ledger, TAB_REF_SNACK_SALE, s.id)
		}))];
		const tax = mergeTax(input.total);
		const math = mergeMath(tax.gross, sources);
		const billId = newId$1();
		const collectedBy = new Map(sources.map((x) => [x.id, x.collected]));
		const bookingIdSet = new Set(bookings.map((b) => b.id));
		const saleIdSet = new Set(sales.map((x) => x.id));
		const sourceRows = await db.payments.filter((r) => r.parent_type === "turf_booking" && bookingIdSet.has(r.parent_id) || r.parent_type === "snack_sale" && saleIdSet.has(r.parent_id)).toArray();
		const carried = carriedPaymentEntries(bookings.map((b) => ({
			id: b.id,
			collected: collectedBy.get(b.id) ?? 0,
			mode: b.payment_mode,
			date: b.booking_date
		})), sales.map((x) => ({
			id: x.id,
			collected: collectedBy.get(x.id) ?? 0,
			mode: x.payment_mode,
			date: x.sale_date
		})), sourceRows);
		const turfModes = modeBreakdown(carried.filter((e) => bookingIdSet.has(e.parent_id))).modes;
		const turfStages = turfAdvanceBalance(bookings.map((b) => ({
			id: b.id,
			collected: collectedBy.get(b.id) ?? 0,
			mode: b.payment_mode,
			date: b.booking_date
		})), sourceRows);
		const status = math.collected >= math.total && math.total > 0 ? "paid" : math.collected > 0 ? "partial" : "unpaid";
		const snackItemCount = sales.reduce((n, x) => n + x.items.length, 0);
		const merged_breakdown = input.items.length === bookings.length + snackItemCount ? {
			v: 1,
			turf_items: bookings.length,
			turf_advance: round2$1(sources.filter((x) => x.kind === TAB_REF_TURF_BOOKING).reduce((n, x) => n + x.collected, 0)),
			...turfModes.length > 0 ? { turf_modes: turfModes } : {},
			...turfStages ? {
				turf_first: turfStages.first,
				turf_first_modes: turfStages.firstModes,
				...turfStages.balanceModes.length > 0 ? { turf_balance_modes: turfStages.balanceModes } : {}
			} : {},
			snacks: sales.map((x) => ({
				bill_no: x.bill_no,
				items: x.items.length,
				amount: round2$1(x.items.reduce((n, it) => n + (Number(it.amount) || 0), 0)),
				paid: round2$1(saleCollected(x)),
				...modeParts(carried, x.id).length > 0 ? { modes: modeParts(carried, x.id) } : {}
			}))
		} : null;
		const row = {
			id: billId,
			invoice_no: await issueInvoiceNo(),
			customer_name: name,
			customer_phone: phone,
			items: input.items,
			subtotal: round2$1(input.subtotal),
			discount: round2$1(input.discount),
			total: tax.taxable,
			tax_amount: tax.taxAmount,
			tax_lines: tax.taxLines,
			amount_paid: math.collected,
			status,
			payment_mode: putOnTab ? TAB_PAYMENT_MODE : null,
			merged_breakdown,
			bill_date: nowIso(),
			created_at: nowIso()
		};
		await db.bills.add(row);
		if (carried.length > 0) await db.payments.bulkAdd(carried.map((e) => ({
			id: newId$1(),
			parent_type: "bill",
			parent_id: billId,
			amount: e.amount,
			mode: e.mode,
			received_at: e.received_at,
			created_at: nowIso()
		})));
		const bill = {
			...row,
			items: input.items,
			status: row.status
		};
		const writes = sources.filter((s) => s.onTab > 0).map((s) => ({
			name,
			phone,
			kind: "payment",
			business: "Shared",
			amount: s.onTab,
			note: `Moved to bill ${row.invoice_no} (${s.label})`,
			ref_type: TAB_REF_MERGE_REVERSE,
			ref_id: billId,
			source_ref_type: s.kind,
			source_ref_id: s.id
		}));
		if (putOnTab && math.outstanding > 0) writes.push({
			name,
			phone,
			kind: "charge",
			business: "Shared",
			amount: math.outstanding,
			note: `Merged bill ${row.invoice_no}`,
			ref_type: TAB_REF_BILL,
			ref_id: billId
		});
		await writeTabEntries(writes);
		for (const b of bookings) await db.turf_bookings.update(b.id, { merged_into_bill_id: billId });
		for (const s of sales) await db.snack_sales.update(s.id, { merged_into_bill_id: billId });
		return bill;
	});
}
/**
* Puts a merged bill's dues back exactly where they came from: sources are
* released, the bill's own tab charge is reversed, and every `merge_reverse`
* row is re-charged against its original source.
*/
async function unmergeBill(billId, options = {}) {
	await db.transaction("rw", [
		db.bills,
		db.turf_bookings,
		db.snack_sales,
		db.customer_tabs,
		db.tab_entries,
		db.payments
	], async () => {
		const bill = await db.bills.get(billId);
		const invoiceNo = bill?.invoice_no ?? "bill";
		const name = bill?.customer_name?.trim() ?? "";
		const phone = bill?.customer_phone ?? null;
		const bookings = await db.turf_bookings.where("merged_into_bill_id").equals(billId).toArray();
		const sales = await db.snack_sales.where("merged_into_bill_id").equals(billId).toArray();
		for (const b of bookings) await db.turf_bookings.update(b.id, { merged_into_bill_id: null });
		for (const s of sales) await db.snack_sales.update(s.id, { merged_into_bill_id: null });
		const billEntries = await db.tab_entries.where("ref_id").equals(billId).toArray();
		const reversals = billEntries.filter((e) => e.ref_type === "merge_reverse" && e.ref_id === billId && e.kind === "payment");
		const sourceRefIds = [...new Set(reversals.map((e) => e.source_ref_id).filter((id) => !!id))];
		const sourceEntries = sourceRefIds.length ? await db.tab_entries.where("ref_id").anyOf(sourceRefIds).toArray() : [];
		const ledger = [...billEntries, ...sourceEntries];
		const writes = [];
		const billOnTab = netTabAmountFor(ledger, TAB_REF_BILL, billId);
		if (billOnTab > 0 && name) writes.push({
			name,
			phone,
			kind: "payment",
			business: "Shared",
			amount: billOnTab,
			note: `Un-merged ${invoiceNo}`,
			ref_type: TAB_REF_BILL,
			ref_id: billId
		});
		for (const e of reversals) {
			const restored = netTabAmountFor(ledger, e.source_ref_type ?? "", e.source_ref_id);
			const amount = round2$1(num$1(e.amount) - restored);
			if (amount <= 0 || !name) continue;
			writes.push({
				name,
				phone,
				kind: "charge",
				business: e.source_ref_type === "snack_sale" ? "Snacks" : "Turf",
				amount,
				note: `Restored from ${invoiceNo}`,
				ref_type: e.source_ref_type ?? null,
				ref_id: e.source_ref_id ?? null
			});
		}
		if (writes.length) await writeTabEntries(writes);
		if (reversals.length) await db.tab_entries.bulkDelete(reversals.map((r) => r.id));
		if (options.deleteBill || options.cancel) await removePaymentsForParents("bill", [billId]);
		if (options.deleteBill) await db.bills.delete(billId);
		else if (options.cancel) await db.bills.update(billId, {
			status: "cancelled",
			payment_mode: null
		});
		else if (bill) {
			await removePaymentsForParents("bill", [billId]);
			await db.bills.update(billId, {
				amount_paid: 0,
				status: "unpaid",
				payment_mode: TAB_PAYMENT_MODE
			});
		}
	});
}
/** True when this bill was produced by a merge (it owns source records). */
async function isMergedBill(billId) {
	if (await db.turf_bookings.where("merged_into_bill_id").equals(billId).first()) return true;
	const sale = await db.snack_sales.where("merged_into_bill_id").equals(billId).first();
	return Boolean(sale);
}
/** Read-only numbers for the cancel dialog; writes nothing. */
async function previewCancelInvoice(billId) {
	const bill = await db.bills.get(billId);
	if (!bill) throw new Error("Invoice not found");
	const [bookings, sales, billEntries] = await Promise.all([
		db.turf_bookings.where("merged_into_bill_id").equals(billId).toArray(),
		db.snack_sales.where("merged_into_bill_id").equals(billId).toArray(),
		db.tab_entries.where("ref_id").equals(billId).toArray()
	]);
	const reversals = billEntries.filter((e) => e.ref_type === "merge_reverse" && e.ref_id === billId && e.kind === "payment");
	const sourceIds = [...new Set(reversals.map((e) => e.source_ref_id).filter((x) => !!x))];
	const sourceEntries = sourceIds.length ? await db.tab_entries.where("ref_id").anyOf(sourceIds).toArray() : [];
	const ledger = [...billEntries, ...sourceEntries];
	let tabRestored = 0;
	for (const e of reversals) {
		const back = netTabAmountFor(ledger, e.source_ref_type ?? "", e.source_ref_id);
		tabRestored += Math.max(0, round2$1(num$1(e.amount) - back));
	}
	const units = (items) => (items ?? []).reduce((n, l) => n + num$1(l.qty), 0);
	const collected = billCollected(bill);
	const carried = bookings.reduce((n, b) => n + bookingCashCollected(b, ledger), 0) + sales.reduce((n, s) => n + (s.payment_mode === "On tab" ? 0 : num$1(s.total)), 0);
	return {
		invoiceNo: bill.invoice_no,
		billOnlyMoney: bookings.length + sales.length > 0 ? Math.max(0, round2$1(collected - carried)) : 0,
		merged: bookings.length + sales.length > 0,
		total: billGrossTotal(bill),
		collected: billCollected(bill),
		bookings: bookings.map((b) => ({
			id: b.id,
			no: b.booking_no,
			total: num$1(b.total_amount)
		})),
		sales: sales.map((s) => ({
			id: s.id,
			no: s.bill_no,
			total: num$1(s.total),
			units: units(s.items)
		})),
		stockUnits: sales.reduce((n, s) => n + units(s.items), 0),
		billOnTab: netTabAmountFor(ledger, TAB_REF_BILL, billId),
		tabRestored: round2$1(tabRestored)
	};
}
/**
* Cancels an invoice (merged or plain). Money already received is never
* deleted silently: when something was collected the caller MUST pass the
* owner's refund-or-keep decision, which is stored on the invoice as the
* shared refund fields (is_refundable / refunded_at / refund_mode) and keeps
* its payment rows so the Cash/UPI split and the drawer stay honest.
*
* For a merged invoice with scope "invoice-only" the legacy un-merge path
* runs (sources come back as separate bills and keep their own money).
*/
async function cancelInvoice(billId, options = {}) {
	const scope = options.scope ?? "invoice-only";
	const bill = await db.bills.get(billId);
	if (!bill) throw new Error("Invoice not found");
	if (isCancelled(bill)) throw new Error(`${bill.invoice_no} is already cancelled`);
	if (scope === "invoice-only" && await isMergedBill(billId)) {
		const preview = await previewCancelInvoice(billId);
		if (preview.billOnlyMoney > 0) throw new Error(billOnlyBlockMessage(preview.billOnlyMoney));
		await unmergeBill(billId, { cancel: true });
		return { stockChanges: [] };
	}
	const collected = billCollected(bill);
	if (collected > 0 && !options.money) throw new Error(`Rs ${collected} was already received on ${bill.invoice_no}. Choose whether to refund it or keep it.`);
	const stockChanges = [];
	await db.transaction("rw", [
		db.bills,
		db.turf_bookings,
		db.snack_sales,
		db.snack_items,
		db.snack_stock_history,
		db.customer_tabs,
		db.tab_entries,
		db.payments
	], async () => {
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const name = bill.customer_name?.trim() ?? "";
		const bookings = await db.turf_bookings.where("merged_into_bill_id").equals(billId).toArray();
		for (const b of bookings) await db.turf_bookings.update(b.id, { status: "Cancelled" });
		const sales = await db.snack_sales.where("merged_into_bill_id").equals(billId).toArray();
		if (sales.length > 0) {
			const stockRows = await db.snack_items.toArray();
			for (const sale of sales) {
				if (isCancelled(sale)) continue;
				for (const line of sale.items ?? []) await applySnackStockDelta(line, line.qty, now, stockRows, stockChanges, "sale_reversal");
				await db.snack_sales.update(sale.id, { cancelled: true });
			}
		}
		const billOnTab = netTabAmountFor(await db.tab_entries.where("ref_id").equals(billId).toArray(), TAB_REF_BILL, billId);
		if (billOnTab > 0 && name) await writeTabEntries([{
			name,
			phone: bill.customer_phone ?? null,
			kind: "payment",
			business: "Shared",
			amount: billOnTab,
			note: `Cancelled ${bill.invoice_no}`,
			ref_type: TAB_REF_BILL,
			ref_id: billId
		}]);
		if (collected > 0 && options.money) await db.bills.update(billId, {
			status: "cancelled",
			amount_paid: collected,
			...refundPatch(options.money, now)
		});
		else await db.bills.update(billId, {
			status: "cancelled",
			payment_mode: null
		});
	});
	return { stockChanges };
}
var billOnlyBlockMessage = (amount) => `Rs ${amount} was paid directly on this invoice and has no turf or snack bill to go back to. Cancel the invoice and its bills instead, then refund or keep that money.`;
function cancelInvoiceEffects(p, scope) {
	const sources = p.bookings.length + p.sales.length;
	const releasing = p.merged && scope === "invoice-only";
	return {
		blocked: releasing && p.billOnlyMoney > 0 ? billOnlyBlockMessage(p.billOnlyMoney) : null,
		needsMoneyDecision: p.collected > 0 && !releasing,
		moneyAtStake: releasing ? 0 : p.collected,
		sourcesReleased: releasing ? sources : 0,
		sourcesCancelled: p.merged && !releasing ? sources : 0,
		stockUnitsRestored: p.merged && !releasing ? p.stockUnits : 0,
		tabDueRestored: releasing ? p.tabRestored : 0,
		billTabReversed: p.billOnTab
	};
}
/**
* Merges everything one customer owes on a live turf booking AND on a live
* snack bill into a single PENDING invoice (nothing has to be paid first).
* Candidates are matched by the customer's tab identity (phone first, then
* name): bookings by their own name/phone, snack sales by the customer their
* tab charge was posted to. Only records that really owe money are taken, so
* a paid booking is never dragged onto the invoice.
*
* Throws when the customer does not have both a pending booking and a pending
* snack bill (nothing to merge).
*/
async function mergePendingForCustomer(who) {
	const key = tabKey(who.name, who.phone);
	const [bookingRows, saleRows, entries] = await Promise.all([
		db.turf_bookings.toArray(),
		db.snack_sales.toArray(),
		db.tab_entries.toArray()
	]);
	const ledger = entries;
	const bookings = bookingRows.filter((b) => mergeCandidateKey({
		name: b.customer_name,
		phone: b.phone
	}) === key && pendingAmount(b, { tabEntries: ledger }) > 0);
	const chargedTo = /* @__PURE__ */ new Map();
	for (const e of entries) if (e.kind === "charge" && e.ref_type === "snack_sale" && e.ref_id) chargedTo.set(e.ref_id, e.customer_key);
	const sales = saleRows.filter((s) => chargedTo.get(s.id) === key && pendingAmount(s, { tabEntries: ledger }) > 0);
	if (bookings.length === 0 || sales.length === 0) throw new Error("Needs a pending turf booking and a pending snack bill for the same customer");
	const built = buildMergedItems(bookings, sales);
	return mergeIntoBill({
		name: who.name,
		phone: who.phone,
		bookingIds: bookings.map((b) => b.id),
		saleIds: sales.map((s) => s.id),
		items: built.items,
		subtotal: built.subtotal,
		discount: built.discount,
		total: built.total,
		dueMode: "pending"
	});
}
/**
* Per-row shape checks for a backup being restored, run before anything
* reaches `bulkPut`/`bulkAdd` (`backup.ts`'s `restoreBackup`) or the
* receipt-hash `bulkPut` in `telegram-backup.ts`'s `restoreFullBackup`.
*
* Until now, `parseBackup`/`parseFullBackupManifest` only checked the
* envelope (`format`/`tables` presence) — a hand-edited or corrupted
* `.db`/manifest file could carry a row missing its primary key, or with
* the wrong type for a field the rest of the app assumes is present (e.g.
* `amount` as a string, `items` as an object instead of an array). That
* either throws a raw Dexie error mid-`restoreBackup` transaction — which
* in `mode: "replace"` has already cleared the target tables, so the
* failure leaves the ledger emptier than before the restore — or inserts a
* row that crashes some unrelated read of the table much later, far from
* the actual cause.
*
* This only checks the handful of fields serious enough to break something
* structurally (the primary key, plus fields other code indexes into,
* iterates as an array, or does arithmetic on). It is deliberately NOT a
* full schema validator for every optional field — a backup from a
* slightly older app version, missing a newer optional column, should
* still restore cleanly. All checks run up front, before any table is
* cleared or written to, so a bad backup fails closed with nothing touched
* rather than partially applied.
*/
var isStr = (v) => typeof v === "string";
var isNum = (v) => typeof v === "number" && Number.isFinite(v);
var isMoney = (v) => isNum(v) && v >= 0;
var isBool = (v) => typeof v === "boolean";
var isArr = (v) => Array.isArray(v);
var isPaymentMode = (v) => v == null || isStr(v);
/** F-16: payment rows and tab ledgers only ever carry received-at-counter
* modes (On-tab balances live in tab_entries, never in payments.mode).
* Restore must reject hand-crafted/foreign backups injecting unknown modes
* instead of silently landing junk rows in the payments table (aggregates
* would still coerce to Cash downstream, but statements and per-mode
* ledgers would lie). */
var isReceivedMode = (v) => v === "Cash" || v === "UPI" || v === "Card";
var isTabEntryKind = (v) => v === "charge" || v === "payment";
/** Receipt paths are relative app-private paths. Reject traversal, absolute
* paths, and alternate separators before any path reaches native filesystem
* APIs during restore. */
var isSafeReceiptPath = (v) => {
	if (!isStr(v) || !v.startsWith("Receipts/") || v.length > 240) return false;
	if (v.includes("\\") || v.startsWith("/") || v.includes("..")) return false;
	if (/[\u0000-\u001f:*?"<>|]/.test(v)) return false;
	const parts = v.split("/");
	for (const part of parts) {
		if (!part || part === ".") return false;
		if (part === ".restore-staging" || part === ".restore-rollback") return false;
		if (/[ .]$/.test(part)) return false;
		const stem = part.split(".")[0].toUpperCase();
		if (/^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])$/.test(stem)) return false;
	}
	return true;
};
var normalizedReceiptPath = (path) => path.normalize("NFC").toLowerCase();
var isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
/**
* Runs `checks` against every row in `rows`. Only reports the FIRST failing
* field per row (enough to say "this row is broken", not every field wrong
* with it) so one badly-shaped row doesn't produce a wall of near-duplicate
* messages.
*/
function checkRows(rows, checks) {
	const problems = [];
	rows.forEach((row, index) => {
		if (!isObj(row)) {
			problems.push({
				index,
				reason: "row is not an object"
			});
			return;
		}
		for (const [field, check, mode] of checks) {
			const value = row[field];
			if (mode === "optional" && value === void 0) continue;
			if (!check(value)) {
				problems.push({
					index,
					reason: `"${field}" is missing or the wrong type`
				});
				return;
			}
		}
	});
	return problems;
}
/**
* Field checks per `DATA_TABLES` table. Not exhaustive — see the module
* doc comment above for what's deliberately left unchecked.
*/
var TABLE_CHECKS = {
	customers: [["id", isStr], ["name", isStr]],
	bills: [
		["id", isStr],
		["invoice_no", isStr],
		["items", isArr],
		["subtotal", isMoney],
		["total", isMoney],
		["amount_paid", isMoney],
		[
			"payment_mode",
			isPaymentMode,
			"optional"
		],
		[
			"receipt_path",
			(v) => v == null || isSafeReceiptPath(v),
			"optional"
		]
	],
	expenses: [
		["id", isStr],
		["business", isStr],
		["category", isStr],
		["amount", isMoney],
		["spent_at", isStr],
		[
			"payment_mode",
			(v) => v == null || isReceivedMode(v),
			"optional"
		]
	],
	investments: [
		["id", isStr],
		["amount", isMoney],
		["investment_date", isStr],
		[
			"bill_no",
			(v) => v == null || typeof v === "string" && /^INVES-\d{8}-\d{3}$/.test(v),
			"optional"
		],
		[
			"category",
			(v) => v == null || typeof v === "string",
			"optional"
		],
		[
			"payment_mode",
			(v) => v == null || isReceivedMode(v),
			"optional"
		]
	],
	teams: [
		["id", isStr],
		["customer_id", isStr],
		["name", isStr]
	],
	team_players: [
		["id", isStr],
		["team_id", isStr],
		["name", isStr]
	],
	calendar_events: [
		["id", isStr],
		["kind", isStr],
		["title", isStr],
		["start_at", isStr],
		["all_day", isBool],
		["repeat", isStr],
		["status", isStr]
	],
	calendar_event_exceptions: [
		["id", isStr],
		["event_id", isStr],
		["occurrence_at", isStr],
		["status", isStr]
	],
	counters: [
		["key", isStr],
		["value", isNum],
		["updated_at", isStr]
	],
	history_entries: [
		["id", isStr],
		["rows", isArr],
		["total", isMoney]
	],
	turf_rates: [
		["id", isStr],
		["slot_name", isStr],
		["rate_per_hour", isMoney],
		["is_active", isBool]
	],
	snack_items: [
		["id", isStr],
		["item_name", isStr],
		["unit_price", isMoney],
		["cost_price", isMoney],
		["is_active", isBool],
		["stock_quantity", isNum]
	],
	snack_stock_history: [
		["id", isStr],
		["item_id", isStr],
		["delta", isNum]
	],
	turf_bookings: [
		["id", isStr],
		["booking_no", isStr],
		["booking_date", isStr],
		["hours", isNum],
		["rate_per_hour", isMoney],
		["total_amount", isMoney],
		["snacks", isArr],
		[
			"payment_mode",
			isPaymentMode,
			"optional"
		]
	],
	snack_sales: [
		["id", isStr],
		["bill_no", isStr],
		["items", isArr],
		["total", isMoney],
		[
			"payment_mode",
			isPaymentMode,
			"optional"
		]
	],
	snack_combos: [
		["id", isStr],
		["name", isStr],
		["items", isArr],
		["price", isMoney]
	],
	expense_budgets: [
		["id", isStr],
		["month", isStr],
		["amount", isMoney]
	],
	recurring_expenses: [
		["id", isStr],
		["title", isStr],
		["amount", isMoney],
		["day_of_month", isNum],
		["is_active", isBool]
	],
	customer_tabs: [
		["id", isStr],
		["customer_key", isStr],
		["status", isStr]
	],
	tab_entries: [
		["id", isStr],
		["tab_id", isStr],
		["customer_key", isStr],
		["kind", isTabEntryKind],
		["amount", isMoney],
		[
			"payment_mode",
			(v) => v == null || isReceivedMode(v),
			"optional"
		]
	],
	app_settings: [["key", isStr]],
	day_closes: [
		["id", isStr],
		["day", isStr],
		["expected_in_drawer", isNum],
		["counted_cash", isNum],
		["variance", isNum]
	],
	day_close_history: [
		["id", isStr],
		["day", isStr],
		["previous_expected_in_drawer", isNum],
		["previous_counted_cash", isNum],
		["previous_variance", isNum]
	],
	payments: [
		["id", isStr],
		["parent_type", isStr],
		["parent_id", isStr],
		["amount", isMoney],
		["mode", isReceivedMode],
		["received_at", isStr]
	]
};
var FULL_BACKUP_EXTRA_TABLES = /* @__PURE__ */ new Set(["receipts", "receipt_hashes"]);
/** Validate the backup envelope before any row-level validation or restore. */
function validateBackupTablesEnvelope(tables, options = {}) {
	if (!isObj(tables)) throw new Error("Backup tables must be an object");
	const allowed = new Set(DATA_TABLES);
	if (options.allowFullBackupExtras) for (const extra of FULL_BACKUP_EXTRA_TABLES) allowed.add(extra);
	for (const key of Object.keys(tables)) {
		if (!allowed.has(key)) throw new Error(`Backup contains an unknown table "${key}"`);
		if (!isArr(tables[key])) throw new Error(`Backup table "${key}" is not an array`);
	}
	if (options.requireAllDataTables) {
		const missing = DATA_TABLES.filter((t) => !(t in tables));
		if (missing.length > 0) throw new Error(`Full backup is missing required table${missing.length === 1 ? "" : "s"}: ${missing.join(", ")}`);
		if (!("receipts" in tables)) throw new Error(`Full backup is missing required table "receipts"`);
	}
}
/**
* Validates every row of every `DATA_TABLES` table in a backup snapshot.
* Returns the list of problems found (empty = the backup looks
* restorable). `tables` takes the same loose shape `BackupFile["tables"]`
* and `FullBackup["tables"]` already share, so it works for both.
*/
function findInvalidRows(tables) {
	const problems = [];
	for (const t of DATA_TABLES) {
		const rows = tables[t] ?? [];
		for (const p of checkRows(rows, TABLE_CHECKS[t])) problems.push({
			table: t,
			...p
		});
		const primaryKey = t === "app_settings" ? "key" : "id";
		const seen = /* @__PURE__ */ new Set();
		const enumValues = {
			"customer_tabs.status": ["open", "closed"],
			"tab_entries.kind": ["charge", "payment"],
			"payments.parent_type": [
				"bill",
				"turf_booking",
				"snack_sale"
			],
			"payments.mode": [
				"Cash",
				"UPI",
				"Card"
			]
		};
		rows.forEach((row, index) => {
			if (!isObj(row)) return;
			for (const [key, allowed] of Object.entries(enumValues)) {
				const [tableName, field] = key.split(".");
				if (!field) continue;
				if (tableName === t && row[field] != null && !allowed.includes(String(row[field]))) problems.push({
					table: t,
					index,
					reason: `${field} has invalid value "${String(row[field])}"`
				});
			}
			for (const pathField of ["receipt_path"]) if (row[pathField] != null && !isSafeReceiptPath(row[pathField])) problems.push({
				table: t,
				index,
				reason: `unsafe receipt path in "${pathField}"`
			});
			for (const field of [
				"spent_at",
				"booking_date",
				"received_at",
				"created_at",
				"opened_at",
				"closed_at",
				"entry_date",
				"start_at",
				"end_at",
				"updated_at"
			]) {
				if (row[field] == null) continue;
				const value = String(row[field]);
				if (field === "closed_at" && value === "") continue;
				if (Number.isNaN(Date.parse(value))) problems.push({
					table: t,
					index,
					reason: `invalid date/time in "${field}"`
				});
			}
			if (!isObj(row) || !isStr(row[primaryKey])) return;
			const value = row[primaryKey];
			if (seen.has(value)) problems.push({
				table: t,
				index,
				reason: `duplicate primary key "${value}"`
			});
			else seen.add(value);
		});
	}
	const investmentBills = /* @__PURE__ */ new Set();
	for (const [i, r] of (tables["investments"] ?? []).entries()) {
		if (!isObj(r)) continue;
		const bill = r["bill_no"];
		if (typeof bill === "string" && bill) {
			if (investmentBills.has(bill)) problems.push({
				table: "investments",
				index: i,
				reason: `duplicate bill number "${bill}"`
			});
			investmentBills.add(bill);
		}
		const text = String(r["amount"]);
		if (Number(r["amount"]) <= 0) problems.push({
			table: "investments",
			index: i,
			reason: "amount must be greater than zero"
		});
		if (Number(r["amount"]) > 0xe8d4a51000) problems.push({
			table: "investments",
			index: i,
			reason: "amount is too large"
		});
		if (!/^\d+(?:\.\d{1,2})?$/.test(text)) problems.push({
			table: "investments",
			index: i,
			reason: "amount must have at most 2 decimal places"
		});
	}
	const customers = new Set((tables["customers"] ?? []).filter(isObj).map((r) => String(r["id"])));
	const teams = new Map((tables["teams"] ?? []).filter(isObj).map((r) => [String(r["id"]), String(r["customer_id"])]));
	for (const [i, r] of (tables["teams"] ?? []).entries()) if (isObj(r) && !customers.has(String(r["customer_id"]))) problems.push({
		table: "teams",
		index: i,
		reason: `customer_id "${String(r["customer_id"])}" does not exist`
	});
	for (const [i, r] of (tables["team_players"] ?? []).entries()) if (isObj(r) && !teams.has(String(r["team_id"]))) problems.push({
		table: "team_players",
		index: i,
		reason: `team_id "${String(r["team_id"])}" does not exist`
	});
	const eventIds = new Set((tables["calendar_events"] ?? []).filter(isObj).map((r) => String(r["id"])));
	for (const [i, r] of (tables["calendar_event_exceptions"] ?? []).entries()) if (isObj(r) && !eventIds.has(String(r["event_id"]))) problems.push({
		table: "calendar_event_exceptions",
		index: i,
		reason: `event_id "${String(r["event_id"])}" does not exist`
	});
	const eventKinds = /* @__PURE__ */ new Set([
		"reminder",
		"meeting",
		"event"
	]), repeats = /* @__PURE__ */ new Set([
		"none",
		"daily",
		"weekly",
		"monthly",
		"yearly"
	]), statuses = /* @__PURE__ */ new Set([
		"pending",
		"done",
		"cancelled"
	]);
	for (const [i, r] of (tables["calendar_events"] ?? []).entries()) if (isObj(r)) {
		if (!eventKinds.has(String(r["kind"]))) problems.push({
			table: "calendar_events",
			index: i,
			reason: `invalid kind "${String(r["kind"])}"`
		});
		if (!repeats.has(String(r["repeat"]))) problems.push({
			table: "calendar_events",
			index: i,
			reason: `invalid repeat "${String(r["repeat"])}"`
		});
		if (!statuses.has(String(r["status"]))) problems.push({
			table: "calendar_events",
			index: i,
			reason: `invalid status "${String(r["status"])}"`
		});
	}
	const unique = /* @__PURE__ */ new Map();
	for (const problem of problems) {
		const key = `${problem.table}:${problem.index}`;
		const previous = unique.get(key);
		if (!previous) {
			unique.set(key, problem);
			continue;
		}
		if (previous.reason.includes("missing or the wrong type") && !problem.reason.includes("missing or the wrong type")) unique.set(key, problem);
	}
	return [...unique.values()];
}
/** One line summarizing every problem found, for an error toast. */
function describeInvalidRows(problems) {
	const byTable = /* @__PURE__ */ new Map();
	for (const p of problems) byTable.set(p.table, (byTable.get(p.table) ?? 0) + 1);
	const parts = [...byTable.entries()].map(([t, n]) => `${n} in ${t}`).join(", ");
	const reasons = problems.slice(0, 3).map((p) => `${p.table}[${p.index}]: ${p.reason}`).join("; ");
	return `This backup has ${problems.length} row${problems.length === 1 ? "" : "s"} that don't look right (${parts})${reasons ? ` — ${reasons}` : ""} — nothing was restored.`;
}
var RECEIPT_HASH_CHECKS = [["path", isSafeReceiptPath], ["sha256", (v) => isStr(v) && /^[0-9a-f]{64}$/i.test(v)]];
/** Same shape check as `findInvalidRows`, for the `receipt_hashes` rows a
*  full Telegram backup restores separately (they aren't in `DATA_TABLES`). */
function findInvalidReceiptHashRows(rows) {
	const problems = checkRows(rows, RECEIPT_HASH_CHECKS);
	const seen = /* @__PURE__ */ new Set();
	rows.forEach((row, index) => {
		if (!isObj(row) || !isStr(row["path"])) return;
		const normalized = normalizedReceiptPath(row["path"]);
		if (seen.has(normalized)) problems.push({
			index,
			reason: `duplicate primary key "${row["path"]}"`
		});
		else seen.add(normalized);
	});
	return problems;
}
var PHOTO_CHECKS = [
	["path", isSafeReceiptPath],
	["data", isStr],
	["created_at", isStr]
];
/** Same shape check, for the inline base64 `photos[]` a version-2 local
*  `.db` backup carries (`BackupPhoto` in backup.ts). */
function findInvalidPhotoRows(rows) {
	const problems = checkRows(rows, PHOTO_CHECKS);
	const seen = /* @__PURE__ */ new Set();
	rows.forEach((row, index) => {
		if (!isObj(row) || !isStr(row["path"])) return;
		const normalized = normalizedReceiptPath(row["path"]);
		if (seen.has(normalized)) problems.push({
			index,
			reason: `duplicate primary key "${row["path"]}"`
		});
		else seen.add(normalized);
	});
	return problems;
}
var p = (id, label, kind = "field", locked = false) => ({
	id,
	label,
	kind,
	locked
});
var SECTION_PARTS = {
	"settings.whatsapp": [
		p("settings.whatsapp.owner-number", "Owner WhatsApp number", "field", true),
		p("settings.whatsapp.daily-summary", "Daily summary button", "action"),
		p("settings.whatsapp.table-summary", "Daily table picture", "panel"),
		p("settings.whatsapp.recent-sort", "Recent bills: days and sort", "row"),
		p("settings.whatsapp.recent-bills", "Recent bills list", "list")
	],
	"home.calendar": [p("home.calendar.widget", "Calendar widget", "panel", true)],
	"customers.directory": [
		p("customers.directory.export", "Export menu", "action"),
		p("customers.directory.name-contact", "Name + Contact export", "action"),
		p("customers.directory.teams-export", "Teams export", "action"),
		p("customers.directory.sort", "Sort menu", "action")
	],
	"customers.teams": [p("customers.teams.list", "Teams and players", "list", true)],
	"investments.summary": [
		p("investments.summary.export", "Export Excel button", "action"),
		p("investments.summary.add", "Add investment button", "action", true),
		p("investments.summary.list", "Investment records", "list", true),
		p("investments.summary.total", "Investment totals", "summary")
	],
	"turf.new-booking": [
		p("turf.new-booking.customer", "Customer name & phone", "field", true),
		p("turf.new-booking.slot-picker", "Date & time slots", "panel", true),
		p("turf.new-booking.slot-rate", "Slot rate"),
		p("turf.new-booking.selected-time", "Selected time (auto)", "summary"),
		p("turf.new-booking.turf-amount", "Turf amount (auto)", "summary"),
		p("turf.new-booking.extras", "Discount & notes", "action"),
		p("turf.new-booking.grand-total", "Grand total (auto)", "summary", true),
		p("turf.new-booking.advance", "Advance paid"),
		p("turf.new-booking.balance", "Remaining to be paid (auto)", "summary"),
		p("turf.new-booking.payment-mode", "Payment mode"),
		p("turf.new-booking.status", "Status"),
		p("turf.new-booking.repeat", "Repeat weekly"),
		p("turf.new-booking.save", "Save booking button", "action", true)
	],
	"turf.calendar": [
		p("turf.calendar.controls", "Month controls", "row", true),
		p("turf.calendar.grid", "Calendar grid", "panel", true),
		p("turf.calendar.day-detail", "Selected day bookings", "list")
	],
	"turf.pending-dues": [
		p("turf.pending-dues.heading", "Heading & total", "summary"),
		p("turf.pending-dues.list", "Dues list", "list", true),
		p("turf.pending-dues.pay-cash", "Dues card: Paid · Cash button", "action"),
		p("turf.pending-dues.pay-upi", "Dues card: Paid · UPI button", "action"),
		p("turf.pending-dues.pay-split", "Dues card: Split cash + online", "action"),
		p("turf.pending-dues.pay-part", "Dues card: Part payment box", "action")
	],
	"turf.bookings": [
		p("turf.bookings.heading", "Heading", "summary"),
		p("turf.bookings.toolbar", "Search, sort & export", "row"),
		p("turf.bookings.list", "Bookings list", "list", true),
		p("turf.bookings.pay-cash", "Booking card: Paid · Cash button", "action"),
		p("turf.bookings.pay-upi", "Booking card: Paid · UPI button", "action"),
		p("turf.bookings.pay-split", "Booking card: Split cash + online", "action"),
		p("turf.bookings.pay-part", "Booking card: Part payment box", "action")
	],
	"snacks.new-bill": [
		p("snacks.new-bill.customer", "Customer name & phone", "field", true),
		p("snacks.new-bill.frequent", "Repeat last order & usually-orders shortcuts", "row"),
		p("snacks.new-bill.date", "Date"),
		p("snacks.new-bill.payment-mode", "Payment mode"),
		p("snacks.new-bill.total", "Bill total (auto)", "summary", true),
		p("snacks.new-bill.link-booking", "Link to turf booking"),
		p("snacks.new-bill.notes", "Notes"),
		p("snacks.new-bill.save", "Generate bill button", "action", true)
	],
	"snacks.catalogue": [
		p("snacks.catalogue.popular", "Popular this week", "row"),
		p("snacks.catalogue.combos", "Combo deals", "row"),
		p("snacks.catalogue.grid", "Category quick-add grid", "panel"),
		p("snacks.catalogue.picker", "Item, qty & add button", "panel", true),
		p("snacks.catalogue.tip", "Keyboard tip", "summary"),
		p("snacks.catalogue.cart", "Cart lines", "list", true)
	],
	"snacks.stock": [p("snacks.stock.heading", "Heading & low-stock warning", "summary"), p("snacks.stock.table", "Stock table", "list", true)],
	"snacks.popular": [p("snacks.popular.heading", "Heading", "summary"), p("snacks.popular.chart", "Chart", "chart", true)],
	"snacks.sales": [p("snacks.sales.toolbar", "Search & sort", "row"), p("snacks.sales.list", "Sales list", "list", true)],
	"bills.today-summary": [
		p("bills.today-summary.count", "Bill count", "summary"),
		p("bills.today-summary.billed", "Billed today", "summary"),
		p("bills.today-summary.collected", "Collected today", "summary"),
		p("bills.today-summary.pending", "Pending today", "summary")
	],
	"bills.search-filter": [
		p("bills.search-filter.search", "Search box", "field", true),
		p("bills.search-filter.status", "Status filter"),
		p("bills.search-filter.date", "Date range"),
		p("bills.search-filter.sort", "Sort"),
		p("bills.search-filter.export", "Export", "action")
	],
	"bills.ledger": [p("bills.ledger.heading", "Heading", "summary"), p("bills.ledger.table", "Customer ledger", "list", true)],
	"bills.list": [
		p("bills.list.bulk", "Bulk actions bar", "row"),
		p("bills.list.heading", "Heading", "summary"),
		p("bills.list.items", "Bill rows", "list", true)
	],
	"money.month-summary": [
		p("money.month-summary.in", "Money in", "summary"),
		p("money.month-summary.out", "Money out", "summary"),
		p("money.month-summary.net", "Net", "summary")
	],
	"money.budget": [p("money.budget.amount", "Budget amount", "field", true), p("money.budget.progress", "Spend progress", "summary")],
	"money.add-expense": [
		p("money.add-expense.shortcuts", "Quick-add shortcuts", "row"),
		p("money.add-expense.date", "Date"),
		p("money.add-expense.business", "Business"),
		p("money.add-expense.category", "Category"),
		p("money.add-expense.description", "Description", "field", true),
		p("money.add-expense.amount", "Amount", "field", true),
		p("money.add-expense.payment-mode", "Paid via"),
		p("money.add-expense.notes", "Notes"),
		p("money.add-expense.receipt", "Receipt photo"),
		p("money.add-expense.save", "Add expense button", "action", true)
	],
	"money.recurring": [
		p("money.recurring.heading", "Heading", "summary"),
		p("money.recurring.form", "New recurring rule form", "panel", true),
		p("money.recurring.list", "Recurring list", "list", true)
	],
	"money.by-category": [p("money.by-category.heading", "Heading", "summary"), p("money.by-category.chart", "Chart", "chart", true)],
	"money.recent": [p("money.recent.toolbar", "Search & sort", "row"), p("money.recent.list", "Expense rows", "list", true)],
	"dues.summary": [p("dues.summary.total", "Total outstanding", "summary"), p("dues.summary.count", "Open tabs count", "summary")],
	"dues.new-due": [
		p("dues.new-due.customer", "Customer name & phone", "field", true),
		p("dues.new-due.business", "Business"),
		p("dues.new-due.amount", "Amount", "field", true),
		p("dues.new-due.date", "Date"),
		p("dues.new-due.reason", "Reason / notes"),
		p("dues.new-due.save", "Add due button", "action", true)
	],
	"dues.open-tabs": [p("dues.open-tabs.toolbar", "Search & sort", "row"), p("dues.open-tabs.list", "Open tabs list", "list", true)],
	"home.today-numbers": [
		p("home.today-numbers.heading", "Heading", "summary"),
		p("home.today-numbers.collected", "Collected today", "summary"),
		p("home.today-numbers.pending", "Pending dues", "summary"),
		p("home.today-numbers.supporting", "Supporting tiles", "list")
	],
	"home.quick-actions": [p("home.quick-actions.heading", "Heading", "summary"), p("home.quick-actions.buttons", "Action buttons", "action", true)],
	"home.operational-alerts": [p("home.operational-alerts.heading", "Heading", "summary"), p("home.operational-alerts.list", "Alert rows", "list", true)],
	"home.month-compare": [p("home.month-compare.heading", "Heading", "summary"), p("home.month-compare.cards", "Month comparison tiles", "list", true)],
	"home.cash-drawer": [p("home.cash-drawer.heading", "Heading", "summary"), p("home.cash-drawer.drawer", "Expected cash in drawer", "summary", true)],
	"home.collect-now": [p("home.collect-now.heading", "Heading", "summary"), p("home.collect-now.list", "Customers to collect from", "list", true)],
	"reports.month-picker": [p("reports.month-picker.month", "Month picker", "field", true), p("reports.month-picker.quick-months", "Quick month chips", "row")],
	"reports.comparison": [p("reports.comparison.toolbar", "Heading & export buttons", "row"), p("reports.comparison.tiles", "Comparison tiles", "list", true)],
	"reports.item-sales": [p("reports.item-sales.toolbar", "Heading, sort & export", "row"), p("reports.item-sales.table", "Item rows", "list", true)],
	"reports.turf-dues": [p("reports.turf-dues.toolbar", "Heading & sort", "row"), p("reports.turf-dues.list", "Due bookings", "list", true)],
	"settings.telegram": [
		p("settings.telegram.status", "Backup status", "summary", true),
		p("settings.telegram.connection", "Telegram connection", "panel", true),
		p("settings.telegram.actions", "Backup and restore actions", "action", true),
		p("settings.telegram.progress", "Operation progress", "panel")
	],
	"settings.backup": [
		p("settings.backup.status", "Backup status", "summary", true),
		p("settings.backup.export", "Local backup actions", "action", true),
		p("settings.backup.progress", "Operation progress", "panel"),
		p("settings.backup.log", "Backup activity log", "list", true)
	],
	"settings.billing": [
		p("settings.billing.business-name", "Business name", "field", true),
		p("settings.billing.gst", "GST number"),
		p("settings.billing.tax-rate", "Tax rate"),
		p("settings.billing.currency", "Currency")
	],
	"settings.turf-rates": [p("settings.turf-rates.form", "Add rate form", "panel", true), p("settings.turf-rates.list", "Rate list", "list", true)]
};
var SURFACE_REGISTRY = [
	{
		surfaceId: "surface.customer-detail",
		label: "Customer details (pop-up and side pane)",
		parts: [
			p("surface.customer-detail.identity", "Name, tag & phone", "summary", true),
			p("surface.customer-detail.teams", "Teams & players", "list"),
			p("surface.customer-detail.totals", "Visits, spent & pending totals", "summary"),
			p("surface.customer-detail.statement", "Customer statement", "action"),
			p("surface.customer-detail.dues", "Settle all & pending breakdown", "list", true),
			p("surface.customer-detail.tab", "Due tab card", "panel"),
			p("surface.customer-detail.actions", "Call & WhatsApp", "action"),
			p("surface.customer-detail.history", "Bills, bookings & snack orders", "list")
		]
	},
	{
		surfaceId: "surface.cancel-invoice",
		label: "Cancel invoice pop-up",
		parts: [
			p("surface.cancel-invoice.summary", "Invoice summary", "summary"),
			p("surface.cancel-invoice.scope", "Cancel invoice only / with its bills", "field", true),
			p("surface.cancel-invoice.effects", "What each choice does", "summary", true),
			p("surface.cancel-invoice.money", "Refund or keep the money received", "field", true),
			p("surface.cancel-invoice.actions", "Confirm button", "action", true)
		]
	},
	{
		surfaceId: "surface.money-decision",
		label: "Refund or keep pop-up",
		parts: [
			p("surface.money-decision.summary", "What is being cancelled", "summary"),
			p("surface.money-decision.choice", "Refund or keep", "field", true),
			p("surface.money-decision.actions", "Confirm button", "action", true)
		]
	},
	{
		surfaceId: "surface.merge-bill",
		label: "Merge into one bill pop-up",
		parts: [
			p("surface.merge-bill.explainer", "Explanation text", "summary"),
			p("surface.merge-bill.customer", "Customer name & phone", "field", true),
			p("surface.merge-bill.candidates", "Bookings & snack bills to merge", "list", true),
			p("surface.merge-bill.warning", "Mixed-customer warning", "summary", true),
			p("surface.merge-bill.due-mode", "Pending / paid choice & payment", "field", true),
			p("surface.merge-bill.preview", "Total & due preview", "summary"),
			p("surface.merge-bill.actions", "Generate bill button", "action", true)
		]
	},
	{
		surfaceId: "surface.turf-pay-confirm",
		label: "Turf quick-pay confirm pop-up",
		parts: [
			p("surface.turf-pay-confirm.summary", "Booking, amount & mode", "summary", true),
			p("surface.turf-pay-confirm.due-after", "Due after this payment", "summary"),
			p("surface.turf-pay-confirm.actions", "Cancel & confirm", "action", true)
		]
	},
	{
		surfaceId: "surface.merge-customers",
		label: "Merge duplicate customers pop-up",
		parts: [
			p("surface.merge-customers.explainer", "Explanation text", "summary"),
			p("surface.merge-customers.keep", "Customer to keep", "field", true),
			p("surface.merge-customers.merge", "Customers to merge in", "list", true),
			p("surface.merge-customers.final", "Final name & phone", "field", true),
			p("surface.merge-customers.actions", "Confirm & cancel", "action", true)
		]
	},
	{
		surfaceId: "surface.archive-year",
		label: "Archive old year pop-up",
		parts: [p("surface.archive-year.explainer", "What will be archived", "summary", true), p("surface.archive-year.actions", "Not now & archive", "action", true)]
	},
	{
		surfaceId: "surface.booking-extras",
		label: "Discount & notes pop-up",
		parts: [
			p("surface.booking-extras.discount", "Discount amount", "field"),
			p("surface.booking-extras.notes", "Notes"),
			p("surface.booking-extras.actions", "Clear & apply", "action", true)
		]
	},
	{
		surfaceId: "surface.restore-passphrase",
		label: "Backup passphrase pop-up",
		parts: [
			p("surface.restore-passphrase.explainer", "Explanation text", "summary"),
			p("surface.restore-passphrase.input", "Passphrase box", "field", true),
			p("surface.restore-passphrase.actions", "Cancel & unlock", "action", true)
		]
	},
	{
		surfaceId: "surface.connection-test",
		label: "Telegram connection test pop-up",
		parts: [
			p("surface.connection-test.explainer", "Explanation text", "summary"),
			p("surface.connection-test.steps", "Step-by-step checks", "list", true),
			p("surface.connection-test.result", "Result message", "summary"),
			p("surface.connection-test.actions", "Close & run again", "action", true)
		]
	},
	{
		surfaceId: "surface.restore-confirm",
		label: "Telegram restore confirmation pop-up",
		parts: [
			p("surface.restore-confirm.summary", "What will change", "summary", true),
			p("surface.restore-confirm.photos", "Receipt photos note", "summary"),
			p("surface.restore-confirm.breakdown", "Table-by-table breakdown", "list"),
			p("surface.restore-confirm.actions", "Cancel & confirm", "action", true)
		]
	},
	{
		surfaceId: "surface.telegram-qr",
		label: "Telegram setup QR pop-up",
		parts: [p("surface.telegram-qr.code", "QR code", "summary", true), p("surface.telegram-qr.instructions", "How to use it (and the bot-token warning)", "summary", true)]
	},
	{
		surfaceId: "surface.scan-confirm",
		label: "Scanned Telegram details pop-up",
		parts: [p("surface.scan-confirm.details", "Token & chat ID preview", "summary", true), p("surface.scan-confirm.actions", "Cancel & use details", "action", true)]
	},
	{
		surfaceId: "surface.qr-scanner",
		label: "QR scanner pop-up",
		parts: [
			p("surface.qr-scanner.camera", "Camera view", "panel", true),
			p("surface.qr-scanner.manual", "Manual entry box", "field", true),
			p("surface.qr-scanner.tools", "Scan options & buttons", "action", true)
		]
	}
];
function partsForSection(sectionId) {
	return SECTION_PARTS[sectionId] ?? [];
}
function partDef(id) {
	for (const list of Object.values(SECTION_PARTS)) {
		const hit = list.find((x) => x.id === id);
		if (hit) return hit;
	}
	for (const s of SURFACE_REGISTRY) {
		const hit = s.parts.find((x) => x.id === id);
		if (hit) return hit;
	}
}
function partLabel(id) {
	return partDef(id)?.label ?? id;
}
var ACTIVE_KEY = "ks:layout-active";
var PRESETS_KEY = "ks:layout-presets";
var APPLIED_KEY = "ks:layout-applied-preset";
var SETTINGS_ORDER_VERSION_KEY = "ks:settings-order-version";
/** v7: added the "home.operational-alerts" section (next booking / low
*  stock / backup overdue) right after Quick actions. v6: regrouped Home
*  into Today / Quick actions / Operational alerts / Secondary zones and
*  added `home.quick-actions`. */
var SETTINGS_ORDER_VERSION = "8";
/** Bump when the shipped *top-level* tab order changes (see `migrateNavOrder`).
*  v4: Invoices moved up into the bottom nav's four primary slots and
*  Outstanding moved into "More" (Home, Bookings, Sell, Invoices, Outstanding).
*  v3: added the "customers" tab (promoted out of Settings' customer
*  directory) right after Invoices. v2: Outstanding moved up next to
*  Home/Bookings/Sell. */
var NAV_ORDER_VERSION_KEY = "ks:nav-order-version";
var NAV_ORDER_VERSION = "4";
/** The tab that can never be hidden — it holds this very customization UI. */
var LOCKED_TAB_ID = "settings";
/** The Settings section that can never be hidden, for the same reason. */
var LOCKED_SECTION_ID = "settings.layout";
/**
* Section-id naming: `<tabId>.<kebab-name>` where `<tabId>` matches the tab
* ids already used by `TABS` in `src/routes/index.tsx` ("home", "money", …),
* and the suffix describes the block's content rather than its heading text,
* so renaming a heading never invalidates a stored preference.
*
* Shipped tab order.
*
* Reordered so the four highest-frequency daily tasks — Home, Bookings
* (Turf), Sell (Snacks) and Invoices (Bills) — are guaranteed to land inside
* the Android bottom nav's first four slots (see `primaryMobileTabs` in
* `routes/index.tsx`) by default. Outstanding sits first inside the "More"
* sheet. Labels renamed to match the task-first nav: "Turf" →
* "Bookings", "Snacks" → "Sell", "Bills" → "Invoices", "Money" → "Expenses".
* Section ids are unchanged, so this never invalidates a stored per-section
* preference. See also `migrateNavOrder` below, which re-seeds the top-level
* order once for installs that already have a stored layout.
*
* The "home" tab's own sections are further regrouped into four zones, top
* to bottom: Today (today-numbers) → Quick actions (new) → Operational
* alerts (new operational-alerts, dues-focus, collect-now, report-ready,
* insights) → Secondary (cash-drawer, month-compare, turf-utilization,
* trend-14d, profit-trend). `home.quick-actions` and
* `home.operational-alerts` are new sections — see their `SECTION_PARTS`
* entries in `layout-parts.ts` and their render in `DashboardTab.tsx`
* (`QuickActionsCard.tsx` / `OperationalAlertsCard.tsx`).
*/
var LAYOUT_REGISTRY = [
	{
		tabId: "home",
		label: "Home",
		sections: [
			{
				id: "home.today-numbers",
				label: "Today's headline numbers",
				kind: "stat"
			},
			{
				id: "home.calendar",
				label: "Dashboard calendar",
				kind: "panel"
			},
			{
				id: "home.quick-actions",
				label: "Quick actions",
				kind: "list"
			},
			{
				id: "home.operational-alerts",
				label: "Operational alerts",
				kind: "list"
			},
			{
				id: "home.dues-focus",
				label: "Money owed to me",
				kind: "stat"
			},
			{
				id: "home.collect-now",
				label: "Collect now",
				kind: "list"
			},
			{
				id: "home.report-ready",
				label: "Monthly statement banner",
				kind: "panel"
			},
			{
				id: "home.insights",
				label: "Insights",
				kind: "list"
			},
			{
				id: "home.cash-drawer",
				label: "Cash in drawer today",
				kind: "stat"
			},
			{
				id: "home.month-compare",
				label: "This month vs last month",
				kind: "stat"
			},
			{
				id: "home.turf-utilization",
				label: "Turf slot usage",
				kind: "chart"
			},
			{
				id: "home.trend-14d",
				label: "Collected vs expenses · 14 days",
				kind: "chart"
			},
			{
				id: "home.profit-trend",
				label: "Profit trend · 6 months",
				kind: "chart"
			}
		]
	},
	{
		tabId: "turf",
		label: "Bookings",
		sections: [
			{
				id: "turf.new-booking",
				label: "New turf booking",
				kind: "form"
			},
			{
				id: "turf.calendar",
				label: "Booking calendar",
				kind: "table"
			},
			{
				id: "turf.pending-dues",
				label: "Pending dues",
				kind: "list"
			},
			{
				id: "turf.bookings",
				label: "Bookings history",
				kind: "list"
			}
		]
	},
	{
		tabId: "snacks",
		label: "Sell",
		sections: [
			{
				id: "snacks.new-bill",
				label: "Generate snack bill",
				kind: "form"
			},
			{
				id: "snacks.catalogue",
				label: "Add snacks",
				kind: "form"
			},
			{
				id: "snacks.stock",
				label: "Snack stock",
				kind: "table"
			},
			{
				id: "snacks.popular",
				label: "Popular snacks",
				kind: "chart"
			},
			{
				id: "snacks.sales",
				label: "Snack sales",
				kind: "list"
			}
		]
	},
	{
		tabId: "bills",
		label: "Invoices",
		sections: [
			{
				id: "bills.today-summary",
				label: "Today's summary",
				kind: "stat"
			},
			{
				id: "bills.search-filter",
				label: "Search & filter",
				kind: "form"
			},
			{
				id: "bills.ledger",
				label: "Pending by customer",
				kind: "table"
			},
			{
				id: "bills.list",
				label: "All bills",
				kind: "list"
			}
		]
	},
	{
		tabId: "dues",
		label: "Outstanding",
		sections: [
			{
				id: "dues.summary",
				label: "Outstanding summary",
				kind: "stat"
			},
			{
				id: "dues.new-due",
				label: "New due",
				kind: "form"
			},
			{
				id: "dues.open-tabs",
				label: "Outstanding balances",
				kind: "list"
			}
		]
	},
	{
		tabId: "customers",
		label: "Customers",
		sections: [{
			id: "customers.directory",
			label: "Customer directory",
			kind: "list"
		}, {
			id: "customers.teams",
			label: "Customer teams",
			kind: "list"
		}]
	},
	{
		tabId: "investments",
		label: "Investments",
		sections: [{
			id: "investments.summary",
			label: "Investments",
			kind: "list"
		}]
	},
	{
		tabId: "money",
		label: "Expenses",
		sections: [
			{
				id: "money.month-summary",
				label: "Money in vs money out",
				kind: "stat"
			},
			{
				id: "money.budget",
				label: "Monthly budget",
				kind: "panel"
			},
			{
				id: "money.add-expense",
				label: "Add expense",
				kind: "form"
			},
			{
				id: "money.recurring",
				label: "Recurring expenses",
				kind: "list"
			},
			{
				id: "money.by-category",
				label: "By category",
				kind: "chart"
			},
			{
				id: "money.recent",
				label: "Recent expenses",
				kind: "list"
			}
		]
	},
	{
		tabId: "reports",
		label: "Reports",
		sections: [
			{
				id: "reports.month-picker",
				label: "Month picker & export",
				kind: "form"
			},
			{
				id: "reports.hero-kpis",
				label: "Headline figures",
				kind: "stat"
			},
			{
				id: "reports.supporting-kpis",
				label: "Supporting figures",
				kind: "stat"
			},
			{
				id: "reports.payment-split",
				label: "Cash vs UPI split",
				kind: "stat"
			},
			{
				id: "reports.tax",
				label: "GST / tax",
				kind: "table"
			},
			{
				id: "reports.insight-kpis",
				label: "Insight figures",
				kind: "stat"
			},
			{
				id: "reports.comparison",
				label: "Month vs previous month",
				kind: "table"
			},
			{
				id: "reports.pnl-table",
				label: "Profit & loss by month",
				kind: "table"
			},
			{
				id: "reports.profit-mix",
				label: "Where the profit came from",
				kind: "chart"
			},
			{
				id: "reports.turf-usage",
				label: "Turf usage detail",
				kind: "chart"
			},
			{
				id: "reports.top-customers",
				label: "Best customers",
				kind: "list"
			},
			{
				id: "reports.item-insights",
				label: "Best & slow items",
				kind: "list"
			},
			{
				id: "reports.item-sales",
				label: "Item-wise sales",
				kind: "table"
			},
			{
				id: "reports.turf-dues",
				label: "Outstanding dues & ageing",
				kind: "list"
			},
			{
				id: "reports.revenue-by-source",
				label: "Revenue by source",
				kind: "chart"
			},
			{
				id: "reports.expense-trend",
				label: "Expenses · last 6 months",
				kind: "chart"
			},
			{
				id: "reports.snack-share",
				label: "Snack revenue share",
				kind: "chart"
			}
		]
	},
	{
		tabId: "settings",
		label: "Settings",
		locked: true,
		sections: [
			{
				id: "settings.telegram",
				label: "Cloud backup (Telegram)",
				kind: "panel"
			},
			{
				id: "settings.backup",
				label: "Backup & restore",
				kind: "panel"
			},
			{
				id: "settings.turf-rates",
				label: "Turf rates",
				kind: "form"
			},
			{
				id: "settings.snack-items",
				label: "Snack items",
				kind: "table"
			},
			{
				id: "settings.billing",
				label: "Billing & tax",
				kind: "form"
			},
			{
				id: "settings.bills-printing",
				label: "Bills & printing",
				kind: "form"
			},
			{
				id: "settings.whatsapp",
				label: "WhatsApp summary",
				kind: "panel"
			},
			{
				id: "settings.snack-combos",
				label: "Snack combos",
				kind: "table"
			},
			{
				id: "settings.monthly-report",
				label: "Monthly report",
				kind: "panel"
			},
			{
				id: "settings.theme",
				label: "Appearance & theme",
				kind: "panel"
			},
			{
				id: "settings.layout",
				label: "Layout & arrangement",
				locked: true,
				kind: "panel"
			},
			{
				id: "settings.archive",
				label: "Year archive",
				kind: "panel"
			},
			{
				id: "settings.loadtest",
				label: "Load test",
				kind: "panel"
			},
			{
				id: "settings.receipt-storage",
				label: "Receipt storage",
				kind: "panel"
			},
			{
				id: "settings.danger-zone",
				label: "Clear all data",
				kind: "panel"
			}
		]
	}
];
function sectionLabel(id) {
	for (const t of LAYOUT_REGISTRY) {
		const s = t.sections.find((x) => x.id === id);
		if (s) return s.label;
	}
	return id;
}
function tabLabel(tabId) {
	return LAYOUT_REGISTRY.find((t) => t.tabId === tabId)?.label ?? tabId;
}
/** The shipped arrangement — "Reset to default" is a true no-op on a fresh install. */
function getDefaultLayout() {
	return {
		density: "comfortable",
		tabs: LAYOUT_REGISTRY.map((t, ti) => ({
			tabId: t.tabId,
			visible: true,
			order: ti,
			sections: t.sections.map((s, si) => ({
				id: s.id,
				visible: s.defaultVisible ?? true,
				order: si,
				parts: partsForSection(s.id).map((pd, pi) => ({
					id: pd.id,
					visible: pd.defaultVisible ?? true,
					order: pi
				}))
			}))
		})),
		surfaces: SURFACE_REGISTRY.map((s) => ({
			surfaceId: s.surfaceId,
			parts: s.parts.map((pd, pi) => ({
				id: pd.id,
				visible: pd.defaultVisible ?? true,
				order: pi
			}))
		}))
	};
}
/** Reconciles stored part states against the shipped part definitions. */
function normalizeParts(defs, stored) {
	const list = Array.isArray(stored) ? stored : [];
	const parts = defs.map((pd, pi) => {
		const ps = list.find((x) => x && x.id === pd.id);
		const visible = pd.locked ? true : typeof ps?.visible === "boolean" ? ps.visible : pd.defaultVisible ?? true;
		const order = typeof ps?.order === "number" && Number.isFinite(ps.order) ? ps.order : pi + 1e3;
		return {
			id: pd.id,
			visible,
			order
		};
	});
	parts.slice().sort((a, b) => a.order - b.order).forEach((x, i) => {
		x.order = i;
	});
	return parts;
}
/**
* Reconciles a stored layout with what actually exists in the code:
* unknown tabs/sections/parts are dropped, newly shipped ones are appended as
* visible, and locked entries are forced visible.
*/
function normalizeLayout(input) {
	const fallback = getDefaultLayout();
	const raw = input ?? {};
	const storedTabs = Array.isArray(raw.tabs) ? raw.tabs : [];
	const storedSurfaces = Array.isArray(raw.surfaces) ? raw.surfaces : [];
	const density = raw.density === "compact" ? "compact" : "comfortable";
	const tabs = LAYOUT_REGISTRY.map((def, ti) => {
		const stored = storedTabs.find((t) => t && t.tabId === def.tabId);
		const storedSections = Array.isArray(stored?.sections) ? stored.sections : [];
		const sections = def.sections.map((sdef, si) => {
			const ss = storedSections.find((s) => s && s.id === sdef.id) ?? (sdef.id === "settings.bills-printing" ? storedSections.find((s) => s && s.id === "settings.print") : void 0);
			const visible = sdef.locked ? true : typeof ss?.visible === "boolean" ? ss.visible : sdef.defaultVisible ?? true;
			const order = typeof ss?.order === "number" && Number.isFinite(ss.order) ? ss.order : si + 1e3;
			return {
				id: sdef.id,
				visible,
				order,
				parts: normalizeParts(partsForSection(sdef.id), ss?.parts)
			};
		});
		sections.sort((a, b) => a.order - b.order);
		sections.forEach((s, i) => {
			s.order = i;
		});
		return {
			tabId: def.tabId,
			visible: def.locked ? true : typeof stored?.visible === "boolean" ? stored.visible : true,
			order: typeof stored?.order === "number" && Number.isFinite(stored.order) ? stored.order : ti + 1e3,
			sections
		};
	});
	const surfaces = SURFACE_REGISTRY.map((sdef) => {
		const stored = storedSurfaces.find((s) => s && s.surfaceId === sdef.surfaceId);
		return {
			surfaceId: sdef.surfaceId,
			parts: normalizeParts(sdef.parts, stored?.parts)
		};
	});
	tabs.slice().sort((a, b) => a.order - b.order).forEach((t, i) => {
		t.order = i;
	});
	const settings = tabs.find((t) => t.tabId === LOCKED_TAB_ID);
	if (settings) settings.visible = true;
	return tabs.length ? {
		tabs,
		density,
		surfaces
	} : fallback;
}
/** Re-sorts one tab's sections to the shipped order, keeping visibility and
*  part-level state exactly as the owner left them. */
function migrateTabOrder(layout, tabId) {
	const preferred = LAYOUT_REGISTRY.find((tab) => tab.tabId === tabId)?.sections ?? [];
	const rank = new Map(preferred.map((section, index) => [section.id, index]));
	return {
		...layout,
		tabs: layout.tabs.map((tab) => tab.tabId === tabId ? {
			...tab,
			sections: tab.sections.slice().sort((a, b) => (rank.get(a.id) ?? 9999) - (rank.get(b.id) ?? 9999)).map((section, order) => ({
				...section,
				order
			}))
		} : tab)
	};
}
/** Tabs whose shipped card order changed and must be re-seeded once. */
var REORDERED_TABS = [
	"settings",
	"home",
	"reports"
];
/** One-shot re-seed of the shipped card order across every reordered tab. */
function migrateCardOrder(layout) {
	return REORDERED_TABS.reduce(migrateTabOrder, layout);
}
/**
* Re-seeds the *top-level* tab order to match `LAYOUT_REGISTRY`, keeping each
* tab's visibility and every section/part state exactly as the owner left it.
*
* This exists so an install that already has a stored layout (from before
* Outstanding moved up next to Home/Bookings/Sell) picks up the new order
* too — not just fresh installs computed straight from `getDefaultLayout()`.
* An owner who deliberately drags tabs into a custom order afterward will
* have that custom order overwritten once, on the version bump only — the
* same trade-off already accepted for `migrateCardOrder`/section order.
*/
function migrateNavOrder(layout) {
	const rank = new Map(LAYOUT_REGISTRY.map((def, i) => [def.tabId, i]));
	const tabs = layout.tabs.slice().sort((a, b) => (rank.get(a.tabId) ?? 9999) - (rank.get(b.tabId) ?? 9999)).map((t, i) => ({
		...t,
		order: i
	}));
	return {
		...layout,
		tabs
	};
}
var listeners$1 = /* @__PURE__ */ new Set();
var cached = null;
var serverSnapshot = getDefaultLayout();
function emit$1() {
	listeners$1.forEach((l) => l());
}
function readLayoutPrefs() {
	if (typeof window === "undefined") return serverSnapshot;
	if (cached) return cached;
	let parsed = null;
	try {
		const rawStr = window.localStorage.getItem(ACTIVE_KEY);
		parsed = rawStr ? JSON.parse(rawStr) : null;
	} catch {
		parsed = null;
	}
	cached = normalizeLayout(parsed);
	try {
		if (window.localStorage.getItem(SETTINGS_ORDER_VERSION_KEY) !== SETTINGS_ORDER_VERSION) {
			cached = migrateCardOrder(cached);
			window.localStorage.setItem(ACTIVE_KEY, JSON.stringify(cached));
			window.localStorage.setItem(SETTINGS_ORDER_VERSION_KEY, SETTINGS_ORDER_VERSION);
		}
		if (window.localStorage.getItem(NAV_ORDER_VERSION_KEY) !== NAV_ORDER_VERSION) {
			cached = migrateNavOrder(cached);
			window.localStorage.setItem(ACTIVE_KEY, JSON.stringify(cached));
			window.localStorage.setItem(NAV_ORDER_VERSION_KEY, NAV_ORDER_VERSION);
		}
	} catch {
		cached = migrateCardOrder(cached);
		cached = migrateNavOrder(cached);
	}
	return cached;
}
function writeLayoutPrefs(next) {
	cached = normalizeLayout(next);
	if (typeof window !== "undefined") try {
		window.localStorage.setItem(ACTIVE_KEY, JSON.stringify(cached));
	} catch {}
	emit$1();
}
function subscribe$1(cb) {
	listeners$1.add(cb);
	return () => listeners$1.delete(cb);
}
function useLayoutPrefs() {
	return {
		layout: (0, import_react.useSyncExternalStore)(subscribe$1, readLayoutPrefs, () => serverSnapshot),
		update: (0, import_react.useCallback)((fn) => {
			writeLayoutPrefs(fn(readLayoutPrefs()));
		}, [])
	};
}
function visibleTabIds(layout) {
	return layout.tabs.filter((t) => t.visible).slice().sort((a, b) => a.order - b.order).map((t) => t.tabId);
}
function orderedSections(layout, tabId) {
	const tab = layout.tabs.find((t) => t.tabId === tabId);
	if (!tab) return [];
	return tab.sections.slice().sort((a, b) => a.order - b.order);
}
/** Ordered, visible-only section ids for a tab. Used by `LayoutSections`. */
function useTabSectionOrder(tabId) {
	const { layout } = useLayoutPrefs();
	const ordered = orderedSections(layout, tabId);
	return {
		order: ordered.map((s) => s.id),
		visible: new Set(ordered.filter((s) => s.visible).map((s) => s.id))
	};
}
function orderedParts(layout, sectionId) {
	for (const t of layout.tabs) {
		const s = t.sections.find((x) => x.id === sectionId);
		if (s) return s.parts.slice().sort((a, b) => a.order - b.order);
	}
	return [];
}
function orderedSurfaceParts(layout, surfaceId) {
	const s = layout.surfaces.find((x) => x.surfaceId === surfaceId);
	return s ? s.parts.slice().sort((a, b) => a.order - b.order) : [];
}
/** Ordered, visible-only part ids for a card. Used by `LayoutParts`. */
function usePartOrder(sectionId) {
	const { layout } = useLayoutPrefs();
	const ordered = orderedParts(layout, sectionId);
	return {
		order: ordered.map((x) => x.id),
		visible: new Set(ordered.filter((x) => x.visible).map((x) => x.id)),
		known: ordered.length > 0
	};
}
/** Ordered, visible-only part ids for a pop-up window. */
function useSurfacePartOrder(surfaceId) {
	const { layout } = useLayoutPrefs();
	const ordered = orderedSurfaceParts(layout, surfaceId);
	return {
		order: ordered.map((x) => x.id),
		visible: new Set(ordered.filter((x) => x.visible).map((x) => x.id)),
		known: ordered.length > 0
	};
}
function reorder(list, from, to) {
	const copy = list.slice();
	const [item] = copy.splice(from, 1);
	if (!item) return list;
	copy.splice(to, 0, item);
	return copy;
}
function setTabVisible(layout, tabId, visible) {
	if (tabId === "settings") return layout;
	return {
		...layout,
		tabs: layout.tabs.map((t) => t.tabId === tabId ? {
			...t,
			visible
		} : t)
	};
}
function setSectionVisible(layout, tabId, sectionId, visible) {
	if (sectionId === "settings.layout") return layout;
	return {
		...layout,
		tabs: layout.tabs.map((t) => t.tabId === tabId ? {
			...t,
			sections: t.sections.map((s) => s.id === sectionId ? {
				...s,
				visible
			} : s)
		} : t)
	};
}
function moveSection(layout, tabId, sectionId, dir) {
	return {
		...layout,
		tabs: layout.tabs.map((t) => {
			if (t.tabId !== tabId) return t;
			const sorted = t.sections.slice().sort((a, b) => a.order - b.order);
			const idx = sorted.findIndex((s) => s.id === sectionId);
			const target = idx + dir;
			if (idx < 0 || target < 0 || target >= sorted.length) return t;
			return {
				...t,
				sections: reorder(sorted, idx, target).map((s, i) => ({
					...s,
					order: i
				}))
			};
		})
	};
}
function isPartLocked(partId) {
	return partDef(partId)?.locked === true;
}
function mapSectionParts(layout, sectionId, fn) {
	return {
		...layout,
		tabs: layout.tabs.map((t) => ({
			...t,
			sections: t.sections.map((s) => s.id === sectionId ? {
				...s,
				parts: fn(s.parts)
			} : s)
		}))
	};
}
function mapSurfaceParts(layout, surfaceId, fn) {
	return {
		...layout,
		surfaces: layout.surfaces.map((s) => s.surfaceId === surfaceId ? {
			...s,
			parts: fn(s.parts)
		} : s)
	};
}
function movePartIn(parts, partId, dir) {
	const sorted = parts.slice().sort((a, b) => a.order - b.order);
	const idx = sorted.findIndex((x) => x.id === partId);
	const target = idx + dir;
	if (idx < 0 || target < 0 || target >= sorted.length) return parts;
	return reorder(sorted, idx, target).map((x, i) => ({
		...x,
		order: i
	}));
}
function setPartVisible(layout, sectionId, partId, visible) {
	if (isPartLocked(partId)) return layout;
	return mapSectionParts(layout, sectionId, (parts) => parts.map((x) => x.id === partId ? {
		...x,
		visible
	} : x));
}
function movePart(layout, sectionId, partId, dir) {
	return mapSectionParts(layout, sectionId, (parts) => movePartIn(parts, partId, dir));
}
function setSurfacePartVisible(layout, surfaceId, partId, visible) {
	if (isPartLocked(partId)) return layout;
	return mapSurfaceParts(layout, surfaceId, (parts) => parts.map((x) => x.id === partId ? {
		...x,
		visible
	} : x));
}
function moveSurfacePart(layout, surfaceId, partId, dir) {
	return mapSurfaceParts(layout, surfaceId, (parts) => movePartIn(parts, partId, dir));
}
function setDensity(layout, density) {
	return {
		...layout,
		density
	};
}
function resetLayoutToDefault() {
	writeLayoutPrefs(getDefaultLayout());
	setAppliedPresetId(null);
}
var presetListeners = /* @__PURE__ */ new Set();
var presetCache = null;
var emptyPresets = [];
function emitPresets() {
	presetListeners.forEach((l) => l());
}
function normalizePreset(input) {
	const p = input;
	if (!p || typeof p.id !== "string" || typeof p.name !== "string") return null;
	return {
		id: p.id,
		name: p.name,
		createdAt: typeof p.createdAt === "string" ? p.createdAt : (/* @__PURE__ */ new Date()).toISOString(),
		updatedAt: typeof p.updatedAt === "string" ? p.updatedAt : (/* @__PURE__ */ new Date()).toISOString(),
		layout: normalizeLayout(p.layout)
	};
}
/** Call after restoring layout/theme keys from a backup: drop the
* in-memory caches and re-read from localStorage, then notify subscribers.
* Without this the running session keeps serving the pre-restore cached
* arrangement (and can overwrite the restored keys on the next save). */
function reloadLayoutFromStorage() {
	cached = null;
	presetCache = null;
	if (typeof window !== "undefined") {
		readLayoutPrefs();
		listPresets();
	}
	emit$1();
	emitPresets();
}
function listPresets() {
	if (typeof window === "undefined") return emptyPresets;
	if (presetCache) return presetCache;
	try {
		const raw = window.localStorage.getItem(PRESETS_KEY);
		const parsed = raw ? JSON.parse(raw) : [];
		presetCache = Array.isArray(parsed) ? parsed.map(normalizePreset).filter((p) => p !== null) : [];
	} catch {
		presetCache = [];
	}
	return presetCache;
}
function writePresets(list) {
	presetCache = list;
	if (typeof window !== "undefined") try {
		window.localStorage.setItem(PRESETS_KEY, JSON.stringify(list));
	} catch {}
	emitPresets();
}
function getAppliedPresetId() {
	if (typeof window === "undefined") return null;
	try {
		return window.localStorage.getItem(APPLIED_KEY);
	} catch {
		return null;
	}
}
function setAppliedPresetId(id) {
	if (typeof window === "undefined") return;
	try {
		if (id) window.localStorage.setItem(APPLIED_KEY, id);
		else window.localStorage.removeItem(APPLIED_KEY);
	} catch {}
	emitPresets();
}
function newId() {
	return `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
function presetNameTaken(name, exceptId) {
	const n = name.trim().toLowerCase();
	return listPresets().some((p) => p.id !== exceptId && p.name.trim().toLowerCase() === n);
}
function savePreset(name, layout) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const preset = {
		id: newId(),
		name: name.trim(),
		createdAt: now,
		updatedAt: now,
		layout: normalizeLayout(layout)
	};
	writePresets([...listPresets(), preset]);
	setAppliedPresetId(preset.id);
	return preset;
}
function updatePreset(id, layout) {
	writePresets(listPresets().map((p) => p.id === id ? {
		...p,
		layout: normalizeLayout(layout),
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	} : p));
	setAppliedPresetId(id);
}
function applyPreset(id) {
	const preset = listPresets().find((p) => p.id === id);
	if (!preset) return;
	writeLayoutPrefs(preset.layout);
	setAppliedPresetId(id);
}
function renamePreset(id, name) {
	writePresets(listPresets().map((p) => p.id === id ? {
		...p,
		name: name.trim(),
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	} : p));
}
function duplicatePreset(id) {
	const preset = listPresets().find((p) => p.id === id);
	if (!preset) return;
	let name = `${preset.name} copy`;
	let i = 2;
	while (presetNameTaken(name)) name = `${preset.name} copy ${i++}`;
	const now = (/* @__PURE__ */ new Date()).toISOString();
	writePresets([...listPresets(), {
		id: newId(),
		name,
		createdAt: now,
		updatedAt: now,
		layout: preset.layout
	}]);
}
/** Deleting the applied preset keeps the current arrangement, marked "Custom". */
function deletePreset(id) {
	writePresets(listPresets().filter((p) => p.id !== id));
	if (getAppliedPresetId() === id) setAppliedPresetId(null);
}
function subscribePresets(cb) {
	presetListeners.add(cb);
	return () => presetListeners.delete(cb);
}
function usePresets() {
	return {
		presets: (0, import_react.useSyncExternalStore)(subscribePresets, listPresets, () => emptyPresets),
		appliedId: (0, import_react.useSyncExternalStore)(subscribePresets, getAppliedPresetId, () => null)
	};
}
function exportLayoutJson() {
	const payload = {
		kind: "ks-layout-backup",
		version: 1,
		active: readLayoutPrefs(),
		presets: listPresets()
	};
	return JSON.stringify(payload, null, 2);
}
/** Returns true when the file was a valid layout backup and was applied. */
function importLayoutJson(text) {
	let parsed;
	try {
		parsed = JSON.parse(text);
	} catch {
		return false;
	}
	const data = parsed;
	if (!data || data.kind !== "ks-layout-backup" || !data.active) return false;
	const active = normalizeLayout(data.active);
	writePresets(Array.isArray(data.presets) ? data.presets.map(normalizePreset).filter((p) => p !== null) : []);
	writeLayoutPrefs(active);
	setAppliedPresetId(null);
	return true;
}
var CRC_TABLE = (() => {
	const t = /* @__PURE__ */ new Uint32Array(256);
	for (let n = 0; n < 256; n++) {
		let c = n;
		for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
		t[n] = c >>> 0;
	}
	return t;
})();
function crc32(bytes) {
	let c = 4294967295;
	for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 255] ^ c >>> 8;
	return (c ^ 4294967295) >>> 0;
}
var te = new TextEncoder();
function u16(v) {
	return new Uint8Array([v & 255, v >>> 8 & 255]);
}
function u32(v) {
	return new Uint8Array([
		v & 255,
		v >>> 8 & 255,
		v >>> 16 & 255,
		v >>> 24 & 255
	]);
}
function concat(parts) {
	let n = 0;
	for (const p of parts) n += p.length;
	const out = new Uint8Array(n);
	let o = 0;
	for (const p of parts) {
		out.set(p, o);
		o += p.length;
	}
	return out;
}
/**
* Writes `entries` to `sink` as a valid STORE zip. Entries are consumed
* one at a time from the async iterable — never collect them first.
* Resolves to the total archive size in bytes.
*/
async function writeStoreZip(entries, sink) {
	const central = [];
	let offset = 0;
	const DOS_TIME = 0;
	const DOS_DATE = 33;
	const emit = async (bytes) => {
		await sink.write(bytes);
		offset += bytes.length;
	};
	for await (const entry of entries) {
		const nameBytes = te.encode(entry.name);
		if (nameBytes.length > 65535) throw new Error(`zip entry name too long: ${entry.name}`);
		if (entry.bytes.length > 4294967295) throw new Error(`zip entry too large for ZIP32: ${entry.name}`);
		if (offset > 4294967295 || entry.bytes.length > 4294967295 || offset + 30 + nameBytes.length + entry.bytes.length > 4294967295) throw new Error("Backup exceeds the ZIP32 4 GiB limit; export a smaller backup or use sharded backup.");
		if (central.length >= 65535) throw new Error("Backup exceeds the ZIP32 65,535-entry limit; use sharded backup.");
		const crc = crc32(entry.bytes);
		const localOffset = offset;
		await emit(concat([
			u32(67324752),
			u16(20),
			u16(0),
			u16(0),
			u16(entry.dosTime ?? DOS_TIME),
			u16(entry.dosDate ?? DOS_DATE),
			u32(crc),
			u32(entry.bytes.length),
			u32(entry.bytes.length),
			u16(nameBytes.length),
			u16(0),
			nameBytes
		]));
		await emit(entry.bytes);
		central.push({
			nameBytes,
			crc,
			size: entry.bytes.length,
			offset: localOffset,
			dosTime: entry.dosTime ?? DOS_TIME,
			dosDate: entry.dosDate ?? DOS_DATE
		});
	}
	const cdStart = offset;
	const cdSizePlanned = central.reduce((n, r) => n + 46 + r.nameBytes.length, 0);
	const finalZipSize = cdStart + cdSizePlanned + 22;
	if (cdStart > 4294967295 || cdSizePlanned > 4294967295 || finalZipSize > 4294967295) throw new Error("Backup exceeds the ZIP32 4 GiB limit; use sharded backup.");
	for (const r of central) await emit(concat([
		u32(33639248),
		u16(20),
		u16(20),
		u16(0),
		u16(0),
		u16(r.dosTime),
		u16(r.dosDate),
		u32(r.crc),
		u32(r.size),
		u32(r.size),
		u16(r.nameBytes.length),
		u16(0),
		u16(0),
		u16(0),
		u16(0),
		u32(0),
		u32(r.offset),
		r.nameBytes
	]));
	const cdSize = offset - cdStart;
	if (cdSize !== cdSizePlanned) throw new Error("ZIP central-directory size accounting failed.");
	await emit(concat([
		u32(101010256),
		u16(0),
		u16(0),
		u16(central.length),
		u16(central.length),
		u32(cdSize),
		u32(cdStart),
		u16(0)
	]));
	return offset;
}
/** Collecting sink (tests, web fallback). */
function memoryZipSink() {
	const chunks = [];
	return {
		async write(b) {
			chunks.push(b);
		},
		bytes() {
			return concat(chunks);
		}
	};
}
async function readExact(it, state, n) {
	while (state.available < n) {
		const next = await it.next();
		if (next.done) throw new Error("Truncated ZIP entry");
		if (next.value.length === 0) continue;
		state.chunks.push(next.value);
		state.available += next.value.length;
	}
	const out = new Uint8Array(n);
	let written = 0;
	while (written < n) {
		const chunk = state.chunks[state.head];
		const take = Math.min(n - written, chunk.length - state.offset);
		out.set(chunk.subarray(state.offset, state.offset + take), written);
		written += take;
		state.offset += take;
		state.available -= take;
		if (state.offset === chunk.length) {
			state.head++;
			state.offset = 0;
			if (state.head > 64 && state.head * 2 > state.chunks.length) {
				state.chunks = state.chunks.slice(state.head);
				state.head = 0;
			}
		}
	}
	return out;
}
function u16read(b, o) {
	return b[o] | b[o + 1] << 8;
}
function u32read(b, o) {
	return (b[o] | b[o + 1] << 8 | b[o + 2] << 16 | b[o + 3] << 24) >>> 0;
}
async function* readStoreZipStream(chunks) {
	const state = {
		chunks: [],
		head: 0,
		offset: 0,
		available: 0
	};
	const it = chunks[Symbol.asyncIterator]();
	const seenNames = /* @__PURE__ */ new Set();
	for (;;) {
		const sig = u32read(await readExact(it, state, 4), 0);
		if (sig === 101010256 || sig === 33639248) {
			for (;;) if ((await it.next()).done) break;
			return;
		}
		if (sig !== 67324752) throw new Error("Unsupported ZIP record in streaming restore");
		const rest = await readExact(it, state, 26);
		const flags = u16read(rest, 2);
		const method = u16read(rest, 4);
		const expectedCrc = u32read(rest, 10);
		const compressed = u32read(rest, 14);
		const uncompressed = u32read(rest, 18);
		const nameLen = u16read(rest, 22);
		const extraLen = u16read(rest, 24);
		if (flags !== 0 || method !== 0 || compressed !== uncompressed) throw new Error("Streaming restore only supports STORE ZIP entries without data descriptors");
		const name = new TextDecoder().decode(await readExact(it, state, nameLen));
		if (!name || name.startsWith("/") || name.startsWith("\\") || /^[A-Za-z]:[\\/]/.test(name) || name.split(/[\\/]/).includes("..")) throw new Error(`Unsafe ZIP entry path: ${name}`);
		if (seenNames.has(name)) throw new Error(`Duplicate ZIP entry: ${name}`);
		seenNames.add(name);
		if (extraLen) await readExact(it, state, extraLen);
		const bytes = await readExact(it, state, compressed);
		if (crc32(bytes) !== expectedCrc) throw new Error(`ZIP checksum mismatch: ${name}`);
		yield {
			name,
			bytes
		};
	}
}
var KEY$1 = "ks:backup-log";
var VERSION = 1;
var listeners = /* @__PURE__ */ new Set();
var live = /* @__PURE__ */ new Set();
var externalLive = /* @__PURE__ */ new Set();
function createLiveChannel() {
	if (typeof window === "undefined") return null;
	if (typeof BroadcastChannel === "undefined") return null;
	try {
		const channel = new BroadcastChannel("ks:backup-log-live");
		if (typeof channel.addEventListener !== "function") {
			channel.close();
			return null;
		}
		channel.addEventListener("message", (event) => {
			const data = event.data;
			if (!data?.id) return;
			if (data.type === "begin") externalLive.add(data.id);
			else if (data.type === "finish") externalLive.delete(data.id);
		});
		return channel;
	} catch {
		return null;
	}
}
var liveChannel = createLiveChannel();
var cache = null;
if (typeof window !== "undefined") window.addEventListener("storage", (event) => {
	if (event.key === KEY$1) {
		cache = null;
		emit();
	}
});
function redact(value) {
	let out = String(value ?? "").replace(/(?:https?:\/\/api\.telegram\.org\/bot|\bbot)?(\d{6,12}):([A-Za-z0-9_-]{30,})/gi, (_m, id, secret) => `${id.slice(0, 6)}…:${secret.slice(0, 2)}…${secret.slice(-3)}`);
	out = out.replace(/(\b(?:chat[_ -]?id|chat)(?:\s*[:=]\s*|\s+))(-?\d{5,})/gi, (_m, prefix) => `${prefix}[redacted]`);
	out = out.replace(/("(?:chat_id|chatId)"\s*:\s*")(-?\d{5,})(")/gi, (_m, prefix, _id, suffix) => `${prefix}[redacted]${suffix}`);
	out = out.replace(/((?:"(?:passphrase|password|token|secret|api_key|api-key)"\s*:\s*|\b(?:passphrase|password|token|secret|api[-_ ]?key)\s*[:=]\s*|\b(?:passphrase|password)\s+(?:is|was|given|provided)\s+|\b(?:passphrase|password)\s+))("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[^\s,;]+)/gi, (match, prefix, secret) => {
		if (secret.includes("…")) return match;
		const cleanPrefix = prefix.replace(/\s*[:=]\s*$/, "").trimEnd();
		const quote = secret.startsWith("\"") || secret.startsWith("'") ? secret[0] : "";
		return `${cleanPrefix}: ${quote}[redacted]${quote}`;
	});
	out = out.replace(/\bBearer\s+[A-Za-z0-9._~+/-]+=*/gi, "Bearer [redacted]");
	out = out.replace(/((?:Authorization\s*:\s*|authorization\s*=\s*))(?!\[redacted\])(?:(?:Bearer|Basic|Digest|Token)\s+)?[^\s,;]+/gi, "$1[redacted]");
	return out;
}
function errorCodeFor(value) {
	const message = String(value instanceof Error ? value.message : value ?? "").toLowerCase();
	if (/wrong passphrase|bad passphrase|passphrase.*(incorrect|invalid)|incorrect.*passphrase/.test(message)) return "bad-passphrase";
	if (/\bhttp(?:\s+|:\/\/)?401\b|\bstatus\s*[:=]?\s*401\b|unauthorized|invalid bot token|rejected the bot token/.test(message)) return "telegram-401";
	if (/\bhttp(?:\s+|:\/\/)?429\b|\bstatus\s*[:=]?\s*429\b|too many requests|retry_after/.test(message)) return "telegram-429";
	if (/network|failed to fetch|fetch failed|couldn't reach telegram|internet connection/.test(message)) return "telegram-network";
	if (/chunk.*(missing|not found)|(missing|not found).*chunk/.test(message)) return "chunk-missing";
	if (/incomplete|incomplete session|complete backup/.test(message)) return "incomplete-session";
	if (/disk.*(full|space)|no space left|quota exceeded/.test(message)) return "disk-full";
	if (/permission|access denied|not allowed/.test(message)) return "permission-denied";
	if (/abort|cancelled|canceled/.test(message)) return "interrupted";
	return "unknown";
}
var STALE_MS = 15e3;
var HEARTBEAT_MS = 5e3;
var recheckTimer = null;
var startedMs = (e) => {
	const n = Date.parse(e.startedAt);
	return Number.isFinite(n) ? n : 0;
};
var oldestFirst = (entries) => [...entries].sort((a, b) => startedMs(a) - startedMs(b));
function readRaw() {
	try {
		if (typeof window === "undefined" || !window.localStorage) return [];
		const raw = window.localStorage.getItem(KEY$1);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.entries)) return [];
		return oldestFirst(parsed.entries).slice(-200);
	} catch {
		return [];
	}
}
function emit() {
	listeners.forEach((cb) => {
		try {
			cb();
		} catch {}
	});
}
/**
* A "running" entry nobody is working on any more means the app was killed
* mid-operation. Another window's live operation must not be mistaken for that,
* so an entry only counts as interrupted once its heartbeat is stale.
*/
function markInterrupted(entries, now) {
	let changed = false;
	let recheckInMs = null;
	return {
		entries: entries.map((e) => {
			if (e.status !== "running" || live.has(e.id) || externalLive.has(e.id)) return e;
			const seen = Date.parse(e.updatedAt ?? e.startedAt);
			const age = now - (Number.isFinite(seen) ? seen : 0);
			if (age < STALE_MS) {
				const wait = STALE_MS - age + 250;
				recheckInMs = recheckInMs == null ? wait : Math.min(recheckInMs, wait);
				return e;
			}
			changed = true;
			return {
				...e,
				status: "error",
				finishedAt: new Date(now).toISOString(),
				durationMs: Math.max(0, now - startedMs(e)),
				detail: {
					...e.detail,
					errorCode: "interrupted",
					errorMessage: "The operation was interrupted."
				}
			};
		}),
		changed,
		recheckInMs
	};
}
function persist(entries) {
	const stored = oldestFirst(entries).slice(-200);
	try {
		window.localStorage.setItem(KEY$1, JSON.stringify({
			v: VERSION,
			entries: stored
		}));
	} catch {}
	cache = [...markInterrupted(stored, Date.now()).entries].reverse();
	emit();
}
function load() {
	if (cache) return cache;
	const { entries, changed, recheckInMs } = markInterrupted(readRaw(), Date.now());
	cache = [...entries].reverse();
	if (changed) queueMicrotask(() => {
		try {
			const r = markInterrupted(readRaw(), Date.now());
			if (r.changed) persist(r.entries);
		} catch {}
	});
	if (recheckInMs != null && !recheckTimer) recheckTimer = setTimeout(() => {
		recheckTimer = null;
		cache = null;
		emit();
	}, recheckInMs);
	return cache;
}
function readLog() {
	return load();
}
function clearLog() {
	persist([]);
}
function subscribe(cb) {
	listeners.add(cb);
	return () => listeners.delete(cb);
}
function exportLogText() {
	return readLog().map((e) => {
		const d = e.detail;
		const detail = [
			d?.bytes != null ? `bytes=${d.bytes}` : null,
			d?.parts ? `parts=${d.parts.done}/${d.parts.total}` : null,
			d?.records != null ? `records=${d.records}` : null,
			d?.photos ? `photos=${d.photos.saved}/${d.photos.missing} missing` : null,
			d?.session ? `session=${d.session}` : null,
			d?.encrypted != null ? `encrypted=${d.encrypted}` : null,
			d?.errorCode ? `error=${d.errorCode}` : null,
			d?.errorMessage ? `message=${redact(d.errorMessage)}` : null,
			d?.retries != null ? `retries=${d.retries}` : null,
			d?.retryAfterMs != null ? `retryAfterMs=${d.retryAfterMs}` : null
		].filter(Boolean).join(" | ");
		return `${e.startedAt} | ${e.status.toUpperCase()} | ${e.kind} | ${e.summary}${e.device ? ` | device=${redact(e.device)}` : ""}${e.durationMs != null ? ` | ${e.durationMs}ms` : ""}${detail ? ` | ${detail}` : ""}`;
	}).join("\n");
}
function touch(id) {
	try {
		const raw = readRaw();
		if (!raw.some((e) => e.id === id)) return;
		window.localStorage.setItem(KEY$1, JSON.stringify({
			v: VERSION,
			entries: raw.map((e) => e.id === id ? {
				...e,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			} : e)
		}));
	} catch {}
}
function beginOp(kind, summary = "Backup operation") {
	const id = crypto.randomUUID();
	const startedAt = (/* @__PURE__ */ new Date()).toISOString();
	live.add(id);
	try {
		liveChannel?.postMessage({
			type: "begin",
			id
		});
	} catch {}
	const heartbeat = setInterval(() => touch(id), HEARTBEAT_MS);
	heartbeat.unref?.();
	const entry = {
		id,
		kind,
		status: "running",
		startedAt,
		updatedAt: startedAt,
		device: readDevice(),
		summary: redact(summary)
	};
	persist([...readRaw().filter((e) => e.id !== id), entry]);
	return {
		id,
		update(partial) {
			try {
				persist(readRaw().map((e) => e.id === id ? {
					...e,
					...partial,
					updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
					summary: redact(partial.summary ?? e.summary),
					detail: partial.detail ? {
						...e.detail,
						...partial.detail
					} : e.detail
				} : e));
			} catch {}
		},
		finish(status, summary, detail) {
			clearInterval(heartbeat);
			live.delete(id);
			try {
				liveChannel?.postMessage({
					type: "finish",
					id
				});
			} catch {}
			const finishedAt = (/* @__PURE__ */ new Date()).toISOString();
			const started = Date.parse(startedAt);
			persist(readRaw().map((e) => e.id === id ? {
				...e,
				status,
				finishedAt,
				updatedAt: finishedAt,
				durationMs: Number.isFinite(started) ? Date.parse(finishedAt) - started : void 0,
				summary: redact(summary),
				detail: detail ? {
					...e.detail,
					...detail,
					errorMessage: detail.errorMessage ? redact(detail.errorMessage) : void 0
				} : e.detail
			} : e));
			if (kind === "local-export" || kind === "telegram-upload" || kind === "auto-backup") updateBackupStatus(status, summary);
		}
	};
}
function readDevice() {
	try {
		return typeof window === "undefined" ? void 0 : window.localStorage.getItem("ks:device-label") || void 0;
	} catch {
		return;
	}
}
function updateBackupStatus(status, summary) {
	try {
		writeAppSettings({
			...readAppSettings(),
			...status === "success" || status === "warning" ? {
				lastBackupAt: (/* @__PURE__ */ new Date()).toISOString(),
				lastBackupError: null,
				lastBackupErrorAt: null
			} : status === "error" ? {
				lastBackupError: redact(summary),
				lastBackupErrorAt: (/* @__PURE__ */ new Date()).toISOString()
			} : {}
		});
	} catch {}
}
var BACKUP_TABLES = DATA_TABLES;
var internalRestoreOptions = /* @__PURE__ */ new WeakMap();
/** Internal-only restore controls. These are kept outside BackupFile so they
* cannot be forged by imported JSON or normal .db backups. */
function setInternalRestoreOptions(backup, options) {
	internalRestoreOptions.set(backup, { ...options });
}
function getInternalRestoreOptions(backup) {
	return internalRestoreOptions.get(backup) ?? {};
}
/**
* Normalize rows from older backup schema versions before validation/write.
* Opening Dexie at the current schema does NOT run historical upgrade hooks
* against rows being bulkPut from a backup, so restore must apply any
* data-shape backfills explicitly. This is deliberately conservative: only
* fields whose historical upgrade contract is known are filled.
*/
function normalizeBackupForCurrentSchema(backup) {
	const schema = Number(backup.schema_version ?? 1);
	if (!Number.isSafeInteger(schema) || schema < 1) throw new Error("Backup has an invalid schema version");
	if (schema >= 20) return backup;
	const tables = { ...backup.tables };
	if (Array.isArray(tables["turf_bookings"])) tables["turf_bookings"] = tables["turf_bookings"].map((row) => row ? moveEarlyMorningToPreviousDay(row) : row);
	if (schema >= 5) return {
		...backup,
		tables
	};
	if (Array.isArray(tables["snack_sales"])) tables["snack_sales"] = tables["snack_sales"].map((row) => row && row["merged_into_bill_id"] === void 0 ? {
		...row,
		merged_into_bill_id: null
	} : row);
	return {
		...backup,
		tables
	};
}
/** JSON with sorted object keys, so equal records compare equal regardless of
* key insertion order (IndexedDB vs JSON-parsed rows). */
function stableStringify(v) {
	if (Array.isArray(v)) return `[${v.map(stableStringify).join(",")}]`;
	if (v && typeof v === "object") return `{${Object.keys(v).filter((k) => v[k] !== void 0).sort().map((k) => `${JSON.stringify(k)}:${stableStringify(v[k])}`).join(",")}}`;
	return JSON.stringify(v) ?? "null";
}
/**
* Reads every local table, plus every receipt photo, into one portable
* snapshot. Photos come from `db.receipts` — `uploadReceipt` (expenses.ts)
* mirrors every photo there on every platform (not just the browser/PWA
* build), so this one Dexie table is always the complete set regardless of
* whether the device also keeps an on-disk copy under `Documents/TurfApp`.
*/
/** Snapshot / restore the theme + layout localStorage keys so the backup
* truly carries EVERYTHING (theme profiles, custom theme, mode, layout and
* applied preset), not just the IndexedDB tables. */
function captureThemeLayout() {
	const theme = {};
	for (const k of [
		"app-theme-profiles",
		"app-custom-theme",
		"app-custom-theme-css",
		"app-theme-mode"
	]) theme[k] = typeof window === "undefined" ? null : window.localStorage.getItem(k);
	const layout = {};
	for (const k of [
		"ks:layout-active",
		"ks:layout-presets",
		"ks:layout-applied-preset",
		"ks:settings-order-version",
		"ks:nav-order-version"
	]) layout[k] = typeof window === "undefined" ? null : window.localStorage.getItem(k);
	return {
		theme,
		layout
	};
}
function applyThemeLayout(theme, layout) {
	if (typeof window === "undefined") return;
	for (const [k, v] of Object.entries(theme ?? {})) if (v != null) window.localStorage.setItem(k, v);
	for (const [k, v] of Object.entries(layout ?? {})) if (v != null) window.localStorage.setItem(k, v);
	reloadLayoutFromStorage();
}
/** Snapshot / restore ALL localStorage settings (print, business ops,
* app settings, step settings) so the backup holds everything, not just
* IndexedDB tables + theme/layout. */
/** Every user-setting key family: layout arrangement, theme, print, UPI /
* app settings, sort + UI prefs, first-run checklist, seed markers. */
var PORTABLE_SETTING_PREFIXES = [
	"ks:",
	"app-",
	"sn-",
	"first-run-",
	"truff:"
];
function isPortableSettingKey(k) {
	return PORTABLE_SETTING_PREFIXES.some((p) => k.startsWith(p));
}
function captureLocalSettings() {
	const out = {};
	try {
		const keys = Object.keys(window.localStorage);
		for (const k of keys) if (isPortableSettingKey(k) && !k.startsWith("__migration_imported__:") && !k.startsWith("__migration_restore__:") && !k.startsWith("__telegram_restore__") && !k.startsWith("__telegram_restore_snapshot__") && !k.startsWith("ks:telegram-backup") && k !== "ks:backup-log" && !/(token|passphrase|password|secret|api[-_]?key|credential|private[-_]?key|access[-_]?key)/i.test(k)) out[k] = window.localStorage.getItem(k);
	} catch {}
	return out;
}
function applyLocalSettings(saved) {
	if (!saved || typeof window === "undefined") return;
	for (const [k, v] of Object.entries(saved)) {
		if (k.startsWith("ks:telegram-backup") || k === "ks:backup-log") continue;
		if (/(token|passphrase|password|secret|api[-_]?key|credential)/i.test(k)) continue;
		if (v != null) window.localStorage.setItem(k, v);
	}
	settingsRestoredPending = true;
}
/** True after a restore wrote settings that the running screens cached. */
var settingsRestoredPending = false;
/**
* Settings (theme, layout arrangement, print, UPI, app settings…) are read
* once and cached by many screens. After a restore wrote them, reload the
* app so every screen picks up the restored values.
*/
function reloadIfSettingsRestored(delayMs = 1200) {
	if (!settingsRestoredPending || typeof window === "undefined") return false;
	settingsRestoredPending = false;
	window.setTimeout(() => window.location.reload(), delayMs);
	return true;
}
/**
* Reads one receipt photo's bytes from the platform's source of truth —
* on disk for desktop/Android (R2: IndexedDB rows there carry no blob),
* the Dexie blob on web. One photo is live in memory at a time; callers
* must stream, never collect (rule 2).
*/
async function readStoredReceiptBytes(path) {
	const row = await db.receipts.get(path);
	if (row?.blob) return new Uint8Array(await row.blob.arrayBuffer());
	if (isDesktop()) return readAppDocument(path);
	throw new Error(`Receipt photo missing from this device: ${path}`);
}
var restoreJournalKey = (backupId) => `__migration_restore__:${backupId}`;
async function readRestoreJournal(backupId) {
	if (!backupId) return null;
	const row = await db.app_settings.get(restoreJournalKey(backupId));
	if (!row || typeof row.value !== "string") return null;
	try {
		const parsed = JSON.parse(row.value);
		if (parsed.backupId !== backupId || !Array.isArray(parsed.completedPhotos)) return null;
		return parsed;
	} catch {
		return null;
	}
}
async function writeRestoreJournal(journal) {
	await db.app_settings.put({
		key: restoreJournalKey(journal.backupId),
		value: JSON.stringify({
			...journal,
			updatedAt: nowIso()
		})
	});
}
async function cleanupStaleBackupArtifacts(protectedPaths = /* @__PURE__ */ new Set()) {
	if (!isDesktop()) return;
	try {
		const { readDir } = await import("../_libs/tauri-apps__plugin-fs.mjs").then((n) => n.t);
		const { baseDir } = await (async () => {
			return (await import("./desktop-dn9qHbF3.mjs").then((n) => n.l).then((n) => n.c)).getAppDocsBaseForInternalUse();
		})();
		const { remove } = await import("../_libs/tauri-apps__plugin-fs.mjs").then((n) => n.t);
		for (const root of ["Exports", "Receipts"]) {
			const entries = await readDir(`TurfApp/${root}`, { baseDir });
			for (const entry of entries) {
				const name = entry.name ?? "";
				const stale = root === "Exports" && name.startsWith(".") && (name.includes(".partial") || name.includes(".previous") || name.startsWith(".restore-")) || root === "Receipts" && (name === ".restore-staging" || name === ".restore-rollback");
				const relative = `${root}/${name}`;
				if (stale && ![...protectedPaths].some((protectedPath) => protectedPath === relative || protectedPath.startsWith(`${relative}/`))) await remove(`TurfApp/${root}/${name}`, {
					baseDir,
					recursive: true
				}).catch(() => {});
			}
		}
	} catch {}
}
async function recoverPendingNativeRestoreSessions() {
	if (!isDesktop()) return;
	const rows = await db.app_settings.toArray();
	const protectedPaths = /* @__PURE__ */ new Set();
	for (const row of rows) {
		if (!row.key.startsWith("__migration_restore__:") || typeof row.value !== "string") continue;
		try {
			const journal = JSON.parse(row.value);
			if (!journal?.backupId || !journal.nativePhase) continue;
			for (const item of journal.nativeStaged ?? []) protectedPaths.add(item.temp);
			for (const pair of journal.nativeBackups ?? []) protectedPaths.add(pair.temp);
			try {
				await recoverNativeRestoreJournal(journal);
			} catch {}
		} catch {}
	}
	await cleanupStaleBackupArtifacts(protectedPaths);
}
async function recoverNativeRestoreJournal(journal) {
	if (!isDesktop() || !journal.nativePhase) return;
	const staged = journal.nativeStaged ?? [];
	const created = journal.nativeCreated ?? [];
	const backups = journal.nativeBackups ?? [];
	const items = journal.nativeItems ?? [];
	if (!journal.metadataApplied && (journal.nativePhase === "promoting" || journal.nativePhase === "files-promoted")) {
		const incomingFinals = new Set(staged.map((item) => item.final));
		const replacedPaths = new Set(backups.map((pair) => pair.original));
		const stateByPath = new Map(items.map((item) => [item.final, item.state]));
		for (const path of incomingFinals) {
			const state = stateByPath.get(path);
			if (replacedPaths.has(path)) {
				const pair = backups.find((b) => b.original === path);
				const backupExists = !!pair && await appDocumentExists(pair.temp);
				if (state === "promoted" || state === "deleted") {
					if (backupExists) {
						try {
							await removeAppDocument(path);
						} catch {}
						try {
							await moveAppDocument(pair.temp, path);
						} catch {}
					}
				} else if (state === "backed-up") {
					if (backupExists) if (await appDocumentExists(path)) try {
						await removeAppDocument(pair.temp);
					} catch {}
					else try {
						await moveAppDocument(pair.temp, path);
					} catch {}
				}
			} else if (state === "promoted" || state === "deleted") try {
				await removeAppDocument(path);
			} catch {}
		}
		for (const path of created) if (!replacedPaths.has(path) && !incomingFinals.has(path)) try {
			await removeAppDocument(path);
		} catch {}
		for (const pair of backups) try {
			if (await appDocumentExists(pair.temp)) await removeAppDocument(pair.temp);
		} catch {}
		for (const item of staged) try {
			await removeAppDocument(item.temp);
		} catch {}
	} else {
		for (const item of staged) try {
			await removeAppDocument(item.temp);
		} catch {}
		for (const pair of backups) try {
			await removeAppDocument(pair.temp);
		} catch {}
	}
	const settingsToApply = journal.mode === "merge" ? void 0 : journal.metadataApplied ? journal.localSettingsAfter : journal.localSettingsBefore;
	if (settingsToApply && typeof window !== "undefined") try {
		for (const k of Object.keys(window.localStorage)) if (isPortableSettingKey(k) && !k.startsWith("ks:telegram-backup") && k !== "ks:backup-log" && !/(token|passphrase|password|secret|api[-_]?key|credential|private[-_]?key|access[-_]?key)/i.test(k) && !Object.prototype.hasOwnProperty.call(settingsToApply, k)) window.localStorage.removeItem(k);
		for (const [k, v] of Object.entries(settingsToApply)) {
			if (k.startsWith("ks:telegram-backup") || k === "ks:backup-log") continue;
			if (v != null) window.localStorage.setItem(k, v);
			else window.localStorage.removeItem(k);
		}
		reloadLayoutFromStorage();
	} catch {}
	await db.app_settings.delete(restoreJournalKey(journal.backupId));
}
async function buildBackup(onProgress) {
	onProgress?.({ phase: "preparing" });
	const snapshot = await db.transaction("r", [
		...BACKUP_TABLES.map((t) => table(t)),
		db.receipts,
		db.receipt_hashes
	], async () => {
		const tables = {};
		for (const t of BACKUP_TABLES) tables[t] = await table(t).toArray();
		return {
			tables,
			receiptRows: (await db.receipts.toArray()).map((r) => ({
				path: String(r.path),
				size: r.size ?? r.blob?.size ?? 0,
				created_at: String(r.created_at)
			})),
			receiptHashes: await db.receipt_hashes.toArray()
		};
	});
	const tables = snapshot.tables;
	if (tables["app_settings"]) tables["app_settings"] = tables["app_settings"].filter((row) => {
		const key = String(row["key"] ?? "");
		return !key.startsWith("__migration_") && !key.startsWith("__telegram_");
	});
	const hashesByPath = new Map(snapshot.receiptHashes.map((h) => [h.path, h.sha256]));
	const receiptRowsByPath = new Map(snapshot.receiptRows.map((r) => [r.path, r]));
	const referencedPaths = /* @__PURE__ */ new Set();
	for (const row of tables["expenses"] ?? []) {
		const path = typeof row["receipt_path"] === "string" ? row["receipt_path"] : "";
		if (!path) continue;
		if (!isSafeReceiptPath(path)) throw new Error(`Invalid receipt path in expense ${String(row["id"] ?? "unknown")}: ${path}`);
		referencedPaths.add(path);
	}
	for (const row of tables["investments"] ?? []) {
		const path = typeof row["receipt_path"] === "string" ? row["receipt_path"] : "";
		if (!path) continue;
		if (!isSafeReceiptPath(path)) throw new Error(`Invalid receipt path in investment ${String(row["id"] ?? "unknown")}: ${path}`);
		referencedPaths.add(path);
	}
	for (const row of tables["bills"] ?? []) {
		const path = typeof row["receipt_path"] === "string" ? row["receipt_path"] : "";
		if (!path) continue;
		if (!isSafeReceiptPath(path)) throw new Error(`Invalid receipt path in bill ${String(row["id"] ?? "unknown")}: ${path}`);
		referencedPaths.add(path);
	}
	const photoManifest = [];
	const warnings = [];
	const unavailablePhotos = /* @__PURE__ */ new Set();
	for (const path of referencedPaths) {
		const row = receiptRowsByPath.get(path);
		let size = row?.size ?? 0;
		let sha256 = hashesByPath.get(path);
		try {
			const bytes = await readStoredReceiptBytes(path);
			const actualHash = await sha256Hex(bytes);
			if (sha256 && sha256.toLowerCase() !== actualHash.toLowerCase()) {
				unavailablePhotos.add(path);
				warnings.push(`Receipt photo is corrupt or changed at rest: ${path}`);
				continue;
			}
			if (!size || size !== bytes.length || !sha256) {
				size = bytes.length;
				sha256 = actualHash;
			}
			photoManifest.push({
				path,
				sha256,
				size,
				created_at: row?.created_at ?? (/* @__PURE__ */ new Date()).toISOString()
			});
		} catch (e) {
			unavailablePhotos.add(path);
			warnings.push(`Receipt photo is missing or unreadable: ${path}`);
		}
	}
	if (unavailablePhotos.size) {
		for (const row of tables["expenses"] ?? []) if (typeof row["receipt_path"] === "string" && unavailablePhotos.has(row["receipt_path"])) row["receipt_path"] = null;
		for (const row of tables["investments"] ?? []) if (typeof row["receipt_path"] === "string" && unavailablePhotos.has(row["receipt_path"])) row["receipt_path"] = null;
		for (const row of tables["bills"] ?? []) if (typeof row["receipt_path"] === "string" && unavailablePhotos.has(row["receipt_path"])) row["receipt_path"] = null;
	}
	const MAX_PHOTO_ENTRIES = 5e4;
	const MAX_PHOTO_BYTES = 8589934592;
	const totalPhotoBytes = photoManifest.reduce((sum, entry) => sum + entry.size, 0);
	if (photoManifest.length > MAX_PHOTO_ENTRIES || totalPhotoBytes > MAX_PHOTO_BYTES) throw new Error(`This backup contains ${photoManifest.length.toLocaleString()} receipt photos (${Math.round(totalPhotoBytes / 1048576)} MiB), which exceeds the safe restore limit of 50,000 photos / 8 GiB. Repair/archive photos or use Telegram sharded backup before exporting.`);
	const exportedPhotoPaths = new Set(photoManifest.map((entry) => entry.path));
	const receiptHashes = snapshot.receiptHashes.filter((hash) => exportedPhotoPaths.has(hash.path));
	const { theme, layout } = captureThemeLayout();
	const localSettings = Object.fromEntries(Object.entries(captureLocalSettings()).filter(([key]) => !key.startsWith("__migration_imported__:") && !key.startsWith("__migration_restore__:") && !key.startsWith("__telegram_restore__") && !key.startsWith("__telegram_restore_snapshot__") && !key.startsWith("ks:telegram-backup") && key !== "ks:backup-log"));
	return {
		backup_id: crypto.randomUUID(),
		schema_version: db.verno,
		app_version: {
			"BASE_URL": "/",
			"DEV": false,
			"MODE": "production",
			"PROD": true,
			"SSR": true,
			"TSS_DEV_SERVER": "false",
			"TSS_DEV_SSR_STYLES_BASEPATH": "/",
			"TSS_DEV_SSR_STYLES_ENABLED": "true",
			"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
			"TSS_INLINE_CSS_ENABLED": "false",
			"TSS_ROUTER_BASEPATH": "",
			"TSS_SERVER_FN_BASE": "/_serverFn/"
		}["VITE_APP_VERSION"] ?? "r17",
		format: "turf-snack-ledger",
		version: 5,
		exported_at: (/* @__PURE__ */ new Date()).toISOString(),
		tables,
		photo_manifest: photoManifest,
		receipt_hashes: receiptHashes,
		theme,
		layout,
		localSettings,
		partial: warnings.length > 0,
		warnings
	};
}
function backupFileName() {
	return `turf-ledger-${istTimestampKey()}.db`;
}
/**
* Saves a backup to disk. In the browser/PWA this is a Blob + `<a download>`
* click (fire-and-forget, no result). In the desktop shell it opens a native
* Save dialog via `tauri-plugin-dialog` + `tauri-plugin-fs`; returns the path
* the user chose, or `null` if they cancelled the dialog.
*
* Android is matched before the generic desktop branch and does NOT use that
* Save dialog: `tauri-plugin-dialog`'s `save()` hands back a `content://`
* URI on Android that `tauri-plugin-fs`'s `writeFile()` cannot write to — it
* does not throw, it just silently produces a 0-byte file (see
* `saveExportFile`'s doc comment in desktop.ts). That's a real correctness
* risk here specifically, since `archiveYear` in archive.ts (which shares
* this same dialog+fs pattern) deletes local rows once its own download
* reports success — a silently-empty backup would mean deleted data with no
* usable copy anywhere. Android instead writes through the bundled
* `android-save` plugin straight into the public Downloads folder, with no
* dialog and thus no "cancelled" outcome — just saved or not.
*
* The file this writes is encrypted (see `encryptFullBackupBytes` in
* backup-crypto.ts) — this is the single-file `.db` export people are most
* likely to copy to a USB drive, email, or drop in a shared cloud folder, so
* it gets the same AES-256-GCM treatment the Telegram full backup and year
* archive already had; there's no plaintext branch left. `encryptFullBackupBytes`
* throws a clear, actionable error if no backup passphrase has been set yet
* (Settings → Backup encryption) rather than silently falling back to
* plaintext.
*
* Kept async (the browser branch always did the work synchronously, so
* existing unawaited call sites keep working unchanged) so BackupCard/
* ArchiveCard can `await` it to know whether a desktop save was cancelled
* (or an Android save failed).
*/
/**
* Serializes a backup for download. Version 1/2 keep their plain-JSON form.
* Version 3 (R4) becomes a zip container — `backup.json` (tables + photo
* manifest, tiny) plus each photo at `photos/<path>` — built with
* `streamFiles` + STORE so peak memory stays one photo regardless of how
* many receipts exist; the previous version-2 form put every photo's
* base64 into ONE giant JSON string, which could not be built at all for
* tens of thousands of receipts.
*/
/**
* Streams a backup to `sink`. Version 1/2 write their plain JSON; version 3
* (R4/R7) writes a STORE zip — `backup.json` first, then each photo at
* `photos/<path>` in manifest order — via the bounded-memory streaming
* writer: one photo is live at a time regardless of archive size. This is
* the production path for desktop exports (file sink) and the basis of
* `serializeBackupBytes`.
*/
async function serializeBackupToSink(backup, sink) {
	if (backup.version < 3) {
		const json = new TextEncoder().encode(JSON.stringify(backup));
		await sink.write(json);
		return json.length;
	}
	async function* entries() {
		yield {
			name: "backup.json",
			bytes: new TextEncoder().encode(JSON.stringify(backup))
		};
		for (const entry of backup.photo_manifest ?? []) {
			const bytes = await readStoredReceiptBytes(entry.path);
			if (bytes.length !== entry.size || (await sha256Hex(bytes)).toLowerCase() !== entry.sha256.toLowerCase()) throw new Error(`Receipt photo "${entry.path}" is corrupt or changed at rest — export aborted. Re-run backup after repairing the receipt.`);
			yield {
				name: `photos/${entry.path}`,
				bytes
			};
		}
	}
	return writeStoreZip(entries(), sink);
}
async function serializeBackupBytes(backup) {
	const sink = memoryZipSink();
	await serializeBackupToSink(backup, sink);
	return sink.bytes();
}
/**
* R7 desktop export: streams a v3 backup to `<AppDocs>/TurfApp/Exports/<name>`
* (chunked-AEAD encrypted) without materializing the container. Passphrase
* is supplied explicitly so tests can exercise the full branch; the UI
* path obtains it from secure storage via `downloadBackup`.
*/
async function streamBackupToDisk(backup, name, passphrase, onProgress) {
	const { appendToAppDocument, appDocumentExists, removeAppDocument, moveAppDocument } = await import("./desktop-dn9qHbF3.mjs").then((n) => n.l).then((n) => n.c);
	const { createChunkedEncryptor } = await import("./backup-crypto-B3vkNlrP.mjs").then((n) => n.r).then((n) => n.r);
	const outPath = `Exports/${name}`;
	const tempPath = `Exports/.${name}.${Date.now()}.partial`;
	const previousPath = `Exports/.${name}.${Date.now()}.previous`;
	if (await appDocumentExists(tempPath)) await removeAppDocument(tempPath);
	if (await appDocumentExists(previousPath)) await removeAppDocument(previousPath);
	let movedPrevious = false;
	let bytesWritten = 0;
	try {
		onProgress?.({ phase: "encrypting" });
		const enc = await createChunkedEncryptor(passphrase, { write: (chunk) => {
			bytesWritten += chunk.byteLength;
			onProgress?.({
				phase: "encrypting",
				bytesDone: bytesWritten
			});
			return appendToAppDocument(tempPath, chunk);
		} });
		await serializeBackupToSink(backup, { write: (chunk) => enc.write(chunk) });
		await enc.finish();
		if (await appDocumentExists(outPath)) {
			await moveAppDocument(outPath, previousPath);
			movedPrevious = true;
		}
		try {
			await moveAppDocument(tempPath, outPath);
		} catch (publishError) {
			if (movedPrevious) try {
				await moveAppDocument(previousPath, outPath);
			} catch {}
			throw publishError;
		}
		if (movedPrevious) await removeAppDocument(previousPath);
		return outPath;
	} catch (e) {
		try {
			await removeAppDocument(tempPath);
		} catch {}
		throw e;
	}
}
async function downloadBackupImpl(backup, name = backupFileName(), onProgress) {
	if (isDesktop() && !isAndroid() && backup.version >= 3) {
		const { readBackupPassphrase } = await import("./backup-passphrase-Do1YAInN.mjs").then((n) => n.t).then((n) => n.t);
		const passphrase = await readBackupPassphrase();
		if (!passphrase) {
			const { NoPassphraseSetError } = await import("./backup-crypto-B3vkNlrP.mjs").then((n) => n.r).then((n) => n.r);
			throw new NoPassphraseSetError();
		}
		return streamBackupToDisk(backup, name, passphrase, onProgress);
	}
	if (isAndroid() && backup.version >= 3) {
		const { readBackupPassphrase } = await import("./backup-passphrase-Do1YAInN.mjs").then((n) => n.t).then((n) => n.t);
		const { createChunkedEncryptor } = await import("./backup-crypto-B3vkNlrP.mjs").then((n) => n.r).then((n) => n.r);
		const passphrase = await readBackupPassphrase();
		if (!passphrase) {
			const { NoPassphraseSetError } = await import("./backup-crypto-B3vkNlrP.mjs").then((n) => n.r).then((n) => n.r);
			throw new NoPassphraseSetError();
		}
		const out = await beginAndroidExportStream(name, "application/octet-stream");
		try {
			onProgress?.({ phase: "encrypting" });
			const enc = await createChunkedEncryptor(passphrase, { write: out.write });
			await serializeBackupToSink(backup, { write: (chunk) => enc.write(chunk) });
			await enc.finish();
			onProgress?.({ phase: "finalizing" });
			const result = await out.finish();
			if (!result.saved) throw new Error(`Couldn't save the backup: ${result.error ?? "unknown reason"}`);
			return result.path ?? name;
		} catch (e) {
			await out.abort();
			throw e;
		}
	}
	onProgress?.({ phase: "compressing" });
	const plainBytes = await serializeBackupBytes(backup);
	onProgress?.({
		phase: "encrypting",
		bytesDone: 0,
		bytesTotal: plainBytes.byteLength
	});
	const bytes = await encryptFullBackupBytes(plainBytes);
	if (isAndroid()) {
		onProgress?.({
			phase: "writing",
			bytesDone: 0,
			bytesTotal: bytes.byteLength
		});
		const result = await saveExportFile(bytes, name, "application/octet-stream");
		if (!result.saved) throw new Error(`Couldn't save the backup: ${result.error ?? "unknown reason"}`);
		return result.path ?? name;
	}
	if (isDesktop()) {
		const { save } = await import("../_libs/tauri-apps__plugin-dialog.mjs").then((n) => n.t);
		const { writeFile } = await import("../_libs/tauri-apps__plugin-fs.mjs").then((n) => n.t);
		const path = await save({
			defaultPath: name,
			filters: [{
				name: "Ledger backup",
				extensions: ["db", "json"]
			}]
		});
		if (!path) return null;
		await writeFile(path, bytes);
		return path;
	}
	const blob = new Blob([bytes.slice().buffer], { type: "application/octet-stream" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = name;
	a.click();
	URL.revokeObjectURL(url);
	return name;
}
/** Native picker variant used by the bounded-memory restore path. */
async function pickBackupFilePath() {
	const { open } = await import("../_libs/tauri-apps__plugin-dialog.mjs").then((n) => n.t);
	const path = await open({
		multiple: false,
		...isAndroid() ? {} : { filters: [{
			name: "Ledger backup",
			extensions: ["db", "json"]
		}] }
	});
	return !path || Array.isArray(path) ? null : path;
}
var pendingPhotoZip = null;
/**
* A decoded backup may be parsed into a BackupFile and then sit in the
* confirmation UI while another file is decoded. Keep the photo source tied
* to that exact BackupFile instead of relying on one process-global slot.
*/
var photoSourceByBackup = /* @__PURE__ */ new WeakMap();
var activePhotoSources = /* @__PURE__ */ new Set();
/** Test hook: drop any stashed container. */
function clearPendingPhotoZip() {
	const source = pendingPhotoZip;
	pendingPhotoZip = null;
	if (source && !activePhotoSources.has(source)) source.cleanup().catch(() => {});
}
async function decodeBackupBytes(bytes, passphraseOverride, onProgress) {
	onProgress?.({
		phase: "reading",
		bytesDone: 0,
		bytesTotal: bytes.byteLength
	});
	const isZipContainer = bytes.byteLength >= 4 && bytes[0] === 80 && bytes[1] === 75 && bytes[2] === 3 && bytes[3] === 4;
	if (bytes.byteLength > 67108864 && !(bytes[0] === 84 && bytes[1] === 83 && bytes[2] === 76 && bytes[3] === 69) && !isZipContainer) throw new Error("This legacy backup is larger than 64 MiB and uses the pre-R7 single-shot format. It cannot be streamed safely by this build; restore it with the original/older build that created it, then create a new R17 backup.");
	if (bytes.byteLength > 4294967295) throw new Error("Backup exceeds the supported ZIP32/container size limit; use sharded backup.");
	const plain = await decryptFullBackupBytes(bytes, passphraseOverride);
	onProgress?.({
		phase: "verifying",
		bytesDone: bytes.byteLength,
		bytesTotal: bytes.byteLength
	});
	if (plain[0] === 80 && plain[1] === 75 && plain[2] === 3 && plain[3] === 4) {
		const zip = await (await import("../_libs/exceljs~BillsTab-DM-vnrK0~CustomersTab-vdIPA3Yd~ExpensesTab-Cux4RBga~InvestmentsTab-D~l9ndpg1h+[...].mjs").then((n) => /* @__PURE__ */ __toESM(n.t()))).default.loadAsync(plain);
		const jsonEntry = zip.files["backup.json"];
		if (!jsonEntry || jsonEntry.dir) throw new Error("Not a valid ledger backup file");
		const old = pendingPhotoZip;
		pendingPhotoZip = {
			async read(path) {
				const entry = zip.files[`photos/${path}`];
				if (!entry) throw new Error(`Receipt photo "${path}" is missing from the backup.`);
				return entry.async("uint8array");
			},
			async cleanup() {}
		};
		if (old && !activePhotoSources.has(old)) old.cleanup().catch(() => {});
		return jsonEntry.async("string");
	}
	pendingPhotoZip = null;
	return new TextDecoder().decode(plain);
}
/**
* Native/desktop restore path. The selected file is opened as a Tauri
* FileHandle and decrypted as a stream. Version-3 ZIP entries are extracted
* one at a time into app-private temporary files; the encrypted container and
* complete plaintext ZIP are never materialized in JavaScript memory.
*/
async function decodeBackupFile(path, passphraseOverride, onProgress) {
	if (isAndroid() && /^content:\/\//i.test(path)) try {
		const { invoke } = await import("../_libs/tauri-apps__api.mjs").then((n) => n.r);
		const { path: privatePath } = await invoke("plugin:android-save|copy_uri_to_private_file", { payload: {
			uri: path,
			fileName: `restore-${Date.now()}.db`
		} });
		try {
			return await decodeBackupFile(privatePath, passphraseOverride, onProgress);
		} finally {
			await invoke("plugin:android-save|delete_private_file", { payload: { path: privatePath } }).catch(() => {});
		}
	} catch (e) {
		throw new Error(`Android could not read the selected backup document: ${e instanceof Error ? e.message : String(e)}`);
	}
	const { open } = await import("../_libs/tauri-apps__plugin-fs.mjs").then((n) => n.t);
	const { SeekMode } = await import("../_libs/tauri-apps__plugin-fs.mjs").then((n) => n.t);
	const file = await open(path, { read: true });
	try {
		const first = /* @__PURE__ */ new Uint8Array(5);
		let got = 0;
		while (got < first.length) {
			const n = await file.read(first.subarray(got));
			if (n == null || n === 0) break;
			got += n;
		}
		await file.seek(0, SeekMode.Start);
		if (!(got >= 5 && first[0] === 84 && first[1] === 83 && first[2] === 76 && first[3] === 69 && (first[4] === 2 || first[4] === 3))) {
			const stat = await file.stat();
			if (typeof stat.size === "number" && stat.size > 67108864) throw new Error("This legacy backup is larger than 64 MiB and uses the pre-R7 single-shot format. It cannot be streamed safely by this build; restore it with the original/older build that created it, then create a new R17 backup.");
			const { readFile } = await import("../_libs/tauri-apps__plugin-fs.mjs").then((n) => n.t);
			return decodeBackupBytes(await readFile(path), passphraseOverride, onProgress);
		}
		const source = { async *[Symbol.asyncIterator]() {
			const buf = /* @__PURE__ */ new Uint8Array(1048576);
			for (;;) {
				const n = await file.read(buf);
				if (n == null || n === 0) return;
				yield buf.slice(0, n);
			}
		} };
		const { decryptChunkedStream } = await import("./backup-crypto-B3vkNlrP.mjs").then((n) => n.r).then((n) => n.r);
		const tempDir = `Exports/.restore-${Date.now()}-${Math.random().toString(36).slice(2)}`;
		const tempFiles = /* @__PURE__ */ new Set();
		const stagedPhotos = /* @__PURE__ */ new Map();
		let extractedPhotoBytes = 0;
		let photoEntryCount = 0;
		const MAX_PHOTO_ENTRIES = 5e4;
		const MAX_EXTRACTED_PHOTO_BYTES = 8589934592;
		let json = "";
		try {
			for await (const entry of readStoreZipStream(decryptChunkedStream(source, passphraseOverride))) {
				if (entry.name === "backup.json") {
					if (json) throw new Error("Backup contains duplicate backup.json entries");
					json = new TextDecoder().decode(entry.bytes);
					continue;
				}
				if (entry.name.startsWith("photos/") && entry.name.length > 7) {
					const photoPath = entry.name.slice(7);
					if (!isSafeReceiptPath(photoPath)) throw new Error(`Backup contains an unsafe receipt path: ${photoPath}`);
					if (stagedPhotos.has(photoPath)) throw new Error(`Backup contains duplicate receipt photo: ${photoPath}`);
					photoEntryCount++;
					extractedPhotoBytes += entry.bytes.length;
					if (photoEntryCount > MAX_PHOTO_ENTRIES || extractedPhotoBytes > MAX_EXTRACTED_PHOTO_BYTES) throw new Error("Backup contains too many or too many bytes of receipt photos");
					const tempPath = `${tempDir}/photo-${photoEntryCount}.bin`;
					await saveToAppDocuments(tempPath, entry.bytes);
					tempFiles.add(tempPath);
					stagedPhotos.set(photoPath, tempPath);
				}
			}
		} catch (e) {
			for (const p of tempFiles) try {
				await removeAppDocument(p);
			} catch {}
			throw e;
		}
		if (!json) {
			for (const p of tempFiles) try {
				await removeAppDocument(p);
			} catch {}
			throw new Error("Not a valid ledger backup file");
		}
		const previous = pendingPhotoZip;
		pendingPhotoZip = {
			async read(photoPath) {
				const tempPath = stagedPhotos.get(photoPath);
				if (!tempPath) throw new Error(`Receipt photo "${photoPath}" is missing from the backup.`);
				const { readAppDocument } = await import("./desktop-dn9qHbF3.mjs").then((n) => n.l).then((n) => n.c);
				return readAppDocument(tempPath);
			},
			async cleanup() {
				for (const p of tempFiles) try {
					await removeAppDocument(p);
				} catch {}
			}
		};
		if (previous && !activePhotoSources.has(previous)) previous.cleanup().catch(() => {});
		return json;
	} finally {
		await file.close();
	}
}
function parseBackup(text) {
	const parsed = JSON.parse(text);
	if (pendingPhotoZip) photoSourceByBackup.set(parsed, pendingPhotoZip);
	if (parsed?.format !== "turf-snack-ledger" || !parsed.tables) throw new Error("Not a valid ledger backup file");
	if (parsed.version !== 1 && parsed.version !== 2 && parsed.version !== 3 && parsed.version !== 4 && parsed.version !== 5) throw new Error("Unsupported ledger backup version");
	if (parsed.schema_version != null && (!Number.isSafeInteger(parsed.schema_version) || parsed.schema_version < 1)) throw new Error("Backup has an invalid schema version");
	validateBackupTablesEnvelope(parsed.tables);
	if (parsed.version >= 3) {
		if (!Array.isArray(parsed.photo_manifest)) throw new Error("Version-3 backup has no photo manifest");
		const seenPhotoPaths = /* @__PURE__ */ new Set();
		for (const entry of parsed.photo_manifest) {
			if (!entry || typeof entry.path !== "string" || !entry.path || !isSafeReceiptPath(entry.path) || entry.path.startsWith("/") || entry.path.startsWith("\\") || /^[A-Za-z]:[\\/]/.test(entry.path) || entry.path.split(/[\\/]/).includes("..") || seenPhotoPaths.has(entry.path.normalize("NFC").toLowerCase()) || typeof entry.sha256 !== "string" || !/^[0-9a-f]{64}$/i.test(entry.sha256) || typeof entry.size !== "number" || !Number.isSafeInteger(entry.size) || entry.size < 0) throw new Error("Version-3 backup has a corrupted photo manifest");
			seenPhotoPaths.add(entry.path.normalize("NFC").toLowerCase());
		}
	}
	return parsed;
}
function backupSummary(backup) {
	const base = BACKUP_TABLES.map((t) => `${t}: ${backup.tables[t]?.length ?? 0}`).join(" · ");
	const photoCount = backup.version >= 3 ? backup.photo_manifest?.length ?? 0 : backup.photos?.length ?? 0;
	return photoCount > 0 ? `${base} · photos: ${photoCount}` : base;
}
async function previewRestoreImpl(backup, mode) {
	const perTable = [];
	let totalAdded = 0;
	let totalUnchangedOrRemoved = 0;
	for (const t of BACKUP_TABLES) {
		const rows = backup.tables[t] ?? [];
		if (mode === "merge") {
			const target = table(t);
			const primKey = target.schema.primKey.name;
			const existingIds = new Set(await target.toCollection().primaryKeys().then((keys) => keys.map(String)));
			const localRows = await target.toArray();
			const localById = new Map(localRows.map((r) => [String(r[primKey]), r]));
			const added = rows.filter((r) => !existingIds.has(String(r[primKey]))).length;
			const alreadyPresent = rows.length - added;
			const differing = rows.filter((r) => {
				const local = localById.get(String(r[primKey]));
				return !!local && stableStringify(local) !== stableStringify(r);
			}).length;
			perTable.push({
				table: t,
				mode: "merge",
				added,
				alreadyPresent,
				differing
			});
			totalAdded += added;
			totalUnchangedOrRemoved += alreadyPresent;
		} else {
			const willRemove = await table(t).count();
			perTable.push({
				table: t,
				mode: "replace",
				willAdd: rows.length,
				willRemove
			});
			totalAdded += rows.length;
			totalUnchangedOrRemoved += willRemove;
		}
	}
	return {
		mode,
		perTable,
		totalAdded,
		totalUnchangedOrRemoved,
		photoCount: backup.version >= 3 ? backup.photo_manifest?.length ?? 0 : backup.photos?.length ?? 0
	};
}
/**
* Cross-checks each photo's actual bytes against its capture-time
* `receipt_hashes` entry, when one exists. A `.db` backup has no separate
* checksum manifest the way a Telegram full-backup zip does (see
* `findInvalidReceiptHashRows`'s use in `restoreFullBackup`) — its receipt
* hashes travel alongside the photos in the same JSON, which is why this
* checks photo bytes against `receipt_hashes` directly rather than reusing
* that zip-manifest flow. A path with no matching hash row is
* "unverifiable", not corrupt (see the `receipt_hashes` store's own doc
* comment in localdb.ts) — most backups taken before this field existed
* will have none at all, and that's expected, not a problem to report.
*/
async function findHashMismatchedPhotos(photos, hashes) {
	if (hashes.length === 0) return [];
	const byPath = new Map(hashes.map((h) => [h.path, h.sha256]));
	const mismatched = [];
	for (const photo of photos) {
		const expected = byPath.get(photo.path);
		if (!expected) continue;
		if (await sha256Hex(base64ToBytes(photo.data)) !== expected) mismatched.push(photo.path);
	}
	return mismatched;
}
/**
* Restores a snapshot. `mode: "replace"` wipes current rows first;
* `mode: "merge"` keeps existing rows and adds only the ones missing.
* Returns the number of table rows inserted — photos and receipt hashes
* are restored too (see the loops below), but aren't counted in this
* return value.
*/
async function validateReferentialIntegrity(tables, backup, mode, restoreOptions = {}) {
	const ids = /* @__PURE__ */ new Map();
	for (const t of BACKUP_TABLES) {
		const set = /* @__PURE__ */ new Set();
		for (const row of tables[t] ?? []) if (row && row["id"] != null) set.add(String(row["id"]));
		if (mode === "merge" && t !== "app_settings") {
			const existing = await table(t).toCollection().primaryKeys();
			for (const id of existing) set.add(String(id));
		}
		ids.set(t, set);
	}
	const errors = [];
	const requireRef = (tableName, index, field, value, target) => {
		if (value == null || value === "") return;
		if (!ids.get(target)?.has(String(value))) errors.push(`${tableName}[${index}].${field} references missing ${target} record "${String(value)}"`);
	};
	const incomingPhotos = /* @__PURE__ */ new Set([...(backup.photo_manifest ?? []).map((p) => p.path), ...(backup.photos ?? []).map((p) => p.path)]);
	const referencedIncomingPhotos = /* @__PURE__ */ new Set();
	for (const tableName of [
		"expenses",
		"investments",
		"bills"
	]) {
		for (const row of tables[tableName] ?? []) if (typeof row["receipt_path"] === "string" && row["receipt_path"]) referencedIncomingPhotos.add(row["receipt_path"]);
		if (mode === "merge") {
			const existingRows = await table(tableName).toCollection().toArray();
			for (const row of existingRows) if (typeof row["receipt_path"] === "string" && row["receipt_path"]) referencedIncomingPhotos.add(row["receipt_path"]);
		}
	}
	if (backup.version >= 3) {
		for (const path of incomingPhotos) if (!referencedIncomingPhotos.has(path)) errors.push(`receipt photo "${path}" has no referencing expense, investment, or bill row`);
	}
	for (const [tableName, rows] of Object.entries(tables)) rows.forEach((row, index) => {
		if (tableName === "tab_entries") {
			requireRef(tableName, index, "tab_id", row["tab_id"], "customer_tabs");
			const refTargets = {
				bill: "bills",
				turf_booking: "turf_bookings",
				snack_sale: "snack_sales",
				merge_reverse: "bills"
			};
			const refType = row["ref_type"] == null || row["ref_type"] === "" ? null : String(row["ref_type"]);
			const refId = row["ref_id"] == null || row["ref_id"] === "" ? null : String(row["ref_id"]);
			if (refType === null && refId !== null) errors.push(`${tableName}[${index}].ref_id is populated but ref_type is missing`);
			else if (refType !== null) {
				const target = refTargets[refType];
				if (!target) errors.push(`${tableName}[${index}].ref_type has invalid value "${refType}"`);
				else if (refId === null) errors.push(`${tableName}[${index}].ref_id is missing for ref_type "${refType}"`);
				else requireRef(tableName, index, "ref_id", refId, target);
			}
			const sourceType = row["source_ref_type"] == null || row["source_ref_type"] === "" ? null : String(row["source_ref_type"]);
			const sourceId = row["source_ref_id"] == null || row["source_ref_id"] === "" ? null : String(row["source_ref_id"]);
			if (sourceType === null && sourceId !== null) errors.push(`${tableName}[${index}].source_ref_id is populated but source_ref_type is missing`);
			else if (sourceType !== null) {
				const target = sourceType === "bill" ? "bills" : sourceType === "turf_booking" ? "turf_bookings" : sourceType === "snack_sale" ? "snack_sales" : null;
				if (!target) errors.push(`${tableName}[${index}].source_ref_type has invalid value "${sourceType}"`);
				else if (sourceId === null) errors.push(`${tableName}[${index}].source_ref_id is missing for source_ref_type "${sourceType}"`);
				else requireRef(tableName, index, "source_ref_id", sourceId, target);
			}
		}
		if (tableName === "payments") {
			const typ = String(row["parent_type"] ?? "");
			const target = typ === "bill" ? "bills" : typ === "turf_booking" ? "turf_bookings" : typ === "snack_sale" ? "snack_sales" : null;
			if (!target) errors.push(`${tableName}[${index}].parent_type has invalid value "${typ}"`);
			else requireRef(tableName, index, "parent_id", row["parent_id"], target);
		}
		if (tableName === "snack_sales" || tableName === "turf_bookings") requireRef(tableName, index, "merged_into_bill_id", row["merged_into_bill_id"], "bills");
		if (tableName === "bills" || tableName === "turf_bookings" || tableName === "snack_sales") requireRef(tableName, index, "customer_id", row["customer_id"], "customers");
		if (tableName === "teams") requireRef(tableName, index, "customer_id", row["customer_id"], "customers");
		if (tableName === "team_players") requireRef(tableName, index, "team_id", row["team_id"], "teams");
		if (tableName === "calendar_events" && row["customer_id"]) requireRef(tableName, index, "customer_id", row["customer_id"], "customers");
		if (tableName === "calendar_event_exceptions") requireRef(tableName, index, "event_id", row["event_id"], "calendar_events");
		if ((tableName === "expenses" || tableName === "investments" || tableName === "bills") && row["receipt_path"]) {
			const path = String(row["receipt_path"]);
			if (!restoreOptions.preserveReceiptsDuringRestore) {
				if (mode === "replace") {
					if (!incomingPhotos.has(path)) errors.push(`${tableName}[${index}].receipt_path references missing receipt photo "${path}"`);
				}
			}
		}
	});
	if (mode === "merge" && !restoreOptions.preserveReceiptsDuringRestore) for (const [tableName, rows] of Object.entries(tables)) {
		if (tableName !== "expenses" && tableName !== "investments" && tableName !== "bills") continue;
		for (const [index, row] of rows.entries()) {
			if (!row["receipt_path"]) continue;
			const path = String(row["receipt_path"]);
			if (incomingPhotos.has(path)) continue;
			if (!await db.receipts.get(path)) errors.push(`${tableName}[${index}].receipt_path references missing receipt photo "${path}"`);
		}
	}
	if (errors.length) {
		const shown = errors.slice(0, 20).join("; ");
		throw new Error(`Backup referential integrity check failed (${errors.length} issue${errors.length === 1 ? "" : "s"}): ${shown}`);
	}
}
async function withMigrationLock(fn) {
	const locks = globalThis.navigator?.locks;
	if (locks?.request) return locks.request("truff-data-migration", { mode: "exclusive" }, async () => fn());
	const state = globalThis;
	const previous = state.__truffMigrationTail ?? Promise.resolve();
	let release;
	const current = new Promise((resolve) => {
		release = resolve;
	});
	state.__truffMigrationTail = current;
	await previous;
	try {
		return await fn();
	} finally {
		release();
		if (state.__truffMigrationTail === current) delete state.__truffMigrationTail;
	}
}
async function restoreBackupImpl(backup, mode = "replace", onProgress, signal) {
	if (signal?.aborted) throw new DOMException("The restore was cancelled", "AbortError");
	onProgress?.({
		phase: "verifying",
		label: "Validating backup",
		cancellable: true
	});
	const restorePhotoSource = photoSourceByBackup.get(backup) ?? pendingPhotoZip;
	if (restorePhotoSource) activePhotoSources.add(restorePhotoSource);
	const restoreOptions = getInternalRestoreOptions(backup);
	const rawBackupForIdentity = backup;
	backup = normalizeBackupForCurrentSchema(backup);
	const backupId = backup.backup_id ? String(backup.backup_id) : `legacy-${await sha256Hex(new TextEncoder().encode(JSON.stringify(rawBackupForIdentity)))}`;
	let journal = backupId ? await readRestoreJournal(backupId) : null;
	if (journal && isDesktop() && journal.nativePhase === "files-promoted" && !journal.metadataApplied) {
		await recoverNativeRestoreJournal(journal);
		journal = null;
	}
	if (mode === "merge" && backupId) {
		const markerKey = `__migration_imported__:${backupId}`;
		if (await db.app_settings.get(markerKey) && !journal) return 0;
	}
	if (backup.schema_version != null && Number(backup.schema_version) > db.verno) throw new Error(`Backup schema ${backup.schema_version} is newer than this app schema ${db.verno}. Update the app before importing it.`);
	if (backup.partial) throw new Error(`This backup is marked partial${backup.warnings?.length ? `: ${backup.warnings.join("; ")}` : ""}. Complete the backup before restoring it.`);
	const rowProblems = findInvalidRows(backup.tables);
	if (rowProblems.length > 0) throw new Error(describeInvalidRows(rowProblems));
	const photoProblems = findInvalidPhotoRows(backup.photos ?? []);
	if (photoProblems.length > 0) throw new Error(`This backup has ${photoProblems.length} corrupted receipt photo record${photoProblems.length === 1 ? "" : "s"} — nothing was restored.`);
	const manifestSeen = /* @__PURE__ */ new Set();
	for (const [index, entry] of (backup.photo_manifest ?? []).entries()) {
		if (!isSafeReceiptPath(entry.path)) throw new Error(`Backup contains an unsafe receipt path at photo_manifest[${index}]: ${entry.path}`);
		const normalized = entry.path.normalize("NFC").toLowerCase();
		if (manifestSeen.has(normalized)) throw new Error(`Backup contains duplicate receipt photo path "${entry.path}" — nothing was restored.`);
		manifestSeen.add(normalized);
	}
	const photoContainer = backup.version >= 3 ? restorePhotoSource : null;
	const verifiedV3Paths = [];
	const verifyV3Entry = async (entry, source) => {
		if (!source) {
			const bytes = await readStoredReceiptBytes(entry.path);
			if (bytes.length !== entry.size || (await sha256Hex(bytes)).toLowerCase() !== entry.sha256.toLowerCase()) throw new Error(`Receipt photo "${entry.path}" failed its manifest checksum — nothing was restored.`);
			return;
		}
		let bytes;
		try {
			bytes = await source.read(entry.path);
		} catch {
			throw new Error(`This backup is missing receipt photo "${entry.path}" — nothing was restored.`);
		}
		if (bytes.length !== entry.size) throw new Error(`Receipt photo "${entry.path}" has the wrong size — nothing was restored.`);
		if ((await sha256Hex(bytes)).toLowerCase() !== entry.sha256.toLowerCase()) throw new Error(`Receipt photo "${entry.path}" failed its manifest checksum — nothing was restored.`);
	};
	if (backup.version >= 3) for (const entry of backup.photo_manifest ?? []) {
		if (!isSafeReceiptPath(entry.path)) throw new Error(`Backup contains an unsafe receipt path: ${entry.path}`);
		if (mode === "merge") {
			if (isDesktop() ? await appDocumentExists(entry.path) : await db.receipts.get(entry.path) != null) {
				let existingBytes;
				try {
					existingBytes = isDesktop() ? await readAppDocument(entry.path) : await readStoredReceiptBytes(entry.path);
				} catch {
					throw new Error(`Existing receipt photo "${entry.path}" cannot be read safely during merge.`);
				}
				if (existingBytes.length !== entry.size || (await sha256Hex(existingBytes)).toLowerCase() !== entry.sha256.toLowerCase()) throw new Error(`Merge conflict: receipt photo "${entry.path}" already exists with different bytes — nothing was restored.`);
				continue;
			}
		}
		await verifyV3Entry(entry, photoContainer);
		verifiedV3Paths.push(entry);
	}
	const receiptHashes = backup.receipt_hashes ?? [];
	const hashProblems = findInvalidReceiptHashRows(receiptHashes);
	if (hashProblems.length > 0) throw new Error(`This backup's receipt-hash records look corrupted (${hashProblems.length} bad row${hashProblems.length === 1 ? "" : "s"}) — nothing was restored.`);
	if (backup.version >= 3 && receiptHashes.length > 0) {
		const manifestByPath = new Map((backup.photo_manifest ?? []).map((p) => [p.path, p]));
		const seenHashPaths = /* @__PURE__ */ new Set();
		for (const hash of receiptHashes) {
			if (seenHashPaths.has(hash.path)) throw new Error(`This backup contains duplicate receipt-hash records for "${hash.path}" — nothing was restored.`);
			seenHashPaths.add(hash.path);
			const manifest = manifestByPath.get(hash.path);
			if (!manifest || manifest.sha256.toLowerCase() !== hash.sha256.toLowerCase()) throw new Error(`Receipt hash metadata does not match the v3 photo manifest for "${hash.path}" — nothing was restored.`);
		}
	}
	const mismatchedPhotos = await findHashMismatchedPhotos(backup.photos ?? [], receiptHashes);
	if (mismatchedPhotos.length > 0) throw new Error(`${mismatchedPhotos.length} receipt photo${mismatchedPhotos.length === 1 ? "" : "s"} failed the capture-time checksum check — nothing was restored.`);
	if (mode === "merge" && backup.version < 3) for (const photo of backup.photos ?? []) {
		if (!(isDesktop() ? await appDocumentExists(photo.path) : await db.receipts.get(photo.path) != null)) continue;
		let existingBytes;
		try {
			existingBytes = isDesktop() ? await readAppDocument(photo.path) : await readStoredReceiptBytes(photo.path);
		} catch {
			throw new Error(`Existing receipt photo "${photo.path}" cannot be read safely during merge.`);
		}
		const incomingBytes = base64ToBytes(photo.data);
		if (existingBytes.length !== incomingBytes.length || (await sha256Hex(existingBytes)).toLowerCase() !== (await sha256Hex(incomingBytes)).toLowerCase()) throw new Error(`Merge conflict: receipt photo "${photo.path}" already exists with different bytes — nothing was restored.`);
	}
	let inserted = 0;
	let activeJournal = journal;
	const oldReceiptPaths = isDesktop() && mode === "replace" ? await db.receipts.toCollection().primaryKeys() : [];
	const diskCreated = [...journal?.nativeCreated ?? []];
	const diskBackups = [...journal?.nativeBackups ?? []];
	const diskStaged = [...journal?.nativeStaged ?? []];
	const diskItems = [...journal?.nativeItems ?? []];
	const rollbackDisk = async () => {
		for (const path of diskCreated) try {
			await removeAppDocument(path);
		} catch {}
		for (const pair of [...diskBackups].reverse()) {
			try {
				await removeAppDocument(pair.original);
			} catch {}
			try {
				await moveAppDocument(pair.temp, pair.original);
			} catch {}
		}
		for (const item of diskStaged) try {
			await removeAppDocument(item.temp);
		} catch {}
	};
	const finalizeDisk = async () => {
		for (const pair of diskBackups) try {
			await removeAppDocument(pair.temp);
		} catch {}
		for (const item of diskStaged) try {
			await removeAppDocument(item.temp);
		} catch {}
	};
	if (isDesktop()) try {
		const session = journal ? {
			...journal,
			backupId,
			mode,
			metadataApplied: journal.metadataApplied ?? false,
			completedPhotos: Array.isArray(journal.completedPhotos) ? [...journal.completedPhotos] : [],
			nativeCreated: Array.isArray(journal.nativeCreated) ? [...journal.nativeCreated] : [],
			nativeBackups: Array.isArray(journal.nativeBackups) ? [...journal.nativeBackups] : [],
			nativeStaged: Array.isArray(journal.nativeStaged) ? [...journal.nativeStaged] : [],
			nativeItems: Array.isArray(journal.nativeItems) ? [...journal.nativeItems] : [],
			localSettingsBefore: journal.localSettingsBefore ?? captureLocalSettings(),
			localSettingsAfter: journal.localSettingsAfter,
			nativePhase: journal.nativePhase === "promoting" || journal.nativePhase === "files-promoted" ? journal.nativePhase : "staging",
			updatedAt: nowIso()
		} : {
			backupId,
			mode,
			metadataApplied: false,
			completedPhotos: [],
			nativePhase: "staging",
			nativeCreated: [],
			nativeBackups: [],
			nativeStaged: [],
			nativeItems: [],
			localSettingsBefore: captureLocalSettings(),
			localSettingsAfter: backup.localSettings,
			updatedAt: nowIso()
		};
		await writeRestoreJournal(session);
		activeJournal = session;
		const stageOne = async (path, bytes) => {
			if (!isSafeReceiptPath(path)) throw new Error(`Backup contains an unsafe receipt path: ${path}`);
			const existed = await appDocumentExists(path);
			if (mode === "merge" && existed) return;
			const temp = `Receipts/.restore-staging/${backupId}/${crypto.randomUUID()}.tmp`;
			const prior = session.nativeStaged.find((item) => item.final === path);
			if (prior) {
				if (await appDocumentExists(prior.temp)) return;
				if (session.nativeCreated.includes(path) && await appDocumentExists(path)) return;
				session.nativeStaged = session.nativeStaged.filter((item) => item !== prior);
				for (let i = diskStaged.length - 1; i >= 0; i--) if (diskStaged[i]?.final === path && diskStaged[i]?.temp === prior.temp) diskStaged.splice(i, 1);
			}
			await saveToAppDocuments(temp, bytes);
			diskStaged.push({
				final: path,
				temp
			});
			session.nativeStaged.push({
				final: path,
				temp
			});
			await writeRestoreJournal(session);
		};
		for (const photo of backup.photos ?? []) await stageOne(photo.path, base64ToBytes(photo.data));
		if (backup.version >= 3) for (const entry of verifiedV3Paths) {
			const bytes = photoContainer ? await photoContainer.read(entry.path) : await readStoredReceiptBytes(entry.path);
			await stageOne(entry.path, bytes);
		}
		session.nativePhase = "promoting";
		await writeRestoreJournal(session);
		for (const item of diskStaged) {
			const targetExists = await appDocumentExists(item.final);
			const tempExists = await appDocumentExists(item.temp);
			let itemState = session.nativeItems.find((x) => x.final === item.final);
			const setItemState = async (state) => {
				if (itemState) itemState.state = state;
				else {
					itemState = {
						final: item.final,
						state
					};
					session.nativeItems.push(itemState);
					diskItems.push(itemState);
				}
				await writeRestoreJournal(session);
			};
			if (itemState?.state === "promoted" && !tempExists && targetExists) continue;
			if (itemState?.state === "deleted" && !tempExists && targetExists) {
				await setItemState("promoted");
				continue;
			}
			if (!itemState) await setItemState("prepared");
			const existed = targetExists;
			if (existed && mode === "replace") {
				let backup = session.nativeBackups.find((b) => b.original === item.final);
				if (!backup) {
					const backupPath = `Receipts/.restore-rollback/${backupId}/${crypto.randomUUID()}.bak`;
					backup = {
						original: item.final,
						temp: backupPath
					};
					session.nativeBackups.push(backup);
					diskBackups.push(backup);
					await writeRestoreJournal(session);
				}
				if (!await appDocumentExists(backup.temp)) {
					const oldBytes = await readAppDocument(item.final);
					await saveToAppDocuments(backup.temp, oldBytes);
				}
				await setItemState("backed-up");
				if (await appDocumentExists(item.final)) {
					await removeAppDocument(item.final);
					await setItemState("deleted");
				}
			} else if (!existed) await setItemState("deleted");
			if (await appDocumentExists(item.temp)) {
				await moveAppDocument(item.temp, item.final);
				if (!diskCreated.includes(item.final)) diskCreated.push(item.final);
				if (!session.nativeCreated.includes(item.final)) session.nativeCreated.push(item.final);
				await writeRestoreJournal(session);
				await setItemState("promoted");
			} else if (await appDocumentExists(item.final) && itemState?.state === "promoted") continue;
			else throw new Error(`Restore staging file missing before promotion: ${item.temp}`);
		}
		session.nativePhase = "files-promoted";
		await writeRestoreJournal(session);
	} catch (e) {
		await rollbackDisk();
		if (backupId) await db.app_settings.delete(restoreJournalKey(backupId)).catch(() => {});
		throw e;
	}
	let mergeTables = backup.tables;
	if (mode === "merge") {
		const idMaps = /* @__PURE__ */ new Map();
		const ref = (row, field, target) => {
			const value = row[field];
			const mapped = idMaps.get(target)?.get(String(value));
			if (mapped && value != null) row[field] = mapped;
		};
		const skipExisting = /* @__PURE__ */ new Map();
		for (const t of BACKUP_TABLES) {
			if (t === "app_settings" || t === "counters") continue;
			const existing = new Set((await table(t).toCollection().primaryKeys()).map(String));
			const skipped = /* @__PURE__ */ new Set();
			for (const row of backup.tables[t] ?? []) {
				const id = typeof row["id"] === "string" ? row["id"] : null;
				if (id && existing.has(id) && !idMaps.get(t)?.has(id)) skipped.add(id);
			}
			if (skipped.size) skipExisting.set(t, skipped);
		}
		const keptPaymentParent = (r) => {
			const typ = String(r["parent_type"] ?? "");
			const target = typ === "bill" ? "bills" : typ === "turf_booking" ? "turf_bookings" : typ === "snack_sale" ? "snack_sales" : null;
			return !!target && !!skipExisting.get(target)?.has(String(r["parent_id"]));
		};
		const clone = Object.fromEntries(BACKUP_TABLES.map((t) => [t, (backup.tables[t] ?? []).filter((r) => !(typeof r["id"] === "string" && skipExisting.get(t)?.has(r["id"]))).filter((r) => !(t === "payments" && keptPaymentParent(r))).map((r) => ({ ...r }))]));
		for (const [tableName, field, prefix] of [
			[
				"bills",
				"invoice_no",
				"INV-"
			],
			[
				"turf_bookings",
				"booking_no",
				"TURF-"
			],
			[
				"snack_sales",
				"bill_no",
				"SB-"
			],
			[
				"expenses",
				"expense_no",
				"TX-"
			],
			[
				"investments",
				"bill_no",
				"INVES-"
			]
		]) {
			const target = table(tableName);
			const used = new Set((await target.toCollection().toArray()).map((r) => String(r[field] ?? "")).filter(Boolean));
			const incoming = clone[tableName] ?? [];
			const nextByDay = /* @__PURE__ */ new Map();
			for (const value of used) {
				const m = new RegExp(`^${prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([0-9]{8})-([0-9]+)$`).exec(value);
				if (m?.[1]) nextByDay.set(m[1], Math.max(nextByDay.get(m[1]) ?? 0, Number(m[2]) || 0));
			}
			for (const row of incoming) {
				const value = String(row[field] ?? "");
				if (!value || !used.has(value)) {
					if (value) used.add(value);
					continue;
				}
				const m = new RegExp(`^${prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([0-9]{8})-([0-9]+)$`).exec(value);
				if (!m) throw new Error(`Merge conflict: ${field} "${value}" already exists and has an unknown numbering format; resolve the duplicate before merging.`);
				const day = m[1];
				let seq = nextByDay.get(day) ?? 0;
				let candidate = "";
				do {
					seq += 1;
					candidate = `${prefix}${day}-${String(seq).padStart(prefix === "INVES-" ? 3 : 4, "0")}`;
				} while (used.has(candidate));
				nextByDay.set(day, seq);
				used.add(candidate);
				row[field] = candidate;
				console.warn(`[migration] remapped conflicting ${field} ${value} -> ${candidate}`);
			}
		}
		{
			const bookingNo = /* @__PURE__ */ new Map();
			for (const b of await table("turf_bookings").toArray()) if (typeof b["id"] === "string" && typeof b["booking_no"] === "string") bookingNo.set(b["id"], b["booking_no"]);
			for (const b of clone["turf_bookings"] ?? []) if (typeof b["id"] === "string" && typeof b["booking_no"] === "string") bookingNo.set(b["id"], b["booking_no"]);
			for (const sale of clone["snack_sales"] ?? []) {
				const n = typeof sale["booking_id"] === "string" ? bookingNo.get(sale["booking_id"]) : void 0;
				if (n && sale["booking_no"] !== n) sale["booking_no"] = n;
			}
		}
		for (const [t, rows] of Object.entries(clone)) if (t !== "app_settings" && t !== "counters") for (const row of rows) {
			if (typeof row["id"] === "string") row["id"] = idMaps.get(t)?.get(row["id"]) ?? row["id"];
			if (t === "snack_stock_history") ref(row, "item_id", "snack_items");
			if (t === "snack_sales") {
				ref(row, "booking_id", "turf_bookings");
				ref(row, "merged_into_bill_id", "bills");
			}
			if (t === "turf_bookings") ref(row, "merged_into_bill_id", "bills");
			if (t === "tab_entries") {
				ref(row, "tab_id", "customer_tabs");
				const targetFor = (typ) => {
					const x = String(typ ?? "");
					return x === "booking" ? "turf_bookings" : x === "snack_sale" ? "snack_sales" : x === "bill" ? "bills" : null;
				};
				const target = targetFor(row["ref_type"]);
				if (target) ref(row, "ref_id", target);
				const sourceTarget = targetFor(row["source_ref_type"]);
				if (sourceTarget) ref(row, "source_ref_id", sourceTarget);
			}
			if (t === "snack_sales" && Array.isArray(row["items"])) row["items"] = row["items"].map((item) => ({
				...item,
				combo_id: idMaps.get("snack_combos")?.get(String(item?.["combo_id"])) ?? item?.["combo_id"]
			}));
			if (t === "payments") {
				const typ = String(row["parent_type"] ?? "");
				const target = typ === "bill" ? "bills" : typ === "turf_booking" ? "turf_bookings" : typ === "snack_sale" ? "snack_sales" : null;
				if (target) ref(row, "parent_id", target);
			}
			if (t === "teams") ref(row, "customer_id", "customers");
			if (t === "team_players") ref(row, "team_id", "teams");
			if (t === "calendar_events") ref(row, "customer_id", "customers");
			if (t === "calendar_event_exceptions") ref(row, "event_id", "calendar_events");
		}
		mergeTables = clone;
	}
	await validateReferentialIntegrity(mergeTables, backup, mode, restoreOptions);
	const deferReceiptClear = mode === "replace" && !isDesktop() && backup.version >= 3 && !restoreOptions.preserveReceiptsDuringRestore;
	try {
		if (signal?.aborted) throw new DOMException("The restore was cancelled", "AbortError");
		onProgress?.({
			phase: "restoring-records",
			label: "Restoring records",
			cancellable: false
		});
		if (!activeJournal?.metadataApplied) await db.transaction("rw", [
			...BACKUP_TABLES.map((t) => table(t)),
			db.receipts,
			db.receipt_hashes
		], async () => {
			if (mode === "replace") {
				const replacedFromBackup = (x) => x in backup.tables && !(backup.version < 2 && (backup.tables[x] ?? []).length === 0) && !(backup.year != null && x === "customer_tabs");
				const CHILD_PARENTS = {
					payments: [
						"bills",
						"turf_bookings",
						"snack_sales"
					],
					tab_entries: ["customer_tabs"],
					snack_stock_history: ["snack_items"],
					teams: ["customers"],
					team_players: ["teams"],
					calendar_event_exceptions: ["calendar_events"]
				};
				const cascadeCleared = (x) => backup.year == null && (CHILD_PARENTS[x] ?? []).some(replacedFromBackup);
				for (const t of [...BACKUP_TABLES].reverse()) {
					if (t === "counters") continue;
					if (backup.year != null && t === "customer_tabs") continue;
					if (!(t in backup.tables) && !cascadeCleared(t)) continue;
					if (t in backup.tables && backup.version < 2 && (backup.tables[t] ?? []).length === 0) continue;
					if (t === "app_settings") {
						const existingSettings = await db.app_settings.toArray();
						for (const row of existingSettings) {
							if (String(row.key).startsWith("__migration_restore__:") || String(row.key).startsWith("__telegram_restore__:") || String(row.key).startsWith("__telegram_restore_snapshot__:")) continue;
							await db.app_settings.delete(row.key);
						}
					} else await table(t).clear();
				}
				if (!restoreOptions.preserveReceiptsDuringRestore && !deferReceiptClear) {
					await db.receipts.clear();
					await db.receipt_hashes.clear();
				}
			}
			for (const t of BACKUP_TABLES) {
				if (t === "counters") continue;
				const rows = (mergeTables[t] ?? []).filter((r) => t !== "app_settings" || !(String(r["key"]).startsWith("__migration_restore__:") || String(r["key"]).startsWith("__telegram_restore__:") || String(r["key"]).startsWith("__telegram_restore_snapshot__:")));
				if (rows.length === 0) continue;
				const target = table(t);
				if (mode === "merge") {
					const primKey = target.schema.primKey.name;
					const existing = new Set(await target.toCollection().primaryKeys().then((keys) => keys.map(String)));
					const fresh = rows.filter((r) => !existing.has(String(r[primKey])));
					if (fresh.length === 0) continue;
					await target.bulkAdd(fresh);
					inserted += fresh.length;
				} else {
					await target.bulkPut(rows);
					inserted += rows.length;
				}
				onProgress?.({
					phase: "restoring-records",
					done: BACKUP_TABLES.indexOf(t) + 1,
					total: BACKUP_TABLES.length,
					label: `Restoring ${t.replaceAll("_", " ")} (${rows.length.toLocaleString()} rows)`,
					cancellable: false
				});
			}
			if (isDesktop() && backup.version >= 3) for (const entry of verifiedV3Paths) {
				if (mode === "merge" && await db.receipts.get(entry.path)) continue;
				await db.receipts.put({
					path: entry.path,
					size: entry.size,
					created_at: entry.created_at ?? nowIso()
				});
			}
			if (backup.version < 3) for (const photo of backup.photos ?? []) {
				if (mode === "merge" && await db.receipts.get(photo.path)) continue;
				await db.receipts.put({
					path: photo.path,
					blob: new Blob([base64ToBytes(photo.data).buffer]),
					created_at: photo.created_at
				});
			}
			if (receiptHashes.length > 0) if (mode === "merge") {
				const existingHashPaths = new Set(await db.receipt_hashes.toCollection().primaryKeys().then((keys) => keys.map(String)));
				const freshHashes = receiptHashes.filter((h) => !existingHashPaths.has(h.path));
				if (freshHashes.length > 0) await db.receipt_hashes.bulkPut(freshHashes);
			} else await db.receipt_hashes.bulkPut(receiptHashes);
			if (backupId && !activeJournal?.metadataApplied) {
				const nextJournal = {
					...activeJournal ?? {
						backupId,
						mode,
						completedPhotos: []
					},
					backupId,
					mode,
					metadataApplied: true,
					completedPhotos: activeJournal?.completedPhotos ?? [],
					localSettingsBefore: activeJournal?.localSettingsBefore ?? captureLocalSettings(),
					localSettingsAfter: activeJournal?.localSettingsAfter ?? backup.localSettings,
					updatedAt: nowIso()
				};
				await db.app_settings.put({
					key: restoreJournalKey(backupId),
					value: JSON.stringify(nextJournal)
				});
				activeJournal = nextJournal;
			}
			if (restoreOptions.restoreCommitJournalKey && restoreOptions.restoreCommitJournalValue) await db.app_settings.put({
				key: restoreOptions.restoreCommitJournalKey,
				value: restoreOptions.restoreCommitJournalValue
			});
		});
	} catch (e) {
		await rollbackDisk();
		throw e;
	}
	if (backup.version >= 3 && !isDesktop()) {
		onProgress?.({
			phase: "restoring-photos",
			done: 0,
			total: verifiedV3Paths.length,
			label: `Restoring receipt photos (0/${verifiedV3Paths.length})`
		});
		let photoDone = 0;
		for (const entry of verifiedV3Paths) {
			if (activeJournal?.completedPhotos.includes(entry.path)) continue;
			const bytes = photoContainer ? await photoContainer.read(entry.path) : await readStoredReceiptBytes(entry.path);
			if (await db.receipts.get(entry.path) && mode === "merge") {
				activeJournal?.completedPhotos.push(entry.path);
				if (activeJournal) await writeRestoreJournal(activeJournal);
				continue;
			}
			await db.receipts.put({
				path: entry.path,
				blob: new Blob([bytes.slice().buffer], { type: receiptMimeType(entry.path) }),
				size: bytes.length,
				created_at: entry.created_at ?? nowIso()
			});
			if (activeJournal) {
				activeJournal.completedPhotos.push(entry.path);
				await writeRestoreJournal(activeJournal);
			}
			photoDone += 1;
			onProgress?.({
				phase: "restoring-photos",
				done: photoDone,
				total: verifiedV3Paths.length,
				label: `Restoring receipt photos (${photoDone}/${verifiedV3Paths.length})`
			});
		}
	}
	if (deferReceiptClear) {
		const keep = new Set(verifiedV3Paths.map((e) => e.path));
		for (const path of await db.receipts.toCollection().primaryKeys()) if (!keep.has(String(path))) await db.receipts.delete(path);
		for (const path of await db.receipt_hashes.toCollection().primaryKeys()) if (!keep.has(String(path))) await db.receipt_hashes.delete(path);
	}
	if (isDesktop()) try {
		if (activeJournal) {
			activeJournal.metadataApplied = true;
			activeJournal.nativePhase = "metadata-applied";
			await writeRestoreJournal(activeJournal);
		}
		if (mode === "replace" && (backup.version >= 3 || (backup.photos ?? []).length > 0)) {
			const keep = /* @__PURE__ */ new Set([...(backup.photos ?? []).map((ph) => ph.path), ...(backup.photo_manifest ?? []).map((m) => m.path)]);
			for (const path of oldReceiptPaths) if (!keep.has(path)) await removeAppDocument(path);
		}
		await finalizeDisk();
	} finally {}
	applyThemeLayout(backup.theme, backup.layout);
	if (backupId) {
		activeJournal ?? nowIso();
		if (mode === "merge" && !restoreOptions.suppressImportMarker) {
			const markerKey = `__migration_imported__:${backupId}`;
			await db.transaction("rw", [db.app_settings], async () => {
				await db.app_settings.put({
					key: markerKey,
					value: nowIso()
				});
				await db.app_settings.delete(restoreJournalKey(backupId));
			});
		} else await db.app_settings.delete(restoreJournalKey(backupId));
	}
	if (mode === "replace") {
		const incoming = new Set(Object.keys(backup.localSettings ?? {}));
		try {
			for (const k of Object.keys(window.localStorage)) if (isPortableSettingKey(k) && !k.startsWith("ks:telegram-backup") && k !== "ks:backup-log" && !/(token|passphrase|password|secret|api[-_]?key|credential|private[-_]?key|access[-_]?key)/i.test(k) && !incoming.has(k)) window.localStorage.removeItem(k);
		} catch {}
	}
	applyLocalSettings(backup.localSettings);
	if (backup.theme || backup.layout) settingsRestoredPending = true;
	await backfillInvestmentBillNumbers();
	await resyncCounters();
	return inserted;
}
async function restoreBackupWithLock(backup, mode = "replace", opts = {}) {
	let acquired = false;
	let ownedSource = null;
	const run = async () => {
		acquired = true;
		ownedSource = photoSourceByBackup.get(backup) ?? pendingPhotoZip;
		return restoreBackupImpl(backup, mode, opts.onProgress, opts.signal);
	};
	try {
		return await (opts.alreadyLocked ? run() : withMigrationLock(run));
	} finally {
		if (acquired) {
			const source = ownedSource;
			if (source) activePhotoSources.delete(source);
			if (pendingPhotoZip === source) pendingPhotoZip = null;
			await source?.cleanup().catch(() => {});
			if (photoSourceByBackup.has(backup)) photoSourceByBackup.delete(backup);
		}
	}
}
async function downloadBackup(backup, name = backupFileName(), onProgress) {
	const op = beginOp("local-export", "Saving local backup");
	try {
		const result = await downloadBackupImpl(backup, name, onProgress);
		if (result === null) {
			op.finish("cancelled", "Local backup export cancelled");
			return null;
		}
		const missing = backup.warnings?.length ?? 0;
		op.finish(backup.partial ? "warning" : "success", backup.partial ? "Local backup saved with missing receipt photos" : "Local backup saved", {
			encrypted: true,
			...backup.partial ? { photos: {
				saved: Math.max(0, (backup.photo_manifest?.length ?? backup.photos?.length ?? 0) - missing),
				missing
			} } : {}
		});
		return result;
	} catch (e) {
		op.finish("error", "Local backup export failed", {
			errorCode: errorCodeFor(e),
			errorMessage: redact(e instanceof Error ? e.message : String(e))
		});
		throw e;
	}
}
async function previewRestore(backup, mode) {
	const op = beginOp("preview", "Previewing local restore");
	try {
		const result = await previewRestoreImpl(backup, mode);
		op.finish("success", "Local restore preview ready", { records: result.totalAdded });
		return result;
	} catch (e) {
		op.finish("error", "Local restore preview failed", {
			errorCode: errorCodeFor(e),
			errorMessage: redact(e instanceof Error ? e.message : String(e))
		});
		throw e;
	}
}
async function restoreBackup(backup, mode = "replace", opts = {}) {
	const op = beginOp("local-restore", "Restoring local backup");
	try {
		const result = await restoreBackupWithLock(backup, mode, opts);
		const warning = Boolean(backup.partial || (backup.warnings?.length ?? 0) > 0);
		op.finish(warning ? "warning" : "success", warning ? "Local restore completed with missing receipt photos" : "Local restore completed", {
			records: result,
			encrypted: true,
			...warning ? { photos: {
				saved: Math.max(0, (backup.photo_manifest?.length ?? backup.photos?.length ?? 0) - (backup.warnings?.length ?? 0)),
				missing: backup.warnings?.length ?? 0
			} } : {}
		});
		return result;
	} catch (e) {
		op.finish("error", "Local restore failed", {
			errorCode: errorCodeFor(e),
			errorMessage: redact(e instanceof Error ? e.message : String(e))
		});
		throw e;
	}
}
/**
* Year handling for the ledger.
*
* Every dated table is already indexed by its date column, so a year is fetched
* with an indexed range query instead of loading the whole table — this is what
* keeps the app responsive at 100k+ rows.
*/
/** Dated tables and the date column each one is filtered/indexed by. */
var YEAR_TABLES = {
	bills: "bill_date",
	expenses: "spent_at",
	turf_bookings: "booking_date",
	snack_sales: "sale_date",
	history_entries: "created_at",
	snack_stock_history: "created_at",
	tab_entries: "entry_date",
	day_closes: "day",
	day_close_history: "amended_at",
	payments: "received_at",
	investments: "investment_date"
};
var currentYear = () => (/* @__PURE__ */ new Date()).getFullYear();
var yearOf = (value) => {
	const n = Number(String(value ?? "").slice(0, 4));
	return Number.isFinite(n) && n > 1900 ? n : 0;
};
var yearStart = (year) => `${year}-01-01`;
var yearEndExclusive = (year) => `${year + 1}-01-01`;
/** Stable JSON used for destructive-operation race detection. */
function stableYearValue(v) {
	if (Array.isArray(v)) return `[${v.map(stableYearValue).join(",")}]`;
	if (v && typeof v === "object") return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stableYearValue(v[k])}`).join(",")}}`;
	return JSON.stringify(v) ?? "null";
}
/**
* Fingerprints exactly the rows/photos that deleteYear(year) would remove.
* The fingerprint is deliberately order-independent so harmless IndexedDB
* iteration order changes do not abort an archive.
*/
async function yearDeletionFingerprintFromSnapshot(tables, receipts) {
	const normalizedTables = {};
	for (const name of Object.keys(YEAR_TABLES)) normalizedTables[name] = (Array.isArray(tables[name]) ? tables[name] : []).map(stableYearValue).sort();
	return sha256Hex(new TextEncoder().encode(stableYearValue({
		tables: normalizedTables,
		receipts
	})));
}
async function yearDeletionFingerprint(year) {
	const tables = {};
	for (const name of Object.keys(YEAR_TABLES)) tables[name] = [...await rowsForArchiveYear(name, year)].map(stableYearValue).sort();
	const expenses = await rowsForYear("expenses", year);
	const investments = await rowsForYear("investments", year);
	const bills = await rowsForYear("bills", year);
	const paths = [...new Set([
		...expenses.map((e) => e.receipt_path),
		...investments.map((e) => e.receipt_path),
		...bills.map((e) => e.receipt_path)
	].filter((p) => !!p))].sort();
	const receipts = {};
	for (const path of paths) {
		const photo = await db.receipts.get(path);
		const hash = await db.receipt_hashes.get(path);
		let size = photo?.size ?? photo?.blob?.size ?? null;
		let actualSha = null;
		try {
			const bytes = await readStoredReceiptBytes(path);
			size = bytes.length;
			actualSha = await sha256Hex(bytes);
		} catch {}
		receipts[path] = {
			size,
			sha256: actualSha ?? hash?.sha256 ?? null,
			created_at: photo?.created_at ?? null
		};
	}
	return yearDeletionFingerprintFromSnapshot(tables, receipts);
}
/** All rows of one dated table for one year, via the date index. */
async function rowsForYear(name, year) {
	const field = YEAR_TABLES[name];
	return db[name].where(field).between(yearStart(year), yearEndExclusive(year), true, false).toArray();
}
/** Rows that belong in a year archive. Payments follow both sides of their
* lifecycle: money received in the target year, or money received later for a
* parent record dated in the target year. The latter prevents an old bill from
* being archived while its later collection is left behind as an orphan. */
async function rowsForArchiveYear(name, year) {
	if (name !== "payments") return rowsForYear(name, year);
	const [received, bills, bookings, sales] = await Promise.all([
		db.payments.where("received_at").between(yearStart(year), yearEndExclusive(year), true, false).toArray(),
		rowsForYear("bills", year),
		rowsForYear("turf_bookings", year),
		rowsForYear("snack_sales", year)
	]);
	const parentIds = /* @__PURE__ */ new Set([
		...bills.map((r) => `bill:${r.id}`),
		...bookings.map((r) => `turf_booking:${r.id}`),
		...sales.map((r) => `snack_sale:${r.id}`)
	]);
	const ids = [.../* @__PURE__ */ new Set([
		...bills.map((r) => r.id),
		...bookings.map((r) => r.id),
		...sales.map((r) => r.id)
	])];
	const parentPayments = ids.length ? await db.payments.where("parent_id").anyOf(ids).toArray() : [];
	const out = /* @__PURE__ */ new Map();
	for (const p of [...received, ...parentPayments]) if (yearOf(p.received_at) === year || parentIds.has(`${p.parent_type}:${p.parent_id}`)) out.set(p.id, p);
	return [...out.values()];
}
/** Rows for a set of years (used by the screens, which show the selected year). */
async function rowsForYears(name, years) {
	if (years === "all") return await db[name].toArray();
	const out = [];
	for (const y of years) out.push(...await rowsForYear(name, y));
	return out;
}
/** Distinct years present across every dated table, ascending. */
async function distinctYears() {
	const found = /* @__PURE__ */ new Set();
	for (const [name, field] of Object.entries(YEAR_TABLES)) {
		const tbl = db[name];
		try {
			const keys = await tbl.orderBy(field).keys();
			for (const k of keys) {
				const y = yearOf(k);
				if (y) found.add(y);
			}
		} catch {}
	}
	return [...found].sort((a, b) => a - b);
}
/** Deletes every row of one year from the dated tables. Returns rows removed. */
async function deleteYear(year, expectedFingerprint) {
	let removed = 0;
	const targetEntries = await rowsForYear("tab_entries", year);
	if (targetEntries.length) {
		const tabIds = new Set(targetEntries.map((e) => e.tab_id));
		for (const tabId of tabIds) {
			const tab = await db.customer_tabs.get(tabId);
			if (tab?.status === "open") throw new Error(`Can't archive ${year}: customer tab ${tab.customer_name || tab.customer_key} is still open and has entries from that year. Settle/close the tab first.`);
		}
	}
	const expenses = await rowsForYear("expenses", year);
	const investments = await rowsForYear("investments", year);
	const receiptPaths = new Set([...expenses.map((e) => e.receipt_path), ...investments.map((e) => e.receipt_path)].filter((p) => !!p));
	if (receiptPaths.size) {
		const allExpenses = await db.expenses.toArray();
		const allInvestments = await db.investments.toArray();
		const allBills = await db.bills.toArray();
		for (const path of receiptPaths) {
			const sharedExpense = allExpenses.some((e) => e.receipt_path === path && yearOf(e.spent_at) !== year);
			const sharedInvestment = allInvestments.some((e) => e.receipt_path === path && yearOf(e.investment_date) !== year);
			const sharedBill = allBills.some((e) => e.receipt_path === path && yearOf(e.bill_date) !== year);
			if (sharedExpense || sharedInvestment || sharedBill) throw new Error(`Can't archive ${year}: receipt ${path} is referenced by another year's expense, investment, or bill.`);
		}
	}
	const tables = Object.keys(YEAR_TABLES).map((t) => db[t]);
	let receiptPathsInTransaction = [];
	let yearPaymentsInTransaction = [];
	await db.transaction("rw", [
		...tables,
		db.customer_tabs,
		db.receipts,
		db.receipt_hashes
	], async () => {
		const targetEntriesInTransaction = await rowsForYear("tab_entries", year);
		if (targetEntriesInTransaction.length) {
			const tabIds = new Set(targetEntriesInTransaction.map((e) => e.tab_id));
			for (const tabId of tabIds) {
				const tab = await db.customer_tabs.get(tabId);
				if (tab?.status === "open") throw new Error(`Can't archive ${year}: customer tab ${tab.customer_name || tab.customer_key} is still open and has entries from that year. Settle/close the tab first.`);
			}
		}
		const txExpenses = await rowsForYear("expenses", year);
		const txInvestments = await rowsForYear("investments", year);
		const txBills = await rowsForYear("bills", year);
		const txReceiptPaths = [...new Set([
			...txExpenses.map((e) => e.receipt_path),
			...txInvestments.map((e) => e.receipt_path),
			...txBills.map((e) => e.receipt_path)
		].filter((p) => !!p))].sort();
		for (const path of txReceiptPaths) {
			const sharedExpense = await db.expenses.filter((e) => e.receipt_path === path && yearOf(e.spent_at) !== year).first();
			const sharedInvestment = await db.investments.filter((e) => e.receipt_path === path && yearOf(e.investment_date) !== year).first();
			const sharedBill = await db.bills.filter((e) => e.receipt_path === path && yearOf(e.bill_date) !== year).first();
			if (sharedExpense || sharedInvestment || sharedBill) throw new Error(`Can't archive ${year}: receipt ${path} is referenced by another year's expense, investment, or bill.`);
		}
		if (expectedFingerprint) {
			if (await Dexie.waitFor(yearDeletionFingerprint(year)) !== expectedFingerprint) throw new Error(`Archive ${year} is stale: the year's data changed after the archive snapshot. Nothing was deleted; create the archive again.`);
		}
		receiptPathsInTransaction = txReceiptPaths;
		yearPaymentsInTransaction = await rowsForArchiveYear("payments", year);
		for (const [name, field] of Object.entries(YEAR_TABLES)) {
			if (name === "payments") {
				if (yearPaymentsInTransaction.length) {
					await db.payments.bulkDelete(yearPaymentsInTransaction.map((p) => p.id));
					removed += yearPaymentsInTransaction.length;
				}
				continue;
			}
			const tbl = db[name];
			removed += await tbl.where(field).between(yearStart(year), yearEndExclusive(year), true, false).delete();
		}
		for (const path of receiptPathsInTransaction) {
			removed += await db.receipts.delete(path).then(() => 1).catch(() => 0);
			removed += await db.receipt_hashes.delete(path).then(() => 1).catch(() => 0);
		}
	});
	if (isDesktop()) for (const path of receiptPathsInTransaction) await removeAppDocument(path);
	return removed;
}
var KEY = "ks:selected-year";
var EVENT = "ks:selected-year-changed";
function readSelectedYear() {
	if (typeof window === "undefined") return currentYear();
	const raw = window.localStorage.getItem(KEY);
	const n = Number(raw);
	return Number.isFinite(n) && n > 1900 ? n : currentYear();
}
function writeSelectedYear(year) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(KEY, String(year));
	window.dispatchEvent(new CustomEvent(EVENT));
}
/**
* The year the screens are showing. It follows the calendar automatically: when
* a new year begins the app simply switches to it, no action needed. Stored
* selections from older years are kept until the user changes them.
*/
function useSelectedYear() {
	const [year, setYear] = (0, import_react.useState)(() => readSelectedYear());
	const autoCorrected = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const sync = () => setYear(readSelectedYear());
		window.addEventListener(EVENT, sync);
		window.addEventListener("storage", sync);
		return () => {
			window.removeEventListener(EVENT, sync);
			window.removeEventListener("storage", sync);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (autoCorrected.current) return;
		let alive = true;
		distinctYears().then((years) => {
			if (!alive || autoCorrected.current) return;
			autoCorrected.current = true;
			if (years.length === 0 || years.includes(year)) return;
			const latest = years[years.length - 1];
			if (latest === void 0) return;
			writeSelectedYear(latest);
			toast.info(`Showing ${latest} — no data for ${year}`);
		});
		return () => {
			alive = false;
		};
	}, []);
	return [year, writeSelectedYear];
}
/** Years that should appear in the picker: everything in the db plus this year. */
function useAvailableYears() {
	const [years, setYears] = (0, import_react.useState)([currentYear()]);
	(0, import_react.useEffect)(() => {
		let alive = true;
		distinctYears().then((list) => {
			if (!alive) return;
			const all = /* @__PURE__ */ new Set([...list, currentYear()]);
			setYears([...all].sort((a, b) => b - a));
		});
		return () => {
			alive = false;
		};
	}, []);
	return years;
}
/**
* Years the screens load for a selection. During January the previous year is
* included too, so "yesterday"/last-month comparisons still work right after a
* year rollover.
*/
function yearsWindow(selected) {
	const now = /* @__PURE__ */ new Date();
	return selected === now.getFullYear() && now.getMonth() === 0 ? [selected - 1, selected] : [selected];
}
/** React helper: the year window currently being displayed. */
function useYearWindow() {
	const [year] = useSelectedYear();
	return {
		year,
		years: yearsWindow(year)
	};
}
function normalizePhoneDigits(value) {
	const zeroBases = [
		48,
		1632,
		1776,
		2406,
		2534,
		2662,
		2790,
		3046,
		3174,
		3302,
		3430
	];
	let out = "";
	for (const ch of value) {
		const cp = ch.codePointAt(0);
		const base = zeroBases.find((b) => cp >= b && cp <= b + 9);
		if (base != null) out += String(cp - base);
	}
	return out;
}
function normalizePlayerPhone(phone) {
	const raw = String(phone ?? "").trim();
	if (!raw) return null;
	const d = normalizePhoneDigits(raw);
	const canonical = d.length === 11 && d.startsWith("0") ? d.slice(1) : d.length === 12 && d.startsWith("91") ? d.slice(2) : d;
	if (canonical.length === 10 && /^[6-9]\d{9}$/.test(canonical)) return canonical;
	throw new Error("Phone must contain a valid 10-digit Indian mobile number");
}
function useCustomerTeams(customerId) {
	return useQuery({
		queryKey: ["teams", customerId],
		enabled: !!customerId,
		initialData: [],
		queryFn: async () => {
			return (await db.teams.where("customer_id").equals(customerId).toArray()).filter((t) => !t.deleted_at).sort((a, b) => a.name.localeCompare(b.name));
		}
	});
}
function useTeams() {
	return useQuery({
		queryKey: ["teams", "all"],
		initialData: [],
		queryFn: async () => (await db.teams.toArray()).filter((t) => !t.deleted_at)
	});
}
function useTeamPlayers(teamId, limit = 50, offset = 0) {
	return useQuery({
		queryKey: [
			"team_players",
			teamId,
			limit,
			offset
		],
		enabled: !!teamId,
		initialData: [],
		queryFn: async () => db.team_players.where("team_id").equals(teamId).offset(offset).limit(limit).toArray()
	});
}
function useTeamPlayerCount(teamId) {
	return useQuery({
		queryKey: ["team_players_count", teamId],
		enabled: !!teamId,
		initialData: 0,
		queryFn: async () => db.team_players.where("team_id").equals(teamId).count()
	});
}
async function hasDuplicateTeamPhone(teamId, phone, exceptId) {
	return (await db.team_players.where("team_id").equals(teamId).toArray()).some((p) => p.id !== exceptId && p.phone === phone);
}
function useSaveTeam() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (p) => {
			const now = nowIso();
			const existing = p.id ? await db.teams.get(p.id) : void 0;
			const row = {
				id: p.id ?? newId$1(),
				customer_id: p.customer_id,
				name: p.name.trim(),
				notes: p.notes ?? null,
				created_at: existing?.created_at ?? now,
				updated_at: now,
				deleted_at: existing?.deleted_at ?? null
			};
			if (!row.name) throw new Error("Team name is required");
			await db.teams.put(row);
			return row;
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["teams"] })
	});
}
function useSaveTeamPlayer() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (p) => {
			const now = nowIso();
			const existing = p.id ? await db.team_players.get(p.id) : void 0;
			const row = {
				id: p.id ?? newId$1(),
				team_id: p.team_id,
				name: p.name.trim(),
				phone: normalizePlayerPhone(p.phone),
				notes: p.notes ?? null,
				created_at: existing?.created_at ?? now,
				updated_at: now
			};
			if (!row.name) throw new Error("Player name is required");
			await db.team_players.put(row);
			return row;
		},
		onSuccess: (_, p) => {
			qc.invalidateQueries({ queryKey: ["team_players", p.team_id] });
			qc.invalidateQueries({ queryKey: ["team_players_count", p.team_id] });
			qc.invalidateQueries({ queryKey: ["teams"] });
		}
	});
}
function useDeleteTeam() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			const now = nowIso();
			await db.transaction("rw", [db.teams, db.team_players], async () => {
				await db.teams.update(id, {
					deleted_at: now,
					updated_at: now
				});
				const ps = await db.team_players.where("team_id").equals(id).toArray();
				await db.team_players.bulkDelete(ps.map((p) => p.id));
			});
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["teams"] })
	});
}
function useDeleteTeamPlayer() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (p) => db.team_players.delete(p.id),
		onSuccess: (_, p) => {
			qc.invalidateQueries({ queryKey: ["team_players", p.team_id] });
			qc.invalidateQueries({ queryKey: ["team_players_count", p.team_id] });
			qc.invalidateQueries({ queryKey: ["teams"] });
		}
	});
}
async function searchTeams(term) {
	const q = term.trim().toLowerCase();
	const teams = (await db.teams.toArray()).filter((t) => !t.deleted_at);
	if (!q) return teams;
	const direct = teams.filter((t) => t.name.toLowerCase().includes(q));
	const phoneQ = q.replace(/\D/g, "");
	const customerRows = await db.customers.toArray();
	const customerIds = new Set(customerRows.filter((c) => c.name.toLowerCase().includes(q) || phoneQ && (c.phone ?? "").includes(phoneQ)).map((c) => c.id));
	const matchedIds = /* @__PURE__ */ new Set([...direct.map((t) => t.id), ...teams.filter((t) => customerIds.has(t.customer_id)).map((t) => t.id)]);
	const players = await db.team_players.toCollection().filter((p) => p.name.toLowerCase().includes(q) || !!phoneQ && (p.phone ?? "").includes(phoneQ)).toArray();
	for (const p of players) matchedIds.add(p.team_id);
	return teams.filter((t) => matchedIds.has(t.id));
}
/** Instant-paint cache: reads hydrate from localStorage, then refresh from IndexedDB. */
function cacheKey(name) {
	return `ks:cache:${name}`;
}
function readCache(name, fallback) {
	if (typeof window === "undefined") return fallback;
	try {
		const raw = window.localStorage.getItem(cacheKey(name));
		return raw ? JSON.parse(raw) : fallback;
	} catch {
		return fallback;
	}
}
/**
* Big datasets are not mirrored to localStorage: serialising tens of thousands
* of rows costs more than the instant-paint it buys (and blows the 5 MB quota).
* IndexedDB stays the source of truth in that case.
*/
var CACHE_ROW_LIMIT = 1500;
function writeCache(name, value) {
	if (typeof window === "undefined") return;
	try {
		if (Array.isArray(value) && value.length > CACHE_ROW_LIMIT) {
			window.localStorage.removeItem(cacheKey(name));
			return;
		}
		window.localStorage.setItem(cacheKey(name), JSON.stringify(value));
	} catch {}
}
function useBills() {
	const { years } = useYearWindow();
	return useQuery({
		queryKey: ["bills", years],
		initialDataUpdatedAt: 0,
		initialData: () => readCache(`bills:${years.join("-")}`, []),
		queryFn: async () => {
			const raw = await rowsForYears("bills", years);
			const bills = sortBy(raw, "bill_date", "desc").map((b) => ({
				...b,
				items: b.items ?? [],
				subtotal: Number(b.subtotal),
				discount: Number(b.discount),
				total: Number(b.total),
				amount_paid: Number(b.amount_paid),
				status: b.status
			}));
			writeCache(`bills:${years.join("-")}`, bills);
			return bills;
		}
	});
}
/**
* Real payment rows for the selected year window, keyed (and sorted) by
* `received_at` — the day the money actually arrived — not any parent
* record's own date. Feeds `Sources.payments` for `paymentSplit`/
* `cashVsOnlineSplit` (lib/analytics.ts) so the cash drawer and reports
* date each collection by when it was received.
*/
function usePayments() {
	const { years } = useYearWindow();
	return useQuery({
		queryKey: ["payments", years],
		initialDataUpdatedAt: 0,
		initialData: () => readCache(`payments:${years.join("-")}`, []),
		queryFn: async () => {
			const raw = await rowsForYears("payments", years);
			const rows = sortBy(raw, "received_at", "desc");
			writeCache(`payments:${years.join("-")}`, rows);
			return rows;
		}
	});
}
/**
* Changes a bill's status. Moving a bill with money received back to unpaid
* needs an explicit refund (see below); exported so the rule is testable.
*/
async function updateBillStatus({ id, status, amount_paid, payment_mode, refund }) {
	let refundPatch = {};
	if (status === "unpaid") {
		const current = await db.bills.get(id);
		const held = current ? billCollected(current) : 0;
		if (current && held > 0) {
			if (!refund) throw new Error(`Rs ${held} has been received on this bill. Refund it to mark the bill unpaid.`);
			if (current.refunded_at) throw new Error("A refund is already recorded on this bill, so it cannot be refunded again.");
			refundPatch = {
				refunded_at: (/* @__PURE__ */ new Date()).toISOString(),
				refund_mode: refund.refund_mode ?? "Cash",
				refund_amount: held
			};
		}
	}
	if (status === "partial") {
		const current = await db.bills.get(id);
		if (!current) throw new Error("Bill not found");
		const gross = billGrossTotal(current);
		if (!(amount_paid > 0 && amount_paid < gross)) throw new Error("A partially paid bill must have an amount paid between zero and its total.");
	}
	const modePatch = status === "unpaid" ? { payment_mode: null } : payment_mode === void 0 ? {} : { payment_mode };
	await db.transaction("rw", db.bills, db.payments, async () => {
		await db.bills.update(id, {
			status,
			amount_paid,
			...modePatch,
			...refundPatch
		});
		if (status === "unpaid") await removePaymentsForParents("bill", [id]);
	});
}
function useUpdateBill() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: updateBillStatus,
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["bills"] });
			qc.invalidateQueries({ queryKey: ["payments"] });
		}
	});
}
function useDeleteBill() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			await unmergeBill(id, { deleteBill: true });
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["bills"] });
			qc.invalidateQueries({ queryKey: ["turf_bookings"] });
			qc.invalidateQueries({ queryKey: ["snack_sales"] });
			qc.invalidateQueries({ queryKey: ["tab_entries"] });
			qc.invalidateQueries({ queryKey: ["teams"] });
			qc.invalidateQueries({ queryKey: ["team_players"] });
			qc.invalidateQueries({ queryKey: ["customer_tabs"] });
			qc.invalidateQueries({ queryKey: ["payments"] });
		}
	});
}
/**
* Voids a bill instead of deleting it: any merged sources get their dues
* back exactly like an un-merge, and the bill itself flips to
* `status: "cancelled"` — a historical record with no live due and no
* revenue (see billDue/billCollected in dues.ts), distinct from
* `useDeleteBill`, which removes the row entirely.
*/
/**
* Every data set a void/cancel touches. Voiding an invoice and voiding a snack
* sale both invalidate exactly this list, so no screen keeps showing money the
* other path already changed. (Payment rows are included: the Cash/UPI split
* and the drawer read them.)
*/
var VOID_QUERY_KEYS = [
	"bills",
	"turf_bookings",
	"snack_sales",
	"snack_items",
	"snack_stock_history",
	"payments",
	"tab_entries",
	"customer_tabs",
	"teams",
	"team_players"
];
function useVoidBill() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (input) => {
			const { id, scope, money } = typeof input === "string" ? { id: input } : input;
			await cancelInvoice(id, {
				...scope ? { scope } : {},
				...money ? { money } : {}
			});
		},
		onSuccess: () => {
			for (const key of VOID_QUERY_KEYS) qc.invalidateQueries({ queryKey: [key] });
		}
	});
}
/** Un-merges a bill but keeps it (its dues go back to the source records). */
function useUnmergeBill() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			await unmergeBill(id);
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["bills"] });
			qc.invalidateQueries({ queryKey: ["turf_bookings"] });
			qc.invalidateQueries({ queryKey: ["snack_sales"] });
			qc.invalidateQueries({ queryKey: ["tab_entries"] });
			qc.invalidateQueries({ queryKey: ["teams"] });
			qc.invalidateQueries({ queryKey: ["team_players"] });
			qc.invalidateQueries({ queryKey: ["customer_tabs"] });
			qc.invalidateQueries({ queryKey: ["payments"] });
		}
	});
}
var normName = (v) => (v ?? "").trim().toLowerCase().replace(/\s+/g, " ");
var normPhone = (v) => (v ?? "").replace(/\D/g, "").slice(-10);
/** Identity key: phone wins when present, otherwise the normalised name. */
function customerKey(c) {
	const p = normPhone(c.phone);
	return p ? `p:${p}` : `n:${normName(c.name)}`;
}
/**
* Phone-first identity: when BOTH the saved customer and the record carry a
* phone number, only the numbers are compared — two different people who
* happen to share a name must never collapse into one row. Name matching is
* the fallback only when at least one side has no phone at all.
*/
function matchesCustomer(c, name, phone) {
	const cPhone = normPhone(c.phone);
	const rPhone = normPhone(phone);
	if (cPhone && rPhone) return cPhone === rPhone;
	return normName(name) === normName(c.name);
}
/**
* Looks up a phone number for a record type that doesn't store its own
* (e.g. `SnackSale`, which only has `customer_name`) by exact saved-name
* match — deliberately conservative: only returns something when exactly
* one saved customer's name matches (their phone, which may itself be
* null if they have none on file). Zero matches, more than one match, or
* a matched customer with no saved phone, all return `null` rather than
* guessing — `whatsappUrl()` already degrades gracefully for a
* missing/invalid phone by opening WhatsApp's own contact picker instead
* of silently messaging the wrong person, so `null` here is a safe,
* ordinary outcome, not an error case to handle specially.
*/
function customerPhoneForName(customers, name) {
	const target = normName(name);
	if (!target) return null;
	const matches = customers.filter((c) => normName(c.name) === target);
	return matches.length === 1 ? matches[0].phone : null;
}
/**
* Rolls up lifetime turf-booking count, total spend (bills + unmerged
* bookings + snack sales) and everything still owed (turf dues + bill dues
* + running tab) per saved customer, matched by the phone-first /
* name-fallback identity rule in `matchesCustomer` — the same rule
* `useMergeCustomers` uses when re-tagging records — kept as one function
* so every screen agrees on "same customer or not".
*/
function customerLifetimeStats(customers, data) {
	const byPhone = /* @__PURE__ */ new Map();
	const byName = /* @__PURE__ */ new Map();
	const byNameNoPhone = /* @__PURE__ */ new Map();
	const push = (map, key, i) => {
		if (!key) return;
		const xs = map.get(key);
		if (xs) xs.push(i);
		else map.set(key, [i]);
	};
	customers.forEach((c, i) => {
		const name = normName(c.name);
		const phone = normPhone(c.phone);
		push(byName, name, i);
		if (phone) push(byPhone, phone, i);
		else push(byNameNoPhone, name, i);
	});
	const matchIndexes = (name, phone) => {
		const p = normPhone(phone);
		if (p) {
			const result = [...byPhone.get(p) ?? [], ...byNameNoPhone.get(normName(name)) ?? []];
			return result.length <= 1 ? result : [...new Set(result)];
		}
		return byName.get(normName(name)) ?? [];
	};
	const entriesByCustomerKey = /* @__PURE__ */ new Map();
	for (const e of data.tabEntries ?? []) {
		const xs = entriesByCustomerKey.get(e.customer_key);
		if (xs) xs.push(e);
		else entriesByCustomerKey.set(e.customer_key, [e]);
	}
	const acc = customers.map((c) => ({
		id: c.id,
		name: c.name,
		phone: c.phone,
		bookingsCount: 0,
		totalSpend: 0,
		billsSpend: 0,
		turfSpend: 0,
		snacksSpend: 0,
		avgBookingValue: 0,
		outstandingTurfDues: 0,
		outstandingBillDues: 0,
		outstandingTab: 0,
		outstandingTotal: 0,
		firstActivity: null,
		lastActivity: null
	}));
	const bump = (a, iso) => {
		if (!a.firstActivity || iso < a.firstActivity) a.firstActivity = iso;
		if (!a.lastActivity || iso > a.lastActivity) a.lastActivity = iso;
	};
	for (const b of data.bills) for (const i of matchIndexes(b.customer_name, b.customer_phone)) {
		const a = acc[i];
		if (isLive(b)) a.billsSpend += Number(b.total) || 0;
		if (b.id && b.status) {
			const key = tabKey(customers[i].name, customers[i].phone);
			a.outstandingBillDues += billDue(b, entriesByCustomerKey.get(key) ?? []);
		}
		bump(a, b.bill_date);
	}
	for (const b of data.bookings) for (const i of matchIndexes(b.customer_name, b.phone)) {
		const a = acc[i];
		a.bookingsCount += 1;
		a.avgBookingValue += Number(b.total_amount) || 0;
		if (isFinancialBooking(b)) {
			a.turfSpend += Number(b.total_amount) || 0;
			const key = tabKey(customers[i].name, customers[i].phone);
			a.outstandingTurfDues += bookingDue(b, entriesByCustomerKey.get(key) ?? []);
		}
		bump(a, b.booking_date);
	}
	for (const x of data.sales) for (const i of matchIndexes(x.customer_name, x.phone)) {
		const a = acc[i];
		if (isFinancialSale(x)) a.snacksSpend += Number(x.total) || 0;
		bump(a, x.sale_date);
	}
	for (let i = 0; i < acc.length; i++) {
		const a = acc[i];
		const key = tabKey(customers[i].name, customers[i].phone);
		a.avgBookingValue = a.bookingsCount > 0 ? a.avgBookingValue / a.bookingsCount : 0;
		a.outstandingTab = Math.max(0, tabBalanceOf(entriesByCustomerKey.get(key) ?? []));
		a.totalSpend = a.billsSpend + a.turfSpend + a.snacksSpend;
		a.outstandingTotal = a.outstandingTurfDues + a.outstandingBillDues + a.outstandingTab;
	}
	return acc;
}
/**
* Customer-directory due index with the exact matchesCustomer identity rule.
* Unlike customerOutstandingIndex(), this deliberately does not key records
* by tabKey because the directory allows name fallback when only one side has
* a phone number. Each source row is assigned once per matching saved customer
* and customerOutstanding() then remains the single due formula.
*/
function customerOutstandingByCustomer(customers, src) {
	const byPhone = /* @__PURE__ */ new Map();
	const byName = /* @__PURE__ */ new Map();
	const byNameNoPhone = /* @__PURE__ */ new Map();
	const push = (map, key, i) => {
		if (!key) return;
		const xs = map.get(key);
		if (xs) xs.push(i);
		else map.set(key, [i]);
	};
	customers.forEach((c, i) => {
		const name = normName(c.name);
		const phone = normPhone(c.phone);
		push(byName, name, i);
		if (phone) push(byPhone, phone, i);
		else push(byNameNoPhone, name, i);
	});
	const matches = (name, phone) => {
		const p = normPhone(phone);
		if (p) return [...byPhone.get(p) ?? [], ...byNameNoPhone.get(normName(name)) ?? []];
		return byName.get(normName(name)) ?? [];
	};
	const bills = customers.map(() => []);
	const bookings = customers.map(() => []);
	for (const b of src.bills ?? []) for (const i of matches(b.customer_name, b.customer_phone)) bills[i].push(b);
	for (const b of src.bookings ?? []) for (const i of matches(b.customer_name, b.phone)) bookings[i].push(b);
	const entriesByKey = /* @__PURE__ */ new Map();
	for (const e of src.tabEntries ?? []) {
		const xs = entriesByKey.get(e.customer_key);
		if (xs) xs.push(e);
		else entriesByKey.set(e.customer_key, [e]);
	}
	const result = /* @__PURE__ */ new Map();
	customers.forEach((c, i) => {
		const key = tabKey(c.name, c.phone ?? null);
		result.set(c.id, customerOutstanding({
			name: c.name,
			phone: c.phone ?? null
		}, {
			bills: bills[i],
			bookings: bookings[i],
			tabEntries: entriesByKey.get(key) ?? [],
			match: (n, p) => matchesCustomer({
				name: c.name,
				phone: c.phone ?? null
			}, n ?? "", p ?? null)
		}));
	});
	return result;
}
/** One-pass visit counts using the same identity semantics as customerLifetimeStats. */
function customerVisitCounts(customers, data) {
	const byPhone = /* @__PURE__ */ new Map();
	const byName = /* @__PURE__ */ new Map();
	const byNameNoPhone = /* @__PURE__ */ new Map();
	const push = (map, key, i) => {
		if (!key) return;
		const xs = map.get(key);
		if (xs) xs.push(i);
		else map.set(key, [i]);
	};
	customers.forEach((c, i) => {
		const name = normName(c.name), phone = normPhone(c.phone);
		push(byName, name, i);
		if (phone) push(byPhone, phone, i);
		else push(byNameNoPhone, name, i);
	});
	const match = (name, phone) => {
		const p = normPhone(phone);
		return p ? [...byPhone.get(p) ?? [], ...byNameNoPhone.get(normName(name)) ?? []] : byName.get(normName(name)) ?? [];
	};
	const counts = new Array(customers.length).fill(0);
	for (const b of data.bills) for (const i of match(b.customer_name, b.customer_phone)) counts[i]++;
	for (const b of data.bookings) {
		if (!isFinancialBooking(b)) continue;
		for (const i of match(b.customer_name, b.phone)) counts[i]++;
	}
	for (const x of data.sales) {
		if (!isFinancialSale(x)) continue;
		for (const i of match(x.customer_name, null)) counts[i]++;
	}
	return new Map(customers.map((c, i) => [c.id, counts[i] ?? 0]));
}
/** Collapse duplicate rows, keeping the richest record (one with a phone) per identity. */
function dedupeCustomers(rows) {
	const byKey = /* @__PURE__ */ new Map();
	const dupIds = [];
	for (const c of rows) {
		const key = customerKey(c);
		const existing = byKey.get(key);
		if (!existing) {
			byKey.set(key, c);
			continue;
		}
		if (!normPhone(existing.phone) && normPhone(c.phone)) {
			dupIds.push(existing.id);
			byKey.set(key, c);
		} else dupIds.push(c.id);
	}
	return {
		unique: [...byKey.values()],
		dupIds
	};
}
async function loadCustomers() {
	return sortBy(await db.customers.toArray(), "created_at", "desc").map((c) => ({
		id: c.id,
		name: c.name,
		phone: c.phone
	}));
}
/** Directory of saved customers — powers two-way name/phone autofill. */
function useCustomers() {
	return useQuery({
		queryKey: ["customers"],
		initialDataUpdatedAt: 0,
		initialData: () => readCache("customers", []),
		queryFn: async () => {
			const { unique } = dedupeCustomers(await loadCustomers());
			writeCache("customers", unique);
			return unique;
		}
	});
}
function useSaveCustomer() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (payload) => {
			const name = payload.name.trim();
			const phone = (payload.phone ?? "").replace(/\D/g, "") || null;
			if (!name) throw new Error("Customer needs a name");
			const rows = await loadCustomers();
			const match = (phone ? rows.find((c) => normPhone(c.phone) === normPhone(phone)) : void 0) ?? (phone ? rows.find((c) => normName(c.name) === normName(name) && !normPhone(c.phone)) : rows.find((c) => normName(c.name) === normName(name)));
			if (match) {
				const needsPhone = phone && !normPhone(match.phone);
				const needsName = name && normName(match.name) !== normName(name);
				if (!needsPhone && !needsName) return "duplicate";
				await db.customers.update(match.id, {
					name: needsName ? name : match.name,
					phone: needsPhone ? phone : match.phone
				});
				return "updated";
			}
			await db.customers.add({
				id: newId$1(),
				name,
				phone,
				created_at: nowIso()
			});
			return "created";
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["customers"] })
	});
}
/**
* Direct, id-based edit — for the Customers tab's explicit "Edit" action.
* Deliberately separate from `useSaveCustomer` above: that hook's job is
* name/phone-based upsert (autofill from Turf/Snacks/Bills, where there's no
* customer id yet to key off of), so passing it an edited name *and* phone
* for an existing row risks its match logic finding a different row (or
* none) instead of updating this one in place. This hook always updates the
* exact row `id` points at, and only refuses if the new phone collides with
* a *different* saved customer.
*/
function useUpdateCustomer() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (payload) => {
			const name = payload.name.trim();
			if (!name) throw new Error("Customer needs a name");
			const phone = (payload.phone ?? "").replace(/\D/g, "") || null;
			if (phone) {
				const clash = (await loadCustomers()).find((c) => c.id !== payload.id && normPhone(c.phone) === normPhone(phone));
				if (clash) throw new Error(`Phone already saved for "${clash.name}"`);
			}
			await db.customers.update(payload.id, {
				name,
				phone
			});
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["customers"] })
	});
}
/** One-tap cleanup: permanently delete duplicate customer rows already stored. */
function useCleanupDuplicateCustomers() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async () => {
			const { dupIds } = dedupeCustomers(await loadCustomers());
			if (!dupIds.length) return 0;
			await db.customers.bulkDelete(dupIds);
			return dupIds.length;
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["customers"] })
	});
}
function useDeleteCustomer() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			await db.transaction("rw", [
				db.customers,
				db.teams,
				db.team_players,
				db.calendar_events
			], async () => {
				const teams = await db.teams.where("customer_id").equals(id).toArray();
				await db.team_players.bulkDelete((await Promise.all(teams.map((t) => db.team_players.where("team_id").equals(t.id).primaryKeys()))).flat());
				await db.teams.bulkDelete(teams.map((t) => t.id));
				await db.calendar_events.where("customer_id").equals(id).modify({
					customer_id: null,
					updated_at: nowIso()
				});
				await db.customers.delete(id);
			});
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["customers"] });
			qc.invalidateQueries({ queryKey: ["teams"] });
			qc.invalidateQueries({ queryKey: ["team_players"] });
		}
	});
}
/**
* Re-tags every record owned by absorbed customers as one atomic operation.
* Customer tabs/entries are part of the identity too: leaving their old
* customer_key behind makes an absorbed customer's running balance disappear
* from the merged customer. The transaction covers every store touched so a
* failure halfway through cannot split one person's history across identities.
*/
async function mergeCustomersAtomic(payload) {
	const finalName = payload.finalName.trim();
	const finalPhone = payload.finalPhone ? payload.finalPhone.replace(/\D/g, "") : null;
	if (!finalName) throw new Error("Merged customer needs a name");
	await db.transaction("rw", [
		db.customers,
		db.bills,
		db.turf_bookings,
		db.snack_sales,
		db.customer_tabs,
		db.tab_entries,
		db.teams,
		db.team_players,
		db.calendar_events
	], async () => {
		const finalKey = tabKey(finalName, finalPhone);
		const bills = await db.bills.toArray();
		const bookings = await db.turf_bookings.toArray();
		const sales = await db.snack_sales.toArray();
		for (const c of payload.absorb) {
			const nameMatch = normName(c.name);
			const oldKey = tabKey(c.name, c.phone);
			const billWrites = bills.filter((b) => matchesCustomer(c, b.customer_name, b.customer_phone)).map((b) => ({
				key: b.id,
				changes: {
					customer_name: finalName,
					customer_phone: finalPhone
				}
			}));
			if (billWrites.length) await db.bills.bulkUpdate(billWrites);
			const bookingWrites = bookings.filter((b) => matchesCustomer(c, b.customer_name, b.phone)).map((b) => ({
				key: b.id,
				changes: {
					customer_name: finalName,
					phone: finalPhone
				}
			}));
			if (bookingWrites.length) await db.turf_bookings.bulkUpdate(bookingWrites);
			const saleWrites = sales.filter((s) => normName(s.customer_name) === nameMatch).map((s) => ({
				key: s.id,
				changes: { customer_name: finalName }
			}));
			if (saleWrites.length) await db.snack_sales.bulkUpdate(saleWrites);
			if (oldKey !== finalKey) {
				const tabs = await db.customer_tabs.where("customer_key").equals(oldKey).toArray();
				if (tabs.length) await db.customer_tabs.bulkUpdate(tabs.map((tab) => ({
					key: tab.id,
					changes: {
						customer_key: finalKey,
						customer_name: finalName,
						phone: finalPhone
					}
				})));
				const entries = await db.tab_entries.where("customer_key").equals(oldKey).toArray();
				if (entries.length) await db.tab_entries.bulkUpdate(entries.map((entry) => ({
					key: entry.id,
					changes: { customer_key: finalKey }
				})));
			}
		}
		const absorbIds = payload.absorb.map((c) => c.id);
		const calendarEvents = await db.calendar_events.where("customer_id").anyOf(absorbIds).toArray();
		if (calendarEvents.length) await db.calendar_events.bulkUpdate(calendarEvents.map((event) => ({
			key: event.id,
			changes: {
				customer_id: payload.keep.id,
				updated_at: nowIso()
			}
		})));
		const survivingTeams = await db.teams.where("customer_id").anyOf(absorbIds).toArray();
		const existingTeams = await db.teams.where("customer_id").equals(payload.keep.id).toArray();
		const teamNames = new Set(existingTeams.map((t) => t.name.trim().toLowerCase()));
		for (const team of survivingTeams) if (teamNames.has(team.name.trim().toLowerCase())) {
			const target = existingTeams.find((t) => t.name.trim().toLowerCase() === team.name.trim().toLowerCase());
			const players = await db.team_players.where("team_id").equals(team.id).toArray();
			const targetPlayers = await db.team_players.where("team_id").equals(target.id).toArray();
			const existingPhones = new Set(targetPlayers.map((p) => {
				try {
					return normalizePlayerPhone(p.phone);
				} catch {
					return p.phone;
				}
			}).filter(Boolean));
			const existingNames = new Set(targetPlayers.map((p) => p.name.trim().toLowerCase()));
			for (const player of players) {
				const normalizedPhone = player.phone ? (() => {
					try {
						return normalizePlayerPhone(player.phone);
					} catch {
						return player.phone;
					}
				})() : null;
				if (!(normalizedPhone ? existingPhones.has(normalizedPhone) : existingNames.has(player.name.trim().toLowerCase()))) {
					await db.team_players.update(player.id, {
						team_id: target.id,
						phone: normalizedPhone,
						updated_at: nowIso()
					});
					if (normalizedPhone) existingPhones.add(normalizedPhone);
					existingNames.add(player.name.trim().toLowerCase());
				} else await db.team_players.delete(player.id);
			}
			await db.teams.delete(team.id);
		} else {
			await db.teams.update(team.id, {
				customer_id: payload.keep.id,
				updated_at: nowIso()
			});
			teamNames.add(team.name.trim().toLowerCase());
		}
		await db.customers.update(payload.keep.id, {
			name: finalName,
			phone: finalPhone
		});
		if (absorbIds.length) await db.customers.bulkDelete(absorbIds);
	});
}
function useMergeCustomers() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: mergeCustomersAtomic,
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["customers"] });
			qc.invalidateQueries({ queryKey: ["bills"] });
			qc.invalidateQueries({ queryKey: ["turf_bookings"] });
			qc.invalidateQueries({ queryKey: ["snack_sales"] });
			qc.invalidateQueries({ queryKey: ["customer_tabs"] });
			qc.invalidateQueries({ queryKey: ["tab_entries"] });
			qc.invalidateQueries({ queryKey: ["teams"] });
			qc.invalidateQueries({ queryKey: ["team_players"] });
		}
	});
}
/** Display labels for stock-adjustment reasons, in the order they should be
* offered when the user is choosing one. */
var SNACK_STOCK_REASON_LABELS = {
	purchase: "Purchase",
	opening_stock: "Opening stock",
	damage: "Damage",
	expired: "Expired",
	manual_correction: "Manual correction",
	stock_take: "Stock take",
	sale: "Sale",
	sale_reversal: "Sale reversed"
};
var DEFAULT_SLOT_DURATIONS = {
	allow_30: true,
	allow_60: true,
	total_courts: 1
};
var clampCourts = (n) => Math.max(1, Math.min(100, Math.round(Number(n)) || 1));
/** Slot durations enabled globally. Missing values count as enabled. */
var allowedIntervalsFor = (d) => {
	const s = d ?? DEFAULT_SLOT_DURATIONS;
	const on = [[30, s.allow_30], [60, s.allow_60]].filter(([, v]) => v !== false).map(([m]) => m);
	return on.length > 0 ? on : [60];
};
function useSlotDurations() {
	return useQuery({
		queryKey: ["slot_durations"],
		initialDataUpdatedAt: 0,
		initialData: () => readCache("slot_durations", DEFAULT_SLOT_DURATIONS),
		queryFn: async () => {
			const v = (await db.app_settings.get("slot_durations"))?.value ?? {};
			const out = {
				allow_30: v.allow_30 !== false,
				allow_60: v.allow_60 !== false,
				total_courts: clampCourts(v.total_courts ?? 1),
				court_names: keepCourtNames(clampCourts(v.total_courts ?? 1), v.court_names)
			};
			writeCache("slot_durations", out);
			return out;
		}
	});
}
function useSaveSlotDurations() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (d) => {
			const saved = (await db.app_settings.get("slot_durations"))?.value;
			const oldTotal = clampCourts(saved?.total_courts ?? 1);
			const newTotal = clampCourts(d.total_courts ?? 1);
			if (newTotal < oldTotal) {
				const { count, minTotal } = bookingsBlockingCount(await db.turf_bookings.toArray(), oldTotal, newTotal);
				if (count > 0) throw new Error(`${count} current or upcoming booking${count > 1 ? "s use" : " uses"} a court above ${newTotal}. Move or cancel ${count > 1 ? "them" : "it"} first, or keep at least ${minTotal} courts.`);
			}
			await db.app_settings.put({
				key: "slot_durations",
				value: d,
				updated_at: nowIso()
			});
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["slot_durations"] })
	});
}
/** Price for one slot of `interval` minutes. Falls back to the prorated hourly rate. */
var rateForInterval = (r, interval) => {
	const custom = interval === 30 ? r.rate_30 : r.rate_60;
	return custom != null && custom > 0 ? custom : r.rate_per_hour * interval / 60;
};
/**
* Price for a booking of `totalMinutes`: full hours are charged at the hourly
* rate, and a leftover 30 minutes is added using the slot's
* per-duration price (falling back to the prorated hourly rate).
*/
var priceForDuration = (r, totalMinutes) => {
	const mins = Math.max(0, Math.round(Number(totalMinutes) || 0));
	const hourPrice = r.rate_60 != null && r.rate_60 > 0 ? r.rate_60 : r.rate_per_hour;
	const wholeHours = Math.floor(mins / 60);
	const remainder = mins % 60;
	const remainderCustom = remainder === 30 ? r.rate_30 : null;
	const remainderPrice = remainder > 0 ? remainderCustom != null && remainderCustom > 0 ? remainderCustom : hourPrice * remainder / 60 : 0;
	return rupees(wholeHours * hourPrice + remainderPrice);
};
/**
* Applies one sale/delete delta while the caller owns the stock transaction.
* Keeping the in-memory row current matters when a combo contains the same
* stock item more than once at different prices.
*/
async function applySnackStockDelta(line, delta, timestamp, stockRows, changes, reason) {
	const row = stockRows.find((s) => s.item_name === line.item_name);
	if (!row) return;
	const previous = Number(row.stock_quantity ?? 0);
	const next = Math.max(0, previous + delta);
	if (next === previous) return;
	await db.snack_items.update(row.id, {
		stock_quantity: next,
		stock_updated_at: timestamp
	});
	row.stock_quantity = next;
	row.stock_updated_at = timestamp;
	changes.push({
		item_id: row.id,
		item_name: row.item_name,
		previous_quantity: previous,
		new_quantity: next,
		stock_updated_at: timestamp
	});
	await db.snack_stock_history.add({
		id: newId$1(),
		item_id: row.id,
		item_name: row.item_name,
		delta: next - previous,
		previous_quantity: previous,
		new_quantity: next,
		created_at: timestamp,
		reason
	});
}
async function assertSnackSaleNotOnTab(id) {
	if ((await db.tab_entries.where("ref_id").equals(id).toArray()).some((e) => e.kind === "charge" && e.ref_type === "snack_sale")) throw new Error("Snack sale is on a customer tab; undo the tab charge first");
}
function updateSnackItemsCache(qc, changes) {
	if (changes.length === 0) return;
	const latestByItem = new Map(changes.map((change) => [change.item_id, change]));
	qc.setQueryData(["snack_items"], (items) => {
		if (!items) return items;
		return items.map((item) => {
			const change = latestByItem.get(item.id);
			return change ? {
				...item,
				stock_quantity: change.new_quantity,
				stock_updated_at: change.stock_updated_at
			} : item;
		});
	});
}
var PAYMENT_MODES = [
	"Cash",
	"UPI",
	"Card",
	"Pending"
];
/** "On tab" bills are unpaid: the amount is pushed onto the customer's tab. */
var TAB_PAYMENT_MODE = "On tab";
var SNACK_PAYMENT_MODES = [
	"Cash",
	"UPI",
	TAB_PAYMENT_MODE
];
/**
* Cash-vs-Online rule: a missing/unknown mode and "Cash" are Cash; a known
* digital mode (UPI, Card, bank/wallet transfer) is Online. Used by
* lib/payments.ts's `cashOnlineSplit`.
*/
var ONLINE_MODES = /* @__PURE__ */ new Set([
	"upi",
	"card",
	"online",
	"bank",
	"bank transfer",
	"netbanking",
	"neft",
	"imps",
	"rtgs",
	"wallet",
	"gpay",
	"phonepe",
	"paytm"
]);
function isOnlinePaymentMode(mode) {
	return ONLINE_MODES.has((mode ?? "").trim().toLowerCase());
}
var BOOKING_STATUSES = [
	"Confirmed",
	"Arrived",
	"Completed",
	"Cancelled",
	"No-show"
];
var BUSINESSES = [
	"Turf",
	"Snacks",
	"Shared"
];
var EXPENSE_CATEGORIES_V2 = [
	"Electricity",
	"Maintenance",
	"Raw Material",
	"Rent",
	"Staff Wages",
	"Transport",
	"Equipment",
	"Other"
];
/** How an expense actually left the drawer — no "Pending"/"On tab" here,
* unlike PAYMENT_MODES/SNACK_PAYMENT_MODES, since money already spent is
* never owed or unpaid. */
var EXPENSE_PAYMENT_MODES = [
	"Cash",
	"UPI",
	"Card"
];
/** Default slots seeded once when the rate table is still empty. */
var DEFAULT_TURF_RATES = [{
	slot_name: "Weekdays",
	rate_per_hour: 1200
}, {
	slot_name: "Weekends",
	rate_per_hour: 1400
}];
var TURF_RATES_SEED_MARKER = "truff:turf-rates-seeded";
async function ensureDefaultTurfRates() {
	const load = async () => sortBy(await db.turf_rates.toArray(), "created_at", "asc").map((r) => ({
		id: r.id,
		slot_name: r.slot_name,
		rate_per_hour: Number(r.rate_per_hour),
		rate_30: r.rate_30 != null ? Number(r.rate_30) : null,
		rate_60: r.rate_60 != null ? Number(r.rate_60) : null,
		is_active: r.is_active
	}));
	let rows = await load();
	let seeded = false;
	if (typeof window !== "undefined") try {
		seeded = window.localStorage.getItem(TURF_RATES_SEED_MARKER) === "1";
	} catch {}
	if (rows.length === 0 && !seeded) {
		await db.turf_rates.bulkAdd(DEFAULT_TURF_RATES.map((r, i) => ({
			id: newId$1(),
			slot_name: r.slot_name,
			rate_per_hour: r.rate_per_hour,
			rate_30: null,
			rate_60: null,
			is_active: true,
			created_at: new Date(Date.now() + i).toISOString()
		})));
		if (typeof window !== "undefined") try {
			window.localStorage.setItem(TURF_RATES_SEED_MARKER, "1");
		} catch {}
		rows = await load();
	}
	return rows;
}
function useTurfRates() {
	return useQuery({
		queryKey: ["turf_rates"],
		initialData: () => readCache("turf_rates", []),
		queryFn: async () => {
			const rows = await ensureDefaultTurfRates();
			writeCache("turf_rates", rows);
			return rows;
		}
	});
}
function useSaveTurfRate() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (payload) => {
			const body = {
				slot_name: payload.slot_name,
				rate_per_hour: payload.rate_per_hour ?? 0,
				rate_30: payload.rate_30 ?? null,
				rate_60: payload.rate_60 ?? null,
				is_active: payload.is_active ?? true
			};
			if (payload.id) {
				await db.turf_rates.update(payload.id, body);
				return;
			}
			await db.turf_rates.add({
				id: newId$1(),
				created_at: nowIso(),
				...body
			});
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["turf_rates"] })
	});
}
function useDeleteTurfRate() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			await db.turf_rates.delete(id);
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["turf_rates"] })
	});
}
function useSnackItems() {
	return useQuery({
		queryKey: ["snack_items"],
		initialDataUpdatedAt: 0,
		initialData: () => readCache("snack_items", []),
		queryFn: async () => {
			const rows = sortBy(await db.snack_items.toArray(), "item_name", "asc").map((r) => ({
				id: r.id,
				item_name: r.item_name,
				category: r.category,
				unit_price: Number(r.unit_price),
				cost_price: Number(r.cost_price),
				is_active: r.is_active,
				stock_quantity: Number(r.stock_quantity ?? 0),
				low_stock_threshold: Number(r.low_stock_threshold ?? 0),
				stock_updated_at: r.stock_updated_at ?? null
			}));
			writeCache("snack_items", rows);
			return rows;
		}
	});
}
function useSaveSnackItem() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (payload) => {
			const body = {
				item_name: payload.item_name,
				category: payload.category || "General",
				unit_price: payload.unit_price ?? 0,
				cost_price: payload.cost_price ?? 0,
				is_active: payload.is_active ?? true,
				stock_quantity: payload.stock_quantity ?? 0,
				low_stock_threshold: payload.low_stock_threshold ?? 5
			};
			if (payload.id) {
				await db.snack_items.update(payload.id, body);
				return;
			}
			await db.snack_items.add({
				id: newId$1(),
				created_at: nowIso(),
				...body
			});
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["snack_items"] })
	});
}
/** Sets stock to an exact count (stock take) or adds/removes a delta. Logs
* every change to snack_stock_history so quantity changes stay traceable.
* `reason` is optional so the quick +/- taps can keep behaving exactly as
* before (unset reason, shown as "Adjustment"); anything recorded with a
* chosen reason (Purchase, Damage, Expired, Manual correction, Opening
* stock) carries it through to the history log. */
function useAdjustSnackStock() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (payload) => {
			await db.transaction("rw", db.snack_items, db.snack_stock_history, async () => {
				const item = await db.snack_items.get(payload.id);
				if (!item) throw new Error("Snack item not found");
				const next = Math.max(0, Math.round(payload.stock_quantity));
				const previous = Number(item.stock_quantity ?? 0);
				const timestamp = nowIso();
				await db.snack_items.update(payload.id, {
					stock_quantity: next,
					stock_updated_at: timestamp
				});
				if (next !== previous) await db.snack_stock_history.add({
					id: newId$1(),
					item_id: payload.id,
					item_name: item.item_name,
					delta: next - previous,
					previous_quantity: previous,
					new_quantity: next,
					created_at: timestamp,
					reason: payload.reason ?? null
				});
			});
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["snack_items"] });
			qc.invalidateQueries({ queryKey: ["snack_stock_history"] });
		}
	});
}
/** Bulk stock-take save: applies a full recount (one exact new count per
* item) as a single transaction, and tags every resulting history row with
* the same `batch_id` and reason "stock_take" so they show up together
* rather than as unrelated-looking single-item changes. Items whose count
* didn't change are silently skipped (no history row, no cache thrash). */
function useSaveStockTake() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (counts) => {
			const batch_id = newId$1();
			const timestamp = nowIso();
			let changed = 0;
			await db.transaction("rw", db.snack_items, db.snack_stock_history, async () => {
				for (const { id, stock_quantity } of counts) {
					const item = await db.snack_items.get(id);
					if (!item) continue;
					const next = Math.max(0, Math.round(stock_quantity));
					const previous = Number(item.stock_quantity ?? 0);
					if (next === previous) continue;
					await db.snack_items.update(id, {
						stock_quantity: next,
						stock_updated_at: timestamp
					});
					await db.snack_stock_history.add({
						id: newId$1(),
						item_id: id,
						item_name: item.item_name,
						delta: next - previous,
						previous_quantity: previous,
						new_quantity: next,
						created_at: timestamp,
						reason: "stock_take",
						batch_id
					});
					changed++;
				}
			});
			return {
				changed,
				batch_id
			};
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["snack_items"] });
			qc.invalidateQueries({ queryKey: ["snack_stock_history"] });
		}
	});
}
/** Recent stock-change log for the stock card, newest first. Optionally
* scoped to one item (e.g. an "activity" popover on that row). */
function useSnackStockHistory(itemId, limit = 50) {
	return useQuery({
		queryKey: [
			"snack_stock_history",
			itemId ?? "all",
			limit
		],
		queryFn: async () => {
			if (!itemId) return await db.snack_stock_history.orderBy("created_at").reverse().limit(limit).toArray();
			const rows = await db.snack_stock_history.where("item_id").equals(itemId).toArray();
			return sortBy(rows, "created_at", "desc").slice(0, limit);
		}
	});
}
function useDeleteSnackItem() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			await db.snack_items.delete(id);
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["snack_items"] })
	});
}
/**
* Row -> UI type for a turf booking. Exported so a test can prove no stored
* field (notably the refund fields) is dropped on the way to the screens.
*/
var toTurfBooking = (b) => ({
	id: b.id,
	booking_no: b.booking_no,
	booking_date: b.booking_date,
	customer_name: b.customer_name,
	phone: b.phone,
	slot_name: b.slot_name,
	hours: Number(b.hours),
	rate_per_hour: Number(b.rate_per_hour),
	total_amount: Number(b.total_amount),
	tax_amount: b.tax_amount,
	tax_lines: b.tax_lines,
	advance_paid: Number(b.advance_paid),
	payment_mode: b.payment_mode,
	status: b.status,
	is_refundable: b.is_refundable,
	refunded_at: b.refunded_at ?? null,
	refund_mode: b.refund_mode ?? null,
	discount: Number(b.discount ?? 0),
	notes: b.notes ?? null,
	start_time: b.start_time ?? null,
	end_time: b.end_time ?? null,
	courts: Number(b.courts ?? 1),
	court_ids: b.court_ids ?? null,
	court_labels: b.court_labels ?? null,
	snacks: b.snacks ?? [],
	snacks_total: Number(b.snacks_total ?? 0),
	turf_amount: Number(b.turf_amount ?? 0),
	merged_into_bill_id: b.merged_into_bill_id ?? null
});
function useTurfBookings() {
	const { years } = useYearWindow();
	return useQuery({
		queryKey: ["turf_bookings", years],
		initialDataUpdatedAt: 0,
		initialData: () => readCache(`turf_bookings:${years.join("-")}`, []),
		queryFn: async () => {
			const rows = [...await rowsForYears("turf_bookings", years)].sort((a, b) => {
				const dateCmp = String(b.booking_date ?? "").localeCompare(String(a.booking_date ?? ""));
				if (dateCmp !== 0) return dateCmp;
				return String(b.created_at ?? "").localeCompare(String(a.created_at ?? ""));
			}).map(toTurfBooking);
			writeCache(`turf_bookings:${years.join("-")}`, rows);
			return rows;
		}
	});
}
/** Must run inside a read-write transaction on turf_bookings. */
async function assertTurfSlotAvailableInTransaction(candidate, excludeId) {
	if (isCancelled(candidate)) return;
	const [rows, setting] = await Promise.all([db.turf_bookings.toArray(), db.app_settings.get("slot_durations")]);
	const held = resolveCourtIds(rows, clampCourts((setting?.value)?.total_courts ?? 1));
	const wanted = candidate.court_ids?.length ? candidate.court_ids : [];
	const candidateInterval = absInterval(candidate);
	if (!candidateInterval || wanted.length === 0) return;
	for (const existing of rows) {
		if (existing.id === excludeId || isCancelled(existing)) continue;
		const existingInterval = absInterval(existing);
		if (!existingInterval || candidateInterval[0] >= existingInterval[1] || existingInterval[0] >= candidateInterval[1]) continue;
		const ids = held.get(existing.id) ?? existing.court_ids ?? [];
		if (wanted.some((id) => ids.includes(id))) throw new Error("That court is already booked for part of this time. Choose another slot or court.");
	}
}
function useCreateTurfBooking() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (payload) => {
			const booking_no = await nextTurfBookingNo();
			const id = newId$1();
			const tax = freezeTax(bookingTaxable(payload));
			const row = {
				...payload,
				tax_amount: tax.taxAmount,
				tax_lines: tax.taxLines,
				id,
				booking_no,
				created_at: nowIso()
			};
			await db.transaction("rw", db.turf_bookings, db.app_settings, async () => {
				await assertTurfSlotAvailableInTransaction(row);
				await db.turf_bookings.add(row);
			});
			return {
				...payload,
				tax_amount: tax.taxAmount,
				tax_lines: tax.taxLines,
				id,
				booking_no
			};
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["turf_bookings"] })
	});
}
function useUpdateTurfBooking() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async ({ id, ...patch }) => {
			const changesTaxable = [
				"turf_amount",
				"hours",
				"rate_per_hour",
				"discount",
				"snacks_total",
				"total_amount",
				"courts"
			].some((field) => field in patch);
			await db.transaction("rw", db.turf_bookings, db.app_settings, async () => {
				const current = await db.turf_bookings.get(id);
				if (!current) throw new Error("Booking not found");
				const merged = {
					...current,
					...patch
				};
				await assertTurfSlotAvailableInTransaction(merged, id);
				if (changesTaxable) {
					const tax = freezeTax(bookingTaxable(merged));
					await db.turf_bookings.update(id, {
						...patch,
						tax_amount: tax.taxAmount,
						tax_lines: tax.taxLines
					});
				} else await db.turf_bookings.update(id, patch);
			});
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["turf_bookings"] })
	});
}
function useDeleteTurfBooking() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			await db.transaction("rw", db.turf_bookings, db.payments, async () => {
				await db.turf_bookings.delete(id);
				await removePaymentsForParents("turf_booking", [id]);
			});
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["turf_bookings"] });
			qc.invalidateQueries({ queryKey: ["payments"] });
		}
	});
}
/** K4: record that a refundable advance was paid back to the customer. The
* liability KPI (refundableAdvance) drops and the cash drawer sees the
* outflow on this day. */
function useRefundBookingAdvance() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (input) => {
			await db.turf_bookings.update(input.id, {
				refunded_at: (/* @__PURE__ */ new Date()).toISOString(),
				refund_mode: input.refund_mode ?? "Cash"
			});
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["turf_bookings"] });
			qc.invalidateQueries({ queryKey: ["payments"] });
		}
	});
}
/** Row -> UI type for a snack sale (keeps `cancelled` and the refund fields). */
var toSnackSale = (s) => ({
	id: s.id,
	bill_no: s.bill_no,
	sale_date: s.sale_date,
	customer_name: s.customer_name,
	items: s.items ?? [],
	total: Number(s.total),
	tax_amount: s.tax_amount,
	tax_lines: s.tax_lines,
	profit: Number(s.profit),
	payment_mode: s.payment_mode,
	notes: s.notes,
	booking_id: s.booking_id ?? null,
	booking_no: s.booking_no ?? null,
	merged_into_bill_id: s.merged_into_bill_id ?? null,
	cancelled: s.cancelled === true,
	is_refundable: s.is_refundable,
	refunded_at: s.refunded_at ?? null,
	refund_mode: s.refund_mode ?? null,
	refund_amount: s.refund_amount
});
function useSnackSales() {
	const { years } = useYearWindow();
	return useQuery({
		queryKey: ["snack_sales", years],
		initialDataUpdatedAt: 0,
		initialData: () => readCache(`snack_sales:${years.join("-")}`, []),
		queryFn: async () => {
			const rows = [...await rowsForYears("snack_sales", years)].sort((a, b) => {
				const dateCmp = String(b.sale_date ?? "").localeCompare(String(a.sale_date ?? ""));
				if (dateCmp !== 0) return dateCmp;
				return String(b.created_at ?? "").localeCompare(String(a.created_at ?? ""));
			}).map(toSnackSale);
			writeCache(`snack_sales:${years.join("-")}`, rows);
			return rows;
		}
	});
}
function useCreateSnackSale() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (payload) => {
			const bill_no = await nextSnackBillNo();
			const id = newId$1();
			const tax = freezeTax(payload.total);
			const createdAt = nowIso();
			const stockChanges = [];
			await db.transaction("rw", [
				db.snack_sales,
				db.snack_items,
				db.snack_stock_history,
				db.customer_tabs,
				db.tab_entries,
				db.payments
			], async () => {
				await db.snack_sales.add({
					id,
					bill_no,
					sale_date: payload.sale_date,
					customer_name: payload.customer_name,
					items: payload.items,
					total: payload.total,
					tax_amount: tax.taxAmount,
					tax_lines: tax.taxLines,
					profit: payload.profit,
					payment_mode: payload.payment_mode,
					notes: payload.notes,
					booking_id: payload.booking_id ?? null,
					booking_no: payload.booking_no ?? null,
					created_at: createdAt
				});
				const initialPayment = (payload.initialPayment ?? []).filter((e) => Number.isFinite(e.amount) && e.amount > 0);
				if (initialPayment.length > 0) {
					const expected = rupees(payload.total + tax.taxAmount);
					const received = rupees(initialPayment.reduce((sum, e) => sum + e.amount, 0));
					if (Math.abs(received - expected) > .001) throw new Error(`Initial snack payment must equal the sale total of ₹${expected}`);
					const timestamps = sequentialTimestamps(initialPayment.length);
					await db.payments.bulkAdd(initialPayment.map((e, i) => ({
						id: newId$1(),
						parent_type: "snack_sale",
						parent_id: id,
						amount: rupees(e.amount),
						mode: e.mode,
						received_at: payload.sale_date,
						created_at: timestamps[i]
					})));
				}
				const stockRows = await db.snack_items.toArray();
				for (const line of payload.items) await applySnackStockDelta(line, -line.qty, createdAt, stockRows, stockChanges, "sale");
				if (payload.tabEntry) {
					const entry = await buildTabEntry({
						...payload.tabEntry,
						amount: rupees(payload.total + tax.taxAmount),
						ref_id: id
					});
					await db.tab_entries.add(entry);
				}
			});
			return {
				...payload,
				tax_amount: tax.taxAmount,
				tax_lines: tax.taxLines,
				id,
				bill_no,
				stockChanges
			};
		},
		onSuccess: (saved) => {
			updateSnackItemsCache(qc, saved.stockChanges);
			qc.invalidateQueries({ queryKey: ["snack_sales"] });
			qc.invalidateQueries({ queryKey: ["snack_items"] });
			qc.invalidateQueries({ queryKey: ["snack_stock_history"] });
			qc.invalidateQueries({ queryKey: ["payments"] });
			if (saved.tabEntry) {
				qc.invalidateQueries({ queryKey: ["tab_entries"] });
				qc.invalidateQueries({ queryKey: ["customer_tabs"] });
			}
		}
	});
}
function useUpdateSnackSale() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async ({ id, ...patch }) => {
			await db.snack_sales.update(id, patch);
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["snack_sales"] })
	});
}
function useDeleteSnackSale() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			const stockChanges = [];
			await db.transaction("rw", db.snack_sales, db.snack_items, db.snack_stock_history, db.payments, db.tab_entries, async () => {
				const sale = await db.snack_sales.get(id);
				if (!sale) return;
				await assertSnackSaleNotOnTab(id);
				await db.snack_sales.delete(id);
				await removePaymentsForParents("snack_sale", [id]);
				if (isCancelled(sale)) return;
				const timestamp = nowIso();
				const stockRows = await db.snack_items.toArray();
				const items = sale.items ?? [];
				for (const line of items) await applySnackStockDelta(line, line.qty, timestamp, stockRows, stockChanges, "sale_reversal");
			});
			return stockChanges;
		},
		onSuccess: (stockChanges) => {
			updateSnackItemsCache(qc, stockChanges);
			qc.invalidateQueries({ queryKey: ["snack_sales"] });
			qc.invalidateQueries({ queryKey: ["snack_items"] });
			qc.invalidateQueries({ queryKey: ["snack_stock_history"] });
			qc.invalidateQueries({ queryKey: ["payments"] });
		}
	});
}
function useExpensesV2() {
	const { years } = useYearWindow();
	return useQuery({
		queryKey: ["expenses_v2", years],
		initialDataUpdatedAt: 0,
		initialData: () => readCache(`expenses_v2:${years.join("-")}`, []),
		queryFn: async () => {
			const raw = await rowsForYears("expenses", years);
			const rows = sortBy(raw, "spent_at", "desc").map((e) => ({
				id: e.id,
				expense_no: e.expense_no,
				business: e.business ?? "Shared",
				category: e.category,
				description: e.description,
				note: e.note,
				amount: Number(e.amount),
				spent_at: e.spent_at,
				receipt_path: e.receipt_path,
				payment_mode: e.payment_mode ?? null,
				cash_part: e.cash_part === null || e.cash_part === void 0 ? null : Number(e.cash_part)
			}));
			writeCache(`expenses_v2:${years.join("-")}`, rows);
			return rows;
		}
	});
}
function useAddExpenseV2() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (payload) => {
			await db.expenses.add({
				id: newId$1(),
				expense_no: await nextExpenseNo(),
				business: payload.business,
				category: payload.category,
				description: payload.description || null,
				note: payload.note || null,
				amount: payload.amount,
				spent_at: String(payload.spent_at).slice(0, 10),
				receipt_path: payload.receipt_path ?? null,
				payment_mode: payload.payment_mode ?? "Cash",
				cash_part: payload.cash_part ?? null,
				created_at: nowIso()
			});
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["expenses_v2"] });
			qc.invalidateQueries({ queryKey: ["expenses"] });
		}
	});
}
function useUpdateExpenseV2() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (payload) => {
			const existing = await db.expenses.get(payload.id);
			if (!existing) throw new Error("Expense no longer exists.");
			await db.expenses.update(payload.id, {
				business: payload.business,
				category: payload.category,
				description: payload.description || null,
				note: payload.note || null,
				amount: payload.amount,
				spent_at: String(payload.spent_at).slice(0, 10),
				receipt_path: payload.receipt_path ?? null,
				payment_mode: payload.payment_mode ?? "Cash",
				cash_part: payload.cash_part ?? null
			});
			if (existing.receipt_path && existing.receipt_path !== payload.receipt_path) try {
				await purgeReceiptIfUnreferenced(existing.receipt_path);
			} catch {}
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["expenses_v2"] });
			qc.invalidateQueries({ queryKey: ["expenses"] });
		}
	});
}
function useDeleteExpenseV2() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			const row = await db.expenses.get(id);
			await db.expenses.delete(id);
			try {
				await purgeReceiptIfUnreferenced(row?.receipt_path);
			} catch {}
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["expenses_v2"] });
			qc.invalidateQueries({ queryKey: ["expenses"] });
		}
	});
}
function useSnackCombos() {
	return useQuery({
		queryKey: ["snack_combos"],
		initialDataUpdatedAt: 0,
		initialData: () => readCache("snack_combos", []),
		queryFn: async () => {
			const rows = sortBy(await db.snack_combos.toArray(), "name", "asc").map((r) => ({
				id: r.id,
				name: r.name,
				items: r.items ?? [],
				price: Number(r.price),
				is_active: r.is_active
			}));
			writeCache("snack_combos", rows);
			return rows;
		}
	});
}
function useSaveSnackCombo() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (payload) => {
			const body = {
				name: payload.name,
				items: payload.items ?? [],
				price: payload.price ?? 0,
				is_active: payload.is_active ?? true
			};
			if (payload.id) {
				await db.snack_combos.update(payload.id, body);
				return;
			}
			await db.snack_combos.add({
				id: newId$1(),
				created_at: nowIso(),
				...body
			});
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["snack_combos"] })
	});
}
function useDeleteSnackCombo() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (id) => {
			await db.snack_combos.delete(id);
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["snack_combos"] })
	});
}
/**
* One-time (idempotent) pass that writes `court_ids` onto bookings that lack
* usable ones — rows saved before named courts, or holding a court that no
* longer exists after the court count was lowered. Uses the same greedy
* resolver every screen reads through, so persisting it changes no displayed
* assignment; it just stops a legacy row's court from drifting when neighbours
* are edited. Returns how many rows were written.
*/
async function backfillCourtIds(totalCourts, loadedRows, courtNames) {
	const rows = loadedRows ?? await db.turf_bookings.toArray();
	const held = resolveCourtIds(rows, totalCourts);
	const same = (a, b) => !!a && a.length === b.length && a.every((v, i) => v === b[i]);
	const stale = rows.filter((r) => {
		const want = held.get(r.id);
		return !!want && want.length >= bookingCourts(r) && !same(r.court_ids, want);
	});
	if (stale.length === 0) return 0;
	await db.transaction("rw", db.turf_bookings, async () => {
		await db.turf_bookings.bulkUpdate(stale.map((r) => ({
			key: r.id,
			changes: {
				court_ids: held.get(r.id),
				court_labels: r.court_labels?.length ? courtLabelsFor(held.get(r.id), courtNames, r) : null
			}
		})));
	});
	return stale.length;
}
/**
* The ONE source of truth for "what is still owed".
*
* A rupee of due can live in exactly one of three places:
*   1. a turf booking's unpaid balance (Turf tab),
*   2. a bill's unpaid balance (Bills tab / merged bills),
*   3. the customer's running tab ledger (Dues tab).
*
* Whenever an operator moves a due (turf "Put balance on tab", a snack bill
* paid "On tab", or a merged bill) the ledger gets a charge and this module
* subtracts that exact amount from the source record — so Turf, Snacks, Dues,
* Bills, Customers and Reports can never disagree, and no rupee is counted
* twice.
*/
var num = (v) => Number(v) || 0;
/** Every due is a whole rupee — see lib/money.ts for the single rule. */
var round2 = rupees;
/**
* Net amount still sitting on a tab for one source record: charges made
* against it minus any payments/reversals recorded against the same ref.
* Never negative — an over-collection belongs to the tab, not to the record.
*/
var netTabIndexCache = /* @__PURE__ */ new WeakMap();
function netTabIndex(entries) {
	let index = netTabIndexCache.get(entries);
	if (index) return index;
	index = /* @__PURE__ */ new Map();
	for (const e of entries) {
		if (!e.ref_id) continue;
		const key = `${e.ref_type}:${e.ref_id}`;
		index.set(key, (index.get(key) ?? 0) + (e.kind === "charge" ? num(e.amount) : -num(e.amount)));
	}
	netTabIndexCache.set(entries, index);
	return index;
}
function netTabAmountFor(entries, refType, refId) {
	if (!refId) return 0;
	return Math.max(0, round2(netTabIndex(entries).get(`${refType}:${refId}`) ?? 0));
}
/**
* True for a ledger row that is REAL money handed over against a running
* tab (a payment recorded from the Dues tab / customer card / final
* settlement). Bookkeeping reversals — a merge pulling a source charge off
* the tab, an un-merge putting it back — are also stored as `payment` rows
* but carry a `ref_type`, and no cash changed hands for them.
*/
var isTabCashPayment = (e) => e.kind === "payment" && !e.ref_type;
/**
* The ONE place that decides whether a turf booking is still its own
* financial record: not Cancelled, not No-show, and not merged into a bill
* (a merged booking's money lives on that bill). Every revenue/dues/advance
* sum in the app must filter through this instead of re-writing the clauses
* inline.
*
* No-show was added to this exclusion (previously only Cancelled was
* excluded — see ops.ts BOOKING_STATUSES history): a slot marked No-show was
* never delivered, so it shouldn't count as earned revenue, and an unpaid
* balance on it isn't a debt anyone is expected to come back and settle. A
* business that wants to charge a no-show fee would need that as an
* explicit, separate line item — not by leaving the full booking amount
* sitting as an outstanding due indefinitely.
*
* Do NOT use it for non-money booking counts (e.g. "visits") — a merged or
* no-show booking still happened as an event.
*/
var isFinancialBooking = (b) => !isCancelled(b) && !b.merged_into_bill_id;
/**
* Snack sales rolled into a merged bill stay in the database (their tab
* charges must keep a traceable parent) but stop being their own financial
* record — mirror of `isFinancialBooking` for sales.
*
* A voided sale (`cancelled`, via `useVoidSnackSale`) is excluded the same
* way — the items went back to stock and were never actually kept by the
* customer, so it's not revenue and not a due, same reasoning Step 27 used
* to add `"No-show"` to `isFinancialBooking` above.
*/
var isFinancialSale = (s) => !s.merged_into_bill_id && !isCancelled(s);
/** Money still owed on a turf booking itself (0 once merged / on the tab).
* Optional `settings` passes through to bookingGrossTotal() for callers
* (like periodStats()) aggregating under an explicit settings object rather
* than the live app settings — see bookingGrossTotal()'s doc comment. */
function bookingDue(b, entries = [], settings) {
	if (!isFinancialBooking(b)) return 0;
	const raw = bookingGrossTotal(b, settings) - num(b.advance_paid);
	const onTab = netTabAmountFor(entries, TAB_REF_TURF_BOOKING, b.id);
	return Math.max(0, round2(raw - onTab));
}
/**
* REAL cash handed over against a booking — never `advance_paid` at face value.
*
* "Put balance on tab" (TurfTab) settles a booking by writing
* `advance_paid = bookingGrossTotal(b)` while posting the remainder as a tab
* charge. Reading `advance_paid` as collected money would count that rupee
* twice: once here, and again as a tab payment when the customer actually pays
* the tab down. Subtracting whatever the tab still owns for this booking
* undoes exactly that inflation.
*
* Every "collected / received / paid" figure for a booking (analytics,
* payment split, merges, screens) must go through this.
*/
function bookingCashCollected(b, entries = []) {
	const onTab = netTabAmountFor(entries, TAB_REF_TURF_BOOKING, b.id);
	return Math.max(0, round2(num(b.advance_paid) - onTab));
}
/**
* True when a cancelled booking's advance is kept by the business rather
* than owed back to the customer. This is the ONE flag
* `bookingForfeitedRevenue`/`bookingRefundableAdvance` below read to decide
* which of the two — mutually exclusive — calculations a cancelled
* booking's advance falls into.
*
* `is_refundable` is a user choice made at cancellation time (see the
* cancel dialogs in TurfTab). `undefined` covers every booking cancelled
* before that field existed — those are treated as non-refundable so the
* app's original behaviour (every cancelled booking's advance was
* forfeited, no exceptions) doesn't silently change for old data.
*/
var isForfeited = (b) => b.is_refundable !== true;
/**
* The advance kept on a booking the operator cancelled AND marked
* non-refundable — money the customer already handed over that the
* business is not giving back.
*
* `isFinancialBooking()` above deliberately excludes every `"Cancelled"`
* booking from revenue/dues/collected, on the reasoning that a cancelled
* slot was never delivered. That's right for the amount the booking was
* NEVER PAID — there is no due to chase on a slot that isn't happening.
* But it also silently dropped an advance the customer already paid and
* isn't getting back: that rupee is real, already-collected income, not a
* void one. This is the one crack in `isFinancialBooking`'s "cancelled =
* void" rule — everywhere else, "cancelled" and "nothing collected" were
* the same thing; a forfeited advance is cancelled AND collected.
*
* Returns 0 for anything that isn't `"Cancelled"`, for a cancelled booking
* with nothing paid (a cancellation with no money on it is a pure void,
* same as before), and — as of the `is_refundable` toggle — for a
* cancelled booking the operator explicitly marked refundable: that money
* is owed back to the customer, see `bookingRefundableAdvance` instead, a
* SEPARATE calculation that this function never overlaps with (a given
* cancelled booking's advance is either forfeited revenue XOR a refundable
* liability, never both, never split between the two).
*
* Deliberately narrower than `isFinancialBooking`'s other exclusion,
* `"No-show"`: a no-show fee needs its own explicit charge (see that
* function's doc comment) — this does NOT extend the same treatment to a
* no-show's advance, only to an actually-cancelled booking's.
*
* Callers (periodStats, paymentSplit) key this to the day the money was
* actually received, via `effectivePaymentEntries` — same as any other
* payment — not to `booking_date`: unlike a delivered booking (where the
* service happened on booking_date regardless of when it was paid), a
* cancelled booking's earning event IS the moment the money stopped being
* refundable, which in practice is whenever it was collected.
*/
/** F-9: an advance is kept by the business for a cancelled non-refundable
* booking, or for ANY no-show booking (the slot was never delivered). */
var isForfeitedBooking = (b) => isCancelled(b) && !b.merged_into_bill_id && isForfeited(b);
function bookingForfeitedRevenue(b, entries = []) {
	if (!isForfeitedBooking(b)) return 0;
	return Math.max(0, round2(bookingCashCollected(b, entries)));
}
/**
* The advance sitting on a booking the operator cancelled AND explicitly
* marked refundable — money the business still owes back to the customer.
*
* This is the mirror image of `bookingForfeitedRevenue` above, kept as its
* own separate function/code path rather than a branch inside one
* function, on purpose: the two figures are used for fundamentally
* different things downstream (one is revenue already in hand, the other
* is a liability still to pay out) and mixing them into a single return
* value would make it too easy for a future caller to add this into
* `revenue`/`collected` by mistake. Nothing in analytics.ts folds this
* into revenue, netRevenue, collected, or dues today — it is surfaced
* separately (`PeriodStats.refundableAdvance`) purely as an
* operator-facing "money you still owe out" figure.
*
* Returns 0 for anything that isn't `"Cancelled"`, for a cancelled booking
* with nothing paid, and for a cancelled booking that is non-refundable
* (`is_refundable !== true`) — see `bookingForfeitedRevenue` for that case.
*/
function bookingRefundableAdvance(b, entries = []) {
	if (!isCancelled(b) || b.merged_into_bill_id || isForfeited(b) || b.refunded_at) return 0;
	return Math.max(0, round2(bookingCashCollected(b, entries)));
}
/** K4: refundable advance already refunded back to the customer. This is an
* outflow on the refund day — never a P&L expense, because the advance was
* never income. Tracked so the cash drawer sees the money leaving. */
function bookingRefundOutflow(b, entries = []) {
	if (!isCancelled(b) || b.merged_into_bill_id || isForfeited(b) || !b.refunded_at) return 0;
	return Math.max(0, round2(bookingCashCollected(b, entries)));
}
/** Cash part of a refund (drawer correction, K4). A refund recorded without a
* mode is treated as Cash. */
function bookingRefundCashOut(b, entries = []) {
	if ((b.refund_mode ?? "Cash") !== "Cash") return 0;
	return bookingRefundOutflow(b, entries);
}
/**
* True when a booking's balance now lives on the customer's running tab: the
* booking itself owes nothing, payment happens on the Dues tab, and the row
* stays visible but greyed out (mirror of `billMovedToDues`).
*/
function bookingMovedToDues(b, entries = []) {
	if (b.merged_into_bill_id) return false;
	return netTabAmountFor(entries, TAB_REF_TURF_BOOKING, b.id) > 0;
}
/**
* True when a snack sale's money sits on the running tab (billed "On tab", or
* a charge posted against the sale) rather than collected at the counter.
*/
function saleMovedToDues(s, entries = []) {
	if (s.merged_into_bill_id) return false;
	return (s.payment_mode ?? "") === "On tab" || netTabAmountFor(entries, "snack_sale", s.id) > 0;
}
/**
* Money still owed on a bill itself.
*
* A bill saved as "On tab" is owned by the running tab — its remainder is
* already a tab charge, so the bill's own due is 0 and the money is counted
* exactly once. Any other bill owes `total - amount_paid`, less anything that
* was separately pushed onto the tab against it.
*/
function billDue(bill, entries = []) {
	if (isCancelled(bill)) return 0;
	if ((bill.payment_mode ?? "") === "On tab") return 0;
	const onTab = netTabAmountFor(entries, TAB_REF_BILL, bill.id);
	return Math.max(0, round2(balanceOf(bill) - onTab));
}
/**
* True when a bill's remaining balance has been moved onto the customer's
* running tab — the bill itself owes nothing (`billDue` is 0) but money is
* still outstanding on the tab. Such bills stay in the Bills list greyed
* out; payment happens from the Dues tab.
*/
function billMovedToDues(bill, entries = []) {
	if (isCancelled(bill)) return false;
	return balanceOf(bill) > 0 && billDue(bill, entries) === 0;
}
/** DDMMYY stamp from an ISO date ("2026-09-05" → "050926"). */
var ddmmyy = (iso) => {
	const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso ?? ""));
	return m ? `${m[3]}${m[2]}${m[1].slice(2)}` : "000000";
};
/** Earliest date a charge hit the tab for one source record — its "moved to dues" date. */
function tabChargeDateFor(entries, refType, refId) {
	if (!refId) return null;
	let first = null;
	for (const e of entries) {
		if (e.ref_type !== refType || e.ref_id !== refId || e.kind !== "charge") continue;
		if (!first || e.entry_date < first) first = e.entry_date;
	}
	return first;
}
/**
* Due number for a record whose balance moved onto a customer's tab:
* `D-<move date DDMMYY>-<original number>`, e.g. `D-050926-INV-0007`.
* Derived on display from the ledger + record, never stored, so existing
* data needs no migration.
*/
function dueNoFor(originalNo, dateISO) {
	return `D-${ddmmyy(dateISO)}-${originalNo}`;
}
/**
* Due number for a source record (bill/booking/sale). Uses the earliest tab
* charge against it as the move date, falling back to the record's own date
* (e.g. a bill created directly "On tab" never gets a bill-referenced charge).
*/
function dueNoForRef(entries, refType, refId, originalNo, fallbackDate) {
	return dueNoFor(originalNo, tabChargeDateFor(entries, refType, refId) ?? fallbackDate);
}
/**
* Everything one customer owes, with the contributing rows so any screen can
* show the breakdown instead of re-deriving it.
*/
function customerOutstanding(customer, src) {
	const key = tabKey(customer.name, customer.phone ?? null);
	const belongs = src.match ?? ((n, p) => tabKey(n, p) === key);
	const entries = (src.tabEntries ?? []).filter((e) => e.customer_key === key);
	const tab = Math.max(0, src.tabBalance ?? round2(entries.reduce((s, e) => s + (e.kind === "charge" ? num(e.amount) : -num(e.amount)), 0)));
	const lines = [];
	if (tab > 0) lines.push({
		kind: "tab",
		label: "Running tab",
		amount: tab,
		date: ""
	});
	let bookings = 0;
	for (const b of src.bookings ?? []) {
		if (!belongs(b.customer_name, b.phone)) continue;
		const due = bookingDue(b, entries);
		if (due <= 0) continue;
		bookings += due;
		lines.push({
			kind: "booking",
			label: `Booking ${b.booking_no}`,
			amount: due,
			date: b.booking_date,
			id: b.id
		});
	}
	let bills = 0;
	for (const bill of src.bills ?? []) {
		if (!belongs(bill.customer_name, bill.customer_phone)) continue;
		const due = billDue(bill, entries);
		if (due <= 0) continue;
		bills += due;
		lines.push({
			kind: "bill",
			label: `Bill ${bill.invoice_no}`,
			amount: due,
			date: bill.bill_date,
			id: bill.id
		});
	}
	return {
		tab: round2(tab),
		bookings: round2(bookings),
		bills: round2(bills),
		total: round2(tab + bookings + bills),
		lines
	};
}
/**
* EVERY customer who owes money, and the grand total - the one function behind
* the Outstanding screen and the Dashboard "Pending dues" card, so the two can
* never disagree. Identities come from saved customers, open tabs AND the
* owners of pending bookings/bills, so a walk-in who was never saved as a
* contact is still listed. A running-tab key with no name falls back to the
* phone/name encoded in the key, so its money is never dropped from the list.
*/
function pendingMoneyIndex(src) {
	const identities = /* @__PURE__ */ new Map();
	for (const c of src.customers ?? []) identities.set(tabKey(c.name, c.phone ?? null), {
		name: c.name,
		phone: c.phone ?? null
	});
	for (const t of src.tabs ?? []) {
		if (identities.has(t.customer_key) || !t.customer_name) continue;
		identities.set(t.customer_key, {
			name: t.customer_name,
			phone: t.phone ?? null
		});
	}
	for (const b of src.bookings ?? []) {
		const key = tabKey(b.customer_name, b.phone ?? null);
		if (!identities.has(key) && b.customer_name) identities.set(key, {
			name: b.customer_name,
			phone: b.phone ?? null
		});
	}
	for (const b of src.bills ?? []) {
		const key = tabKey(b.customer_name, b.customer_phone ?? null);
		if (!identities.has(key) && b.customer_name) identities.set(key, {
			name: b.customer_name,
			phone: b.customer_phone ?? null
		});
	}
	for (const e of src.tabEntries ?? []) {
		if (identities.has(e.customer_key)) continue;
		const raw = e.customer_key.slice(2);
		const isPhone = e.customer_key.startsWith("p:");
		identities.set(e.customer_key, {
			name: raw || "Customer",
			phone: isPhone ? raw : null
		});
	}
	const index = customerOutstandingIndex([...identities.values()], {
		bills: src.bills ?? [],
		bookings: src.bookings ?? [],
		tabEntries: src.tabEntries ?? []
	});
	const rows = [];
	let total = 0;
	for (const [key, who] of identities) {
		const dues = index.get(tabKey(who.name, who.phone));
		if (!dues || dues.total <= 0) continue;
		rows.push({
			key,
			name: who.name,
			phone: who.phone,
			dues
		});
		total += dues.total;
	}
	return {
		rows,
		total: round2(total)
	};
}
/**
* Money actually received against a bill.
*
* An "On tab" bill is stored with `amount_paid` = what was really collected on
* the source records, and the remainder sits on the tab — so "On tab" is never
* treated as a payment method and revenue is never inflated.
*/
/**
* Computes dues for many customers after grouping the source rows once. This
* keeps customer lists from repeatedly scanning the entire year of bills,
* bookings and tab entries. Keys use the same phone-first identity as the
* normal customerOutstanding() default matcher.
*/
function customerOutstandingIndex(customers, src) {
	const billsByKey = /* @__PURE__ */ new Map();
	const bookingsByKey = /* @__PURE__ */ new Map();
	const entriesByKey = /* @__PURE__ */ new Map();
	for (const bill of src.bills ?? []) {
		const key = tabKey(bill.customer_name, bill.customer_phone ?? null);
		const rows = billsByKey.get(key);
		if (rows) rows.push(bill);
		else billsByKey.set(key, [bill]);
	}
	for (const booking of src.bookings ?? []) {
		const key = tabKey(booking.customer_name, booking.phone ?? null);
		const rows = bookingsByKey.get(key);
		if (rows) rows.push(booking);
		else bookingsByKey.set(key, [booking]);
	}
	for (const entry of src.tabEntries ?? []) {
		const rows = entriesByKey.get(entry.customer_key);
		if (rows) rows.push(entry);
		else entriesByKey.set(entry.customer_key, [entry]);
	}
	const result = /* @__PURE__ */ new Map();
	for (const customer of customers) {
		const key = tabKey(customer.name, customer.phone ?? null);
		result.set(key, customerOutstanding(customer, {
			bills: billsByKey.get(key) ?? [],
			bookings: bookingsByKey.get(key) ?? [],
			tabEntries: entriesByKey.get(key) ?? []
		}));
	}
	return result;
}
function billCollected(bill, settings) {
	if (isCancelled(bill)) return 0;
	if ((bill.payment_mode ?? "") === "On tab") return Math.max(0, rupees(bill.amount_paid));
	return bill.status === "paid" ? round2(billGrossTotal(bill, settings)) : rupees(bill.amount_paid);
}
/** Money actually received for a snack sale (an "On tab" sale collects
* nothing). Optional `settings`, same reason as bookingDue(). */
function snackSaleCollected(s, settings) {
	if (isCancelled(s)) return 0;
	return s.payment_mode === "On tab" ? 0 : snackSaleGrossTotal(s, settings);
}
/** Human label for a snack sale's tab/merge/void state (used by the Snacks
* list). Cancelled is checked first: a voided sale's old `payment_mode`
* (e.g. "On tab") is stale and shouldn't still be advertised as owing. */
function saleStateLabel(s, invoiceNo, pending) {
	if (isCancelled(s)) return "Cancelled";
	if (s.merged_into_bill_id) return invoiceNo ? `Merged into ${invoiceNo}` : "Merged into bill";
	if (s.payment_mode === "On tab") return pending === void 0 ? "Pending" : pendingLabel(pending);
	return null;
}
/** Human label for a booking's merge state (used by the Turf list). Money
* still owed - including a balance moved onto the tab - is the Pending badge
* (paymentStateLabel), so there is no second "On tab" chip. */
function bookingStateLabel(b, _entries = [], invoiceNo) {
	if (b.merged_into_bill_id) return invoiceNo ? `Merged into ${invoiceNo}` : "Merged into bill";
	return null;
}
/** Money a cancelled bill still holds because the owner decided what to do
* with it. The cancel flow freezes `amount_paid` to what was really received. */
function billHeldMoney(bill) {
	if (!isCancelled(bill) || bill.is_refundable === void 0) return 0;
	return Math.max(0, rupees(bill.amount_paid));
}
var billForfeitedRevenue = (bill) => bill.is_refundable === false ? billHeldMoney(bill) : 0;
var billRefundableAmount = (bill) => bill.is_refundable === true && !bill.refunded_at ? billHeldMoney(bill) : 0;
/** Money already paid back on a bill: the whole held amount for a cancelled
* bill, or `refund_amount` for a live bill moved back to unpaid. */
function billRefundOutflow(bill) {
	if (!bill.refunded_at) return 0;
	if (bill.refund_amount !== void 0) return Math.max(0, rupees(bill.refund_amount));
	return bill.is_refundable === true ? billHeldMoney(bill) : 0;
}
var billRefundCashOut = (bill) => (bill.refund_mode ?? "Cash") === "Cash" ? billRefundOutflow(bill) : 0;
/** Money a voided snack sale still holds (a paid sale only; "On tab" owed
* nothing in hand). */
function saleHeldMoney(s, settings) {
	if (s.merged_into_bill_id) return 0;
	if (!isCancelled(s) || s.is_refundable === void 0) return 0;
	if (s.payment_mode === "On tab") return 0;
	return Math.max(0, round2(snackSaleGrossTotal(s, settings)));
}
var saleForfeitedRevenue = (s, settings) => s.is_refundable === false ? saleHeldMoney(s, settings) : 0;
var saleRefundableAmount = (s, settings) => s.is_refundable === true && !s.refunded_at ? saleHeldMoney(s, settings) : 0;
function saleRefundOutflow(s, settings) {
	if (!s.refunded_at) return 0;
	if (s.refund_amount !== void 0) return Math.max(0, rupees(s.refund_amount));
	return s.is_refundable === true ? saleHeldMoney(s, settings) : 0;
}
var saleRefundCashOut = (s, settings) => (s.refund_mode ?? "Cash") === "Cash" ? saleRefundOutflow(s, settings) : 0;
/**
* Single source of truth for a record's lifecycle state, shared by Turf,
* Snacks, Bills, Customers, Outstanding, Reports, the Dashboard, exports and
* WhatsApp text. No screen may compare status strings itself.
*
*   isCancelled(r)    cancelled booking, No-show booking, voided snack sale,
*                     cancelled bill (one meaning everywhere)
*   isLive(r)         not cancelled
*   pendingAmount(r)  money still owed on a LIVE, un-merged record: its own
*                     unpaid balance PLUS anything moved onto the customer's
*                     tab against it. Per-record display figure: totals (Dues,
*                     Dashboard, Reports) still come from customerOutstanding /
*                     periodStats, which never add a tab charge twice.
*   isPending(r)      pendingAmount(r) > 0
*
* One badge, one wording: pendingLabel(amount) -> "Pending Rs X".
*/
function kindOf(r) {
	if ("invoice_no" in r) return "bill";
	if ("bill_no" in r) return "sale";
	return "booking";
}
/** Money still owed on one record (0 for a cancelled or merged one). */
function pendingAmount(record, ctx = {}) {
	const entries = ctx.tabEntries ?? [];
	if (isCancelled(record)) return 0;
	if (record.merged_into_bill_id) return 0;
	switch (kindOf(record)) {
		case "bill": {
			const bill = record;
			return rupees(billDue(bill, entries) + netTabAmountFor(entries, TAB_REF_BILL, bill.id));
		}
		case "booking": {
			const b = record;
			return rupees(bookingDue(b, entries) + netTabAmountFor(entries, TAB_REF_TURF_BOOKING, b.id));
		}
		default: {
			const s = record;
			if (ctx.tabEntries === void 0) return (s.payment_mode ?? "") === "On tab" ? rupees(snackSaleGrossTotal(s)) : 0;
			return netTabAmountFor(entries, TAB_REF_SNACK_SALE, s.id);
		}
	}
}
/**
* Court math — the ONE place that knows how many courts a booking uses, how
* many are free at a given minute, what a multi-court booking costs, and how
* many court-hours a booking occupies.
*
* Before this module the same rules were re-implemented in TurfTab
* (occupancy, free counts, price × courts), biz.ts (legacy turf amount),
* receipt.ts (legacy turf amount), the Excel export and TurfUtilizationCard,
* and the copies had drifted apart. Everything here is pure (no React, no
* storage) so it can be unit-tested directly.
*
* MODEL: a venue has `totalCourts` NAMED courts (c1…cN, see "NAMED COURTS"
* below). A booking takes `courts` of them — recorded as `court_ids` — for
* [start, start + hours). A slot is full once the courts in use reach
* `totalCourts`; the count (`courts`) drives money and utilisation, the ids
* drive occupancy and audit. `court_labels` keeps the names as booked.
*/
/** Whole number of courts a booking uses; missing / junk counts as 1. */
var bookingCourts = (b) => Math.max(1, Math.round(Number(b.courts ?? 1)) || 1);
/** Minutes a booking runs, from its stored hours (never below 1). */
var bookingSpanMinutes = (b) => Math.max(1, Math.round((Number(b.hours) || 1) * 60));
/**
* Turf price for `courts` courts, given the price of ONE court for the chosen
* duration (priceForDuration from ops.ts). Takes the number, not the rate row,
* so this module never imports ops.ts — ops -> biz -> courts must not cycle.
*/
var turfPrice = (pricePerCourt, courts) => rupees(pricePerCourt * Math.max(1, courts));
/**
* The turf gross of a stored booking. `turf_amount` wins when present; a
* zero is the legacy "field was absent" sentinel, so it is rebuilt from
* hours × rate × courts. Used by the bill maths, the receipt AND the export
* so all three always agree (the export used `??` and disagreed for legacy
* rows).
*/
function storedTurfAmount(b) {
	const stored = Number(b.turf_amount) || 0;
	if (stored > 0) return stored;
	return rupees((b.hours ?? 0) * (b.rate_per_hour ?? 0) * bookingCourts(b));
}
/** Effective per-court hourly rate to store on a booking (0 when no hours). */
var effectiveRatePerHour = (turfAmount, hours, courts) => hours > 0 ? Math.round(turfAmount / hours / Math.max(1, courts) * 100) / 100 : 0;
/**
* Court-hours a booking occupies, in BUSINESS-DAY minutes (6 AM = 360 …
* 12 AM = 1440 … 6 AM next morning = 1800), so a night that runs past
* midnight stays on one business date. Returns `{ dayOffset, from, to, n }`
* segments the utilisation grid buckets.
*/
function courtHourSegments(b) {
	const clockStart = parseMinutes(b.start_time);
	let end = parseMinutes(b.end_time ?? null);
	if (clockStart === null || end === null) return [];
	const start = businessMinutes(clockStart);
	while (end <= start) end += 1440;
	const n = bookingCourts(b);
	const segs = [{
		dayOffset: 0,
		from: start,
		to: Math.min(end, 1800),
		n
	}];
	if (end > 1800) segs.push({
		dayOffset: 1,
		from: 360,
		to: end - 1440,
		n
	});
	return segs;
}
/** Percent of a window's capacity that was used (0–100, 1 dp). */
var utilisationPct = (courtHours, windowHours, totalCourts) => {
	const cap = windowHours * Math.max(1, totalCourts);
	if (cap <= 0) return 0;
	return Math.min(100, Math.round(courtHours / cap * 1e3) / 10);
};
/** Court ids for a venue with `total` courts: ["c1", "c2", …]. */
var courtIdsFor = (total) => Array.from({ length: Math.max(1, Math.round(Number(total)) || 1) }, (_, i) => `c${i + 1}`);
/** Display names padded/trimmed to `total` entries ("Court 1" when unnamed). */
var courtNamesFor = (total, names) => courtIdsFor(total).map((_, i) => {
	return (names?.[i] ?? "").toString().trim() || `Court ${i + 1}`;
});
/** Display name for one court id ("c2" -> "Court 2" / the renamed value). */
var courtLabel = (id, names) => {
	const idx = Number(id.slice(1)) - 1;
	return ((Number.isInteger(idx) && idx >= 0 ? names?.[idx] : null) ?? "").toString().trim() || `Court ${idx + 1}`;
};
/** "Court 1, Court 2" for a booking (empty string when it has no courts yet). */
var courtsLabel = (ids, names) => (ids ?? []).map((id) => courtLabel(id, names)).join(", ");
var dayNumber = (date) => {
	const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
	if (!m) return null;
	return Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5);
};
/** [startAbs, endAbs) in minutes since the epoch day 0, or null when unusable. */
var absInterval = (b) => {
	const day = dayNumber(b.booking_date);
	const start = parseMinutes(b.start_time);
	if (day === null || start === null) return null;
	const s = day * 1440 + businessMinutes(start);
	return [s, s + bookingSpanMinutes(b)];
};
/** Stored ids that are usable: distinct, inside the venue, enough of them. */
var validStored = (b) => {
	const ids = [...new Set(b.court_ids ?? [])].filter((id) => /^c[1-9]\d*$/.test(id));
	return ids.length >= bookingCourts(b) ? ids.slice(0, bookingCourts(b)) : null;
};
/**
* booking id -> the court ids it holds. Bookings are read in (date, start,
* created_at, id) order. A stored `court_ids` wins unless an earlier booking
* already holds one of those courts at the same time; only the clashing court
* is then replaced. Bookings with no usable ids (legacy rows, or a court that
* no longer exists) are assigned around what is held. Deterministic, so every
* screen and export agrees. Cancelled bookings hold nothing and are omitted.
* When nothing is free (the data was already overbooked) the stored ids, or
* the lowest ids, are used rather than throwing.
*/
function resolveCourtIds(bookings, totalCourts) {
	const all = courtIdsFor(totalCourts);
	const out = /* @__PURE__ */ new Map();
	const busy = new Map(all.map((c) => [c, []]));
	const clash = (c, iv) => (busy.get(c) ?? []).some(([s, e]) => iv[0] < e && s < iv[1]);
	const hold = (b, ids) => {
		out.set(b.id, ids);
		const iv = absInterval(b);
		if (iv) for (const c of ids) busy.set(c, [...busy.get(c) ?? [], iv]);
	};
	const live = bookings.filter((b) => isLive(b) && b.id).sort((a, b) => (absInterval(a)?.[0] ?? 0) - (absInterval(b)?.[0] ?? 0) || (a.created_at ?? "").localeCompare(b.created_at ?? "") || (a.id ?? "").localeCompare(b.id ?? ""));
	const pending = [];
	for (const b of live) {
		const ids = validStored(b);
		const iv = absInterval(b);
		if (ids && (!iv || ids.every((c) => !clash(c, iv)))) hold(b, ids);
		else pending.push(b);
	}
	for (const b of pending) {
		const n = Math.min(bookingCourts(b), all.length);
		const iv = absInterval(b);
		const free = iv ? all.filter((c) => !clash(c, iv)) : all;
		const stored = validStored(b);
		const kept = (stored ?? []).filter((c) => !iv || !clash(c, iv));
		const fill = [...kept, ...free.filter((c) => !kept.includes(c))];
		const want = stored ? stored.length : n;
		hold(b, fill.length >= want ? sortCourtIds(fill.slice(0, want)) : stored ?? all.slice(0, n));
	}
	return out;
}
/** minute-of-day -> court ids in use on `date` (handles past-midnight spill). */
function buildCourtOccupancy(bookings, date, totalCourts, excludeId, heldOverride) {
	const held = heldOverride ?? resolveCourtIds(bookings, totalCourts);
	const day = dayNumber(date);
	const occupied = /* @__PURE__ */ new Map();
	if (day === null) return occupied;
	const dayStart = day * 1440;
	for (const b of bookings) {
		if (!b.id || excludeId && b.id === excludeId) continue;
		const ids = held.get(b.id);
		const iv = absInterval(b);
		if (!ids || !iv) continue;
		const from = Math.max(iv[0], dayStart);
		const to = Math.min(iv[1], dayStart + 4320);
		for (let m = from; m < to; m++) {
			const key = m - dayStart;
			let set = occupied.get(key);
			if (!set) occupied.set(key, set = /* @__PURE__ */ new Set());
			for (const c of ids) set.add(c);
		}
	}
	return occupied;
}
/** Courts free for the WHOLE window [start, start + minutes), lowest id first. */
function freeCourtIdsFor(occupied, totalCourts, start, minutes) {
	const free = new Set(courtIdsFor(totalCourts));
	for (let k = 0; k < minutes && free.size > 0; k++) {
		const busy = occupied.get(start + k);
		if (busy) for (const c of busy) free.delete(c);
	}
	return courtIdsFor(totalCourts).filter((c) => free.has(c));
}
/**
* Automatic assignment: the lowest `courts` court ids free for the whole
* window, or null when the window can't take that many. Because a booking
* holds the SAME court(s) start to finish, this can refuse a window that the
* old head-count would have accepted (Court 1 busy early, Court 2 busy late).
*/
function assignCourts(occupied, totalCourts, start, minutes, courts) {
	const free = freeCourtIdsFor(occupied, totalCourts, start, minutes);
	const need = Math.max(1, Math.round(courts) || 1);
	return free.length >= need ? free.slice(0, need) : null;
}
/** Court ids in court-number order (c2 before c10). */
var sortCourtIds = (ids) => [...ids].sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
/** Drop picked courts that are not in `free`; `removed` lists what went. */
function prunePicked(picked, free) {
	const open = new Set(free);
	return {
		kept: picked.filter((c) => open.has(c)),
		removed: picked.filter((c) => !open.has(c))
	};
}
/** "Auto pick": adds the lowest free court that is not picked yet. */
function autoPickNext(picked, free) {
	const next = free.find((c) => !picked.includes(c));
	return next ? sortCourtIds([...picked, next]) : [...picked];
}
/**
* Names to save on a booking. A court the booking already held keeps the name
* it was booked under, so editing never renames an old bill.
*/
var courtLabelsFor = (ids, names, original) => ids.map((id) => {
	const i = original?.court_ids?.indexOf(id) ?? -1;
	return i >= 0 && original?.court_labels?.[i] || courtLabel(id, names);
});
/**
* The one court text for a booking: the names saved with it, else (older
* bookings) the current names when the venue has more than one court.
*/
function bookingCourtText(b, venue) {
	if (b.court_labels?.length) return b.court_labels.join(", ");
	return (venue.total_courts ?? 1) > 1 || b.court_ids?.some((id) => id !== "c1") ? courtsLabel(b.court_ids, venue.court_names) : "";
}
/**
* One row per court. Pass only the bookings that count as turf revenue. A
* booking counts once for each of its courts, gives each court its full hours,
* and splits its turf amount equally (any rounding goes to the first court).
*/
function courtPerformance(bookings, held, totalCourts, names) {
	const ids = new Set(courtIdsFor(totalCourts));
	for (const b of bookings) for (const id of (b.id ? held.get(b.id) : null) ?? []) ids.add(id);
	const rows = sortCourtIds([...ids]).map((id) => ({
		id,
		name: courtLabel(id, names),
		bookings: 0,
		hours: 0,
		revenue: 0,
		sharePct: 0
	}));
	const byId = new Map(rows.map((r) => [r.id, r]));
	for (const b of bookings) {
		const ids = sortCourtIds((b.id ? held.get(b.id) : null) ?? []).filter((id) => byId.has(id));
		if (ids.length === 0) continue;
		const amount = rupees(storedTurfAmount(b));
		const each = rupees(amount / ids.length);
		ids.forEach((id, i) => {
			const r = byId.get(id);
			r.bookings += 1;
			r.hours += Number(b.hours) || 0;
			r.revenue += i === 0 ? amount - each * (ids.length - 1) : each;
		});
	}
	const totalHours = rows.reduce((n, r) => n + r.hours, 0);
	for (const r of rows) r.sharePct = totalHours > 0 ? Math.round(r.hours / totalHours * 1e3) / 10 : 0;
	return rows;
}
/** All saved names, padded to `total`: names of removed courts are kept. */
var keepCourtNames = (total, names) => courtNamesFor(Math.max(total, names?.length ?? 0), names);
/**
* Bookings not yet finished that hold a court above `newTotal`. The count must
* not be lowered while there are any; `minTotal` is the lowest safe count.
*/
function bookingsBlockingCount(bookings, oldTotal, newTotal, now = /* @__PURE__ */ new Date()) {
	const held = resolveCourtIds(bookings, oldTotal);
	const nowAbs = Math.round(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5) * 1440 + now.getHours() * 60 + now.getMinutes();
	let count = 0;
	let minTotal = newTotal;
	for (const b of bookings) {
		const ids = b.id ? held.get(b.id) : null;
		const iv = absInterval(b);
		if (!ids || !iv || iv[1] <= nowAbs) continue;
		const highest = Math.max(...ids.map((id) => Number(id.slice(1))));
		if (highest <= newTotal) continue;
		count += 1;
		minTotal = Math.max(minTotal, highest);
	}
	return {
		count,
		minTotal
	};
}
/**
* Removed courts an edited booking may still keep: only its own, only while the
* new time stays inside the booked time, and only if nobody else holds them.
*/
function keptRemovedCourts(original, originalIds, occupied, totalCourts, date, start, minutes) {
	const was = original ? absInterval(original) : null;
	const day = dayNumber(date);
	if (!was || day === null) return [];
	const from = day * 1440 + start;
	if (from < was[0] || from + minutes > was[1]) return [];
	return originalIds.filter((id) => {
		if (Number(id.slice(1)) <= totalCourts) return false;
		for (let m = start; m < start + minutes; m++) if (occupied.get(m)?.has(id)) return false;
		return true;
	});
}
var BUSINESS_NAME = "Chennai Soccer & Sports School";
/** Resolved shop name for anything that isn't the receipt PDF itself —
* WhatsApp share text, "copy bill text", history entries. Mirrors the
* `shopName || BUSINESS_NAME` fallback `receipt.ts` already uses, so a shop
* that has set its own name in Settings sees it everywhere, not just on the
* printed/PDF receipt. */
function resolvedBusinessName() {
	return readPrintSettings().shopName.trim() || "Chennai Soccer & Sports School";
}
/**
* Bill/booking/snack-sale display date as "DD-MM-YYYY" — the one format
* every printed bill, booking receipt, and snack-sale receipt (plus their
* in-app list/detail views) must use, per the "date-month-year" requirement.
*
* `booking_date` and `sale_date` are stored as bare "YYYY-MM-DD" local
* calendar-date strings (see localDateStr in utils.ts). Passing those to
* `new Date(...)` parses them as UTC midnight per the JS spec — the exact
* off-by-one-day trap localDateStr's own comment warns about — so this
* formats date-only strings by splitting the string directly instead of
* going through a Date object. `bill_date` is a full ISO timestamp (see
* nowIso in localdb.ts); for that shape, Date's local getters are safe.
*/
var formatDMY = (iso) => {
	const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
	if (dateOnly) {
		const [, y, m, d] = dateOnly;
		return `${d}-${m}-${y}`;
	}
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return iso;
	return `${String(d.getDate()).padStart(2, "0")}-${String(d.getMonth() + 1).padStart(2, "0")}-${d.getFullYear()}`;
};
/** Same DD-MM-YYYY convention as formatDMY, with a time-of-day suffix for
* timestamped log entries (Calc history, expense records) where the time
* matters and not just the day. */
var shortDate = (iso) => {
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return iso;
	const time = d.toLocaleTimeString("en-IN", {
		hour: "2-digit",
		minute: "2-digit",
		hour12: true
	});
	return `${formatDMY(iso)}, ${time}`;
};
function whatsappUrl(text, phone) {
	return waMeUrl(phone, text);
}
async function copyText(text) {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		return false;
	}
}
function balanceOf(bill) {
	if (bill.status === "paid" || isCancelled(bill)) return 0;
	return Math.max(0, billGrossTotal(bill) - rupees(bill.amount_paid));
}
/** Bill total with every active tax (GST + custom taxes) added on top —
* the actual amount owed by the customer. `bill.total` alone is the
* post-discount, pre-tax figure recorded when the bill was made (discount is
* always applied BEFORE tax). Always a whole rupee. */
function billGrossTotal(bill, settings) {
	return grossWithTax(rupees(bill.total), bill, settings);
}
/** Tax lines to print for a bill — the frozen snapshot when present, else a
* live recompute for legacy pre-snapshot rows. */
function billTaxLines(bill) {
	return taxLinesWithFallback(bill.total, bill);
}
/** Compute (and freeze) tax on a taxable amount — discount already deducted. */
function freezeTax(taxable, s) {
	const base = rupees(taxable);
	const { taxAmount, lines } = taxBreakdown(base, s ?? readAppSettings());
	return {
		taxable: base,
		taxAmount,
		taxLines: lines,
		gross: base + taxAmount
	};
}
/** Tax-inclusive total for any record with a taxable amount + tax snapshot.
* `settings` defaults to the live app settings (correct for receipts, tabs,
* and any other UI that always wants "right now"'s tax rate), but a caller
* that's aggregating under an EXPLICIT settings object — e.g. periodStats()
* previewing a different tax rate, or a hand-computed audit fixture — must
* pass it through here too. Silently falling back to readAppSettings() in
* that case would tax bills correctly (they get the caller's settings) while
* taxing turf bookings/snack sales at whatever the LIVE global settings
* happen to be — a real, easy-to-miss mismatch, not just a test artifact. */
function grossWithTax(taxable, rec, settings) {
	const base = rupees(taxable);
	if (typeof rec.tax_amount === "number") return base + rupees(rec.tax_amount);
	return base + taxBreakdown(base, settings ?? readAppSettings()).taxAmount;
}
/** Tax lines to print for any record — frozen when present, else live.
* Same `settings` threading as grossWithTax(), for the same reason. */
function taxLinesWithFallback(taxable, rec, settings) {
	if (rec.tax_lines) return rec.tax_lines;
	if (typeof rec.tax_amount === "number") return [];
	return taxBreakdown(rupees(taxable), settings ?? readAppSettings()).lines;
}
/** A turf booking's taxable (post-discount, pre-tax) amount. */
var bookingTaxable = (b) => {
	const derived = storedTurfAmount(b) + (b.snacks_total ?? 0) - (b.discount ?? 0);
	if (derived > 0) return rupees(derived);
	return Math.max(0, rupees(b.total_amount ?? 0));
};
/** A booking's tax-inclusive grand total — the figure its receipt prints.
* Optional `settings` passes through to grossWithTax() for callers (like
* periodStats()) aggregating under an explicit settings object rather than
* the live app settings. */
var bookingGrossTotal = (b, settings) => grossWithTax(bookingTaxable(b), b, settings);
/** A snack sale's tax-inclusive grand total — the figure its receipt prints.
* Optional `settings`, same reason as bookingGrossTotal(). */
var snackSaleGrossTotal = (s, settings) => grossWithTax(s.total, s, settings);
/** What's actually been paid toward a bill's tax-inclusive total — full
* gross amount once marked "paid", otherwise whatever's been recorded. */
function billPaidAmount(bill) {
	return bill.status === "paid" ? billGrossTotal(bill) : Number(bill.amount_paid) || 0;
}
function customerTag(visits) {
	if (visits >= 5) return "VIP";
	if (visits > 0) return "Regular";
	return "New";
}
//#endregion
export { buildCourtOccupancy as $, useVoidBill as $i, reloadIfSettingsRestored as $n, useCreateSnackSale as $r, isSafeReceiptPath as $t, balanceOf as A, useSaveTurfRate as Ai, pendingLabel as An, shortDate as Ar, distinctMergeCustomers as At, billRefundableAmount as B, useTabSectionOrder as Bi, rateForInterval as Bn, taxLinesWithFallback as Br, exportLogText as Bt, applySnackStockDelta as C, useSaveCustomer as Ci, orderedSections as Cn, setDensity as Cr, customerVisitCounts as Ct, backupAgeLabel as D, useSaveStockTake as Di, partDef as Dn, setSectionVisible as Dr, deletePreset as Dt, backfillCourtIds as E, useSaveSnackItem as Ei, parsePhone as En, setReceiptPayments as Er, decodeBackupFile as Et, billGrossTotal as F, useSnackItems as Fi, previewMerge as Fn, subscribe as Fr, effectivePaymentEntries as Ft, bookingGrossTotal as G, useTurfBookings as Gi, receiptAdvanceAmount as Gn, useAddExpenseV2 as Gr, freezeTax as Gt, bookingCashCollected as H, useTeamPlayerCount as Hi, readCache as Hn, toMoneyDecision as Hr, formatDMY as Ht, billMovedToDues as I, useSnackSales as Ii, previewRestore as In, sumRupees as Ir, effectiveRatePerHour as It, bookingRefundOutflow as J, useUpdateBill as Ji, recordInitialPayments as Jn, useAppSettings as Jr, isCancelled as Jt, bookingMovedToDues as K, useTurfRates as Ki, receiptModeLabel as Kn, useAddTabEntry as Kr, hasDuplicateTeamPhone as Kt, billPaidAmount as L, useSnackStockHistory as Li, priceForDuration as Ln, tabKey as Lr, errorCodeFor as Lt, billCollected as M, useSettleAndCloseTab as Mi, pickBackupFilePath as Mn, snackSaleGrossTotal as Mr, downloadBackup as Mt, billDue as N, useSlotDurations as Ni, presetNameTaken as Nn, sortCourtIds as Nr, dueNoForRef as Nt, backupReminderDue as O, useSaveTeam as Oi, partLabel as On, setSurfacePartVisible as Or, deleteYear as Ot, billForfeitedRevenue as P, useSnackCombos as Pi, previewCancelInvoice as Pn, storedTurfAmount as Pr, duplicatePreset as Pt, buildBackup as Q, useUpdateTurfBooking as Qi, refundPatch as Qn, useCloseTab as Qr, isOnlinePaymentMode as Qt, billRefundCashOut as R, useSurfacePartOrder as Ri, primaryMode as Rn, tabLabel as Rr, expenseCashPart as Rt, applyPreset as S, useReopenTab as Si, orderedParts as Sn, serializeBackupBytes as Sr, customerTag as St, autoPickNext as T, useSaveSnackCombo as Ti, parseBackup as Tn, setPartVisible as Tr, decodeBackupBytes as Tt, bookingDue as U, useTeamPlayers as Ui, readLog as Un, turfPrice as Ur, formatInvoiceNo as Ut, billTaxLines as V, useTabSummaries as Vi, readAppSettings as Vn, telUrl as Vr, findInvalidReceiptHashRows as Vt, bookingForfeitedRevenue as W, useTeams as Wi, readStoredReceiptBytes as Wn, updatePreset as Wr, freeCourtIdsFor as Wt, bookingStateLabel as X, useUpdateExpenseV2 as Xi, recoverPendingNativeRestoreSessions as Xn, useBills as Xr, isFinancialSale as Xt, bookingRefundableAdvance as Y, useUpdateCustomer as Yi, recordPayment as Yn, useAvailableYears as Yr, isFinancialBooking as Yt, bookingTaxable as Z, useUpdateSnackSale as Zi, redact as Zn, useCleanupDuplicateCustomers as Zr, isLive as Zt, VOID_QUERY_KEYS as _, useMoveBookingToTab as _i, netTabAmountFor as _n, saleStateLabel as _r, customerLifetimeStats as _t, EXPENSE_CATEGORIES_V2 as a, whatsappNumber as aa, useDeleteExpenseV2 as ai, mergeIntoBill as an, resolvedBusinessName as ar, clearLog as at, allocateWhole as b, usePresets as bi, normalizeReceivedPaymentMode as bn, searchTeams as br, customerOutstandingIndex as bt, LOCKED_TAB_ID as c, writeAppSettings as ca, useDeleteSnackSale as ci, modeBreakdownOf as cn, rowsForYear as cr, courtColumns as ct, SNACK_STOCK_REASON_LABELS as d, yearDeletionFingerprintFromSnapshot as da, useDeleteTeamPlayer as di, moneyAxis as dn, rupees as dr, courtLabel as dt, useYearWindow as ea, useCreateTurfBooking as ei, isTabCashPayment as en, renamePreset as er, buildMergedItems as et, TAB_BUSINESSES as f, yearOf as fa, useDeleteTurfBooking as fi, moneyDecimal as fn, saleForfeitedRevenue as fr, courtLabelsFor as ft, TAB_REF_TURF_BOOKING as g, useMergeCustomers as gi, moveSurfacePart as gn, saleRefundableAmount as gr, currentYear as gt, TAB_REF_SNACK_SALE as h, useLayoutPrefs as hi, moveSection as hn, saleRefundOutflow as hr, courtsLabel as ht, DEFAULT_SLOT_DURATIONS as i, waMeUrl as ia, useDeleteCustomer as ii, mergeCandidateKey as in, resolveMergeCustomer as ir, cleanAmountInput as it, beginOp as j, useSelectedYear as ji, pendingMoneyIndex as jn, snackSaleCollected as jr, distinctYears as jt, backupSummary as k, useSaveTeamPlayer as ki, pendingAmount as kn, setTabVisible as kr, describePaymentSplit as kt, PAYMENT_MODES as l, writeCache as la, useDeleteTabEntry as li, modeLines as ln, rowsForYears as lr, courtHourSegments as lt, TAB_REF_BILL as m, useExpensesV2 as mi, movePart as mn, saleRefundCashOut as mr, courtPerformance as mt, BUSINESSES as n, validateBackupTablesEnvelope as na, useCustomers as ni, keptRemovedCourts as nn, resetLayoutToDefault as nr, captureLocalSettings as nt, EXPENSE_PAYMENT_MODES as o, whatsappUrl as oa, useDeleteSnackCombo as oi, mergePendingForCustomer as on, restoreBackup as or, clearPendingPhotoZip as ot, TAB_PAYMENT_MODE as p, useDeleteTurfRate as pi, monthlyReportDueKey as pn, saleMovedToDues as pr, courtNamesFor as pt, bookingRefundCashOut as q, useUnmergeBill as qi, receiptPaymentRows as qn, useAdjustSnackStock as qr, importLayoutJson as qt, BUSINESS_NAME as r, visibleTabIds as ra, useDeleteBill as ri, matchesCustomer as rn, resolveCourtIds as rr, clampCourts as rt, LOCKED_SECTION_ID as s, withMigrationLock as sa, useDeleteSnackItem as si, modeBreakdown as sn, rowsForArchiveYear as sr, copyText as st, BOOKING_STATUSES as t, utilisationPct as ta, useCustomerTeams as ti, keepCourtNames as tn, replacePaymentsForParent as tr, cancelInvoiceEffects as tt, SNACK_PAYMENT_MODES as u, writeTabEntries as ua, useDeleteTeam as ui, money as un, rupeePaise as ur, courtIdsFor as ut, YEAR_TABLES as v, usePartOrder as vi, newCustomTaxId as vn, savePreset as vr, customerOutstanding as vt, assignCourts as w, useSaveSlotDurations as wi, orderedSurfaceParts as wn, setInternalRestoreOptions as wr, decimalRupees as wt, allowedIntervalsFor as x, useRefundBookingAdvance as xi, orderCandidates as xn, sectionLabel as xr, customerPhoneForName as xt, activeTaxes as y, usePayments as yi, normalizePlayerPhone as yn, savedCourtText as yr, customerOutstandingByCustomer as yt, billRefundOutflow as z, useTabEntries as zi, prunePicked as zn, taxBreakdown as zr, exportLayoutJson as zt };
