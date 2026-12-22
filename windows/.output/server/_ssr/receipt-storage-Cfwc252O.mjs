import { r as __exportAll } from "../_runtime.mjs";
import { _ as removeAppDocument, b as saveToAppDocuments, d as isDesktop, g as readAppDocument, i as appDocumentExists, n as __exportAll$1 } from "./desktop-dn9qHbF3.mjs";
import { t as Dexie } from "../_libs/dexie+unenv.mjs";
import { a as MoonStar, i as Moon, n as Sunrise, o as CalendarPlus, r as Sun, t as Sunset } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/receipt-storage-Cfwc252O.js
var receipt_storage_Cfwc252O_exports = /* @__PURE__ */ __exportAll({
	A: () => businessMinutes,
	B: () => istTimestampKey,
	C: () => BOOKING_END_LIMIT,
	D: () => PICKER_PARTS,
	E: () => MAX_BOOKING_MINUTES,
	F: () => partWindow,
	I: () => rangeLabel,
	L: () => swipeDirection,
	M: () => hoursLabel,
	N: () => minuteLabel,
	O: () => SLOT_INTERVALS,
	P: () => parseMinutes,
	R: () => cn,
	S: () => moveEarlyMorningToPreviousDay,
	T: () => DAY_PARTS,
	V: () => localDateStr,
	_: () => nowIso,
	a: () => receiptMimeType,
	b: () => sortBy,
	c: () => DATA_TABLES,
	d: () => newId,
	f: () => nextExpenseNo,
	g: () => nextTurfBookingNo,
	h: () => nextSnackBillNo,
	i: () => readReceiptBytes,
	j: () => durationLabel,
	k: () => businessDateOf,
	l: () => backfillInvestmentBillNumbers,
	m: () => nextInvoiceNo,
	n: () => pendingReceiptPaths,
	o: () => receipt_storage_exports,
	p: () => nextInvestmentBillNo,
	r: () => purgeReceiptIfUnreferenced,
	s: () => sha256Hex,
	t: () => migrateReceiptBlobsToDisk,
	u: () => db,
	v: () => resyncCounters,
	w: () => BUSINESS_DAY_END,
	x: () => table,
	y: () => sequentialTimestamps,
	z: () => errorMessage
});
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
/**
* Readable text for any caught value. Tauri plugin/native errors are plain
* strings (no `.message`), so `(e as Error).message` rendered as an empty
* toast. Always returns a non-empty string.
*/
function errorMessage(e, fallback = "Something went wrong") {
	if (typeof e === "string") return e.trim() || fallback;
	if (e instanceof Error) return e.message?.trim() || fallback;
	if (e && typeof e === "object") {
		const m = e.message;
		if (typeof m === "string" && m.trim()) return m;
	}
	return fallback;
}
/**
* IST calendar date as "YYYY-MM-DD" (fixed +5:30 offset, matching
* analytics.ts monthKey/dayKey — the app is IST-only everywhere).
*
* `new Date().toISOString().slice(0, 10)` is a common but wrong pattern for
* "today": toISOString() always renders in UTC, so for IST (UTC+5:30) it
* returns yesterday's date for the first ~5.5 hours after local midnight.
* Use this helper anywhere a plain calendar-date string is needed.
*/
function localDateStr(d = /* @__PURE__ */ new Date()) {
	const ist = new Date(d.getTime() + 198e5);
	return `${ist.getUTCFullYear()}-${String(ist.getUTCMonth() + 1).padStart(2, "0")}-${String(ist.getUTCDate()).padStart(2, "0")}`;
}
/** IST timestamp "YYYY-MM-DD-HH-mm-ss" for backup/archive filenames. */
function istTimestampKey(d = /* @__PURE__ */ new Date()) {
	const ist = new Date(d.getTime() + 198e5);
	const p = (n) => String(n).padStart(2, "0");
	return `${ist.getUTCFullYear()}-${p(ist.getUTCMonth() + 1)}-${p(ist.getUTCDate())}-${p(ist.getUTCHours())}-${p(ist.getUTCMinutes())}-${p(ist.getUTCSeconds())}`;
}
var DAY_PARTS = [
	{
		id: "latenight",
		label: "Late Night",
		icon: MoonStar,
		from: 0,
		to: 6
	},
	{
		id: "morning",
		label: "Morning",
		icon: Sunrise,
		from: 6,
		to: 12
	},
	{
		id: "afternoon",
		label: "Afternoon",
		icon: Sun,
		from: 12,
		to: 16
	},
	{
		id: "evening",
		label: "Evening",
		icon: Sunset,
		from: 16,
		to: 20
	},
	{
		id: "night",
		label: "Night",
		icon: Moon,
		from: 20,
		to: 24
	}
];
/** Longest single booking: 24 hours (start -> same clock time next day). */
var MAX_BOOKING_MINUTES = 1440;
/**
* Hard ceiling for any booking end, in business-day minutes: 6 AM the day
* AFTER the next business day starts (1800 + 1440). A booking may start any
* time inside its own business day and run on past the 6 AM cut-off into the
* next business day (e.g. 5 AM–7 AM, or 7 PM → 7 PM next evening), but never
* for more than MAX_BOOKING_MINUTES.
*/
var BOOKING_END_LIMIT = 3240;
/** One past the last minute of the business day (6 AM the next morning). */
var BUSINESS_DAY_END = 1800;
/** Clock minutes (0–1439) -> minutes inside the business day (360–1799). */
var businessMinutes = (clock) => clock < 360 ? clock + 1440 : clock;
/** The business date "now" belongs to (before 6 AM it is still yesterday). */
var businessDateOf = (now = /* @__PURE__ */ new Date()) => localDateStr(/* @__PURE__ */ new Date(now.getTime() - 216e5));
/** A day part's slot window in business-day minutes (Late Night is last). */
var partWindow = (p) => p.id === "nextday" ? [1800, BOOKING_END_LIMIT] : p.id === "latenight" ? [1440 + p.from * 60, 1440 + p.to * 60] : [p.from * 60, p.to * 60];
/** Day parts in business-day order: Morning … Night, then Late Night. */
var PICKER_PARTS = [
	...DAY_PARTS.filter((p) => p.id !== "latenight"),
	...DAY_PARTS.filter((p) => p.id === "latenight"),
	{
		id: "nextday",
		label: "Next Day",
		icon: CalendarPlus,
		from: 6,
		to: 30
	}
];
var SLOT_INTERVALS = [30, 60];
/** Formats minutes-from-midnight as "6:30 PM". Pass `alwaysMinutes` to keep ":00". */
var minuteLabel = (mins, alwaysMinutes = false) => {
	const m = (mins % 1440 + 1440) % 1440;
	const hour24 = Math.floor(m / 60);
	const minute = m % 60;
	const suffix = hour24 < 12 ? "AM" : "PM";
	const base = hour24 % 12 === 0 ? 12 : hour24 % 12;
	return minute === 0 && !alwaysMinutes ? `${base} ${suffix}` : `${base}:${String(minute).padStart(2, "0")} ${suffix}`;
};
/** Parses "6 PM" / "6:30 PM" back to minutes-from-midnight. Returns null if unparseable. */
var parseMinutes = (label) => {
	if (!label) return null;
	const m = /^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i.exec(label.trim());
	if (!m) return null;
	const hourToken = Number(m[1]);
	const minuteToken = m[2] !== void 0 ? Number(m[2]) : 0;
	if (hourToken < 1 || hourToken > 12 || minuteToken > 59) return null;
	const base = hourToken % 12;
	return (m[3].toUpperCase() === "PM" ? base + 12 : base) * 60 + minuteToken;
};
var rangeLabel = (slots, interval = 60) => {
	if (slots.length === 0) return "";
	const sorted = [...slots].sort((a, b) => a - b);
	const alwaysMinutes = interval < 60;
	return `${minuteLabel(sorted[0], alwaysMinutes)} – ${minuteLabel(sorted[sorted.length - 1] + interval, alwaysMinutes)}`;
};
/** "1 hr 30 min" from minutes. */
var durationLabel = (totalMins) => {
	const hrs = Math.floor(totalMins / 60);
	const rem = totalMins % 60;
	if (hrs > 0 && rem > 0) return `${hrs} hr ${rem} min`;
	if (hrs > 0) return `${hrs} hr`;
	return `${rem} min`;
};
/** "1 hr 30 min" from fractional hours. */
var hoursLabel = (hours) => durationLabel(Math.round(hours * 60));
/**
* Which way a touch gesture swiped, or null if it wasn't a deliberate
* horizontal swipe. Needs > 50px sideways AND clearly more sideways than
* vertical travel, so a diagonal page scroll that starts on the slot grid
* isn't mistaken for a swipe.
*/
var swipeDirection = (dx, dy) => {
	if (Math.abs(dx) <= 50 || Math.abs(dx) <= Math.abs(dy) * 2) return null;
	return dx < 0 ? 1 : -1;
};
/** Previous calendar date of a "YYYY-MM-DD" string (no UTC/ISO conversion). */
var previousDate = (date) => {
	const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
	if (!m) return date;
	const t = Date.UTC(+m[1], +m[2] - 1, +m[3]) - 864e5;
	const d = new Date(t);
	return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
};
/**
* One-time data upgrade: before the 6 AM–6 AM business day, a 12 AM–6 AM
* booking was stored under its own calendar date. It now belongs to the
* PREVIOUS date, so move any booking that starts before 6 AM back one day.
* Rows that start at or after 6 AM, or have no usable start, are untouched.
*/
function moveEarlyMorningToPreviousDay(row) {
	const start = parseMinutes(typeof row.start_time === "string" ? row.start_time : null);
	const date = typeof row.booking_date === "string" ? row.booking_date : "";
	if (start === null || start >= 360) return row;
	const prev = previousDate(date);
	return prev === date ? row : {
		...row,
		booking_date: prev
	};
}
var LedgerDB = class extends Dexie {
	customers;
	bills;
	expenses;
	history_entries;
	turf_rates;
	snack_items;
	snack_stock_history;
	turf_bookings;
	snack_sales;
	snack_combos;
	expense_budgets;
	recurring_expenses;
	receipts;
	receipt_hashes;
	counters;
	customer_tabs;
	tab_entries;
	app_settings;
	day_closes;
	day_close_history;
	payments;
	investments;
	teams;
	team_players;
	calendar_events;
	calendar_event_exceptions;
	constructor() {
		super("turf-ledger");
		this.version(1).stores({
			customers: "id, name, phone, created_at",
			bills: "id, invoice_no, bill_date, customer_name, customer_phone, created_at",
			expenses: "id, spent_at, category, business, created_at",
			history_entries: "id, created_at",
			turf_rates: "id, slot_name, created_at",
			snack_items: "id, item_name, created_at",
			turf_bookings: "id, booking_no, booking_date, customer_name, phone, created_at",
			snack_sales: "id, bill_no, sale_date, customer_name, created_at",
			snack_combos: "id, name, created_at",
			expense_budgets: "id, month",
			recurring_expenses: "id, created_at",
			receipts: "path"
		});
		this.version(2).stores({ counters: "key" });
		this.version(3).stores({ snack_stock_history: "id, item_id, created_at" });
		this.version(4).stores({
			customer_tabs: "id, customer_key, status, created_at",
			tab_entries: "id, tab_id, customer_key, kind, created_at"
		});
		this.version(5).stores({ tab_entries: "id, tab_id, customer_key, kind, ref_id, created_at" }).upgrade(async (tx) => {
			await tx.table("snack_sales").toCollection().modify((s) => {
				if (s["merged_into_bill_id"] === void 0) s["merged_into_bill_id"] = null;
			});
		});
		this.version(6).stores({ app_settings: "key" });
		this.version(7).stores({ receipt_hashes: "path" });
		this.version(8).stores({ day_closes: "id, day, created_at" });
		this.version(9).stores({ day_close_history: "id, day, amended_at" });
		this.version(10).stores({ payments: "id, parent_type, parent_id, received_at, created_at" });
		this.version(11).stores({ tab_entries: "id, tab_id, customer_key, kind, ref_id, entry_date, created_at" });
		this.version(12).upgrade(async (tx) => {
			await tx.table("snack_sales").toCollection().modify((s) => {
				if (s["merged_into_bill_id"] === void 0) s["merged_into_bill_id"] = null;
			});
		});
		this.version(13).stores({
			investments: "id, investment_date, created_at, deleted_at",
			teams: "id, customer_id, created_at, updated_at, deleted_at",
			team_players: "id, team_id, name, phone, created_at, updated_at",
			calendar_events: "id, kind, start_at, status, customer_id, created_at, updated_at"
		});
		this.version(14).stores({ calendar_events: "id, kind, start_at, status, customer_id, repeat, created_at, updated_at" });
		this.version(15).stores({ calendar_event_exceptions: "id, event_id, occurrence_at, status, snooze_until, created_at, updated_at" });
		this.version(16).stores({ calendar_events: "id, kind, start_at, end_at, status, customer_id, repeat, created_at, updated_at" });
		this.version(17).stores({ investments: "id, investment_date, category, payment_mode, bill_no, created_at, deleted_at" }).upgrade(async (tx) => {
			const investments = await tx.table("investments").toArray();
			const byDate = /* @__PURE__ */ new Map();
			let changed = false;
			for (const row of investments) {
				if (row.bill_no) {
					if (row.category === void 0) {
						row.category = null;
						changed = true;
					}
					continue;
				}
				const key = String(row.investment_date ?? row.created_at ?? "").slice(0, 10) || "19700101";
				const list = byDate.get(key) ?? [];
				list.push(row);
				byDate.set(key, list);
			}
			for (const [dateKey, rows] of byDate) {
				rows.sort((a, b) => String(a.created_at ?? "").localeCompare(String(b.created_at ?? "")) || String(a.id).localeCompare(String(b.id)));
				const ymd = dateKey.replace(/-/g, "").slice(0, 8).padStart(8, "0");
				for (let i = 0; i < rows.length; i++) {
					rows[i].bill_no = `INVES-${ymd}-${String(i + 1).padStart(3, "0")}`;
					rows[i].category ??= null;
					changed = true;
				}
			}
			if (changed) await tx.table("investments").bulkPut(investments);
		});
		this.version(18).stores({ expenses: "id, spent_at, category, business, expense_no, created_at" });
		this.version(19).stores({
			turf_bookings: "id, booking_no, booking_date, customer_name, phone, merged_into_bill_id, created_at",
			snack_sales: "id, bill_no, sale_date, customer_name, merged_into_bill_id, created_at"
		});
		this.version(20).stores({}).upgrade((tx) => tx.table("turf_bookings").toCollection().modify((row) => {
			const moved = moveEarlyMorningToPreviousDay(row);
			if (moved !== row) row.booking_date = moved.booking_date;
		}));
	}
};
var db = new LedgerDB();
/** Tables included in a backup snapshot (receipts/blobs are excluded). */
var DATA_TABLES = [
	"customers",
	"bills",
	"expenses",
	"history_entries",
	"turf_rates",
	"snack_items",
	"snack_stock_history",
	"turf_bookings",
	"snack_sales",
	"snack_combos",
	"expense_budgets",
	"recurring_expenses",
	"customer_tabs",
	"tab_entries",
	"app_settings",
	"day_closes",
	"day_close_history",
	"payments",
	"investments",
	"teams",
	"team_players",
	"calendar_events",
	"calendar_event_exceptions",
	"counters"
];
var table = (name) => db[name];
var newId = () => typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
var nowIso = () => (/* @__PURE__ */ new Date()).toISOString();
/**
* `n` strictly increasing ISO timestamps starting now, 1ms apart — for
* writing several rows in the same batch (e.g. a split payment's Cash and
* UPI rows) whose relative order needs to be fixed rather than a tie that
* happens to sort one way today and the other tomorrow. This doesn't claim
* the rows were genuinely a millisecond apart in the real world, only
* settles which one sorts first; `received_at` (the day that matters for
* reports) is untouched.
*/
function sequentialTimestamps(n) {
	const start = Date.now();
	return Array.from({ length: Math.max(0, n) }, (_, i) => new Date(start + i).toISOString());
}
/** Sorts a copy of `rows` by `key`; strings and numbers both work. */
function sortBy(rows, key, dir = "asc") {
	return [...rows].sort((a, b) => {
		const av = a[key] ?? "";
		const bv = b[key] ?? "";
		if (av === bv) return 0;
		const cmp = av > bv ? 1 : -1;
		return dir === "asc" ? cmp : -cmp;
	});
}
/**
* Business-day key (YYYYMMDD) in IST. Document numbers use the same business
* day as reports so a device timezone change cannot alter the printed date.
*/
function localDayKey(d = /* @__PURE__ */ new Date()) {
	const ist = new Date(d.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
	return `${ist.getFullYear()}${String(ist.getMonth() + 1).padStart(2, "0")}${String(ist.getDate()).padStart(2, "0")}`;
}
var formatDailyNumber = (prefix, dateKey, seq) => `${prefix}${dateKey}-${String(Math.max(1, Math.floor(seq))).padStart(4, "0")}`;
/**
* Document numbers come from the `counters` store, so issuing a number is O(1)
* even with a lakh of rows. The counter self-heals on first use each day (and
* whenever it falls behind) by taking the highest sequence already used under
* today's date prefix (e.g. "INV-20260903-") in the table.
*/
async function seedDailyCounter(dateKey, tbl, field, prefix) {
	const todayPrefix = `${prefix}${dateKey}-`;
	const last = await tbl.where(field).startsWith(todayPrefix).last();
	if (!last) return 0;
	const n = Number(String(last[field] ?? "").slice(todayPrefix.length));
	return Number.isFinite(n) ? n : 0;
}
/**
* Issues the next document number for today, e.g. "INV-20260903-0007" or "TURF-20260903-0007". The
* sequence resets to 0001 at the start of each local day — a new counter key
* (`${key}:${dateKey}`) is used per day, so previous days' counts are simply
* left behind rather than reset in place.
*/
async function nextNumber(key, tableName, field, prefix) {
	const tbl = table(tableName);
	const dateKey = localDayKey();
	const counterKey = `${key}:${dateKey}`;
	return formatDailyNumber(prefix, dateKey, await db.transaction("rw", db.counters, tbl, async () => {
		let base = (await db.counters.get(counterKey))?.value ?? await seedDailyCounter(dateKey, tbl, field, prefix);
		const candidate = formatDailyNumber(prefix, dateKey, base + 1);
		if (await tbl.where(field).equals(candidate).first().catch(() => void 0)) base = await seedDailyCounter(dateKey, tbl, field, prefix);
		const next = base + 1;
		await db.counters.put({
			key: counterKey,
			value: next,
			updated_at: nowIso()
		});
		return next;
	}));
}
/** Re-seeds today's counter for every series from the data on disk (after
* restore/archive). Past days' counters are never reused, so they're left
* alone — each new day seeds itself lazily the first time a number is issued. */
/** Backfills bill numbers for legacy/imported investment rows that predate
* INVES billing. Existing numbers are never changed. */
async function backfillInvestmentBillNumbers() {
	const rows = await db.investments.toArray();
	const missing = rows.filter((r) => !r.bill_no);
	const used = new Set(rows.map((r) => String(r.bill_no ?? "")).filter(Boolean));
	const grouped = /* @__PURE__ */ new Map();
	for (const row of missing) {
		const dateKey = String(row.investment_date ?? row.created_at ?? "").slice(0, 10).replace(/-/g, "").slice(0, 8) || "19700101";
		const list = grouped.get(dateKey) ?? [];
		list.push(row);
		grouped.set(dateKey, list);
	}
	for (const [dateKey, group] of grouped) {
		group.sort((a, b) => String(a.created_at ?? "").localeCompare(String(b.created_at ?? "")) || a.id.localeCompare(b.id));
		let n = 1;
		for (const row of group) {
			let bill = `INVES-${dateKey}-${String(n).padStart(3, "0")}`;
			while (used.has(bill)) {
				n++;
				bill = `INVES-${dateKey}-${String(n).padStart(3, "0")}`;
			}
			await db.investments.update(row.id, {
				bill_no: bill,
				category: row.category ?? null
			});
			used.add(bill);
			n++;
		}
	}
}
async function resyncCounters() {
	const specs = [
		[
			"invoice",
			"bills",
			"invoice_no",
			"INV-"
		],
		[
			"turf_booking",
			"turf_bookings",
			"booking_no",
			"TURF-"
		],
		[
			"snack_bill",
			"snack_sales",
			"bill_no",
			"SB-"
		],
		[
			"expense",
			"expenses",
			"expense_no",
			"TX-"
		]
	];
	const dateKey = localDayKey();
	for (const [key, t, field, prefix] of specs) {
		const value = await seedDailyCounter(dateKey, table(t), field, prefix);
		await db.counters.put({
			key: `${key}:${dateKey}`,
			value,
			updated_at: nowIso()
		});
	}
	const investmentPrefix = `INVES-${dateKey}-`;
	let investmentMax = 0;
	await db.investments.each((row) => {
		const bill = String(row.bill_no ?? "");
		if (!bill.startsWith(investmentPrefix)) return;
		const n = Number(bill.slice(investmentPrefix.length));
		if (Number.isFinite(n)) investmentMax = Math.max(investmentMax, n);
	});
	await db.counters.put({
		key: `investment_bill:${dateKey}`,
		value: investmentMax,
		updated_at: nowIso()
	});
}
var nextInvoiceNo = async () => nextNumber("invoice", "bills", "invoice_no", "INV-");
var nextTurfBookingNo = async () => nextNumber("turf_booking", "turf_bookings", "booking_no", "TURF-");
var nextSnackBillNo = async () => nextNumber("snack_bill", "snack_sales", "bill_no", "SB-");
var nextExpenseNo = async () => nextNumber("expense", "expenses", "expense_no", "TX-");
/** Issues INVES-YYYYMMDD-NNN for a newly-created investment. The number is
* based on the investment date at first save. The generated number is then
* stored permanently, so later date edits can never renumber the investment. */
async function nextInvestmentBillNo(investmentDate) {
	const dateKey = investmentDate.replace(/-/g, "").slice(0, 8);
	const prefix = `INVES-${dateKey}-`;
	const key = `investment_bill:${dateKey}`;
	return db.transaction("rw", db.counters, db.investments, async () => {
		const current = await db.counters.get(key);
		let base = current?.value ?? 0;
		if (!current) await db.investments.each((row) => {
			const bill = String(row.bill_no ?? "");
			if (bill.startsWith(prefix)) {
				const n = Number(bill.slice(prefix.length));
				if (Number.isFinite(n)) base = Math.max(base, n);
			}
		});
		let next = base + 1;
		while (await db.investments.where("bill_no").equals(`${prefix}${String(next).padStart(3, "0")}`).first()) next++;
		await db.counters.put({
			key,
			value: next,
			updated_at: nowIso()
		});
		return `${prefix}${String(next).padStart(3, "0")}`;
	});
}
/**
* Receipt-photo helpers shared by the features that actually move photos
* across devices: the single-file `.db` backup (`backup.ts`, which embeds
* every photo inline as of its `photos` field) and the Telegram full backup
* (`telegram-backup.ts`). There used to be a third, standalone "Receipts
* sharing" export/import/verify `.zip` flow here as a lighter-weight
* alternative to those — it's been removed now that both real backup paths
* are self-contained, so this file is left with just the two primitives
* they still share.
*/
/**
* Hex-encoded SHA-256 of a byte array, via Web Crypto's `crypto.subtle`
* (available in both the Tauri webview and the browser build — no extra
* dependency needed). Used to fingerprint receipt photos at capture time
* (`uploadReceipt` in expenses.ts) and again whenever a backup carries them
* across devices, so a corrupted byte anywhere in that lifecycle is caught
* instead of silently traveling forward as a "valid" photo.
*/
async function sha256Hex(bytes) {
	const digest = await crypto.subtle.digest("SHA-256", bytes);
	return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
/**
* R2: receipt storage modes + migration.
*
* Web/PWA: photos stay as Blobs in `db.receipts` (the browser sandbox has
* no accessible disk). Desktop/Android (Tauri): the on-disk file under
* `Documents/TurfApp` (app-private storage on Android) is the source of
* truth and `db.receipts` rows carry only `{path, size, created_at}` with
* `blob` undefined. `receipt_hashes` is unchanged and stays the integrity
* record on every platform.
*
* Lives in its own module (not localdb.ts) so the Dexie schema file keeps
* zero runtime imports.
*/
var receipt_storage_exports = /* @__PURE__ */ __exportAll$1({
	migrateReceiptBlobsToDisk: () => migrateReceiptBlobsToDisk,
	pendingReceiptPaths: () => pendingReceiptPaths,
	purgeReceiptIfUnreferenced: () => purgeReceiptIfUnreferenced,
	readReceiptBytes: () => readReceiptBytes,
	receiptMimeType: () => receiptMimeType
});
/**
* Receipt paths uploaded by an open, not-yet-submitted expense form. They
* have no expense row yet, so the storage-health check must not report (or
* offer to delete) them as orphans.
*/
var pendingReceiptPaths = /* @__PURE__ */ new Set();
/** Stable MIME type for restored receipt blobs when the source Blob type was
* not preserved by the backup container. */
function receiptMimeType(path) {
	return {
		jpg: "image/jpeg",
		jpeg: "image/jpeg",
		png: "image/png",
		webp: "image/webp",
		gif: "image/gif",
		heic: "image/heic",
		heif: "image/heif"
	}[path.toLowerCase().split(".").pop() ?? ""] ?? "application/octet-stream";
}
/**
* Reads a receipt's bytes from wherever this platform keeps the source of
* truth. One photo's bytes are live at a time - callers must not collect
* the results of many of these (rule 2).
*/
async function readReceiptBytes(path) {
	const row = await db.receipts.get(path);
	if (row?.blob) return new Uint8Array(await row.blob.arrayBuffer());
	if (isDesktop() && await appDocumentExists(path)) return readAppDocument(path);
	return null;
}
/**
* One row at a time: writes a blob-backed receipt to disk (desktop only),
* verifies the on-disk bytes against `receipt_hashes`, and only then drops
* the blob from IndexedDB. Rows whose hash fails to verify keep their blob
* (the surviving copy) and are reported, never silently lost. Streams via
* `each()` - never `toArray()` - so peak memory is one photo.
*/
async function migrateReceiptBlobsToDisk(onProgress) {
	let migrated = 0;
	const kept = [];
	if (!isDesktop()) return {
		migrated,
		kept
	};
	const total = await db.receipts.count();
	const keys = await db.receipts.toCollection().primaryKeys();
	for (const key of keys) {
		const row = await db.receipts.get(key);
		if (!(row.blob instanceof Blob)) {
			migrated++;
			onProgress?.(migrated, total);
			continue;
		}
		const bytes = new Uint8Array(await row.blob.arrayBuffer());
		const hashRow = await db.receipt_hashes.get(row.path);
		try {
			const existed = await appDocumentExists(row.path);
			if (!existed) await saveToAppDocuments(row.path, bytes);
			const diskBytes = await readAppDocument(row.path);
			const diskHash = await sha256Hex(diskBytes);
			if (diskHash !== (hashRow?.sha256 ?? (existed ? await sha256Hex(bytes) : diskHash))) {
				if (!existed) await removeAppDocument(row.path);
				kept.push(row.path);
				onProgress?.(migrated, total);
				continue;
			}
			if (!hashRow) await db.receipt_hashes.put({
				path: row.path,
				sha256: diskHash,
				created_at: row.created_at
			});
			await db.receipts.where("path").equals(row.path).modify((r) => {
				delete r.blob;
				r.size = diskBytes.length;
			});
			migrated++;
		} catch {
			kept.push(row.path);
		}
		onProgress?.(migrated, total);
	}
	return {
		migrated,
		kept
	};
}
/**
* Deletes a receipt photo (Dexie row, hash row, and the on-disk file on
* desktop/Android) ONLY if no expense still references it. Used when an
* expense is deleted, so its photo does not linger forever (and keep being
* backed up), without ever removing a photo another expense shares.
*/
async function purgeReceiptIfUnreferenced(path) {
	if (!path) return false;
	if (await db.expenses.filter((e) => e.receipt_path === path).first()) return false;
	if (await db.investments.filter((i) => i.receipt_path === path).first()) return false;
	if (await db.bills.filter((b) => b.receipt_path === path).first()) return false;
	if (isDesktop()) try {
		await removeAppDocument(path);
	} catch {
		return false;
	}
	await db.receipts.delete(path);
	await db.receipt_hashes.delete(path);
	return true;
}
//#endregion
export { pendingReceiptPaths as A, swipeDirection as B, nextInvestmentBillNo as C, nowIso as D, nextTurfBookingNo as E, receipt_storage_Cfwc252O_exports as F, resyncCounters as I, sequentialTimestamps as L, rangeLabel as M, readReceiptBytes as N, parseMinutes as O, receiptMimeType as P, sha256Hex as R, nextExpenseNo as S, nextSnackBillNo as T, table as V, localDateStr as _, MAX_BOOKING_MINUTES as a, moveEarlyMorningToPreviousDay as b, backfillInvestmentBillNumbers as c, cn as d, db as f, istTimestampKey as g, hoursLabel as h, DAY_PARTS as i, purgeReceiptIfUnreferenced as j, partWindow as k, businessDateOf as l, errorMessage as m, BUSINESS_DAY_END as n, PICKER_PARTS as o, durationLabel as p, DATA_TABLES as r, SLOT_INTERVALS as s, BOOKING_END_LIMIT as t, businessMinutes as u, migrateReceiptBlobsToDisk as v, nextInvoiceNo as w, newId as x, minuteLabel as y, sortBy as z };
