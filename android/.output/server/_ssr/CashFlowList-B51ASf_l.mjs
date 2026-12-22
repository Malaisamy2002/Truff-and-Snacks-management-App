import { o as __toESM } from "../_runtime.mjs";
import { d as isDesktop, m as openPrivateAndroidFile, p as openExternal, s as bytesToBase64, u as isAndroid, v as revealInFolder, y as saveExportFile } from "./desktop-dn9qHbF3.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { O as parseMinutes, u as businessMinutes, y as minuteLabel } from "./receipt-storage-Cfwc252O.mjs";
import { _ as readPrintSettings } from "./print-DrmKwY7M.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { F as billGrossTotal, G as bookingGrossTotal, Gi as useTurfBookings, Ht as formatDMY, Ii as useSnackSales, Jr as useAppSettings, Jt as isCancelled, L as billPaidAmount, Mr as snackSaleGrossTotal, Qt as isOnlinePaymentMode, Rt as expenseCashPart, W as bookingForfeitedRevenue, Xr as useBills, Xt as isFinancialSale, Yt as isFinancialBooking, Z as bookingTaxable, aa as whatsappNumber, ar as resolvedBusinessName, dr as rupees, ia as waMeUrl, mi as useExpensesV2, yi as usePayments, yr as savedCourtText, zi as useTabEntries } from "./biz-PA5RPPvM.mjs";
import { o as dayKey } from "./analytics-BKm2_qH3.mjs";
import { n as safeFilePart, t as mergedBillBreakdown } from "./merge-breakdown-LodUGC4Y.mjs";
import { t as goToTab } from "./nav-oMoZb3p1.mjs";
import { i as spanFromTimes } from "./slot-selection-eYshPjea.mjs";
import { n as bookingPaymentBreakdown } from "./turf-payments-zffUbP07.mjs";
import { n as CollapsibleContent$1, r as CollapsibleTrigger$1, t as Collapsible$1 } from "../_libs/radix-ui__react-collapsible.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CashFlowList-B51ASf_l.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Collapsible = Collapsible$1;
var CollapsibleTrigger = CollapsibleTrigger$1;
var CollapsibleContent = CollapsibleContent$1;
/**
* Owner's daily ledger table: the ONE place the "Daily Summary" picture and its
* text fallback read their numbers from, so the two can never disagree.
*
* Nothing here invents money rules. Every figure comes from a helper the rest
* of the app already uses:
*   TOTAL    bookingGrossTotal / billGrossTotal / snackSaleGrossTotal
*   OFFER    the booking's (or bill's) discount, clamped to what it was taken off
*   ADVANCE  the "Advance" payment lines of bookingPaymentBreakdown()
*   CASH /   what came in at the counter on the day, i.e. the same
*   ONLINE   "collected today without advance" rule as buildTurfDayFlowLines()
*            in owner-bills.ts (balance lines + snack sales)
*   EXPENSES expenseCashPart() (only the cash that left the drawer)
*   CANCELLED isFinancialBooking() / bookingForfeitedRevenue()
*
* ADVANCE deliberately counts only lines whose stage is "Advance", NOT
* bookingPaymentBreakdown().advance: that field also includes a "Full payment"
* (one collection that cleared the booking), and owner-bills files such a line
* under "without advance". Using `.advance` would show the same rupees in both
* the ADVANCE and the CASH/ONLINE columns.
*
* CASH FLOW (one ordered list, `cash.steps`, that the picture, the text, the
* panel and the dashboard preview all loop over - nothing hard-codes its own
* cash lines):
*
*   OLD CASH  -  that day's CASH-only expenses  =  CASH AFTER EXPENSES (stored)
*             +  COLLECTED CASH (added last)    =  FINAL TOTAL
*
* Online (UPI / Card) expenses are shown for information and never deducted.
* CASH AFTER EXPENSES is NOT clamped at 0: a negative balance is printed with
* a minus sign so the owner sees that expenses exceeded the old cash. A
* CARRIED FORWARD line (the previous business day's final total) can sit above
* OLD CASH for reference; it is informational and never part of the sum.
*
* Pure: no React, no storage, no clock.
*/
var whole = (n) => Math.max(0, rupees(Number(n) || 0));
/** Collapses control characters / odd punctuation so canvas text stays plain. */
var clean = (s) => String(s ?? "").replace(/[\u00b7\u2022]/g, "|").replace(/[\u2013\u2014\u2212]/g, "-").replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, "\"").replace(/\u20b9\s*/g, "Rs ").replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim();
var shiftDate = (date, delta) => {
	const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
	if (!m) return date;
	const t = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3] + delta));
	const p = (n) => String(n).padStart(2, "0");
	return `${t.getUTCFullYear()}-${p(t.getUTCMonth() + 1)}-${p(t.getUTCDate())}`;
};
var previousDay = (date) => shiftDate(date, -1);
function slotLabel(b) {
	const a = parseMinutes(b.start_time ?? null);
	const z = parseMinutes(b.end_time ?? null);
	if (a !== null && z !== null) return `${minuteLabel(a)}-${minuteLabel(z)}`;
	return clean(b.slot_name) || "-";
}
/**
* Note for a booking that runs past the 6 AM business-day cut-off into the next
* day ("5-7 AM" starts in Late Night and ends the next morning; 7 PM -> 7 PM is
* a 24 hr booking). Empty for an ordinary same-business-day slot.
*/
function crossDayNote(b) {
	const a = parseMinutes(b.start_time ?? null);
	const z = parseMinutes(b.end_time ?? null);
	if (a === null || z === null) return "";
	const span = spanFromTimes(a, z, 1);
	if (businessMinutes(a) + span <= 1800) return span === 1440 ? "24 hr booking" : "";
	const endAt = minuteLabel(z);
	return span === 1440 ? `24 hr booking | ends next day ${endAt}` : `Ends next day ${endAt}`.trim();
}
/** Sort key inside the 6 AM - 6 AM business day (after-midnight slots last). */
function slotOrder(b) {
	const m = parseMinutes(b.start_time ?? null);
	if (m === null) return 99999;
	return m < 360 ? m + 1440 : m;
}
var addSplit = (s, mode, amount) => {
	const a = Number(amount) || 0;
	if (!(a > 0)) return;
	if (isOnlinePaymentMode(mode)) s.online += a;
	else s.cash += a;
};
/** Money-mode rows of a merged bill's remembered split ({mode, amount}[]). */
var addModes = (s, list) => {
	for (const x of list ?? []) addSplit(s, x.mode, Number(x.amount));
};
function pushTo(m, k, v) {
	const list = m.get(k);
	if (list) list.push(v);
	else m.set(k, [v]);
}
function makeCtx(src) {
	const ctx = {
		src,
		tabEntries: src.tabEntries ?? [],
		bookings: /* @__PURE__ */ new Map(),
		sales: /* @__PURE__ */ new Map(),
		bills: /* @__PURE__ */ new Map(),
		expenses: /* @__PURE__ */ new Map(),
		payments: /* @__PURE__ */ new Map(),
		parts: /* @__PURE__ */ new Map()
	};
	for (const b of src.bookings) pushTo(ctx.bookings, dayKey(b.booking_date), b);
	for (const s of src.sales) pushTo(ctx.sales, dayKey(s.sale_date), s);
	for (const b of src.bills) pushTo(ctx.bills, dayKey(b.bill_date), b);
	for (const e of src.expenses) pushTo(ctx.expenses, dayKey(e.spent_at), e);
	for (const r of src.payments) pushTo(ctx.payments, `${r.parent_type}:${r.parent_id}`, r);
	return ctx;
}
var paymentsOf = (ctx, type, id) => ctx.payments.get(`${type}:${id}`) ?? [];
function computeDay(date, ctx) {
	const cached = ctx.parts.get(date);
	if (cached) return cached;
	const parts = computeDayUncached(date, ctx);
	ctx.parts.set(date, parts);
	return parts;
}
function computeDayUncached(date, ctx) {
	const tabEntries = ctx.tabEntries;
	const rows = [];
	for (const b of ctx.bookings.get(date) ?? []) {
		if (b.merged_into_bill_id) continue;
		if (!isFinancialBooking(b)) {
			const kept = whole(bookingForfeitedRevenue(b, tabEntries));
			if (kept <= 0) continue;
			rows.push({
				key: `booking:${b.id}`,
				kind: "cancelled",
				time: slotLabel(b),
				courts: savedCourtText(b),
				total: kept,
				offer: 0,
				advance: kept,
				cash: 0,
				online: 0,
				customer: clean(b.customer_name),
				phone: clean(b.phone),
				notes: [
					/no-show/i.test(b.status) ? "No-show - advance kept" : "Cancelled - advance kept",
					crossDayNote(b),
					clean(b.notes)
				].filter(Boolean).join(" | "),
				order: slotOrder(b)
			});
			continue;
		}
		const own = paymentsOf(ctx, "turf_booking", b.id);
		const bd = bookingPaymentBreakdown(b, own, tabEntries);
		let advance = 0;
		const counter = {
			cash: 0,
			online: 0
		};
		for (const l of bd.lines) if (l.stage === "Advance") advance += l.amount;
		else addSplit(counter, l.mode, l.amount);
		const subtotal = bookingTaxable({
			...b,
			discount: 0
		});
		rows.push({
			key: `booking:${b.id}`,
			kind: "booking",
			time: slotLabel(b),
			courts: savedCourtText(b),
			total: whole(bookingGrossTotal(b)),
			offer: Math.min(whole(b.discount), whole(subtotal)),
			advance: whole(advance),
			cash: whole(counter.cash),
			online: whole(counter.online),
			customer: clean(b.customer_name),
			phone: clean(b.phone),
			notes: [
				advance > 0 ? "Advance paid" : "",
				whole(b.discount) > 0 && Math.min(whole(b.discount), whole(subtotal)) > 0 ? `Offer ${Math.min(whole(b.discount), whole(subtotal))}` : "",
				crossDayNote(b),
				clean(b.notes)
			].filter(Boolean).join(" | "),
			order: slotOrder(b)
		});
	}
	for (const bill of ctx.bills.get(date) ?? []) {
		const bd = bill.merged_breakdown;
		if (!bd || isCancelled(bill)) continue;
		const view = mergedBillBreakdown({
			breakdown: bd,
			paid: billPaidAmount(bill),
			grandTotal: billGrossTotal(bill),
			itemCount: (bill.items ?? []).length
		});
		if (!view) continue;
		const counter = {
			cash: 0,
			online: 0
		};
		addModes(counter, bd.turf_balance_modes);
		for (const sn of bd.snacks) addModes(counter, sn.modes);
		const adv = {
			cash: 0,
			online: 0
		};
		addModes(adv, bd.turf_first_modes ?? bd.turf_modes);
		rows.push({
			key: `bill:${bill.id}`,
			kind: "merged",
			time: clean(bill.invoice_no) || "Bill",
			total: whole(billGrossTotal(bill)),
			offer: Math.min(whole(bill.discount), whole(bill.subtotal)),
			advance: whole(adv.cash + adv.online || view.advancePaid),
			cash: whole(counter.cash),
			online: whole(counter.online),
			customer: clean(bill.customer_name),
			phone: clean(bill.customer_phone),
			notes: "Merged bill",
			order: 1e5
		});
	}
	rows.sort((a, c) => a.order - c.order || a.key.localeCompare(c.key));
	const snack = {
		cash: 0,
		online: 0
	};
	let snackTotal = 0;
	let snackCount = 0;
	for (const s of ctx.sales.get(date) ?? []) {
		if (!isFinancialSale(s)) continue;
		const gross = snackSaleGrossTotal(s);
		snackTotal += gross;
		snackCount += 1;
		const mine = paymentsOf(ctx, "snack_sale", s.id);
		if (mine.length > 0) for (const r of mine) addSplit(snack, r.mode, Number(r.amount));
		else if ((s.payment_mode ?? "") !== "On tab") addSplit(snack, s.payment_mode, gross);
	}
	if (snackCount > 0) rows.push({
		key: "snacks",
		kind: "snacks",
		time: "Snacks",
		total: whole(snackTotal),
		offer: 0,
		advance: 0,
		cash: whole(snack.cash),
		online: whole(snack.online),
		notes: snackCount === 1 ? "1 sale" : `${snackCount} sales`,
		order: 2e5
	});
	const out = rows.map((r) => {
		const { order, ...rest } = r;
		return rest;
	});
	const totals = {
		total: 0,
		offer: 0,
		advance: 0,
		cash: 0,
		online: 0
	};
	for (const r of out) {
		totals.total += r.total;
		totals.offer += r.offer;
		totals.advance += r.advance;
		totals.cash += r.cash;
		totals.online += r.online;
	}
	const dayExpenses = [...ctx.expenses.get(date) ?? []].sort((x, y) => String(x.spent_at).localeCompare(String(y.spent_at)) || x.id.localeCompare(y.id));
	let cashExpenses = 0;
	let onlineExpenses = 0;
	const expenseList = dayExpenses.map((e) => {
		const amount = whole(e.amount);
		const cash = Math.min(amount, whole(expenseCashPart(e)));
		const online = amount - cash;
		cashExpenses += cash;
		onlineExpenses += online;
		return {
			key: `expense:${e.id}`,
			description: clean(e.description) || clean(e.category) || "Expense",
			notes: [clean(e.note), cash > 0 && cash < amount ? `Cash part ${cash}` : ""].filter(Boolean).join(" | "),
			amount,
			cash,
			online,
			tag: online === 0 ? "CASH" : cash === 0 ? "ONLINE" : "CASH+ONLINE"
		};
	});
	return {
		rows: out,
		totals,
		counts: {
			bookings: out.filter((r) => r.kind !== "snacks").length,
			snackSales: snackCount
		},
		cashExpenses,
		onlineExpenses,
		collectedCash: totals.cash,
		expenseList,
		expenseTotal: expenseList.reduce((n, e) => n + e.amount, 0)
	};
}
var has = (map, k) => !!map && map[k] !== void 0 && Number.isFinite(Number(map[k]));
/** Signed whole rupees (whole() clamps at 0; cash after expenses must not). */
var signed = (n) => rupees(Number(n) || 0) || 0;
/** A day with records, or with a figure saved for it, is a "business day". */
function dayHasData(date, ctx) {
	const { savedOldCash: o, savedCashAfterExpenses: a } = ctx.src;
	if (has(o, date) || has(a, date)) return true;
	if (!(ctx.bookings.has(date) || ctx.sales.has(date) || ctx.bills.has(date) || ctx.expenses.has(date))) return false;
	const p = computeDay(date, ctx);
	return p.rows.length > 0 || p.expenseList.length > 0;
}
/** True when a day's figure is fixed by saved data, so the walk can stop. */
function isAnchored(date, ctx) {
	const p = computeDay(date, ctx);
	const records = p.rows.length > 0 || p.expenseList.length > 0;
	return has(ctx.src.savedOldCash, date) || !records && has(ctx.src.savedCashAfterExpenses, date);
}
/**
* FINAL TOTAL of one earlier day, with the NEW formula:
* old cash - cash expenses + collected cash.
*
* `inherited` is that day's old cash when the owner never saved one for it (the
* chain's own value). A day WITH records is always recomputed from them, never
* read from a stale stored copy, so editing a past day flows into the later
* days' defaults. A day with NO records (archived data) falls back to the
* stored cash-after-expenses plus whatever collected cash can be derived.
*/
function finalOfDay(date, inherited, ctx) {
	const p = computeDay(date, ctx);
	const records = p.rows.length > 0 || p.expenseList.length > 0;
	const { savedOldCash, savedCashAfterExpenses } = ctx.src;
	if (!records && has(savedCashAfterExpenses, date)) return {
		final: signed(savedCashAfterExpenses[date]) + p.collectedCash,
		fromSaved: true
	};
	return {
		final: (has(savedOldCash, date) ? whole(savedOldCash[date]) : inherited) - p.cashExpenses + p.collectedCash,
		fromSaved: false
	};
}
/**
* The previous business day and its FINAL TOTAL, or null when there is no
* earlier data. Walks back over quiet days (closed days carry the cash
* through) at most MAX_CHAIN_DAYS days from `date`, then falls back to none:
* the chain can never run away.
*/
function carriedFrom(date, ctx) {
	const days = [];
	let cursor = date;
	let used = 0;
	for (;;) {
		let found = null;
		for (let k = 1; used + k <= 366; k++) {
			const d = shiftDate(cursor, -k);
			if (dayHasData(d, ctx)) {
				found = d;
				used += k;
				break;
			}
		}
		if (!found) break;
		days.push(found);
		if (isAnchored(found, ctx)) break;
		cursor = found;
	}
	if (days.length === 0) return null;
	let old = 0;
	let last = {
		final: 0,
		fromSaved: false
	};
	for (let i = days.length - 1; i >= 0; i--) {
		last = finalOfDay(days[i], old, ctx);
		old = last.final;
	}
	return {
		date: days[0],
		amount: last.final,
		fromSaved: last.fromSaved
	};
}
function resolveOld(ctx, prev) {
	const src = ctx.src;
	if (src.oldCashOverride !== void 0 && src.oldCashOverride !== null) return {
		value: whole(src.oldCashOverride),
		isDefault: false,
		source: "typed"
	};
	if (has(src.savedOldCash, src.date)) return {
		value: whole(src.savedOldCash[src.date]),
		isDefault: false,
		source: "saved"
	};
	return prev ? {
		value: prev.amount,
		isDefault: true,
		source: "previous"
	} : {
		value: 0,
		isDefault: true,
		source: "none"
	};
}
/** Whole rupees as plain digits (matches the owner's paper ledger). */
var formatCell = (n) => String(Math.round(Number(n) || 0));
var CASH_LABELS = {
	oldCash: "OLD CASH (Rs)",
	cashExpenses: "THAT DAY CASH EXPENSES (Rs)",
	cashAfterExpenses: "CASH AFTER EXPENSES (Rs)",
	collectedCash: "COLLECTED CASH (Rs)",
	finalTotal: "FINAL TOTAL (Rs)",
	caption: "Old cash - cash expenses = cash after expenses; + collected cash = final total."
};
/** "DD-MM-YYYY" for the title and the file name. */
var tableDateText = (date) => formatDMY(date);
var carriedForwardLabel = (date) => `CARRIED FORWARD (${tableDateText(date)})`;
/** What a step prints: "-340", "+2500", "660", "-120" (zero has no sign). */
function stepAmountText(step) {
	if (step.kind === "less" || step.kind === "plus") {
		const v = Math.abs(step.amount);
		return v === 0 ? "0" : `${step.sign}${formatCell(v)}`;
	}
	return formatCell(step.amount);
}
/** True for a balance line that is below zero (printed in red-ish ink). */
var isNegativeBalance = (step) => step.kind !== "less" && step.kind !== "plus" && step.amount < 0;
/** Spoken word for the sign, so plus / minus never rely on colour. */
var STEP_WORD = {
	info: "Carried forward, for information",
	open: "Starting with",
	less: "Minus",
	subtotal: "Equals",
	plus: "Plus",
	close: "Equals"
};
var dmy = (d) => tableDateText(d);
/**
* The ONE place the cash formula lives: old cash, minus cash-only expenses,
* record that, add the collected cash last. buildDailyTable uses it; tests use
* it to make fixtures without a day of records.
*/
function makeCashFlow(input) {
	const date = input.date;
	const source = input.source ?? "typed";
	const old = {
		value: input.oldCash,
		isDefault: source === "previous" || source === "none",
		source
	};
	const prev = input.carried ? {
		date: input.carried.date,
		amount: input.carried.amount,
		fromSaved: Boolean(input.carried.fromSaved)
	} : null;
	const parts = {
		cashExpenses: input.cashExpenses,
		onlineExpenses: input.onlineExpenses ?? 0,
		collectedCash: input.collectedCash
	};
	const oldCash = old.value;
	const cashExpenses = parts.cashExpenses;
	const collectedCash = parts.collectedCash;
	const cashAfterExpenses = oldCash - cashExpenses;
	const finalTotal = cashAfterExpenses + collectedCash;
	const used = old.isDefault && prev !== null;
	const difference = prev && !used ? oldCash - prev.amount : 0;
	const when = prev && prev.date === previousDay(date) ? "yesterday's" : "the last business day's";
	const Cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
	const savedTag = prev?.fromSaved ? " (from saved value)" : "";
	const carriedForward = {
		date: prev ? prev.date : null,
		amount: prev ? prev.amount : 0,
		used,
		fromSaved: prev ? prev.fromSaved : false,
		difference
	};
	const steps = [];
	if (prev) {
		const diffNote = difference !== 0 ? `Typed old cash is Rs ${formatCell(Math.abs(difference))} ${difference > 0 ? "more" : "less"} than ${when} final total (Rs ${formatCell(prev.amount)})` : "";
		steps.push({
			key: "carriedForward",
			kind: "info",
			label: carriedForwardLabel(prev.date),
			amount: prev.amount,
			sign: "",
			hint: used ? `${Cap(when)} final total, used as old cash${savedTag}` : `${Cap(when)} final total, for reference${savedTag}`,
			...diffNote ? { note: diffNote } : {},
			text: `Carried forward (${dmy(prev.date)}): Rs ${formatCell(prev.amount)}`
		});
	}
	const oldHint = old.source === "previous" ? when === "yesterday's" ? "from previous day's final total" : "from the last business day's final total" : old.source === "none" ? "no earlier day found, starts at 0" : "typed by you";
	steps.push({
		key: "oldCash",
		kind: "open",
		label: CASH_LABELS.oldCash,
		amount: oldCash,
		sign: "",
		hint: oldHint,
		text: `Old cash: Rs ${formatCell(oldCash)}`
	}, {
		key: "cashExpenses",
		kind: "less",
		label: CASH_LABELS.cashExpenses,
		amount: -cashExpenses,
		sign: "-",
		text: `- That day cash expenses: Rs ${formatCell(cashExpenses)}`
	}, {
		key: "cashAfterExpenses",
		kind: "subtotal",
		label: CASH_LABELS.cashAfterExpenses,
		amount: cashAfterExpenses,
		sign: "",
		hint: "stored",
		text: `= Cash after expenses (stored): Rs ${formatCell(cashAfterExpenses)}`
	}, {
		key: "collectedCash",
		kind: "plus",
		label: CASH_LABELS.collectedCash,
		amount: collectedCash,
		sign: "+",
		text: `+ Collected cash: Rs ${formatCell(collectedCash)}`
	}, {
		key: "finalTotal",
		kind: "close",
		label: CASH_LABELS.finalTotal,
		amount: finalTotal,
		sign: "",
		text: `= FINAL TOTAL: Rs ${formatCell(finalTotal)}`
	});
	return {
		oldCash,
		oldCashIsDefault: old.isDefault,
		cashExpenses,
		onlineExpenses: parts.onlineExpenses,
		cashAfterExpenses,
		collectedCash,
		finalTotal,
		carriedForward,
		steps
	};
}
/** finalTotal === oldCash - cashExpenses + collectedCash, always. */
function cashFlowIntegrityOk(c) {
	return c.cashAfterExpenses === c.oldCash - c.cashExpenses && c.finalTotal === c.oldCash - c.cashExpenses + c.collectedCash;
}
var isDevBuild = () => {
	try {
		return Boolean(false);
	} catch {
		return false;
	}
};
/**
* Dev-only guard: console.warn when finalTotal !== oldCash - cashExpenses +
* collectedCash. Returns true when the rule is broken (never in practice).
*/
function warnIfCashFlowBroken(cash) {
	if (cashFlowIntegrityOk(cash)) return false;
	if (isDevBuild()) console.warn("[daily-table] cash flow integrity broken: finalTotal must equal oldCash - cashExpenses + collectedCash", cash);
	return true;
}
/** Builds the whole table for one business day. */
function buildDailyTable(day) {
	const ctx = makeCtx(day);
	const parts = computeDay(day.date, ctx);
	const prev = carriedFrom(day.date, ctx);
	const old = resolveOld(ctx, prev);
	const cash = makeCashFlow({
		date: day.date,
		oldCash: old.value,
		source: old.source,
		cashExpenses: parts.cashExpenses,
		onlineExpenses: parts.onlineExpenses,
		collectedCash: parts.collectedCash,
		carried: prev
	});
	warnIfCashFlowBroken(cash);
	return {
		date: day.date,
		rows: parts.rows,
		totals: parts.totals,
		counts: parts.counts,
		cash,
		expenseList: parts.expenseList,
		expenseTotal: parts.expenseTotal
	};
}
var COLUMN_HEADERS = [
	"TIME",
	"TOTAL",
	"OFFER",
	"ADVANCE",
	"CASH",
	"ONLINE",
	"NOTES"
];
/** The seven cell strings of one row, in column order. */
var rowCells = (r) => [
	r.time,
	formatCell(r.total),
	formatCell(r.offer),
	formatCell(r.advance),
	formatCell(r.cash),
	formatCell(r.online),
	r.notes
];
/** The ALL TOTAL row's cell strings (NOTES left empty). */
var totalCells = (t) => [
	"ALL TOTAL",
	formatCell(t.total),
	formatCell(t.offer),
	formatCell(t.advance),
	formatCell(t.cash),
	formatCell(t.online),
	""
];
var TABLE_TITLE = "BOOKINGS & SALES";
/** "5 bookings | 3 snack sales" next to the table title. */
var countsText = (c) => `${c.bookings} ${c.bookings === 1 ? "booking" : "bookings"} | ${c.snackSales} ${c.snackSales === 1 ? "snack sale" : "snack sales"}`;
/** The three big figures of the header strip. */
var headlineFigures = (t) => [
	{
		key: "collectedCash",
		label: "COLLECTED CASH",
		value: formatCell(t.cash.collectedCash),
		negative: false
	},
	{
		key: "cashExpenses",
		label: "CASH EXPENSES",
		value: formatCell(t.cash.cashExpenses),
		negative: false
	},
	{
		key: "finalTotal",
		label: "FINAL TOTAL",
		value: formatCell(t.cash.finalTotal),
		negative: t.cash.finalTotal < 0
	}
];
var EXPENSE_HEADERS = [
	"DESCRIPTION",
	"NOTES",
	"AMOUNT"
];
/** Header of the CASH / ONLINE tag column of the expenses in the picture. */
var EXPENSE_PAID_HEADER = "PAID";
var EXPENSE_LABELS = {
	total: "TOTAL EXPENSES",
	cash: "Cash expenses (deducted)",
	online: "Online expenses (not deducted)"
};
/**
* Plain monospace text version of the same table (fallback when the picture
* cannot be made). Reads only from the DailyTable, like the image.
*/
function buildDailyTableText(table, _businessName) {
	const head = [
		"Time",
		"Total",
		"Offr",
		"Adv",
		"Cash",
		"Onln"
	];
	const widths = [
		11,
		5,
		5,
		5,
		5,
		5
	];
	const line = (cells) => cells.slice(0, 6).map((c, i) => i === 0 ? c.padEnd(widths[0]) : c.padStart(widths[i])).join(" ");
	const out = [
		`Daily Summary ${tableDateText(table.date)}`,
		headlineFigures(table).map((h) => `${h.label.charAt(0)}${h.label.slice(1).toLowerCase()}: Rs ${h.value}`).join(" | "),
		countsText(table.counts),
		line(head)
	];
	if (table.rows.length === 0) out.push("(no bookings or sales)");
	for (const r of table.rows) out.push(line(rowCells(r)));
	out.push(line(totalCells(table.totals)));
	for (const r of table.rows) if (r.customer) out.push(`  ${r.time}${r.courts ? ` [${r.courts}]` : ""} - ${r.customer}${r.phone ? ` ${r.phone}` : ""}`);
	for (const r of table.rows) if (r.notes && r.kind !== "snacks") out.push(`  ${r.time}: ${r.notes}`);
	out.push(`Expenses (${table.expenseList.length}):`);
	if (table.expenseList.length === 0) out.push("  (none)");
	for (const e of table.expenseList) out.push(`  ${e.description}${e.notes ? ` (${e.notes})` : ""}: Rs ${formatCell(e.amount)} [${e.tag}]`);
	if (table.expenseList.length > 0) out.push(`  Total expenses: Rs ${formatCell(table.expenseTotal)}`);
	out.push(`  ${EXPENSE_LABELS.cash}: Rs ${formatCell(table.cash.cashExpenses)}`, `  ${EXPENSE_LABELS.online}: Rs ${formatCell(table.cash.onlineExpenses)}`, "Cash flow:");
	for (const s of table.cash.steps) {
		out.push(s.text);
		if (s.note) out.push(`  ${s.note}`);
	}
	out.push(CASH_LABELS.caption);
	return out.join("\n");
}
/**
* Draws the owner's Daily Summary picture from a DailyTable (daily-table.ts).
*
* Plain Canvas 2D, no dependency. The picture is ALWAYS paper-white with blue
* ledger ink and never reads the app theme, so it prints and looks the same on
* the owner's phone as on the shop PC.
*
* Rules this file keeps:
*  - 1080 logical px wide, rendered at 2x pixel ratio (2160 px file).
*  - Cells never clip: text is measured and shrunk 1 px at a time down to a
*    minimum. A number is never cut with an ellipsis. NOTES wraps to 2 lines when it can,
*    otherwise to as many lines as it needs: a note is never truncated.
*  - Rows grow to fit. More than 30 rows still go on one tall image; only past
*    MAX_IMAGE_HEIGHT logical px is the table split into "Part 1/2" images.
*  - Top to bottom: header, three headline figures, BOOKINGS & SALES table,
*    EXPENSES, then the CASH FLOW waterfall (the last part only). The cash flow
*    is drawn by looping over table.cash.steps; it never has lines of its own.
*  - Only strings produced by daily-table.ts are drawn, so the picture and the
*    text fallback can never disagree.
*/
var IMAGE_WIDTH = 1080;
var COLORS = {
	paper: "#FAF8F2",
	ink: "#222882",
	grid: "#D6D6D6",
	headFill: "#E4E7F5",
	totalFill: "#FFECA8",
	muted: "#8A8A8A",
	note: "#5B6070",
	/** Red-ish ink for a balance below zero (always with a minus sign too). */
	negative: "#B3261E"
};
var SANS_STACK = "\"Inter Tight Variable\", \"Inter Tight\", system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif";
var MONO_STACK = "\"JetBrains Mono Variable\", \"JetBrains Mono\", ui-monospace, \"SF Mono\", Consolas, \"Roboto Mono\", \"Courier New\", monospace";
var MARGIN = 40;
var TABLE_W = 1e3;
/** TIME, TOTAL, OFFER, ADVANCE, CASH, ONLINE, NOTES — sums to TABLE_W. */
var COL_W = [
	230,
	100,
	92,
	116,
	96,
	112,
	254
];
var PAD = 12;
/** Top band: logo, business name, "Daily Summary", date. */
var HEADER_H = 150;
/** Where the table's own head row starts. */
var TABLE_TOP = 310;
var HEAD_ROW_H = 52;
var MIN_ROW_H = 56;
var TOTAL_ROW_H = 70;
var NOTE_LINE_H = 26;
var BLOCK_GAP = 30;
var FOOTER_H = 64;
/** Expenses list: DESCRIPTION / NOTES / PAID (CASH|ONLINE tag) / AMOUNT. */
var EXP_COL_W = [
	300,
	330,
	170,
	200
];
var EXP_GAP = 6;
var EXP_TITLE_H = 48;
var EXP_HEAD_H = 44;
var EXP_TOTAL_H = 54;
/** The two subtotal rows (cash deducted / online not deducted). */
var EXP_SUB_H = 46;
var EXP_MIN_ROW_H = 50;
var EXP_LINE_H = 24;
var CARD_PAD = 24;
var CARD_TITLE_H = 54;
/** Muted "carried forward" line (label + hint) and its optional note line. */
var CARRIED_H = 58;
var CARRIED_NOTE_H = 30;
/** A calculation line without / with a hint line under the label. */
var CARD_ROW_H = 52;
var CARD_ROW_HINT_H = 70;
/** Thin divider before an "=" line (subtotal / final). */
var CARD_DIVIDER_H = 16;
var FINAL_BOX_H = 96;
var CARD_CAPTION_H = 44;
var stepHeight = (st) => {
	switch (st.kind) {
		case "info": return CARRIED_H + (st.note ? CARRIED_NOTE_H : 0);
		case "close": return 112;
		case "subtotal": return CARD_DIVIDER_H + (st.hint ? CARD_ROW_HINT_H : CARD_ROW_H);
		default: return st.hint ? CARD_ROW_HINT_H : CARD_ROW_H;
	}
};
/** Height of the cash flow card for this table (varies with the optional lines). */
function cashCardHeight(table) {
	return CARD_TITLE_H + table.cash.steps.reduce((n, st) => n + stepHeight(st), 0) + CARD_CAPTION_H + CARD_PAD;
}
var MIN_FONT = 12;
var font = (weight, px, family) => `${weight} ${px}px ${family}`;
/**
* Largest size from `start` down to `min` (1 px steps) at which `text` fits in
* `maxWidth`. Returns `min` if even that is too wide (the caller keeps drawing
* at `min`; a number is never replaced by an ellipsis).
*/
function fitFontSize(ctx, text, maxWidth, start, min, weight, family) {
	for (let px = start; px > min; px--) {
		ctx.font = font(weight, px, family);
		if (ctx.measureText(text).width <= maxWidth) return px;
	}
	return min;
}
/** Greedy word wrap that also breaks a single over-long word by characters. */
function wrapWords(ctx, text, maxWidth) {
	const words = text.split(/\s+/).filter(Boolean);
	const lines = [];
	let cur = "";
	const fits = (s) => ctx.measureText(s).width <= maxWidth;
	for (const w of words) {
		const tryLine = cur ? `${cur} ${w}` : w;
		if (fits(tryLine)) {
			cur = tryLine;
			continue;
		}
		if (cur) lines.push(cur);
		cur = "";
		let rest = w;
		while (rest && !fits(rest)) {
			let n = rest.length - 1;
			while (n > 1 && !fits(rest.slice(0, n))) n--;
			lines.push(rest.slice(0, n));
			rest = rest.slice(n);
		}
		cur = rest;
	}
	if (cur) lines.push(cur);
	return lines;
}
/**
* NOTES text: prefers `maxLines` lines, shrinking the font 1 px at a time down
* to `min` to get there. If it still needs more lines at the minimum size, ALL
* the lines are kept and the row simply grows taller: a note is never cut, and
* never ends with an ellipsis.
*/
function layoutNotes(ctx, text, maxWidth, maxLines = 2, start = 20, min = 13) {
	const t = text.trim();
	if (!t) return {
		lines: [],
		size: start
	};
	for (let px = start; px >= min; px--) {
		ctx.font = font(500, px, SANS_STACK);
		const lines = wrapWords(ctx, t, maxWidth);
		if (lines.length <= maxLines) return {
			lines,
			size: px
		};
	}
	ctx.font = font(500, min, SANS_STACK);
	return {
		lines: wrapWords(ctx, t, maxWidth),
		size: min
	};
}
var colX = (i) => MARGIN + COL_W.slice(0, i).reduce((s, w) => s + w, 0);
var WHO_LINE_H = 22;
var TIME_LINE_H = 30;
function planRow(ctx, cells, customer = "", phone = "") {
	const notes = layoutNotes(ctx, cells[6] ?? "", COL_W[6] - 24);
	const who = layoutNotes(ctx, customer, COL_W[0] - 24, 2, 18, 13);
	const whoH = who.lines.length > 0 ? who.lines.length * WHO_LINE_H + (phone ? WHO_LINE_H : 0) : 0;
	const left = whoH > 0 ? TIME_LINE_H + whoH + 20 : 0;
	return {
		cells,
		notes,
		who,
		phone,
		height: Math.max(MIN_ROW_H, notes.lines.length * NOTE_LINE_H + 24, left)
	};
}
function planExpenses(ctx, table) {
	const rows = (table.expenseList ?? []).map((e) => {
		const desc = layoutNotes(ctx, e.description, EXP_COL_W[0] - 24);
		const notes = layoutNotes(ctx, e.notes, EXP_COL_W[1] - 24);
		const lines = Math.max(desc.lines.length, notes.lines.length, 1);
		return {
			e,
			desc,
			notes,
			height: Math.max(EXP_MIN_ROW_H, lines * EXP_LINE_H + 22)
		};
	});
	const body = rows.length === 0 ? EXP_MIN_ROW_H : rows.reduce((n, r) => n + r.height, 0);
	const total = rows.length > 0 ? EXP_TOTAL_H : 0;
	return {
		rows,
		height: 98 + body + total + 92
	};
}
/**
* Splits the table's rows into parts no taller than MAX_IMAGE_HEIGHT.
*
* Only the LAST part carries ALL TOTAL, the expenses and the cash flow card, so
* it gets the rows that fit beside that tail (taken from the end); the earlier
* parts hold only rows and the footer, and are filled greedily. No part ever
* reserves room it does not draw, and every part is at most MAX_IMAGE_HEIGHT.
*/
function planParts(ctx, table) {
	const plans = table.rows.map((r) => planRow(ctx, rowCells(r), [r.customer, r.courts].filter(Boolean).join(" · "), r.phone));
	const exp = planExpenses(ctx, table);
	const cashH = cashCardHeight(table);
	const top = 362;
	const tail = 100 + exp.height + BLOCK_GAP + cashH;
	const mk = (rows, last) => {
		const body = rows.length === 0 ? MIN_ROW_H : rows.reduce((n, p) => n + p.height, 0);
		return {
			rows,
			expenses: last ? exp.rows : [],
			expensesH: exp.height,
			cashH,
			height: top + body + (last ? tail : 0) + FOOTER_H
		};
	};
	const lastCap = 7638 - tail - FOOTER_H;
	let lastStart = plans.length;
	let h = 0;
	while (lastStart > 0 && h + plans[lastStart - 1].height <= lastCap) {
		lastStart--;
		h += plans[lastStart].height;
	}
	if (lastStart === plans.length && plans.length > 0) lastStart--;
	const parts = [];
	const nonLastCap = 7574;
	let cur = [];
	let curH = 0;
	for (const p of plans.slice(0, lastStart)) {
		if (cur.length > 0 && curH + p.height > nonLastCap) {
			parts.push(mk(cur, false));
			cur = [];
			curH = 0;
		}
		cur.push(p);
		curH += p.height;
	}
	if (cur.length > 0) parts.push(mk(cur, false));
	parts.push(mk(plans.slice(lastStart), true));
	return parts;
}
function put(ctx, str, x, y, o) {
	ctx.font = font(o.weight ?? 400, o.size, o.family ?? "\"Inter Tight Variable\", \"Inter Tight\", system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif");
	ctx.textAlign = o.align ?? "left";
	ctx.textBaseline = "middle";
	ctx.fillStyle = o.color ?? COLORS.ink;
	ctx.fillText(str, x, y);
}
var line = (ctx, x1, y1, x2, y2) => {
	ctx.beginPath();
	ctx.moveTo(x1, y1);
	ctx.lineTo(x2, y2);
	ctx.stroke();
};
/** A number cell: right aligned, monospace, shrunk to fit its column. */
function putNumber(ctx, str, right, midY, width, start, weight, color = COLORS.ink) {
	put(ctx, str, right, midY, {
		size: fitFontSize(ctx, str, width, start, MIN_FONT, weight, MONO_STACK),
		weight,
		family: MONO_STACK,
		align: "right",
		color
	});
}
var stamp = (d) => {
	const p = (n) => String(n).padStart(2, "0");
	return `${p(d.getDate())}-${p(d.getMonth() + 1)}-${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
};
/** A small CASH / ONLINE tag (text says it, so it never relies on colour). */
function drawTag(ctx, tag, x, midY, w) {
	const size = fitFontSize(ctx, tag, w - 18, 16, MIN_FONT, 700, SANS_STACK);
	ctx.font = font(700, size, SANS_STACK);
	const tw = Math.min(w, ctx.measureText(tag).width + 18);
	const h = 28;
	ctx.fillStyle = tag === "ONLINE" ? "#FFFFFF" : COLORS.headFill;
	ctx.fillRect(x, midY - h / 2, tw, h);
	ctx.strokeStyle = tag === "ONLINE" ? COLORS.muted : COLORS.ink;
	ctx.lineWidth = 1.5;
	ctx.strokeRect(x, midY - h / 2, tw, h);
	put(ctx, tag, x + 9, midY, {
		size,
		weight: 700,
		color: tag === "ONLINE" ? COLORS.note : COLORS.ink
	});
}
/** EXPENSES: DESCRIPTION / NOTES / PAID tag / AMOUNT, then the two subtotals. */
function drawExpenses(ctx, table, plan, top) {
	const x0 = MARGIN;
	const ex = (i) => x0 + EXP_COL_W.slice(0, i).reduce((s, w) => s + w, 0);
	const amountRight = ex(3) + EXP_COL_W[3] - PAD;
	const amountW = EXP_COL_W[3] - 24;
	let y = top + EXP_GAP;
	put(ctx, "EXPENSES", x0, y + EXP_TITLE_H / 2, {
		size: 26,
		weight: 800
	});
	put(ctx, `${plan.expenses.length} ${plan.expenses.length === 1 ? "item" : "items"}`, 1040, y + EXP_TITLE_H / 2, {
		size: 18,
		weight: 600,
		align: "right",
		color: COLORS.muted
	});
	y += EXP_TITLE_H;
	const tableTop = y;
	ctx.fillStyle = COLORS.headFill;
	ctx.fillRect(x0, y, TABLE_W, EXP_HEAD_H);
	[...EXPENSE_HEADERS.slice(0, 2), EXPENSE_PAID_HEADER].forEach((h, i) => put(ctx, h, ex(i) + PAD, y + EXP_HEAD_H / 2, {
		size: 20,
		weight: 700
	}));
	put(ctx, EXPENSE_HEADERS[2], amountRight, y + EXP_HEAD_H / 2, {
		size: 20,
		weight: 700,
		align: "right"
	});
	y += EXP_HEAD_H;
	const bodyTop = y;
	ctx.strokeStyle = COLORS.grid;
	ctx.lineWidth = 1;
	if (plan.expenses.length === 0) {
		put(ctx, "No expenses on this day", 52, y + EXP_MIN_ROW_H / 2, {
			size: 22,
			weight: 500,
			color: COLORS.muted
		});
		y += EXP_MIN_ROW_H;
		line(ctx, x0, y, 1040, y);
	}
	for (const r of plan.expenses) {
		const mid = y + r.height / 2;
		const text = (n, x, color, weight) => {
			const top0 = mid - (n.lines.length - 1) * EXP_LINE_H / 2;
			n.lines.forEach((l, k) => put(ctx, l, x, top0 + k * EXP_LINE_H, {
				size: n.size,
				weight,
				color
			}));
		};
		text(r.desc, ex(0) + PAD, COLORS.ink, 600);
		text(r.notes, ex(1) + PAD, COLORS.note, 500);
		drawTag(ctx, r.e.tag, ex(2) + PAD, mid, EXP_COL_W[2] - 24);
		putNumber(ctx, formatCell(r.e.amount), amountRight, mid, amountW, 24, 600);
		y += r.height;
		line(ctx, x0, y, 1040, y);
	}
	const gridBottom = y;
	const labelW = ex(3) - x0 - 24;
	const sumRow = (label, value, h, o) => {
		if (o.fill) {
			ctx.fillStyle = o.fill;
			ctx.fillRect(x0, y, TABLE_W, h);
		}
		const labelSize = fitFontSize(ctx, label, labelW, o.size, MIN_FONT, o.weight, SANS_STACK);
		put(ctx, label, 52, y + h / 2, {
			size: labelSize,
			weight: o.weight,
			color: o.color ?? COLORS.ink
		});
		putNumber(ctx, value, amountRight, y + h / 2, amountW, 26, 800, o.color);
		y += h;
		ctx.strokeStyle = COLORS.grid;
		ctx.lineWidth = 1;
		line(ctx, x0, y, 1040, y);
	};
	if (plan.expenses.length > 0) sumRow(EXPENSE_LABELS.total, formatCell(table.expenseTotal), EXP_TOTAL_H, {
		fill: COLORS.totalFill,
		weight: 800,
		size: 20
	});
	sumRow(EXPENSE_LABELS.cash, formatCell(table.cash.cashExpenses), EXP_SUB_H, {
		weight: 700,
		size: 20
	});
	sumRow(EXPENSE_LABELS.online, formatCell(table.cash.onlineExpenses), EXP_SUB_H, {
		weight: 600,
		size: 20,
		color: COLORS.note
	});
	ctx.strokeStyle = COLORS.grid;
	ctx.lineWidth = 1;
	for (let i = 0; i <= EXP_COL_W.length; i++) line(ctx, ex(i), tableTop, ex(i), gridBottom);
	line(ctx, ex(3), gridBottom, ex(3), y);
	ctx.strokeStyle = COLORS.ink;
	ctx.lineWidth = 2;
	line(ctx, x0, bodyTop, 1040, bodyTop);
	ctx.strokeRect(x0, tableTop, TABLE_W, y - tableTop);
}
/** A thin down arrow in the gutter: the carried-forward figure feeds OLD CASH. */
function drawArrow(ctx, x, y1, y2) {
	ctx.strokeStyle = COLORS.muted;
	ctx.fillStyle = COLORS.muted;
	ctx.lineWidth = 1.5;
	line(ctx, x, y1, x, y2 - 6);
	ctx.beginPath();
	ctx.moveTo(x - 5, y2 - 8);
	ctx.lineTo(x + 5, y2 - 8);
	ctx.lineTo(x, y2);
	ctx.closePath();
	ctx.fill();
}
/**
* CASH FLOW card: a vertical waterfall drawn by looping over table.cash.steps.
* Strings come from the steps (label, hint, note, signed amount text); the
* picture adds only the layout: "=" in the gutter, a thin divider before each
* "=" line, a lighter weight for the carried-forward line, red-ish ink and a
* minus sign for a negative balance.
*/
function drawCashFlow(ctx, table, top, cardH) {
	const x0 = MARGIN;
	ctx.fillStyle = "#FFFFFF";
	ctx.fillRect(x0, top, TABLE_W, cardH);
	ctx.strokeStyle = COLORS.ink;
	ctx.lineWidth = 2;
	ctx.strokeRect(x0, top, TABLE_W, cardH);
	const lx = 64;
	const labelX = 104;
	const right = 1016;
	const labelMax = (valueW) => 912 - valueW - 16;
	put(ctx, "CASH FLOW", lx, top + CARD_TITLE_H / 2, {
		size: 26,
		weight: 800
	});
	put(ctx, "step by step", right, top + CARD_TITLE_H / 2, {
		size: 18,
		weight: 600,
		align: "right",
		color: COLORS.muted
	});
	let y = top + CARD_TITLE_H;
	let carriedBottom = null;
	for (const st of table.cash.steps) {
		const h = stepHeight(st);
		const value = stepAmountText(st);
		const negative = isNegativeBalance(st);
		const ink = negative ? COLORS.negative : COLORS.ink;
		if (st.kind === "info") {
			const mid = y + 22;
			const vSize = fitFontSize(ctx, value, 220, 22, MIN_FONT, 500, MONO_STACK);
			ctx.font = font(500, vSize, MONO_STACK);
			const vW = ctx.measureText(value).width;
			const lSize = fitFontSize(ctx, st.label, labelMax(vW), 20, MIN_FONT, 500, SANS_STACK);
			put(ctx, st.label, labelX, mid, {
				size: lSize,
				weight: 500,
				color: COLORS.muted
			});
			put(ctx, value, right, mid, {
				size: vSize,
				weight: 500,
				family: MONO_STACK,
				align: "right",
				color: negative ? COLORS.negative : COLORS.muted
			});
			if (st.hint) put(ctx, st.hint, labelX, y + 44, {
				size: 15,
				weight: 400,
				color: COLORS.muted
			});
			if (st.note) put(ctx, st.note, labelX, y + CARRIED_H + CARRIED_NOTE_H / 2 - 4, {
				size: 15,
				weight: 500,
				color: COLORS.note
			});
			carriedBottom = y + h;
			y += h;
			continue;
		}
		if (st.kind === "close") {
			const dy = y + CARD_DIVIDER_H / 2;
			ctx.strokeStyle = COLORS.grid;
			ctx.lineWidth = 1.5;
			line(ctx, lx, dy, right, dy);
			const boxY = y + CARD_DIVIDER_H;
			ctx.fillStyle = COLORS.totalFill;
			ctx.fillRect(lx, boxY, 952, FINAL_BOX_H);
			ctx.strokeStyle = COLORS.ink;
			ctx.lineWidth = 3;
			ctx.strokeRect(lx, boxY, 952, FINAL_BOX_H);
			const mid = boxY + FINAL_BOX_H / 2;
			put(ctx, "=", 82, mid, {
				size: 34,
				weight: 800,
				family: MONO_STACK
			});
			put(ctx, st.label, 122, mid, {
				size: 24,
				weight: 800
			});
			put(ctx, value, 998, mid, {
				size: fitFontSize(ctx, value, 476, 54, MIN_FONT, 800, MONO_STACK),
				weight: 800,
				family: MONO_STACK,
				align: "right",
				color: ink
			});
			y += h;
			continue;
		}
		let rowTop = y;
		if (st.kind === "subtotal") {
			const dy = y + CARD_DIVIDER_H / 2;
			ctx.strokeStyle = COLORS.grid;
			ctx.lineWidth = 1.5;
			line(ctx, lx, dy, right, dy);
			rowTop = y + CARD_DIVIDER_H;
			put(ctx, "=", 76, rowTop + (st.hint ? 24 : CARD_ROW_H / 2), {
				size: 30,
				weight: 800,
				family: MONO_STACK
			});
		}
		const bold = st.kind === "open" || st.kind === "subtotal";
		const mid = rowTop + (st.hint ? 24 : CARD_ROW_H / 2);
		const vSize = fitFontSize(ctx, value, 300, bold ? 32 : 28, MIN_FONT, bold ? 800 : 700, MONO_STACK);
		ctx.font = font(bold ? 800 : 700, vSize, MONO_STACK);
		const vW = ctx.measureText(value).width;
		const lSize = fitFontSize(ctx, st.label, labelMax(vW), bold ? 24 : 22, MIN_FONT, bold ? 800 : 600, SANS_STACK);
		put(ctx, st.label, labelX, mid, {
			size: lSize,
			weight: bold ? 800 : 600
		});
		put(ctx, value, right, mid, {
			size: vSize,
			weight: bold ? 800 : 700,
			family: MONO_STACK,
			align: "right",
			color: ink
		});
		if (st.hint) put(ctx, st.hint, labelX, rowTop + 50, {
			size: 16,
			weight: 500,
			color: COLORS.muted
		});
		if (st.kind === "open" && carriedBottom !== null) drawArrow(ctx, 78, carriedBottom - 20, mid - 14);
		y += h;
	}
	put(ctx, CASH_LABELS.caption, lx, top + cardH - CARD_PAD - CARD_CAPTION_H / 2 + 8, {
		size: 16,
		weight: 400,
		color: COLORS.muted
	});
}
function drawPart(ctx, table, plan, opts, partIndex, partCount) {
	const H = plan.height;
	const last = partIndex === partCount - 1;
	ctx.fillStyle = COLORS.paper;
	ctx.fillRect(0, 0, IMAGE_WIDTH, H);
	let textX = MARGIN;
	if (opts.logo && opts.logoWidth && opts.logoHeight) {
		const box = 84;
		const k = Math.min(box / opts.logoWidth, box / opts.logoHeight);
		const w = opts.logoWidth * k;
		const h = opts.logoHeight * k;
		ctx.drawImage(opts.logo, MARGIN, 28 + (box - h) / 2, w, h);
		textX = MARGIN + w + 20;
	}
	const dateText = tableDateText(table.date);
	const dateSize = fitFontSize(ctx, dateText, 260, 34, MIN_FONT, 700, MONO_STACK);
	const nameMax = 760 - textX;
	const nameSize = fitFontSize(ctx, opts.businessName, nameMax, 36, MIN_FONT, 700, SANS_STACK);
	put(ctx, opts.businessName, textX, 56, {
		size: nameSize,
		weight: 700
	});
	put(ctx, "Daily Summary", textX, 104, {
		size: 28,
		weight: 600
	});
	put(ctx, dateText, 1040, 56, {
		size: dateSize,
		weight: 700,
		family: MONO_STACK,
		align: "right"
	});
	if (partCount > 1) put(ctx, `Part ${partIndex + 1}/${partCount}`, 1040, 104, {
		size: 24,
		weight: 600,
		align: "right"
	});
	{
		const tileW = 968 / 3;
		const tileY = HEADER_H;
		const tileH = 90;
		headlineFigures(table).forEach((fig, i) => {
			const x = MARGIN + i * 338.6666666666667;
			const isFinal = fig.key === "finalTotal";
			ctx.fillStyle = isFinal ? COLORS.totalFill : "#FFFFFF";
			ctx.fillRect(x, tileY, tileW, tileH);
			ctx.strokeStyle = isFinal ? COLORS.ink : COLORS.grid;
			ctx.lineWidth = isFinal ? 3 : 1.5;
			ctx.strokeRect(x, tileY, tileW, tileH);
			put(ctx, fig.label, x + 16, 174, {
				size: 17,
				weight: 700,
				color: COLORS.note
			});
			const size = fitFontSize(ctx, fig.value, 290.6666666666667, isFinal ? 46 : 40, MIN_FONT, 800, MONO_STACK);
			put(ctx, fig.value, x + tileW - 16, 210, {
				size,
				weight: 800,
				family: MONO_STACK,
				align: "right",
				color: fig.negative ? COLORS.negative : COLORS.ink
			});
		});
	}
	const titleMid = 288;
	put(ctx, TABLE_TITLE, MARGIN, titleMid, {
		size: 26,
		weight: 800
	});
	put(ctx, countsText(table.counts), 1040, titleMid, {
		size: 20,
		weight: 600,
		align: "right",
		color: COLORS.muted
	});
	let y = TABLE_TOP;
	ctx.fillStyle = COLORS.headFill;
	ctx.fillRect(MARGIN, y, TABLE_W, HEAD_ROW_H);
	COLUMN_HEADERS.forEach((h, i) => {
		const left = colX(i);
		if (i === 0 || i === 6) put(ctx, h, left + PAD, y + HEAD_ROW_H / 2, {
			size: 20,
			weight: 700
		});
		else put(ctx, h, left + COL_W[i] - PAD, y + HEAD_ROW_H / 2, {
			size: 20,
			weight: 700,
			align: "right"
		});
	});
	y += HEAD_ROW_H;
	const bodyTop = y;
	ctx.strokeStyle = COLORS.grid;
	ctx.lineWidth = 1;
	if (plan.rows.length === 0) {
		put(ctx, "No bookings or sales on this day", 52, y + MIN_ROW_H / 2, {
			size: 22,
			weight: 500,
			color: COLORS.muted
		});
		y += MIN_ROW_H;
		line(ctx, MARGIN, y, 1040, y);
	}
	for (const r of plan.rows) {
		const mid = y + r.height / 2;
		const timeSize = fitFontSize(ctx, r.cells[0] ?? "", COL_W[0] - 24, 21, MIN_FONT, 600, MONO_STACK);
		const whoH = r.who.lines.length > 0 ? r.who.lines.length * WHO_LINE_H + (r.phone ? WHO_LINE_H : 0) : 0;
		const blockTop = mid - (TIME_LINE_H + whoH) / 2;
		put(ctx, r.cells[0] ?? "", colX(0) + PAD, whoH > 0 ? blockTop + TIME_LINE_H / 2 : mid, {
			size: timeSize,
			weight: 600,
			family: MONO_STACK
		});
		r.who.lines.forEach((l, k) => put(ctx, l, colX(0) + PAD, blockTop + TIME_LINE_H + k * WHO_LINE_H + WHO_LINE_H / 2, {
			size: r.who.size,
			weight: 600,
			color: COLORS.note
		}));
		if (r.phone && whoH > 0) put(ctx, r.phone, colX(0) + PAD, blockTop + TIME_LINE_H + r.who.lines.length * WHO_LINE_H + WHO_LINE_H / 2, {
			size: 16,
			weight: 500,
			family: MONO_STACK,
			color: COLORS.muted
		});
		for (let i = 1; i <= 5; i++) putNumber(ctx, r.cells[i] ?? "", colX(i) + COL_W[i] - PAD, mid, COL_W[i] - 24, 24, 500);
		const n = r.notes;
		const top = mid - (n.lines.length - 1) * NOTE_LINE_H / 2;
		n.lines.forEach((l, k) => put(ctx, l, colX(6) + PAD, top + k * NOTE_LINE_H, {
			size: n.size,
			weight: 500,
			color: COLORS.note
		}));
		y += r.height;
		line(ctx, MARGIN, y, 1040, y);
	}
	if (last) {
		ctx.fillStyle = COLORS.totalFill;
		ctx.fillRect(MARGIN, y, TABLE_W, TOTAL_ROW_H);
		ctx.strokeStyle = COLORS.ink;
		ctx.lineWidth = 3;
		line(ctx, MARGIN, y, 1040, y);
		const cells = totalCells(table.totals);
		const mid = y + TOTAL_ROW_H / 2;
		put(ctx, cells[0] ?? "", colX(0) + PAD, mid, {
			size: 24,
			weight: 800
		});
		for (let i = 1; i <= 5; i++) putNumber(ctx, cells[i] ?? "", colX(i) + COL_W[i] - PAD, mid, COL_W[i] - 24, 28, 800);
		y += TOTAL_ROW_H;
	}
	ctx.strokeStyle = COLORS.grid;
	ctx.lineWidth = 1;
	for (let i = 0; i <= COL_W.length; i++) {
		const x = MARGIN + COL_W.slice(0, i).reduce((s, w) => s + w, 0);
		line(ctx, x, TABLE_TOP, x, y);
	}
	line(ctx, MARGIN, TABLE_TOP, 1040, TABLE_TOP);
	ctx.strokeStyle = COLORS.ink;
	ctx.lineWidth = 2;
	line(ctx, MARGIN, bodyTop, 1040, bodyTop);
	line(ctx, MARGIN, y, 1040, y);
	ctx.strokeRect(MARGIN, TABLE_TOP, TABLE_W, y - TABLE_TOP);
	if (last) {
		const expTop = y + BLOCK_GAP;
		drawExpenses(ctx, table, plan, expTop);
		drawCashFlow(ctx, table, expTop + plan.expensesH + BLOCK_GAP, plan.cashH);
	}
	put(ctx, `Generated ${stamp(opts.generatedAt ?? /* @__PURE__ */ new Date())}`, IMAGE_WIDTH / 2, H - FOOTER_H / 2, {
		size: 16,
		weight: 400,
		align: "center",
		color: COLORS.muted
	});
}
function makeCanvas(w, h) {
	if (typeof document !== "undefined") {
		const c = document.createElement("canvas");
		c.width = w;
		c.height = h;
		return c;
	}
	if (typeof OffscreenCanvas !== "undefined") return new OffscreenCanvas(w, h);
	throw new Error("No canvas available to draw the summary image");
}
function context2d(c) {
	const ctx = c.getContext("2d");
	if (!ctx) throw new Error("Canvas 2D is not available");
	return ctx;
}
/** Waits (briefly) for web fonts so the first picture does not use a fallback. */
async function waitForFonts(timeoutMs = 1500) {
	if (typeof document === "undefined" || !document.fonts) return;
	const ready = document.fonts.ready.then(() => void 0);
	const timeout = new Promise((r) => setTimeout(r, timeoutMs));
	try {
		await Promise.race([ready, timeout]);
	} catch {}
}
/**
* Draws one part of the table (default: the first) and returns its canvas,
* 1080 x PIXEL_RATIO wide. Throws if no 2D context can be made.
*/
function drawDailyTableCanvas(table, opts) {
	const parts = planParts(context2d(makeCanvas(1, 1)), table);
	const index = Math.min(Math.max(0, opts.partIndex ?? 0), parts.length - 1);
	const plan = parts[index];
	const canvas = makeCanvas(IMAGE_WIDTH * 2, plan.height * 2);
	const ctx = context2d(canvas);
	ctx.setTransform(2, 0, 0, 2, 0, 0);
	drawPart(ctx, table, plan, opts, index, parts.length);
	return canvas;
}
function canvasToPngBlob(canvas) {
	if ("convertToBlob" in canvas) return canvas.convertToBlob({ type: "image/png" });
	return new Promise((resolve, reject) => {
		canvas.toBlob((b) => {
			if (b) resolve(b);
			else reject(/* @__PURE__ */ new Error("The browser could not encode the PNG"));
		}, "image/png");
	});
}
/** "Daily-Summary-27-10-2026.png" or "...-Part-1-of-2.png". */
function dailyTableFileName(date, part) {
	const base = `Daily-Summary-${safeFilePart(tableDateText(date), "day")}`;
	return part && part.count > 1 ? `${base}-Part-${part.index + 1}-of-${part.count}.png` : `${base}.png`;
}
/** All parts of the table as PNG blobs (one for any normal day). */
async function renderDailyTableImages(table, opts) {
	await waitForFonts();
	const count = planParts(context2d(makeCanvas(1, 1)), table).length;
	const out = [];
	for (let i = 0; i < count; i++) {
		const canvas = drawDailyTableCanvas(table, {
			...opts,
			partIndex: i
		});
		out.push({
			blob: await canvasToPngBlob(canvas),
			fileName: dailyTableFileName(table.date, {
				index: i,
				count
			}),
			width: canvas.width,
			height: canvas.height
		});
	}
	return out;
}
/** Loads a data-URL logo; resolves null (never rejects) if it will not decode. */
function loadLogo(dataUrl, timeoutMs = 3e3) {
	if (!dataUrl || typeof Image === "undefined") return Promise.resolve(null);
	return new Promise((resolve) => {
		const img = new Image();
		const timer = setTimeout(() => resolve(null), timeoutMs);
		img.onload = () => {
			clearTimeout(timer);
			const width = img.naturalWidth || img.width;
			const height = img.naturalHeight || img.height;
			resolve(width > 0 && height > 0 ? {
				image: img,
				width,
				height
			} : null);
		};
		img.onerror = () => {
			clearTimeout(timer);
			resolve(null);
		};
		img.src = dataUrl;
	});
}
/**
* Sends, saves and shares the Daily Summary picture.
*
* Hard rule: a WhatsApp link (wa.me) cannot attach an image, and Android never
* tells us whether the user pressed send. So nothing here ever says the picture
* "was sent". After the share sheet / the paste step the toast is always
* "Choose the owner in WhatsApp to send". Every path ends in a toast and none of
* them throws: a failure leaves the data untouched and offers "Copy text instead".
*
* Platform routes (all injectable, so tests never touch a real device):
*   Android  share sheet with the PNG (WhatsApp / WhatsApp Business straight
*            away when the owner number is saved), Downloads via saveExportFile.
*   Windows  save to Downloads + copy the image to the clipboard + open wa.me.
*   Browser  Web Share with the file when the browser allows it, else download.
*/
var detectSharePlatform = () => isAndroid() ? "android" : isDesktop() ? "desktop" : "web";
var PNG_MIME = "image/png";
var WHATSAPP_PACKAGES = ["com.whatsapp", "com.whatsapp.w4b"];
var TOAST_CHOOSE_OWNER = "Choose the owner in WhatsApp to send";
var TOAST_COPIED_PASTE = "Image copied - press Ctrl+V in the chat and send";
var TOAST_NO_OWNER = "Add the owner number in Settings";
var sonnerNotify = {
	success: (m, o) => void toast.success(m, o),
	info: (m, o) => void toast.info(m, o),
	error: (m, o) => void toast.error(m, o)
};
/** Android share sheet via the bundled android-save plugin. Throws on failure. */
async function shareFileAndroid(req) {
	const { invoke } = await import("../_libs/tauri-apps__api.mjs").then((n) => n.r);
	return invoke("plugin:android-save|share_file", { payload: {
		fileName: req.fileName,
		mimeType: req.mimeType,
		base64: bytesToBase64(req.bytes),
		packages: req.packages,
		jid: req.jid,
		title: req.title
	} });
}
/** Windows/macOS/Linux: writes into the user's Downloads folder. Returns the path. */
async function saveToDownloadsDesktop(bytes, fileName) {
	const { downloadDir, join } = await import("../_libs/tauri-apps__api3.mjs").then((n) => n.n);
	const { writeFile } = await import("../_libs/tauri-apps__plugin-fs.mjs").then((n) => n.t);
	const path = await join(await downloadDir(), fileName);
	await writeFile(path, bytes);
	return path;
}
/** Copies a PNG to the system clipboard. Throws if the webview refuses. */
async function copyImageToClipboard(blob) {
	if (typeof navigator === "undefined" || !navigator.clipboard || typeof ClipboardItem === "undefined") throw new Error("The clipboard cannot hold images here");
	await navigator.clipboard.write([new ClipboardItem({ [PNG_MIME]: blob })]);
}
async function copyTextToClipboard(text) {
	if (typeof navigator === "undefined" || !navigator.clipboard) throw new Error("The clipboard is not available here");
	await navigator.clipboard.writeText(text);
}
/** Browser: Web Share with files if supported (returns false when it is not). */
async function webShareFiles(images) {
	if (typeof navigator === "undefined" || !navigator.share) return false;
	const files = images.map((i) => new File([i.blob], i.fileName, { type: PNG_MIME }));
	if (navigator.canShare && !navigator.canShare({ files })) return false;
	await navigator.share({
		files,
		title: "Daily Summary"
	});
	return true;
}
/** Browser: plain download through a temporary link. */
function webDownload(image) {
	const url = URL.createObjectURL(image.blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = image.fileName;
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 1e4);
}
var defaultShareDeps = () => ({
	platform: detectSharePlatform(),
	notify: sonnerNotify,
	shareAndroid: shareFileAndroid,
	saveAndroid: (bytes, fileName, mime) => saveExportFile(bytes, fileName, mime),
	openAndroidFile: openPrivateAndroidFile,
	saveDesktop: saveToDownloadsDesktop,
	reveal: revealInFolder,
	copyImage: copyImageToClipboard,
	openUrl: openExternal,
	webShare: webShareFiles,
	webDownload
});
var describe = (e) => {
	return (typeof e === "string" ? e : e instanceof Error ? e.message : e && typeof e === "object" && "message" in e ? String(e.message) : "").trim() || "The device did not say why.";
};
var toBytes = async (blob) => new Uint8Array(await blob.arrayBuffer());
/** Error toast that always offers the text version when we have one. */
function fail(deps, ctx, title, e) {
	const action = ctx.copyText ? {
		label: "Copy text instead",
		onClick: () => {
			Promise.resolve().then(() => ctx.copyText?.()).catch(() => void 0);
		}
	} : void 0;
	deps.notify.error(title, {
		description: describe(e),
		action
	});
	return {
		ok: false,
		route: "failed"
	};
}
var noOwnerToast = (deps, ctx) => deps.notify.info(TOAST_NO_OWNER, { action: ctx.openSettings ? {
	label: "Open Settings",
	onClick: ctx.openSettings
} : void 0 });
/** Parts after the first cannot ride one share sheet: keep them in Downloads. */
async function keepExtraPartsAndroid(deps, images) {
	for (const extra of images.slice(1)) {
		const res = await deps.saveAndroid(await toBytes(extra.blob), extra.fileName, PNG_MIME);
		if (!res.saved) throw new Error(res.error || `Could not save ${extra.fileName}`);
	}
	if (images.length > 1) deps.notify.info(`Part 1 of ${images.length} is in the share sheet`, { description: "The other parts were saved to Downloads." });
}
async function sendToOwner(ctx, deps = defaultShareDeps()) {
	const first = ctx.images[0];
	if (!first) return fail(deps, ctx, "Nothing to send", "No image was made.");
	const digits = whatsappNumber(ctx.owner);
	try {
		if (deps.platform === "android") {
			const bytes = await toBytes(first.blob);
			await deps.shareAndroid({
				fileName: first.fileName,
				mimeType: PNG_MIME,
				bytes,
				packages: digits ? WHATSAPP_PACKAGES : [],
				jid: digits ? `${digits}@s.whatsapp.net` : void 0,
				title: "Send Daily Summary"
			});
			await keepExtraPartsAndroid(deps, ctx.images);
			if (!digits) noOwnerToast(deps, ctx);
			deps.notify.info(TOAST_CHOOSE_OWNER);
			return {
				ok: true,
				route: "android-share"
			};
		}
		if (deps.platform === "desktop") {
			let savedAt = "";
			const saveNote = [];
			for (const img of ctx.images) try {
				savedAt = await deps.saveDesktop(await toBytes(img.blob), img.fileName);
			} catch (e) {
				saveNote.push(describe(e));
			}
			try {
				await deps.copyImage(first.blob);
				deps.notify.success(TOAST_COPIED_PASTE, { description: ctx.images.length > 1 ? `Part 1 of ${ctx.images.length} copied; every part is in Downloads.` : savedAt ? "Also saved to Downloads." : void 0 });
			} catch (e) {
				deps.notify.error("Couldn't copy the image", {
					description: savedAt ? `It is saved in Downloads (${first.fileName}); attach it in WhatsApp.` : describe(e),
					action: savedAt && deps.reveal ? {
						label: "Show in folder",
						onClick: () => void deps.reveal(savedAt)
					} : void 0
				});
			}
			if (digits) if (await deps.openUrl(waMeUrl(ctx.owner))) deps.notify.info(TOAST_CHOOSE_OWNER);
			else deps.notify.error("Couldn't open WhatsApp automatically", { description: "Open the owner's chat yourself and paste the image." });
			else noOwnerToast(deps, ctx);
			return {
				ok: true,
				route: "desktop-clipboard"
			};
		}
		if (await deps.webShare(ctx.images)) {
			deps.notify.info(TOAST_CHOOSE_OWNER);
			if (!digits) noOwnerToast(deps, ctx);
			return {
				ok: true,
				route: "web-share"
			};
		}
		ctx.images.forEach((i) => deps.webDownload(i));
		deps.notify.info("Image downloaded", { description: "Attach it in WhatsApp to send." });
		if (!digits) noOwnerToast(deps, ctx);
		return {
			ok: true,
			route: "download"
		};
	} catch (e) {
		return fail(deps, ctx, "Couldn't share the image", e);
	}
}
async function downloadImage(ctx, deps = defaultShareDeps()) {
	if (ctx.images.length === 0) return fail(deps, ctx, "Nothing to save", "No image was made.");
	try {
		if (deps.platform === "android") {
			for (const img of ctx.images) {
				const bytes = await toBytes(img.blob);
				const res = await deps.saveAndroid(bytes, img.fileName, PNG_MIME);
				if (!res.saved) return fail(deps, ctx, "Couldn't save the image", res.error || "The device refused the save.");
				deps.notify.success(`Saved ${img.fileName}`, {
					description: "It is in your Downloads folder.",
					action: {
						label: "Open",
						onClick: () => {
							deps.openAndroidFile(bytes, img.fileName, PNG_MIME).catch(() => deps.notify.error("Couldn't open the image", { description: "Find it in your Downloads folder." }));
						}
					}
				});
			}
			return {
				ok: true,
				route: "download"
			};
		}
		if (deps.platform === "desktop") {
			for (const img of ctx.images) {
				const path = await deps.saveDesktop(await toBytes(img.blob), img.fileName);
				deps.notify.success(`Saved ${img.fileName}`, {
					description: "It is in your Downloads folder.",
					action: {
						label: "Show in folder",
						onClick: () => void deps.reveal(path)
					}
				});
			}
			return {
				ok: true,
				route: "download"
			};
		}
		ctx.images.forEach((i) => deps.webDownload(i));
		deps.notify.success(`Saved ${ctx.images[0].fileName}`);
		return {
			ok: true,
			route: "download"
		};
	} catch (e) {
		return fail(deps, ctx, "Couldn't save the image", e);
	}
}
async function shareImage(ctx, deps = defaultShareDeps()) {
	const first = ctx.images[0];
	if (!first) return fail(deps, ctx, "Nothing to share", "No image was made.");
	try {
		if (deps.platform === "android") {
			await deps.shareAndroid({
				fileName: first.fileName,
				mimeType: PNG_MIME,
				bytes: await toBytes(first.blob),
				packages: [],
				title: "Share Daily Summary"
			});
			await keepExtraPartsAndroid(deps, ctx.images);
			return {
				ok: true,
				route: "android-share"
			};
		}
		if (await deps.webShare(ctx.images)) return {
			ok: true,
			route: "web-share"
		};
		if (deps.platform === "desktop") {
			let path = "";
			for (const img of ctx.images) path = await deps.saveDesktop(await toBytes(img.blob), img.fileName);
			let copied = true;
			try {
				await deps.copyImage(first.blob);
			} catch {
				copied = false;
			}
			deps.notify.success(copied ? "Image saved and copied - paste it into the other app" : `Saved ${first.fileName}`, {
				description: "It is in your Downloads folder.",
				action: {
					label: "Show in folder",
					onClick: () => void deps.reveal(path)
				}
			});
			return {
				ok: true,
				route: "desktop-clipboard"
			};
		}
		ctx.images.forEach((i) => deps.webDownload(i));
		deps.notify.info("Image downloaded", { description: "Attach it in the app you want to share with." });
		return {
			ok: true,
			route: "download"
		};
	} catch (e) {
		return fail(deps, ctx, "Couldn't share the image", e);
	}
}
async function copyTableText(text, notify = sonnerNotify, write = copyTextToClipboard) {
	try {
		await write(text);
		notify.success("Summary text copied", { description: "Paste it into any chat." });
		return true;
	} catch (e) {
		notify.error("Couldn't copy the text", { description: describe(e) });
		return false;
	}
}
/**
* Glue between the app's data and the Daily Summary picture: builds the table
* from the live records, renders the PNG, remembers the old-cash figure, and
* runs one of the four actions. Used by the Settings card and the Dashboard
* tile so both behave identically.
*
* Nothing here can lose data or crash a screen: every failure ends in a toast
* (with "Copy text instead" when the picture itself could not be made).
*/
var todayKey = () => dayKey(/* @__PURE__ */ new Date());
/** "1,170" / "1170" / "" -> whole rupees, or null when empty (use the default). */
var parseOldCash = (text) => {
	const t = text.replace(/[^\d.]/g, "");
	if (!t) return null;
	const n = Number(t);
	return Number.isFinite(n) ? Math.max(0, Math.round(n)) : null;
};
/** Live records the table is built from (all already cached app-wide). */
function useDailyTableSource() {
	const { settings } = useAppSettings();
	const { data: bills = [] } = useBills();
	const { data: bookings = [] } = useTurfBookings();
	const { data: sales = [] } = useSnackSales();
	const { data: expenses = [] } = useExpensesV2();
	const { data: tabEntries = [] } = useTabEntries();
	const { data: payments = [] } = usePayments();
	const source = (0, import_react.useMemo)(() => ({
		bills,
		bookings,
		sales,
		expenses,
		tabEntries,
		payments,
		savedOldCash: settings.dailyOldCash,
		savedCashAfterExpenses: settings.dailyCashAfterExpenses
	}), [
		bills,
		bookings,
		sales,
		expenses,
		tabEntries,
		payments,
		settings.dailyOldCash,
		settings.dailyCashAfterExpenses
	]);
	const ref = (0, import_react.useRef)(source);
	ref.current = source;
	return {
		source,
		build: (0, import_react.useCallback)((date, oldCashOverride) => buildDailyTable({
			...ref.current,
			date,
			oldCashOverride
		}), []),
		settings
	};
}
/** The table for one day, live from the app's records. */
function useDailyTable(date, oldCashOverride) {
	const { source, settings } = useDailyTableSource();
	const day = (0, import_react.useMemo)(() => ({
		...source,
		date,
		oldCashOverride
	}), [
		source,
		date,
		oldCashOverride
	]);
	return {
		table: (0, import_react.useMemo)(() => buildDailyTable(day), [day]),
		day,
		settings
	};
}
/** Renders the PNG(s) for a table, with the logo when the switch is on. */
async function renderSummaryImages(table, settings, now = /* @__PURE__ */ new Date()) {
	let logo = null;
	if (settings.summaryImageLogo) try {
		logo = await loadLogo(readPrintSettings().logo?.dataUrl);
	} catch {
		logo = null;
	}
	return renderDailyTableImages(table, {
		businessName: resolvedBusinessName(),
		logo: logo?.image ?? null,
		logoWidth: logo?.width,
		logoHeight: logo?.height,
		generatedAt: now
	});
}
/**
* `settings` with both figures recorded for `date`, or null when nothing would
* change. Both maps are updated in ONE object so a single save() writes them
* together and two writes can never overwrite each other.
*
* Editing a past day: that date's stored cash-after-expenses is simply
* overwritten the next time the day is sent. Later days never read it while
* the day still has records: their default old cash follows the computed chain
* (daily-table.ts), so an edit to a past day flows forward on its own.
*
* A negative old cash (a shortfall carried forward as a default) is not stored
* as the owner's figure: it is always recomputed.
*/
function withDayRecord(s, date, v) {
	const keepOld = v.oldCash >= 0;
	const oldSame = !keepOld || s.dailyOldCash[date] === v.oldCash;
	const afterSame = s.dailyCashAfterExpenses[date] === v.cashAfterExpenses;
	if (oldSame && afterSame) return null;
	return {
		...s,
		dailyOldCash: keepOld ? {
			...s.dailyOldCash,
			[date]: v.oldCash
		} : s.dailyOldCash,
		dailyCashAfterExpenses: {
			...s.dailyCashAfterExpenses,
			[date]: v.cashAfterExpenses
		}
	};
}
/** Runs one action end to end. Never throws; always ends in a toast. */
async function runSummaryAction(input) {
	const { action, table, settings } = input;
	const deps = input.deps ?? defaultShareDeps();
	const notify = deps.notify;
	const text = () => buildDailyTableText(table, resolvedBusinessName());
	const copyText = async () => {
		await copyTableText(text(), notify);
	};
	if (action === "copy") return copyTableText(text(), notify);
	input.onPhase?.("rendering");
	let images;
	try {
		images = await (input.render ?? renderSummaryImages)(table, settings);
	} catch (e) {
		input.onPhase?.("idle");
		notify.error("Couldn't make the summary image", {
			description: e instanceof Error ? e.message : "Drawing failed.",
			action: {
				label: "Copy text instead",
				onClick: () => void copyText()
			}
		});
		return false;
	}
	try {
		input.rememberDay?.(table.date, {
			oldCash: table.cash.oldCash,
			cashAfterExpenses: table.cash.cashAfterExpenses
		});
	} catch {}
	input.onPhase?.("sharing");
	try {
		const ctx = {
			images,
			owner: settings.whatsappOwner,
			copyText,
			openSettings: () => goToTab("settings")
		};
		return (action === "send" ? await sendToOwner(ctx, deps) : action === "download" ? await downloadImage(ctx, deps) : await shareImage(ctx, deps)).ok;
	} finally {
		input.onPhase?.("idle");
	}
}
/** Hook used by the Settings card and the Dashboard tile. */
function useDailyTableActions() {
	const { settings, save } = useAppSettings();
	const [phase, setPhase] = (0, import_react.useState)("idle");
	const busyRef = (0, import_react.useRef)(false);
	const settingsRef = (0, import_react.useRef)(settings);
	settingsRef.current = settings;
	const rememberDay = (0, import_react.useCallback)((date, record) => {
		const next = withDayRecord(settingsRef.current, date, record);
		if (next) save(next);
	}, [save]);
	return {
		run: (0, import_react.useCallback)(async (action, table) => {
			if (busyRef.current) return false;
			busyRef.current = true;
			try {
				return await runSummaryAction({
					action,
					table,
					settings: settingsRef.current,
					rememberDay,
					onPhase: setPhase
				});
			} catch (e) {
				toast.error("Something went wrong", { description: e instanceof Error ? e.message : void 0 });
				return false;
			} finally {
				busyRef.current = false;
				setPhase("idle");
			}
		}, [rememberDay]),
		phase,
		busy: phase !== "idle",
		settings
	};
}
/** Tailwind classes per step kind; plus / minus are ALSO spelled out in text. */
var ROW = {
	info: "text-muted-foreground text-xs",
	open: "font-semibold",
	less: "",
	subtotal: "mt-1 border-t border-indigo-900/40 pt-1 font-bold",
	plus: "",
	close: "mt-2 rounded-md border-2 border-indigo-900/80 bg-amber-200/80 px-3 py-2 font-bold dark:bg-amber-500/30"
};
/**
* The cash flow as a semantic ordered list: label + signed amount per step, in
* the SAME order and with the SAME strings as the picture and the text. The
* sign is part of the amount ("-340", "+2500") and a screen-reader word
* ("Minus", "Plus", "Equals") is added, so meaning never depends on colour.
* Wraps at 360 px; colours have dark-mode variants.
*/
function CashFlowList({ table }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "Cash flow",
		"data-testid": "cash-flow",
		className: "rounded-lg border bg-card p-3 text-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-xs font-bold tracking-wide text-indigo-900 dark:text-indigo-200",
				children: "CASH FLOW"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-2 space-y-1",
				children: table.cash.steps.map((step) => {
					const negative = isNegativeBalance(step);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						"data-step": step.key,
						className: ROW[step.kind],
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 break-words",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "sr-only",
										children: [STEP_WORD[step.kind], ": "]
									}), step.label]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `shrink-0 font-mono tabular-nums ${step.kind === "close" ? "text-lg" : ""} ${negative ? "text-red-700 dark:text-red-400" : step.kind === "info" ? "" : "text-indigo-900 dark:text-indigo-100"}`,
									"data-negative": negative ? "true" : void 0,
									children: stepAmountText(step)
								})]
							}),
							step.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-normal text-muted-foreground",
								children: step.hint
							}),
							step.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-normal text-muted-foreground",
								children: step.note
							})
						]
					}, step.key);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-[11px] text-muted-foreground",
				children: CASH_LABELS.caption
			})
		]
	});
}
//#endregion
export { useDailyTableActions as _, CollapsibleTrigger as a, TABLE_TITLE as c, headlineFigures as d, parseOldCash as f, useDailyTable as g, totalCells as h, CollapsibleContent as i, countsText as l, todayKey as m, CashFlowList as n, EXPENSE_HEADERS as o, rowCells as p, Collapsible as r, EXPENSE_LABELS as s, COLUMN_HEADERS as t, formatCell as u, useDailyTableSource as v };
