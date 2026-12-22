//#region node_modules/.nitro/vite/services/ssr/assets/merge-breakdown-LodUGC4Y.js
/** File-name-safe text: whitespace becomes '-' and every character Windows /
* Android reject in a file name (\\ / : * ? ' < > | and control characters)
* is dropped, so a customer called 'A/B: Test' can't produce a path or a
* failed save. */
var safeFilePart = (value, fallback = "receipt") => {
	return String(value ?? "").replace(/[\\/:*?"<>|]/g, "").split("").filter((ch) => ch.charCodeAt(0) >= 32).join("").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^[-.]+|[-.]+$/g, "").slice(0, 60) || fallback;
};
var whole = (n) => {
	const v = Math.round(Number(n));
	return Number.isFinite(v) ? v : 0;
};
/**
* @returns null when there is no (valid) breakdown — the caller must then
* print the legacy way. A breakdown that does not match the bill's item count
* is treated as missing rather than risk mislabelling lines.
*/
function mergedBillBreakdown(args) {
	const bd = args.breakdown;
	if (!bd || bd.v !== 1 || !Array.isArray(bd.snacks)) return null;
	const turfItems = Math.max(0, Math.floor(Number(bd.turf_items) || 0));
	if (turfItems + bd.snacks.reduce((s, x) => s + Math.max(0, Math.floor(Number(x.items) || 0)), 0) !== args.itemCount) return null;
	const paid = Math.max(0, whole(args.paid));
	const snackPaidTotal = bd.snacks.reduce((s, x) => s + Math.max(0, whole(x.paid)), 0);
	const snacksPaid = Math.min(paid, snackPaidTotal);
	const turfPaid = Math.min(Math.max(0, whole(bd.turf_advance)), Math.max(0, paid - snacksPaid));
	const first = bd.turf_first === void 0 ? turfPaid : Math.min(Math.max(0, whole(bd.turf_first)), turfPaid);
	const advancePaid = first;
	const turfBalancePaid = turfPaid - first;
	const groups = [];
	if (turfItems > 0) groups.push({
		kind: "turf",
		start: 0,
		end: turfItems
	});
	let at = turfItems;
	for (const sn of bd.snacks) {
		const n = Math.max(0, Math.floor(Number(sn.items) || 0));
		if (n === 0) continue;
		groups.push({
			kind: "snack",
			start: at,
			end: at + n,
			bill_no: sn.bill_no
		});
		at += n;
	}
	return {
		advancePaid,
		turfBalancePaid,
		snacksPaid,
		balanceDue: Math.max(0, whole(args.grandTotal) - paid),
		groups
	};
}
//#endregion
export { safeFilePart as n, mergedBillBreakdown as t };
