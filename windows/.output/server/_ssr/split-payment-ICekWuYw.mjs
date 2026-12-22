import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as require_lib } from "../_libs/qrcode.mjs";
import { v as upiUri, y as usePrintSettings } from "./print-VttmTxbZ.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { dr as rupees, un as money } from "./biz-DhCD0ju1.mjs";
import { n as Button } from "./arrange-mode-DuiNpMo2.mjs";
import { d as DialogContent, f as DialogDescription, h as DialogTitle, m as DialogHeader, u as Dialog } from "./alert-dialog-CoIYVYhN.mjs";
import { n as openUrl } from "../_libs/tauri-apps__plugin-opener.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/split-payment-ICekWuYw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lib = /* @__PURE__ */ __toESM(require_lib());
/** Pay-by-UPI with two choices: open your own UPI app (self pay), or show a
* QR for the customer to scan. The QR carries the amount, and for split
* cash+online it is the UPI (online) part only. */
function UpiPayDialog({ open, onOpenChange, upiId, payeeName, note, amount }) {
	const [qr, setQr] = (0, import_react.useState)(null);
	const { settings } = usePrintSettings();
	const prefill = settings.upiPrefillAmount !== false;
	const uri = upiUri({
		upiId: upiId ?? "",
		payeeName,
		note,
		amount,
		prefillAmount: prefill
	});
	(0, import_react.useEffect)(() => {
		if (open) import_lib.toDataURL(uri, {
			width: 260,
			margin: 1
		}).then(setQr).catch(() => setQr(null));
	}, [open, uri]);
	const selfPay = () => {
		if (typeof navigator !== "undefined" && /android/i.test(navigator.userAgent) && "__TAURI_INTERNALS__" in window) openUrl(uri).catch(() => toast.error("Could not open a UPI app"));
		else window.location.href = uri;
		onOpenChange(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [
				"Pay ",
				money(amount),
				" by UPI"
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Pay yourself, or show this QR for the customer to scan. The payee name must match your bank's registered name - otherwise the payer's app shows \"could not load banking name\"." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center gap-3 py-2",
				children: [qr ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: qr,
					alt: "UPI QR",
					className: "size-52 rounded-md border"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Building QR..."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-sm text-muted-foreground",
					children: prefill ? `Scanning pays exactly ${money(amount)} - the UPI part only when you split cash + online.` : `Amount is not filled in - the payer enters ${money(amount)} themselves (turn on "Prefill amount" in Settings to change this).`
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: selfPay,
					children: "Self pay"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => onOpenChange(false),
					children: "Done"
				})]
			})
		] })
	});
}
var ONLINE_MODES_FOR_SPLIT = ["UPI", "Card"];
/** The amounts typed so far, as whole rupees (blank / junk is 0). */
function draftAmounts(draft) {
	return {
		cash: Math.max(0, rupees(Number(draft.cash) || 0)),
		online: Math.max(0, rupees(Number(draft.online) || 0))
	};
}
/**
* Turns the draft into the entries to record, or says what is wrong. `due`
* is what this record still owes ON ITS OWN (after anything moved to a tab):
* the total may equal it (settles the record) or be less (a part payment),
* never more.
*/
function planSplit(due, draft) {
	const owed = Math.max(0, rupees(due));
	const { cash, online } = draftAmounts(draft);
	const total = cash + online;
	const remaining = Math.max(0, owed - total);
	if (total <= 0) return {
		ok: false,
		error: "Enter an amount",
		total,
		remaining
	};
	if (total > owed) return {
		ok: false,
		error: `${money(total - owed)} more than the ${money(owed)} owed`,
		total,
		remaining
	};
	const entries = [];
	if (cash > 0) entries.push({
		amount: cash,
		mode: "Cash"
	});
	if (online > 0) entries.push({
		amount: online,
		mode: draft.onlineMode
	});
	return {
		ok: true,
		entries,
		total,
		remaining
	};
}
/** A draft that puts the whole amount in one mode (the one-tap default). */
function singleModeDraft(amount, mode, onlineMode = "UPI") {
	const a = String(Math.max(0, rupees(amount)));
	return mode === "Cash" ? {
		cash: a,
		online: "",
		onlineMode
	} : {
		cash: "",
		online: a,
		onlineMode: mode
	};
}
/** What is left of `due` once `typed` (the other box) is taken out — used to
* auto-fill the second box so the two always add up to what is owed. */
function restOf(due, typed) {
	const left = Math.max(0, rupees(due) - Math.max(0, rupees(Number(typed) || 0)));
	return left > 0 ? String(left) : "";
}
/**
* Splits one combined cash + online collection across several dues at once
* — e.g. "Settle all ₹700" as "₹500 Cash + ₹200 UPI" across a customer's two
* open bookings and a bill. Each due still needs to know which of ITS OWN
* money came in cash vs online (so the cash drawer and the Cash/Online split
* stay accurate down to the record), but the person only chooses one overall
* split, not one per due.
*
* `cash` is drained across `dues` in order: the first due takes as much cash
* as it needs (up to its own amount), the next due starts from whatever cash
* is left, and so on — the rest of every due is `onlineMode`. Where exactly
* the cash "runs out" is therefore arbitrary (it depends only on `dues`'
* order), but the totals always add up: summing every returned entry's
* amount reproduces `dues` exactly, and summing every Cash entry reproduces
* `cash` (assuming, as the caller should via `planSplit`, that `cash` plus
* the online amount together equal the sum of `dues`).
*
* A due of 0 (or less) contributes no entries at all.
*/
function allocateAcrossDues(dues, cash, onlineMode) {
	let cashLeft = Math.max(0, rupees(cash));
	return dues.map((raw) => {
		const due = Math.max(0, rupees(raw));
		if (due <= 0) return [];
		const cashPart = Math.min(cashLeft, due);
		cashLeft -= cashPart;
		const onlinePart = due - cashPart;
		const entries = [];
		if (cashPart > 0) entries.push({
			amount: cashPart,
			mode: "Cash"
		});
		if (onlinePart > 0) entries.push({
			amount: onlinePart,
			mode: onlineMode
		});
		return entries;
	});
}
/**
* The payment entries for an advance taken at booking time. `mode` is the
* booking form's payment mode; `cashPart` (optional) is how much of the
* advance was handed over in cash when the rest came in online. "Pending" (or
* nothing paid) writes no rows.
*/
function advanceEntries(advance, mode, cashPart) {
	const total = Math.max(0, rupees(advance));
	if (total <= 0 || mode === "Pending") return [];
	if (mode !== "UPI" && mode !== "Card") return [{
		amount: total,
		mode: "Cash"
	}];
	const cash = Math.min(total, Math.max(0, rupees(Number(cashPart) || 0)));
	const entries = [];
	if (cash > 0) entries.push({
		amount: cash,
		mode: "Cash"
	});
	if (total - cash > 0) entries.push({
		amount: total - cash,
		mode
	});
	return entries;
}
//#endregion
export { draftAmounts as a, singleModeDraft as c, allocateAcrossDues as i, UpiPayDialog as n, planSplit as o, advanceEntries as r, restOf as s, ONLINE_MODES_FOR_SPLIT as t };
