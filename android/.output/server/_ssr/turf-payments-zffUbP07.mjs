import { H as bookingCashCollected, Ht as formatDMY, Qt as isOnlinePaymentMode, U as bookingDue, W as bookingForfeitedRevenue, Y as bookingRefundableAdvance, Yt as isFinancialBooking, bn as normalizeReceivedPaymentMode, ct as courtColumns, dr as rupees, un as money } from "./biz-PA5RPPvM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/turf-payments-zffUbP07.js
/**
* Display / export helpers for a turf booking's payment history: how much was
* the ADVANCE (first collection), how much was the REMAINING collected later,
* and how each part was paid (Cash / UPI / Card, split or not).
*
* DISPLAY AND EXPORT ONLY — nothing here writes data or feeds a calculation.
* Every number is derived from the payment rows plus bookingCashCollected /
* bookingDue (dues.ts), so the screen and the Excel can never disagree with
* the rest of the app.
*/
/** Rows written in one collection are stamped within milliseconds of each
* other (see sequentialTimestamps in localdb.ts); the same window is used by
* receiptAdvanceAmount in payments.ts. */
var BATCH_MS = 1e3;
/** "Turf only" when no snacks were sold with the booking, "Merged into bill"
* once its money lives on a bill (snacks are shown there). Display only. */
function turfBookingKind(b) {
	if (b.merged_into_bill_id) return "Merged into bill";
	return Number(b.snacks_total ?? 0) > 0 || (b.snacks ?? []).length > 0 ? "Turf + snacks" : "Turf only";
}
/** Groups payment rows by turf booking id (rows of other parents ignored). */
function groupBookingPayments(payments) {
	const map = /* @__PURE__ */ new Map();
	for (const p of payments) {
		if (p.parent_type !== "turf_booking") continue;
		const list = map.get(p.parent_id);
		if (list) list.push(p);
		else map.set(p.parent_id, [p]);
	}
	return map;
}
function modeSummary(rows) {
	const byMode = /* @__PURE__ */ new Map();
	for (const r of rows) {
		if (!(r.amount > 0)) continue;
		byMode.set(r.mode, (byMode.get(r.mode) ?? 0) + r.amount);
	}
	return byMode;
}
function splitLabelFor(rows) {
	const byMode = modeSummary(rows);
	if (byMode.size === 0) return "Unpaid";
	let cash = 0;
	let online = 0;
	for (const [mode, amt] of byMode) if (isOnlinePaymentMode(mode)) online += amt;
	else cash += amt;
	if (cash > 0 && online > 0) return "Split (Cash + Online)";
	if (cash > 0) return "Cash only";
	const modes = [...byMode.keys()];
	if (modes.length === 1 && modes[0] === "UPI") return "UPI only";
	if (modes.length === 1 && modes[0] === "Card") return "Card only";
	return "Online only";
}
/**
* Splits one booking's money into advance (first collection) and remaining
* (every later collection).
*
* `rows` are the booking's real payment rows. A booking with none yet (old
* data) gets one implied row from its own collected amount, exactly like
* effectivePaymentEntries in payments.ts. When the rows disagree with the
* real cash collected (a balance moved to the customer's tab inflates
* advance_paid), the newest rows give back the excess and a shortfall is
* counted as part of the advance, again mirroring effectivePaymentEntries.
*/
function bookingPaymentBreakdown(b, rows, tabEntries = [], includeMerged = false) {
	const financial = isFinancialBooking(b);
	const collected = financial ? bookingCashCollected(b, tabEntries) : b.merged_into_bill_id ? includeMerged ? rupees(bookingCashCollected(b, tabEntries)) : 0 : rupees(bookingForfeitedRevenue(b, tabEntries) + bookingRefundableAdvance(b, tabEntries));
	const due = financial ? bookingDue(b, tabEntries) : 0;
	const real = rows.filter((r) => Number(r.amount) > 0).slice().sort((a, c) => a.created_at.localeCompare(c.created_at)).map((r) => ({
		amount: Number(r.amount),
		mode: normalizeReceivedPaymentMode(r.mode),
		receivedAt: r.received_at,
		at: r.created_at
	}));
	let list = real;
	if (collected > 0) {
		const rowsTotal = real.reduce((s, r) => s + r.amount, 0);
		const diff = rupees(collected - rowsTotal);
		if (real.length === 0) list = [{
			amount: collected,
			mode: normalizeReceivedPaymentMode(b.payment_mode),
			receivedAt: b.booking_date,
			at: b.booking_date
		}];
		else if (diff < 0) {
			let excess = -diff;
			list = real.map((r) => ({ ...r }));
			for (let i = list.length - 1; i >= 0 && excess > 0; i--) {
				const row = list[i];
				const cut = Math.min(row.amount, excess);
				row.amount -= cut;
				excess -= cut;
			}
			list = list.filter((r) => r.amount > 0);
		} else if (diff > 0) list = [{
			amount: diff,
			mode: normalizeReceivedPaymentMode(b.payment_mode),
			receivedAt: b.booking_date,
			at: real[0].at
		}, ...real];
	} else list = [];
	const batches = [];
	for (const r of list) {
		const last = batches[batches.length - 1];
		const t0 = last ? Date.parse(last[0].at) : NaN;
		const t = Date.parse(r.at);
		if (last && Number.isFinite(t0) && Number.isFinite(t) && t - t0 <= BATCH_MS) last.push(r);
		else batches.push([r]);
	}
	const lines = [];
	const paidInOne = financial && batches.length === 1 && due <= 0;
	batches.forEach((batch, i) => {
		const split = new Set(batch.map((r) => r.mode)).size > 1;
		for (const r of batch) lines.push({
			amount: r.amount,
			mode: r.mode,
			receivedAt: r.receivedAt,
			stage: i === 0 ? paidInOne ? "Full payment" : "Advance" : "Remaining",
			split
		});
	});
	const advanceLines = lines.filter((l) => l.stage !== "Remaining");
	const remainingLines = lines.filter((l) => l.stage === "Remaining");
	const sum = (xs) => rupees(xs.reduce((s, x) => s + x.amount, 0));
	const advance = sum(advanceLines);
	const remaining = sum(remainingLines);
	const cashOf = (xs) => sum(xs.filter((l) => !isOnlinePaymentMode(l.mode)));
	const onlineOf = (xs) => sum(xs.filter((l) => isOnlinePaymentMode(l.mode)));
	const stageSplit = (xs) => [...modeSummary(xs)].map(([mode, amt]) => `${mode} ${money(amt)}`).join(" + ");
	const remainingLastDate = remainingLines.reduce((latest, l) => l.receivedAt > latest ? l.receivedAt : latest, "");
	let status = "n/a";
	if (financial) {
		if (remaining > 0 && due <= 0) status = "Remaining paid";
		else if (remaining > 0) status = "Part paid";
		else if (advance > 0 && due > 0) status = "Not paid";
	}
	const byMode = modeSummary(lines);
	const splitDetail = [...byMode].map(([mode, amt]) => `${mode} ${money(amt)}`).join(" + ");
	let note = "";
	if (remaining > 0) {
		const rem = modeSummary(remainingLines);
		const remDetail = rem.size > 1 ? ` (${[...rem].map(([m, a]) => `${m} ${money(a)}`).join(" + ")})` : rem.size === 1 ? ` (${[...rem.keys()][0]})` : "";
		const onDate = remainingLastDate ? ` on ${formatDMY(remainingLastDate)}` : "";
		note = due <= 0 ? `Advance ${money(advance)} · Remaining paid ${money(remaining)}${remDetail}${onDate}` : `Advance ${money(advance)} · Remaining paid so far ${money(remaining)}${remDetail} · Still due ${money(due)}`;
	}
	return {
		lines,
		advance,
		remaining,
		remainingCash: cashOf(remainingLines),
		remainingOnline: onlineOf(remainingLines),
		remainingLastDate,
		totalCash: cashOf(lines),
		totalOnline: onlineOf(lines),
		due,
		status,
		splitLabel: splitLabelFor(lines),
		splitDetail,
		splitUsed: byMode.size > 1,
		advanceCash: cashOf(advanceLines),
		advanceOnline: onlineOf(advanceLines),
		advanceSplit: stageSplit(advanceLines),
		balanceSplit: stageSplit(remainingLines),
		kind: turfBookingKind(b),
		note
	};
}
/** Money columns added by turfBookingExportColumns (for `moneyColumns`). */
var TURF_EXPORT_MONEY_COLUMNS = [
	"Advance (first payment)",
	"Advance - Cash",
	"Advance - Online",
	"Remaining collected",
	"Remaining collected - Cash",
	"Remaining collected - Online",
	"Total collected - Cash",
	"Total collected - Online"
];
/**
* The extra Excel columns for one booking on the "Turf bookings" sheet —
* appended AFTER the existing columns so nothing already there moves. A
* booking merged into a bill reports zeros / "n/a", the same convention the
* sheet's other money columns use, so a plain SUM() never double counts.
*/
function turfBookingExportColumns(b, rows, tabEntries = []) {
	const bp = bookingPaymentBreakdown(b, rows, tabEntries);
	const merged = !!b.merged_into_bill_id;
	const info = merged ? bookingPaymentBreakdown(b, rows, tabEntries, true) : bp;
	const isFull = info.lines.some((l) => l.stage === "Full payment");
	return {
		"Booking type": bp.kind,
		"Advance (first payment)": bp.lines.some((l) => l.stage === "Full payment") ? 0 : bp.advance,
		"Advance - Cash": bp.lines.some((l) => l.stage === "Full payment") ? 0 : bp.advanceCash,
		"Advance - Online": bp.lines.some((l) => l.stage === "Full payment") ? 0 : bp.advanceOnline,
		"Remaining collected": bp.remaining,
		"Remaining collected - Cash": bp.remainingCash,
		"Remaining collected - Online": bp.remainingOnline,
		"Remaining collected on": bp.remainingLastDate ? formatDMY(bp.remainingLastDate) : "",
		"Remaining status": bp.status,
		"Total collected - Cash": bp.totalCash,
		"Total collected - Online": bp.totalOnline,
		"Payment split": merged ? info.splitLabel === "Unpaid" ? "n/a" : `${info.splitLabel} (paid on merged bill)` : bp.splitLabel,
		"Advance split": isFull ? "" : info.advanceSplit,
		"Balance split": info.balanceSplit,
		"Full payment split": isFull ? info.advanceSplit : "",
		"Split pay used": bp.splitUsed ? "Yes" : "No"
	};
}
/** One row per payment of every turf booking — the "Turf payments" sheet. */
function turfPaymentsSheetRows(bookings, byBooking, tabEntries = []) {
	const out = [];
	for (const b of bookings) {
		const bp = bookingPaymentBreakdown(b, byBooking.get(b.id) ?? [], tabEntries);
		for (const l of bp.lines) out.push({
			"Booking ID": b.booking_no,
			Customer: b.customer_name,
			Phone: b.phone ?? "",
			"Payment date": l.receivedAt ? formatDMY(l.receivedAt) : "",
			Mode: l.mode,
			Amount: l.amount,
			"Payment stage": l.stage,
			"Split pay": l.split ? "Yes" : "No",
			"Booking type": bp.kind,
			...courtColumns(b)
		});
	}
	return out;
}
//#endregion
export { turfPaymentsSheetRows as a, turfBookingExportColumns as i, bookingPaymentBreakdown as n, groupBookingPayments as r, TURF_EXPORT_MONEY_COLUMNS as t };
