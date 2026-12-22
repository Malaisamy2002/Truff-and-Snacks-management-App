import { B as billRefundableAmount, Ft as effectivePaymentEntries, G as bookingGrossTotal, H as bookingCashCollected, J as bookingRefundOutflow, Jt as isCancelled, M as billCollected, Mr as snackSaleGrossTotal, P as billForfeitedRevenue, R as billRefundCashOut, Rt as expenseCashPart, U as bookingDue, Vn as readAppSettings, W as bookingForfeitedRevenue, Xt as isFinancialSale, Y as bookingRefundableAdvance, Yt as isFinancialBooking, Z as bookingTaxable, Zt as isLive, _n as netTabAmountFor, b as allocateWhole, dr as rupees, en as isTabCashPayment, fr as saleForfeitedRevenue, gr as saleRefundableAmount, hr as saleRefundOutflow, jr as snackSaleCollected, m as TAB_REF_BILL, mr as saleRefundCashOut, p as TAB_PAYMENT_MODE, q as bookingRefundCashOut, z as billRefundOutflow, zr as taxBreakdown } from "./biz-DhCD0ju1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/analytics-DO3DYQ98.js
var PLAIN_DATE = /^\d{4}-\d{2}-\d{2}$/;
var IST_OFFSET_MS = 198e5;
/** The IST (UTC+5:30) calendar instant for a given absolute time — read its
* UTC getters afterwards for a runtime-timezone-independent IST date. */
var toIst = (x) => new Date(x.getTime() + IST_OFFSET_MS);
var monthKey = (d) => {
	if (typeof d === "string" && PLAIN_DATE.test(d)) return d.slice(0, 7);
	const x = toIst(typeof d === "string" ? new Date(d) : d);
	return `${x.getUTCFullYear()}-${String(x.getUTCMonth() + 1).padStart(2, "0")}`;
};
var monthLabel = (key) => (/* @__PURE__ */ new Date(`${key}-01T00:00:00`)).toLocaleDateString("en-IN", {
	month: "short",
	year: "numeric"
});
var dayKey = (d) => {
	if (typeof d === "string" && PLAIN_DATE.test(d)) return d;
	const x = toIst(typeof d === "string" ? new Date(d) : d);
	return `${x.getUTCFullYear()}-${String(x.getUTCMonth() + 1).padStart(2, "0")}-${String(x.getUTCDate()).padStart(2, "0")}`;
};
var prevMonthKey = (key) => {
	const [y = 0, m = 1] = key.split("-").map(Number);
	const d = new Date(Date.UTC(y, m - 2, 1));
	return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
};
var lastMonthKeys = (key, count) => {
	const [y = 0, m = 1] = key.split("-").map(Number);
	const keys = [];
	for (let i = count - 1; i >= 0; i--) {
		const d = new Date(Date.UTC(y, m - 1 - i, 1));
		keys.push(`${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`);
	}
	return keys;
};
/**
* Every "YYYY-MM" month key from `startKey` to `endKey` inclusive, in order.
* Unlike `lastMonthKeys` (a fixed trailing window ending at a given month),
* this spans an arbitrary range — the building block for the Reports "All
* time" / custom-range export (#7), which needs to cover however many years
* of data actually exist rather than a hardcoded 6-month/1-month window.
* Same `Date.UTC` pure-calendar-arithmetic approach as `lastMonthKeys`, so
* it's independent of the runtime's local timezone. If `endKey` is before
* `startKey` (e.g. there's no data at all), returns an empty array rather
* than counting backwards.
*/
var monthsBetween = (startKey, endKey) => {
	const [sy = 0, sm = 1] = startKey.split("-").map(Number);
	const [ey = 0, em = 1] = endKey.split("-").map(Number);
	const totalMonths = (ey - sy) * 12 + (em - sm);
	if (totalMonths < 0) return [];
	const keys = [];
	for (let i = 0; i <= totalMonths; i++) {
		const d = new Date(Date.UTC(sy, sm - 1 + i, 1));
		keys.push(`${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`);
	}
	return keys;
};
/**
* The earliest and latest "YYYY-MM-DD" activity date across every source
* table, read off whichever date field each row uses (`bill_date` is a full
* ISO timestamp; `booking_date`/`sale_date`/`spent_at` are plain dates —
* `dayKey()` normalizes either to a plain IST calendar date the same way
* the rest of this file does). Returns `null` when there's no data at all
* (nothing to export). This is how the "All time" export determines its
* actual range instead of assuming any fixed window.
*/
var dataDateRange = (src) => {
	let earliest = null;
	let latest = null;
	const consider = (iso) => {
		if (!iso) return;
		const key = dayKey(iso);
		if (earliest === null || key < earliest) earliest = key;
		if (latest === null || key > latest) latest = key;
	};
	for (const b of src.bills) consider(b.bill_date);
	for (const b of src.bookings) consider(b.booking_date);
	for (const s of src.sales) consider(s.sale_date);
	for (const e of src.expenses) consider(e.spent_at);
	if (earliest === null || latest === null) return null;
	return {
		earliest,
		latest
	};
};
var num = (v) => Number(v) || 0;
/**
* `PaymentSourceRecord`s for cancelled bookings whose advance was kept
* (see `bookingForfeitedRevenue` in dues.ts) — shared by `periodStats`
* (counts it as revenue/collected) and `paymentSplit` (counts it toward
* the cash/online drawer split). Never overlaps with a Sources' normal
* `bookingSources`/financial-booking list: `isFinancialBooking` excludes
* every `"Cancelled"` booking, so a given booking id can only ever show up
* in one list or the other, never both.
*/
function forfeitedBookingSources(bookings, tabEntries = []) {
	return bookings.filter((b) => bookingForfeitedRevenue(b, tabEntries) > 0).map((b) => ({
		id: b.id,
		collected: bookingForfeitedRevenue(b, tabEntries),
		mode: b.payment_mode ?? null,
		date: b.booking_date
	}));
}
/** Same idea for a cancelled BILL whose received money the owner kept. */
function forfeitedBillSources(bills) {
	return bills.filter((b) => billForfeitedRevenue(b) > 0).map((b) => ({
		id: b.id,
		collected: billForfeitedRevenue(b),
		mode: b.payment_mode ?? null,
		date: b.bill_date
	}));
}
/** ...and for a voided snack sale whose payment the owner kept. */
function forfeitedSaleSources(sales, settings) {
	return sales.filter((s) => saleForfeitedRevenue(s, settings) > 0).map((s) => ({
		id: s.id,
		collected: saleForfeitedRevenue(s, settings),
		mode: s.payment_mode ?? null,
		date: s.sale_date
	}));
}
/** Refundable (not yet paid back) money on cancelled bills / voided sales:
* it physically arrived, so the split and drawer see it like a booking's. */
/** Refundable-or-already-refunded money held by a CANCELLED bill (F-DRAWER). */
var billHeldRefundable = (b) => billRefundableAmount(b) || (isCancelled(b) ? billRefundOutflow(b) : 0);
function refundableBillSources(bills) {
	return bills.filter((b) => isCancelled(b) && billHeldRefundable(b) > 0).map((b) => ({
		id: b.id,
		collected: billHeldRefundable(b),
		mode: b.payment_mode ?? null,
		date: b.bill_date
	}));
}
var saleHeldRefundable = (s, settings) => saleRefundableAmount(s, settings) || (isCancelled(s) ? saleRefundOutflow(s, settings) : 0);
function refundableSaleSources(sales, settings) {
	return sales.filter((s) => saleHeldRefundable(s, settings) > 0).map((s) => ({
		id: s.id,
		collected: saleHeldRefundable(s, settings),
		mode: s.payment_mode ?? null,
		date: s.sale_date
	}));
}
/** K4: refundable advances — money that physically arrived and is owed back.
* Payment sources for paymentSplit (received_at basis), so the Cash/Online
* split and drawer see the cash on the day it arrived. The liability KPI
* (refundableAdvance) stays booking_date-based and drops once refunded. */
/**
* Money that physically arrived on a cancelled booking and is still owed back
* OR was already paid back. A refunded receipt must stay in the Cash/UPI split
* on the day it arrived; the refund is a separate outflow on its own day
* (cashRefundOutflowOn). Dropping it from the split as well made a same-day
* refund deduct twice (F-DRAWER).
*/
var receivedThenCancelled = (b, entries) => bookingRefundableAdvance(b, entries) || bookingRefundOutflow(b, entries);
function refundableBookingSources(bookings, entries) {
	return bookings.filter((b) => receivedThenCancelled(b, entries) > 0).map((b) => ({
		id: b.id,
		collected: receivedThenCancelled(b, entries),
		mode: b.payment_mode ?? null,
		date: b.booking_date
	}));
}
/**
* Sum of `bookingRefundableAdvance` (dues.ts) for cancelled bookings the
* operator marked refundable, matched by `booking_date` — unlike
* `forfeitedRevenue` below this is NEVER folded into revenue/collected: it
* is money the business still owes back to the customer, not income, so it
* gets its own separate addend (`PeriodStats.refundableAdvance`) computed
* by this SEPARATE code path rather than reusing `forfeitedBookingSources`
* with a flipped condition — keeping the two sums in visibly distinct
* functions makes it much harder for a future edit to accidentally merge a
* liability into a revenue figure.
*/
function refundableAdvanceTotal(bookings, matches, tabEntries = []) {
	return bookings.filter((b) => matches(b.booking_date)).reduce((n, b) => n + bookingRefundableAdvance(b, tabEntries), 0);
}
var collectionCache = /* @__PURE__ */ new WeakMap();
function collectionEntriesFor(src, appSettings) {
	let bySettings = collectionCache.get(src);
	if (!bySettings) {
		bySettings = /* @__PURE__ */ new WeakMap();
		collectionCache.set(src, bySettings);
	}
	const cached = bySettings.get(appSettings);
	if (cached) return cached;
	const entries = src.tabEntries ?? [];
	const input = {
		bill: [
			...src.bills.filter((b) => isLive(b)).map((b) => ({
				id: b.id,
				collected: billCollected(b, appSettings),
				mode: b.payment_mode ?? null,
				date: b.bill_date
			})),
			...forfeitedBillSources(src.bills),
			...refundableBillSources(src.bills)
		],
		turf_booking: [
			...src.bookings.filter((b) => isFinancialBooking(b)).map((b) => ({
				id: b.id,
				collected: bookingCashCollected(b, entries),
				mode: b.payment_mode ?? null,
				date: b.booking_date
			})),
			...forfeitedBookingSources(src.bookings, entries),
			...refundableBookingSources(src.bookings, entries)
		],
		snack_sale: [
			...src.sales.filter((s) => isFinancialSale(s)).map((s) => ({
				id: s.id,
				collected: snackSaleCollected(s, appSettings),
				mode: s.payment_mode ?? null,
				date: s.sale_date
			})),
			...forfeitedSaleSources(src.sales, appSettings),
			...refundableSaleSources(src.sales, appSettings)
		]
	};
	const result = effectivePaymentEntries(input, src.payments ?? []);
	bySettings.set(appSettings, result);
	return result;
}
/** Aggregate every business line for one period (matched by a key function). */
function periodStats(src, matches, appSettings = readAppSettings()) {
	const bills = src.bills.filter((b) => matches(b.bill_date));
	const bookings = src.bookings.filter((b) => matches(b.booking_date) && isFinancialBooking(b));
	const entries = src.tabEntries ?? [];
	const forfeitedRevenue = effectivePaymentEntries({
		turf_booking: forfeitedBookingSources(src.bookings, entries),
		bill: forfeitedBillSources(src.bills),
		snack_sale: forfeitedSaleSources(src.sales, appSettings)
	}, src.payments ?? []).filter((e) => matches(e.received_at)).reduce((n, e) => n + e.amount, 0);
	const refundableAdvance = refundableAdvanceTotal(src.bookings, matches, entries) + src.bills.filter((b) => matches(b.bill_date)).reduce((n, b) => n + billRefundableAmount(b), 0) + src.sales.filter((s) => matches(s.sale_date)).reduce((n, s) => n + saleRefundableAmount(s, appSettings), 0);
	const sales = src.sales.filter((s) => matches(s.sale_date) && isFinancialSale(s));
	const receivedEntries = collectionEntriesFor(src, appSettings).filter((e) => matches(e.received_at));
	const eventCollected = receivedEntries.reduce((n, e) => n + e.amount, 0);
	const billsCollected = receivedEntries.filter((e) => e.parent_type === "bill").reduce((n, e) => n + e.amount, 0);
	const expenses = src.expenses.filter((e) => matches(e.spent_at));
	let billsRevenue = 0;
	let billsTax = 0;
	let billsDues = 0;
	for (const b of bills) {
		if (isCancelled(b)) continue;
		const net = rupees(b.total);
		const taxAmount = typeof b.tax_amount === "number" ? rupees(b.tax_amount) : taxBreakdown(net, appSettings).taxAmount;
		const gross = net + taxAmount;
		const onTabBill = (b.payment_mode ?? "") === TAB_PAYMENT_MODE;
		const paid = onTabBill ? Math.max(0, rupees(b.amount_paid)) : b.status === "paid" ? gross : rupees(b.amount_paid);
		const onTab = onTabBill ? gross - paid : netTabAmountFor(entries, TAB_REF_BILL, b.id);
		billsRevenue += net;
		billsTax += taxAmount;
		billsDues += Math.max(0, gross - paid - onTab);
	}
	const turfRevenue = bookings.reduce((n, b) => n + rupees(b.total_amount), 0);
	const snacksRevenue = sales.reduce((n, s) => n + rupees(s.total), 0);
	const bookingsTax = bookings.reduce((n, b) => n + Math.max(0, bookingGrossTotal(b, appSettings) - rupees(b.total_amount)), 0);
	const snacksTax = sales.reduce((n, s) => n + Math.max(0, snackSaleGrossTotal(s, appSettings) - rupees(s.total)), 0);
	const tabCollected = entries.filter((e) => isTabCashPayment(e) && matches(e.entry_date)).reduce((n, e) => n + rupees(e.amount), 0);
	const collected = eventCollected + tabCollected;
	const spend = expenses.reduce((n, e) => n + rupees(e.amount), 0);
	const dues = billsDues + bookings.reduce((n, b) => n + bookingDue(b, entries, appSettings), 0);
	const netRevenue = billsRevenue + turfRevenue + snacksRevenue + forfeitedRevenue;
	const tax = billsTax + bookingsTax + snacksTax;
	const revenue = netRevenue + tax;
	return {
		billsRevenue,
		billsCollected,
		billsDues,
		turfRevenue,
		forfeitedRevenue,
		refundableAdvance,
		snacksRevenue,
		tax,
		revenue,
		netRevenue,
		collected,
		tabCollected,
		expenses: spend,
		profit: netRevenue - spend,
		dues,
		snackProfit: sales.reduce((n, s) => n + rupees(s.profit), 0)
	};
}
/**
* Compute many periodStats buckets without repeatedly scanning the full
* dataset. Rows are partitioned once by their own date; parents referenced by
* a payment are also included in that payment's received-at bucket so the
* effective-payment rules remain byte-for-byte compatible with periodStats.
* Tab entries are narrowed to either the bucket date or a source ref used by
* a row in that bucket. The existing periodStats remains the canonical math
* implementation; this helper only changes the amount of data each call sees.
*/
function periodStatsByKey(src, keys, keyOf, appSettings = readAppSettings()) {
	const wanted = new Set(keys);
	const out = /* @__PURE__ */ new Map();
	if (keys.length === 0) return out;
	const billById = new Map(src.bills.map((r) => [r.id, r]));
	const bookingById = new Map(src.bookings.map((r) => [r.id, r]));
	const saleById = new Map(src.sales.map((r) => [r.id, r]));
	const paymentsByParent = /* @__PURE__ */ new Map();
	for (const p of src.payments ?? []) {
		const xs = paymentsByParent.get(`${p.parent_type}:${p.parent_id}`);
		if (xs) xs.push(p);
		else paymentsByParent.set(`${p.parent_type}:${p.parent_id}`, [p]);
	}
	const tabByDate = /* @__PURE__ */ new Map();
	const tabByRef = /* @__PURE__ */ new Map();
	for (const e of src.tabEntries ?? []) {
		const dateKey = keyOf(e.entry_date);
		const byDate = tabByDate.get(dateKey);
		if (byDate) byDate.push(e);
		else tabByDate.set(dateKey, [e]);
		if (e.ref_id) {
			const byRef = tabByRef.get(e.ref_id);
			if (byRef) byRef.push(e);
			else tabByRef.set(e.ref_id, [e]);
		}
	}
	const paymentIds = /* @__PURE__ */ new Map();
	const bucket = (key) => {
		let b = paymentIds.get(key);
		if (!b) {
			b = {
				bill: /* @__PURE__ */ new Set(),
				booking: /* @__PURE__ */ new Set(),
				sale: /* @__PURE__ */ new Set()
			};
			paymentIds.set(key, b);
		}
		return b;
	};
	for (const p of src.payments ?? []) {
		const key = keyOf(p.received_at);
		if (!wanted.has(key)) continue;
		const b = bucket(key);
		if (p.parent_type === "bill") b.bill.add(p.parent_id);
		else if (p.parent_type === "turf_booking") b.booking.add(p.parent_id);
		else if (p.parent_type === "snack_sale") b.sale.add(p.parent_id);
	}
	const own = /* @__PURE__ */ new Map();
	const ensure = (key) => {
		let b = own.get(key);
		if (!b) {
			b = {
				bills: [],
				bookings: [],
				sales: [],
				expenses: []
			};
			own.set(key, b);
		}
		return b;
	};
	for (const r of src.bills) {
		const k = keyOf(r.bill_date);
		if (wanted.has(k)) ensure(k).bills.push(r);
	}
	for (const r of src.bookings) {
		const k = keyOf(r.booking_date);
		if (wanted.has(k)) ensure(k).bookings.push(r);
	}
	for (const r of src.sales) {
		const k = keyOf(r.sale_date);
		if (wanted.has(k)) ensure(k).sales.push(r);
	}
	for (const r of src.expenses) {
		const k = keyOf(r.spent_at);
		if (wanted.has(k)) ensure(k).expenses.push(r);
	}
	for (const key of keys) {
		const b = own.get(key) ?? {
			bills: [],
			bookings: [],
			sales: [],
			expenses: []
		};
		const refs = paymentIds.get(key);
		const bills = [...b.bills];
		const bookings = [...b.bookings];
		const sales = [...b.sales];
		if (refs) {
			for (const id of refs.bill) {
				const r = billById.get(id);
				if (r && !bills.includes(r)) bills.push(r);
			}
			for (const id of refs.booking) {
				const r = bookingById.get(id);
				if (r && !bookings.includes(r)) bookings.push(r);
			}
			for (const id of refs.sale) {
				const r = saleById.get(id);
				if (r && !sales.includes(r)) sales.push(r);
			}
		}
		const refIds = /* @__PURE__ */ new Set();
		for (const r of bills) refIds.add(r.id);
		for (const r of bookings) refIds.add(r.id);
		for (const r of sales) refIds.add(r.id);
		const tabSet = /* @__PURE__ */ new Set();
		for (const e of tabByDate.get(key) ?? []) tabSet.add(e);
		for (const ref of refIds) for (const e of tabByRef.get(ref) ?? []) tabSet.add(e);
		const tabEntries = [...tabSet];
		const payments = [];
		for (const ref of refIds) for (const type of [
			"bill",
			"turf_booking",
			"snack_sale"
		]) for (const payment of paymentsByParent.get(`${type}:${ref}`) ?? []) payments.push(payment);
		out.set(key, periodStats({
			bills,
			bookings,
			sales,
			expenses: b.expenses,
			tabEntries,
			payments
		}, (iso) => keyOf(iso) === key, appSettings));
	}
	return out;
}
var statsForMonth = (src, key, appSettings) => periodStats(src, (iso) => monthKey(iso) === key, appSettings);
var statsForDay = (src, key) => periodStats(src, (iso) => dayKey(iso) === key);
/** K4 drawer correction: cash refunds paid back to customers on a given IST
* day. A refund recorded without a mode counts as Cash. */
function cashRefundOutflowOn(bookings, entries, day, bills = [], sales = [], appSettings) {
	const onDay = (iso) => Boolean(iso) && dayKey(iso) === day;
	return bookings.filter((b) => onDay(b.refunded_at)).reduce((n, b) => n + bookingRefundCashOut(b, entries), 0) + bills.filter((b) => isCancelled(b) && onDay(b.refunded_at)).reduce((n, b) => n + billRefundCashOut(b), 0) + sales.filter((s) => onDay(s.refunded_at)).reduce((n, s) => n + saleRefundCashOut(s, appSettings), 0);
}
/** Percent change vs a previous value; null when there is no comparable base. */
function pctChange(current, previous) {
	if (!previous) return current ? null : 0;
	return (current - previous) / Math.abs(previous) * 100;
}
var PAY_MODE_ORDER = [
	"Cash",
	"UPI",
	"Card",
	"Pending",
	"Other"
];
var normalizeMode = (mode) => {
	const m = (mode ?? "").trim().toLowerCase();
	if (m === "cash") return "Cash";
	if (m === "upi") return "UPI";
	if (m === "card") return "Card";
	if (m === "pending" || m === "") return "Pending";
	return "Other";
};
/**
* Money actually received in the period, split by how it was paid.
*
* Keyed off `received_at` — the day the money actually arrived — via
* `effectivePaymentEntries` (lib/payments.ts), NOT the bill/booking/sale's
* own date: a due collected today on a bill dated last week belongs in
* today's split, not last week's. A parent with no real payment rows yet
* (nothing has been collected through the new split-payment flow) falls
* back to one implied entry dated on the parent's own day, so legacy data
* — and any Sources caller that doesn't pass `payments` — reproduces
* exactly what this returned before `received_at`-based dating existed.
*/
function paymentSplit(src, matches, appSettings = readAppSettings()) {
	const totals = /* @__PURE__ */ new Map();
	const add = (mode, amount) => {
		if (amount <= 0) return;
		if ((mode ?? "") === "On tab") return;
		const key = normalizeMode(mode);
		totals.set(key, (totals.get(key) ?? 0) + amount);
	};
	const entries = collectionEntriesFor(src, appSettings);
	for (const e of entries) if (matches(e.received_at)) add(e.mode, e.amount);
	for (const e of (src.tabEntries ?? []).filter((x) => isTabCashPayment(x) && matches(x.entry_date))) add(e.payment_mode ?? "Cash", rupees(e.amount));
	return PAY_MODE_ORDER.filter((m) => (totals.get(m) ?? 0) > 0).map((m) => ({
		name: m,
		value: totals.get(m) ?? 0
	}));
}
/** Expense totals by category for a period. */
function expenseByCategory(src, matches) {
	const map = /* @__PURE__ */ new Map();
	for (const e of src.expenses.filter((x) => matches(x.spent_at))) {
		const key = e.category || "Other";
		map.set(key, (map.get(key) ?? 0) + rupees(e.amount));
	}
	return [...map.entries()].map(([name, value]) => ({
		name,
		value
	})).sort((a, b) => b.value - a.value);
}
/** Month-by-month profit & loss rows, oldest first. */
function profitAndLoss(src, keys, precomputed) {
	const stats = precomputed ?? periodStatsByKey(src, keys, monthKey);
	return keys.map((k) => {
		const s = stats.get(k);
		return {
			key: k,
			month: monthLabel(k),
			Revenue: s.revenue,
			NetRevenue: s.netRevenue,
			Tax: s.tax,
			Expenses: s.expenses,
			Profit: s.profit,
			Turf: s.turfRevenue,
			Snacks: s.snacksRevenue,
			Bills: s.billsRevenue,
			Collected: s.collected,
			Dues: s.dues
		};
	});
}
/**
* GST-ready tax rows, oldest first: taxable value (net revenue across
* Bills, turf bookings and snack sales — pre-tax), each rate slab broken
* out (CGST/SGST for GST, one line per custom tax) and the total tax
* collected that month, for GST filing.
*
* Every figure is the tax ACTUALLY CHARGED: `totalTax` is the sum of each
* record's own frozen tax (bills, taxed bookings, taxed snack sales — see
* periodStats) and `lines` sums each record's frozen `tax_lines` by label
* across bills, bookings and sales alike. Nothing here re-applies today's
* rate backwards. Legacy rows saved before tax snapshots existed (no
* `tax_lines`) are the one exception: their tax is recomputed from the
* supplied settings, exactly as their receipt reprint does.
*/
function taxReport(src, keys, appSettings = readAppSettings()) {
	const stats = periodStatsByKey(src, keys, monthKey, appSettings);
	const wanted = new Set(keys);
	const labels = /* @__PURE__ */ new Map();
	const add = (key, taxable, rec) => {
		if (!wanted.has(key)) return;
		let byLabel = labels.get(key);
		if (!byLabel) {
			byLabel = /* @__PURE__ */ new Map();
			labels.set(key, byLabel);
		}
		const lines = rec.tax_lines ? rec.tax_lines : typeof rec.tax_amount === "number" ? [] : taxBreakdown(rupees(taxable), appSettings).lines;
		for (const l of lines) byLabel.set(l.label, (byLabel.get(l.label) ?? 0) + rupees(l.value));
	};
	for (const b of src.bills) if (isLive(b)) add(monthKey(b.bill_date), b.total, b);
	for (const b of src.bookings) if (isFinancialBooking(b)) add(monthKey(b.booking_date), bookingTaxable(b), b);
	for (const x of src.sales) if (isFinancialSale(x)) add(monthKey(x.sale_date), x.total, x);
	return keys.map((k) => {
		const s = stats.get(k);
		const lines = [...(labels.get(k) ?? /* @__PURE__ */ new Map()).entries()].map(([label, value]) => ({
			label,
			value
		}));
		return {
			key: k,
			month: monthLabel(k),
			taxableValue: s.netRevenue,
			lines,
			totalTax: s.tax,
			grossValue: s.netRevenue + s.tax
		};
	});
}
var AGE_BUCKET_META = {
	overdue: "30+ days overdue",
	month: "This month",
	week: "This week",
	today: "Today"
};
/** Overdue-first order so the oldest money owed surfaces at the top. */
var AGE_BUCKET_ORDER = [
	"overdue",
	"month",
	"week",
	"today"
];
function ageBucket(dateIso, now = Date.now()) {
	const ageDays = PLAIN_DATE.test(dateIso) ? Math.floor((Date.UTC(toIst(new Date(now)).getUTCFullYear(), toIst(new Date(now)).getUTCMonth(), toIst(new Date(now)).getUTCDate()) - Date.UTC(Number(dateIso.slice(0, 4)), Number(dateIso.slice(5, 7)) - 1, Number(dateIso.slice(8, 10)))) / 864e5) : Math.floor((now - new Date(dateIso).getTime()) / 864e5);
	if (ageDays >= 30) return "overdue";
	if (ageDays >= 7) return "month";
	if (ageDays >= 1) return "week";
	return "today";
}
/**
* Every outstanding turf due (across all loaded bookings, not just the
* selected report month — dues don't reset month to month) grouped by how
* overdue it is, overdue-first. Shares `isFinancialBooking` with the rest of
* this file so a cancelled or merged booking never shows up as owed here
* either.
*/
function duesAgeing(bookings, now = Date.now(), tabEntries = []) {
	const totals = /* @__PURE__ */ new Map();
	for (const b of bookings) {
		if (!isFinancialBooking(b)) continue;
		const due = bookingDue(b, tabEntries);
		if (due <= 0) continue;
		const bucket = ageBucket(b.booking_date, now);
		const prev = totals.get(bucket) ?? {
			count: 0,
			amount: 0
		};
		prev.count += 1;
		prev.amount += due;
		totals.set(bucket, prev);
	}
	return AGE_BUCKET_ORDER.map((bucket) => ({
		bucket,
		label: AGE_BUCKET_META[bucket],
		count: totals.get(bucket)?.count ?? 0,
		amount: Math.round(totals.get(bucket)?.amount ?? 0)
	}));
}
var WEEKDAY_LABELS = [
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat",
	"Sun"
];
/** Monday-first weekday index for a plain "YYYY-MM-DD" date. */
var weekdayIndex = (dateStr) => ((/* @__PURE__ */ new Date(`${dateStr}T00:00:00`)).getDay() + 6) % 7;
/** "18:30" / "6:30 PM" → minutes past midnight; null when unparseable. */
function clockMinutes(value) {
	const raw = (value ?? "").trim();
	if (!raw) return null;
	const m = raw.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
	if (!m) return null;
	let h = Number(m[1]);
	const mins = Number(m[2] ?? 0);
	const ap = m[3]?.toLowerCase();
	if (ap === "pm" && h < 12) h += 12;
	if (ap === "am" && h === 12) h = 0;
	if (!Number.isFinite(h) || h > 24 || mins > 59) return null;
	return h * 60 + mins;
}
/**
* Turf usage detail for one period: how full each weekday and each hour of
* the day ran, what an average slot was worth, and how much was lost to
* cancelled or still-unpaid slots. Shares the same `matches(iso)` convention
* as `periodStats`, so the Reports screen and the exports read one number.
*/
function turfOccupancy(bookings, matches, tabEntries = []) {
	const period = bookings.filter((b) => matches(b.booking_date));
	const financial = period.filter((b) => isFinancialBooking(b));
	const weekdayAgg = WEEKDAY_LABELS.map(() => ({
		bookings: 0,
		hours: 0,
		revenue: 0
	}));
	const hourAgg = Array.from({ length: 24 }, () => ({
		bookings: 0,
		hours: 0,
		revenue: 0
	}));
	let bookedHours = 0;
	let revenue = 0;
	for (const b of financial) {
		const amount = num(b.total_amount);
		const start = clockMinutes(b.start_time);
		let end = clockMinutes(b.end_time);
		if (start !== null && end !== null && end <= start) end += 1440;
		const spanHours = start !== null && end !== null ? (end - start) / 60 : Math.max(0, num(b.hours));
		const hours = spanHours > 0 ? spanHours : Math.max(0, num(b.hours));
		revenue += amount;
		bookedHours += hours;
		const wd = weekdayAgg[weekdayIndex(b.booking_date)];
		if (wd) {
			wd.bookings += 1;
			wd.hours += hours;
			wd.revenue += amount;
		}
		if (start !== null && end !== null && end > start) for (let m = start; m < end; m += 60) {
			const slice = Math.min(60, end - m) / 60;
			const cell = hourAgg[Math.floor(m / 60) % 24];
			if (!cell) continue;
			cell.hours += slice;
			cell.revenue += hours > 0 ? amount * slice / hours : 0;
			if (m === start) cell.bookings += 1;
		}
	}
	const row = (key, label, agg, revenueOverride) => ({
		key,
		label,
		bookings: agg.bookings,
		hours: Math.round(agg.hours * 100) / 100,
		revenue: revenueOverride ?? Math.round(agg.revenue),
		sharePct: bookedHours > 0 ? agg.hours / bookedHours * 100 : 0
	});
	const byWeekday = WEEKDAY_LABELS.map((label, i) => row(`wd-${i}`, label, weekdayAgg[i]));
	const hourRevenue = allocateWhole(hourAgg.map((a) => a.revenue));
	const byHour = hourAgg.map((agg, h) => row(`hr-${h}`, `${String(h).padStart(2, "0")}:00`, agg, hourRevenue[h]));
	const cancelledRows = period.filter((b) => isCancelled(b));
	const unpaidRows = financial.filter((b) => bookingDue(b, tabEntries) > 0);
	const pick = (rows) => {
		const best = rows.reduce((a, b) => a === null || b.hours > a.hours ? b : a, null);
		return best && best.hours > 0 ? best : null;
	};
	return {
		byWeekday,
		byHour,
		bookingCount: financial.length,
		bookedHours: Math.round(bookedHours * 100) / 100,
		revenue: Math.round(revenue),
		avgSlotValue: financial.length > 0 ? Math.round(revenue / financial.length) : 0,
		avgSlotHours: financial.length > 0 ? Math.round(bookedHours / financial.length * 100) / 100 : 0,
		cancelled: {
			count: cancelledRows.length,
			amount: Math.round(cancelledRows.reduce((n, b) => n + num(b.total_amount), 0))
		},
		unpaid: {
			count: unpaidRows.length,
			amount: Math.round(unpaidRows.reduce((n, b) => n + bookingDue(b, tabEntries), 0))
		},
		busiestWeekday: pick(byWeekday),
		busiestHour: pick(byHour)
	};
}
/** Best sellers, best earners and slow movers for one period. */
function itemPerformance(sales, matches, limit = 5) {
	const map = /* @__PURE__ */ new Map();
	for (const s of sales) {
		if (!matches(s.sale_date) || !isFinancialSale(s)) continue;
		for (const it of s.items ?? []) {
			const name = (it.item_name || "Item").trim();
			const prev = map.get(name) ?? {
				name,
				qty: 0,
				revenue: 0,
				profit: 0,
				marginPct: 0
			};
			const qty = num(it.qty);
			const amount = num(it.amount);
			prev.qty += qty;
			prev.revenue += amount;
			prev.profit += amount - qty * num(it.cost_price);
			map.set(name, prev);
		}
	}
	const rows = [...map.values()].map((r) => ({
		...r,
		revenue: Math.round(r.revenue),
		profit: Math.round(r.profit),
		marginPct: r.revenue > 0 ? r.profit / r.revenue * 100 : 0
	}));
	const byRevenue = [...rows].sort((a, b) => b.revenue - a.revenue);
	return {
		rows: byRevenue,
		topByRevenue: byRevenue.slice(0, limit),
		topByProfit: [...rows].sort((a, b) => b.profit - a.profit).slice(0, limit),
		slowMovers: [...rows].sort((a, b) => a.revenue - b.revenue).slice(0, limit)
	};
}
/** The figure "who still owes" ranks by: total owed when known, else turf dues. */
var owedBy = (c) => c.outstandingTotal ?? c.outstandingTurfDues;
/** Who spends most, who comes most often, and who still owes. */
function customerRanking(stats, limit = 5) {
	const active = stats.filter((c) => c.totalSpend > 0 || c.bookingsCount > 0);
	return {
		topSpenders: [...active].sort((a, b) => b.totalSpend - a.totalSpend).slice(0, limit),
		mostFrequent: [...active].sort((a, b) => b.bookingsCount - a.bookingsCount).slice(0, limit),
		owing: stats.filter((c) => owedBy(c) > 0).sort((a, b) => owedBy(b) - owedBy(a)).slice(0, limit)
	};
}
/**
* What should be sitting in the cash drawer for one IST day - the ONE formula
* the Dashboard and the tests share: cash collected that day, minus cash
* expenses, minus cash refunds paid back (turf bookings, invoices and snack
* sales all share the refund model).
*/
function drawerCashOn(src, day, appSettings) {
	const cashCollected = paymentSplit(src, (iso) => dayKey(iso) === day, appSettings).find((p) => p.name === "Cash")?.value ?? 0;
	const cashExpenses = src.expenses.filter((e) => dayKey(e.spent_at) === day).reduce((n, e) => n + expenseCashPart(e), 0);
	const cashRefunds = cashRefundOutflowOn(src.bookings, src.tabEntries ?? [], day, src.bills, src.sales, appSettings);
	return {
		cashCollected,
		cashExpenses,
		cashRefunds,
		expected: cashCollected - cashExpenses - cashRefunds
	};
}
//#endregion
export { statsForMonth as C, statsForDay as S, turfOccupancy as T, pctChange as _, dataDateRange as a, prevMonthKey as b, duesAgeing as c, lastMonthKeys as d, monthKey as f, paymentSplit as g, owedBy as h, customerRanking as i, expenseByCategory as l, monthsBetween as m, ageBucket as n, dayKey as o, monthLabel as p, clockMinutes as r, drawerCashOn as s, AGE_BUCKET_META as t, itemPerformance as u, periodStats as v, taxReport as w, profitAndLoss as x, periodStatsByKey as y };
