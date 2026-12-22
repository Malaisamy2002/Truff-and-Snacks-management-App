import { p as openExternal } from "./desktop-dn9qHbF3.mjs";
import { t as describeError } from "./ssr.mjs";
import { t as Copy } from "../_libs/lucide-react24.mjs";
import { t as Download } from "../_libs/lucide-react25.mjs";
import { n as Printer, t as Share2 } from "../_libs/lucide-react41.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { oa as whatsappUrl, st as copyText } from "./biz-DhCD0ju1.mjs";
import { n as Button } from "./arrange-mode-DuiNpMo2.mjs";
import { a as downloadReceipt, d as receiptText, o as isLongForWhatsApp, u as printReceipt } from "./receipt-Dw513j6P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/RecordActionRow-CBdZ9Nmc.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Print / Download PDF / Share on WhatsApp / Copy — the row-level action
* block that turf bookings (`TurfTab`) and snack sales (`SnackSalesList`)
* both render per-record. Pulled out once both had grown byte-for-byte
* identical copies of these four buttons (Step 18 added them to bookings,
* Step 19 mirrored them to snack sales) so a future change to this block
* — a new action, a wording tweak, a different icon — happens once
* instead of twice and can't quietly drift the way the pre-Step-18
* Print/Download buttons already had before being compared directly.
*
* Deliberately NOT used by `BillsTab`/`BillActions.tsx`: bills render a
* larger, labeled 4–5 button grid (including a UPI-pay option gated on
* Settings) as their primary action surface, not a compact icon row
* inside a list item — a different UI weight for the app's most formal
* record type, not an oversight. If bills ever move to this same compact
* treatment, `BillActions.tsx` should compose this component rather than
* this component growing bill-specific props.
*
* Takes an already-built `ReceiptDoc` rather than a `TurfBooking` /
* `SnackSale` — the caller still owns `bookingReceipt(b)` /
* `snackSaleReceipt(s)`, so this component has no record-type-specific
* logic of its own and needs no changes if a third record type
* (invoices, if `BillsTab` ever adopts this shape) is added later.
*/
function RecordActionRow({ doc, phone, section, noun, size = "touch", omit = [] }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		!omit.includes("print") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			size,
			variant: "outline",
			"aria-label": `Print ${noun}`,
			title: "Print",
			onClick: async () => {
				try {
					await printReceipt(doc, void 0, section);
				} catch (e) {
					toast.error("Couldn't print", { description: describeError(e) });
				}
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-4 w-4" })
		}),
		!omit.includes("download") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			size,
			variant: "outline",
			"aria-label": `Download ${noun}`,
			title: "Download PDF",
			onClick: async () => {
				try {
					await downloadReceipt(doc, void 0, section);
				} catch (e) {
					toast.error("Couldn't download PDF", { description: describeError(e) });
				}
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" })
		}),
		!omit.includes("whatsapp") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			size,
			variant: "outline",
			"aria-label": `Share ${noun} on WhatsApp`,
			title: "Share on WhatsApp",
			onClick: async () => {
				const text = receiptText(doc, "whatsapp");
				if (isLongForWhatsApp(text)) toast.info("Long message", { description: "If WhatsApp does not open, use Copy instead." });
				const url = whatsappUrl(text, phone);
				if (!await openExternal(url)) toast.error("Couldn't open WhatsApp", { description: "Try Copy instead and paste it into WhatsApp." });
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-4 w-4" })
		}),
		!omit.includes("copy") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			size,
			variant: "outline",
			"aria-label": `Copy ${noun}`,
			title: "Copy",
			onClick: async () => {
				if (await copyText(receiptText(doc))) toast.success("Copied");
				else toast.error("Copy failed");
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" })
		})
	] });
}
//#endregion
export { RecordActionRow as t };
