import { r as __exportAll } from "../_runtime.mjs";
import { d as isDesktop, h as printPdfFile, n as __exportAll$1, p as openExternal, u as isAndroid, v as revealInFolder, x as saveToInvoicesFolder, y as saveExportFile } from "./desktop-dn9qHbF3.mjs";
import { _ as readPrintSettings, c as REMAINING_LABEL, d as estimateUpiPanelHeight, g as pdfSafeText, h as paperWidthMm, m as paperInfo, p as joinNotes, t as BALANCE_PAID_LABEL, u as drawUpiPanel, v as remainingSummary } from "./print-DrmKwY7M.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { Br as taxLinesWithFallback, F as billGrossTotal, G as bookingGrossTotal, Gn as receiptAdvanceAmount, H as bookingCashCollected, Ht as formatDMY, Jt as isCancelled, Kn as receiptModeLabel, L as billPaidAmount, Mr as snackSaleGrossTotal, Pr as storedTurfAmount, V as billTaxLines, Vn as readAppSettings, Z as bookingTaxable, _n as netTabAmountFor, cn as modeBreakdownOf, dr as rupees, g as TAB_REF_TURF_BOOKING, h as TAB_REF_SNACK_SALE, ln as modeLines, m as TAB_REF_BILL, qn as receiptPaymentRows, r as BUSINESS_NAME, sn as modeBreakdown, yr as savedCourtText } from "./biz-PA5RPPvM.mjs";
import { t as receiptTabEntries } from "./receipt-tab-CgDWyR3i.mjs";
import { n as safeFilePart, t as mergedBillBreakdown } from "./merge-breakdown-LodUGC4Y.mjs";
import { t as E } from "../_libs/jspdf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/receipt-CoX3ty87.js
var receipt_CoX3ty87_exports = /* @__PURE__ */ __exportAll({
	a: () => customerStatementReceipt,
	c: () => paymentReceipt,
	d: () => receiptText,
	f: () => receipt_exports,
	g: () => isLongForWhatsApp,
	h: () => snackSaleReceipt,
	i: () => buildReceiptPdf,
	l: () => printBillPdf,
	m: () => shareReceipt,
	n: () => billShareText,
	o: () => downloadBillPdf,
	p: () => shareBillPdf,
	r: () => bookingReceipt,
	s: () => downloadReceipt,
	t: () => billReceipt,
	u: () => printReceipt
});
/**
* Windows/desktop print path.
*
* Inside the Tauri shell (WebView2) the old approach — dropping the receipt
* PDF into a hidden iframe and calling `contentWindow.print()` — does not
* work: WebView2's built-in PDF viewer refuses a programmatic print from the
* embedding page, so `print()` either no-ops or throws. `printReceipt` then
* fell through to its "open the saved file" fallback, which is exactly the
* behaviour people reported: clicking Print opened the PDF in Edge/Acrobat
* (an external viewer) instead of showing the Windows printer dialog.
*
* The fix is to never ask the webview to print a PDF document. Each PDF page
* is rasterised to a canvas with pdf.js and printed as a plain HTML page of
* `<img>` tags at the exact page size. Printing ordinary HTML is fully
* supported by WebView2, so `print()` opens the real Windows print dialog
* (printer picker, copies, paper, "Microsoft Print to PDF") every time.
*
* Rendering happens at ~300 dpi, so thermal receipts and A4 letterheads stay
* crisp; text is raster rather than vector, which is invisible at that
* density on any physical printer.
*/
/** Target render density. 72 pt = 1 in, so scale = dpi / 72. */
var PRINT_DPI = 300;
var MAX_CANVAS_PX = 12e3;
async function loadPdfJs() {
	const pdfjs = await import("../_libs/pdfjs-dist.mjs").then((n) => n.t);
	pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.mjs", import.meta.url).href;
	return pdfjs;
}
/** Rasterises every page of `bytes` at print density. */
async function renderPages(bytes) {
	const doc = await (await loadPdfJs()).getDocument({ data: new Uint8Array(bytes) }).promise;
	const pages = [];
	try {
		for (let i = 1; i <= doc.numPages; i++) {
			const page = await doc.getPage(i);
			const base = page.getViewport({ scale: 1 });
			const scale = Math.min(PRINT_DPI / 72, MAX_CANVAS_PX / Math.max(base.width, base.height));
			const viewport = page.getViewport({ scale });
			const canvas = document.createElement("canvas");
			canvas.width = Math.max(1, Math.floor(viewport.width));
			canvas.height = Math.max(1, Math.floor(viewport.height));
			const ctx = canvas.getContext("2d");
			if (!ctx) throw new Error("Canvas is unavailable");
			ctx.fillStyle = "#ffffff";
			ctx.fillRect(0, 0, canvas.width, canvas.height);
			await page.render({
				canvas,
				canvasContext: ctx,
				viewport
			}).promise;
			pages.push({
				dataUrl: canvas.toDataURL("image/png"),
				widthPt: base.width,
				heightPt: base.height
			});
			page.cleanup();
		}
	} finally {
		try {
			await doc.destroy();
		} catch {}
	}
	if (!pages.length) throw new Error("The receipt has no pages to print");
	return pages;
}
/** One printable HTML document holding every page image, `copies` times. */
function buildPrintDocument(pages, copies) {
	const sheets = [];
	for (let copy = 0; copy < copies; copy++) for (const page of pages) sheets.push(`<div class="sheet" style="width:${page.widthPt}pt;height:${page.heightPt}pt"><img src="${page.dataUrl}" alt=""></div>`);
	const first = pages[0];
	return `<!doctype html><html><head><meta charset="utf-8">
<style>
  @page { size: ${first.widthPt}pt ${first.heightPt}pt; margin: 0; }
  html, body { margin: 0; padding: 0; background: #fff; }
  .sheet { page-break-after: always; break-after: page; overflow: hidden; }
  .sheet:last-child { page-break-after: auto; break-after: auto; }
  img { display: block; width: 100%; height: 100%; }
</style></head><body>${sheets.join("")}</body></html>`;
}
/**
* Rasterises the PDF and opens the OS print dialog for it.
* Resolves `true` once the print job has been handed to the OS. Rejects
* with a descriptive `Error` (never just resolves `false`) if the webview
* refused — this build ships without DevTools enabled (no `devtools`
* Cargo feature), so a caller printing a raw `console.error` would be
* throwing the actual reason into a console nobody using the installed
* app can ever open. Every failure path below carries an actual message
* so the caller can put it on-screen instead.
*/
async function printPdfBytesAsImages(bytes, copies = 1) {
	const html = buildPrintDocument(await renderPages(bytes), Math.max(1, Math.min(5, Math.round(copies || 1))));
	return new Promise((resolve, reject) => {
		const frame = document.createElement("iframe");
		let finished = false;
		const succeed = () => {
			if (finished) return;
			finished = true;
			window.clearTimeout(timeout);
			window.setTimeout(() => frame.remove(), 1e3);
			resolve(true);
		};
		const fail = (reason) => {
			if (finished) return;
			finished = true;
			window.clearTimeout(timeout);
			window.setTimeout(() => frame.remove(), 1e3);
			reject(new Error(reason));
		};
		const timeout = window.setTimeout(() => fail("Timed out waiting for the Windows print dialog to open."), 3e4);
		frame.setAttribute("aria-hidden", "true");
		frame.style.cssText = "position:fixed;left:0;top:0;width:800px;height:1000px;border:0;opacity:0;pointer-events:none;z-index:-1";
		frame.onload = () => {
			try {
				const win = frame.contentWindow;
				if (!win) throw new Error("The hidden print frame did not load (no window).");
				let afterPrintFired = false;
				win.addEventListener("afterprint", () => {
					afterPrintFired = true;
					succeed();
				}, { once: true });
				window.setTimeout(() => {
					try {
						win.focus();
						win.print();
						window.setTimeout(() => {
							if (!afterPrintFired) fail("The Windows print dialog didn't open (WebView2 silently declined window.print()).");
						}, 3e3);
					} catch (err) {
						fail(`window.print() threw: ${err instanceof Error ? err.message : String(err)}`);
					}
				}, 100);
			} catch (err) {
				fail(`Couldn't prepare the print frame: ${err instanceof Error ? err.message : String(err)}`);
			}
		};
		frame.srcdoc = html;
		document.body.appendChild(frame);
	});
}
/**
* "Premium" receipt/invoice templates — the boxed, two-tone, letterhead-style
* layouts (as opposed to the plain ruled-line "classic" layout in receipt.ts).
* Covers 5 of the reference formats: A4 (full letterhead), A5 (compact single
* column), 80mm thermal in color, 80mm thermal in black & white, and a
* condensed 58mm POS slip. Letter/76mm/custom-width paper falls back to the
* classic renderer (returns null here) since there's no dedicated layout for
* them yet.
*
* Kept in its own file (rather than folded into receipt.ts's renderBody) so
* the two rendering styles don't share mutable state or drawing helpers —
* each is a complete, from-scratch pass over the same ReceiptDoc/PrintSettings
* inputs the classic renderer uses.
*/
var NAVY = [
	24,
	40,
	79
];
var GOLD = [
	199,
	161,
	60
];
var LIGHT_FILL = [
	242,
	244,
	248
];
var GREEN = [
	30,
	130,
	76
];
var RED = [
	190,
	40,
	40
];
var RULE = [
	205,
	208,
	214
];
var imgFormat$1 = (dataUrl) => dataUrl.startsWith("data:image/jpeg") ? "JPEG" : "PNG";
/** Shrinks `text` (with the CURRENT font/size already applied on `pdf`) down
* to fit `maxW` mm by dropping trailing characters and adding "…", instead
* of either overflowing a narrow column or chopping at some fixed character
* count that has no relationship to the actual glyph widths (a handful of
* "i"s and a handful of "W"s are not the same width). Mirrors the
* `fitToWidth` helper in receipt.ts's classic renderer. */
var fitTextToWidth = (pdf, text, maxW) => {
	const safeMaxW = Math.max(4, maxW);
	if (pdf.getTextWidth(text) <= safeMaxW) return text;
	let t = text;
	while (t.length > 1 && pdf.getTextWidth(`${t}…`) > safeMaxW) t = t.slice(0, -1);
	return `${t}…`;
};
var pmoney$1 = (n, symbol) => {
	const v = rupees(n);
	const sym = (symbol || "Rs").trim();
	const prefix = sym ? `${sym} ` : "";
	return (v < 0 ? "-" : "") + prefix + Math.abs(v).toLocaleString("en-IN");
};
/** Entry point. Returns null when the current paper has no premium layout
* (caller falls back to the classic renderer). */
function buildPremiumReceiptPdf(doc, s) {
	const paper = paperInfo(s.paper);
	if (paper.id === "a4") return renderBoxed(doc, s, "a4");
	if (paper.id === "a5") return renderBoxed(doc, s, "a5");
	if (paper.id === "80mm") return renderBoxed(doc, s, "roll");
	if (paper.id === "58mm" || paper.id === "50mm") return renderCondensed(doc, s);
	return null;
}
/** "roll" here always means 80mm — the one roll width the boxed layout is
* designed for (58/50mm goes to the condensed layout instead; it's too
* narrow for two-column cards). A4/A5 are always full color (`wide` below);
* the 80mm roll's color vs. black-and-white treatment is the explicit
* `s.thermalColorMode` setting — real thermal rolls are monochrome hardware,
* so it defaults to "bw", with "color" available for an actual color
* receipt printer or a screen/WhatsApp copy. */
function renderBoxed(doc, s, kind) {
	const wide = kind === "a4" || kind === "a5";
	const width = wide ? paperInfo(s.paper).widthMm : paperWidthMm(s);
	let scale = s.fontScale || 1;
	const sym = s.currencySymbol;
	const wantColor = wide || s.thermalColorMode === "color";
	const navy = wantColor ? NAVY : [
		40,
		40,
		40
	];
	const gold = wantColor ? GOLD : [
		90,
		90,
		90
	];
	const fill = wantColor ? LIGHT_FILL : [
		238,
		238,
		238
	];
	const green = wantColor ? GREEN : [
		50,
		50,
		50
	];
	const red = wantColor ? RED : [
		70,
		70,
		70
	];
	const ROLL_ART_VISIBLE_FRACTION = .84;
	const ROLL_ART_MAX_H_MM = 46;
	const marginX = wide ? kind === "a4" ? 14 : 10 : 5;
	const contentW = width - marginX * 2;
	const money = (v) => pmoney$1(v, sym);
	const renderBody = (pdf, pageH, includeUpi = true) => {
		let y = 0;
		let rollArtBottom = 0;
		const drawBrand = (img, maxW, maxH) => {
			const fmt = img.dataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";
			const scale = Math.min(maxW / (img.width || 1), maxH / (img.height || 1), 1);
			const w = (img.width || 1) * scale;
			const h = (img.height || 1) * scale;
			pdf.addImage(img.dataUrl, fmt, (width - w) / 2, y, w, h);
			return h;
		};
		{
			const fullBg = s.background;
			const banner = s.banner;
			const rollArt = s.rollHeader;
			if (wide && fullBg && fullBg.dataUrl) {
				const fmt = fullBg.dataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";
				const sc = Math.max(width / (fullBg.width || 1), pageH / (fullBg.height || 1));
				pdf.addImage(fullBg.dataUrl, fmt, (width - (fullBg.width || 1) * sc) / 2, 0, (fullBg.width || 1) * sc, (fullBg.height || 1) * sc);
			} else if (wide && banner && banner.dataUrl) y += drawBrand(banner, width - 20, 45) + 4;
			else if (!wide && rollArt && rollArt.dataUrl) {
				const fmt = rollArt.dataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";
				const keep = ROLL_ART_VISIBLE_FRACTION;
				const natW = rollArt.width || 1;
				const natH = rollArt.height || 1;
				const sc = Math.min((width - 4) / natW, ROLL_ART_MAX_H_MM / (natH * keep));
				const w = natW * sc;
				const h = natH * sc;
				const visH = h * keep;
				const x = (width - w) / 2;
				pdf.saveGraphicsState();
				pdf.rect(0, 0, width, visH, null);
				pdf.clip();
				pdf.discardPath();
				pdf.addImage(rollArt.dataUrl, fmt, x, 0, w, h);
				pdf.restoreGraphicsState();
				rollArtBottom = visH;
			}
		}
		const headerFont = wide ? kind === "a4" ? 20 : 15 : 11;
		const bodyFont = wide ? kind === "a4" ? 10 : 8.5 : 7.5;
		const smallFont = wide ? kind === "a4" ? 8 : 7 : 6;
		const footerText = [s.footerLine, s.shopPhone && s.showPhone ? `Ph: ${s.shopPhone}` : ""].filter(Boolean).join("   ·   ");
		pdf.setFont("helvetica", "normal");
		pdf.setFontSize(smallFont * scale);
		const addrLines = wide && s.shopAddress ? pdf.splitTextToSize(s.shopAddress, contentW) : [];
		const addrLineH = smallFont * scale * .55;
		const footPad = wide ? 3 : 2.5;
		const minFootH = wide ? 12 : 8;
		const footContentH = addrLines.length * addrLineH + (addrLines.length && footerText ? 1.5 : 0) + (footerText ? smallFont * scale * .6 : 0);
		const footH = addrLines.length || footerText ? Math.max(minFootH, footContentH + footPad * 2) : minFootH;
		const baseHeaderH = wide ? kind === "a4" ? 34 : 26 : 22;
		const logo = s.logo;
		const logoH = baseHeaderH - (wide ? 12 : 8);
		let textLeftX = marginX;
		if (s.showLogo && logo) {
			const logoW = logoH * (logo.width / logo.height);
			textLeftX = marginX + logoW + (wide ? 5 : 3);
		}
		pdf.setFont("helvetica", "bold");
		pdf.setFontSize(headerFont * scale);
		const shopName = (s.shopName || "Receipt").toUpperCase();
		const nameMaxW = wide ? contentW * .6 : Math.max(4, width - textLeftX - marginX);
		let nameLines = wide ? pdf.splitTextToSize(shopName, nameMaxW) : [fitTextToWidth(pdf, shopName, nameMaxW)];
		if (nameLines.length > 2) {
			nameLines = nameLines.slice(0, 2);
			nameLines[1] = `${(nameLines[1] ?? "").replace(/\s+\S*$/, "")}…`;
		}
		const nameLineH = headerFont * scale * .42;
		const headerH = baseHeaderH + (nameLines.length - 1) * nameLineH;
		const hasRollArt = rollArtBottom > 0;
		if (!hasRollArt) {
			pdf.setFillColor(...navy);
			pdf.rect(0, 0, width, headerH, "F");
			pdf.setFillColor(...gold);
			pdf.rect(0, headerH - 1.6, width, 1.6, "F");
		}
		if (!hasRollArt && s.showLogo && logo) {
			const logoW = logoH * (logo.width / logo.height);
			pdf.addImage(logo.dataUrl, imgFormat$1(logo.dataUrl), marginX, (headerH - logoH) / 2, logoW, logoH);
		}
		pdf.setTextColor(255, 255, 255);
		pdf.setFont("helvetica", "bold");
		pdf.setFontSize(headerFont * scale);
		let nameY = (headerH - nameLines.length * nameLineH) / 2 + nameLineH * .75;
		if (!hasRollArt) for (const line of nameLines) {
			pdf.text(line, textLeftX, nameY);
			nameY += nameLineH;
		}
		if (s.headerLine && !hasRollArt) {
			pdf.setFont("helvetica", "normal");
			pdf.setFontSize(smallFont * scale);
			pdf.text(fitTextToWidth(pdf, s.headerLine, Math.max(4, width - textLeftX - marginX)), textLeftX, nameY + (wide ? 1 : .5));
		}
		if (wide) {
			pdf.setFont("helvetica", "bold");
			pdf.setFontSize((kind === "a4" ? 22 : 16) * scale);
			pdf.text(doc.kind.toUpperCase(), width - marginX, headerH / 2 + 2, { align: "right" });
		}
		y = (hasRollArt ? rollArtBottom + 3 : headerH) + (wide ? 8 : 9);
		const statusVal = (doc.totals.find((t) => t.label === "Status")?.value || "").toUpperCase();
		const statusColor = statusVal === "PAID" ? green : statusVal === "UNPAID" ? red : gold;
		if (!wide) {
			pdf.setTextColor(30, 30, 30);
			pdf.setFont("helvetica", "bold");
			pdf.setFontSize(11 * scale);
			const kind = doc.kind.toUpperCase();
			const full = `${kind} · ${doc.docNo}`;
			if (pdf.getTextWidth(full) <= contentW) {
				pdf.text(full, marginX, y);
				y += 5;
			} else {
				pdf.text(kind, marginX, y);
				y += 4.6;
				let size = 10;
				while (size > 7 && pdf.getTextWidth(doc.docNo) > contentW) {
					size -= .5;
					pdf.setFontSize(size * scale);
				}
				pdf.text(fitTextToWidth(pdf, doc.docNo, contentW), marginX, y);
				y += 4.6;
			}
			if (statusVal) {
				y += .5;
				pdf.setFontSize(7 * scale);
				const w = pdf.getTextWidth(statusVal) + 4;
				pdf.setFillColor(...statusColor);
				pdf.roundedRect(marginX, y - 3.6, w, 5, 1, 1, "F");
				pdf.setTextColor(255, 255, 255);
				pdf.text(statusVal, marginX + w / 2, y - .2, { align: "center" });
				y += 4.5;
			}
			pdf.setDrawColor(...RULE);
			pdf.setLineDashPattern([1, 1], 0);
			pdf.line(marginX, y, width - marginX, y);
			pdf.setLineDashPattern([], 0);
			y += 4;
		}
		const cardGap = wide ? 4 : 0;
		const cardW = wide ? (contentW - cardGap) / 2 : contentW;
		const drawCard = (cardX, cardY, title, rows) => {
			const rowH = (wide ? 5.5 : 4.4) * scale;
			const pad = 3;
			const titleH = title ? rowH : 0;
			const h = 6 + titleH + rowH * Math.max(0, rows.length - 1) + 4;
			pdf.setFillColor(...fill);
			pdf.setDrawColor(...RULE);
			pdf.roundedRect(cardX, cardY, cardW, h, 1.5, 1.5, "FD");
			if (title) {
				pdf.setFont("helvetica", "bold");
				pdf.setFontSize((wide ? 8 : 6.5) * scale);
				pdf.setTextColor(...navy);
				pdf.text(title.toUpperCase(), cardX + pad, cardY + pad + 2);
			}
			let ry = cardY + pad + 2 + titleH;
			pdf.setFont("helvetica", "normal");
			pdf.setFontSize(bodyFont * scale);
			pdf.setTextColor(40, 40, 40);
			for (const row of rows) {
				pdf.setFont("helvetica", "bold");
				const label = fitTextToWidth(pdf, row.label, Math.max(4, cardW * .55));
				pdf.text(label, cardX + pad, ry);
				const labelW = pdf.getTextWidth(label);
				pdf.setFont("helvetica", "normal");
				const valueX = cardX + pad + labelW;
				const valueMaxW = Math.max(4, cardW - pad - valueX + cardX);
				pdf.text(fitTextToWidth(pdf, `: ${row.value}`, valueMaxW), valueX, ry);
				ry += rowH;
			}
			return h;
		};
		const billRows = [
			...doc.customer ? [{
				label: "Name",
				value: doc.customer
			}] : [],
			...doc.phone && s.showPhone ? [{
				label: "Phone",
				value: doc.phone
			}] : [],
			...doc.email ? [{
				label: "Email",
				value: doc.email
			}] : []
		];
		const infoRows = [
			{
				label: "Date",
				value: doc.dateText
			},
			...wide ? [{
				label: `${doc.kind} No.`,
				value: doc.docNo
			}] : [],
			...statusVal && wide ? [{
				label: "Status",
				value: statusVal
			}] : []
		];
		if (billRows.length || infoRows.length) {
			const h1 = billRows.length ? drawCard(marginX, y, "Bill To", billRows) : 0;
			const secondX = wide ? marginX + cardW + cardGap : marginX;
			const secondY = wide ? y : y + h1 + (h1 ? 3 : 0);
			const h2 = infoRows.length ? drawCard(secondX, secondY, wide ? "Details" : "", infoRows) : 0;
			y += wide ? Math.max(h1, h2) + 6 : h1 + (h1 ? 3 : 0) + h2 + 4;
		}
		const noColW = wide ? 8 : 6;
		pdf.setFont("helvetica", "normal");
		pdf.setFontSize(bodyFont * scale);
		const qtyTexts = doc.lines.map((line) => line.qty === void 0 ? "" : String(line.qty));
		const amountTexts = doc.lines.map((line) => line.amountText ?? money(line.amount ?? 0));
		const widest = (values) => Math.max(...values.map((value) => pdf.getTextWidth(value)));
		const qtyColW = Math.min(contentW * (wide ? .24 : .35), Math.max(7 * scale, widest(["QTY", ...qtyTexts]) + 1.5));
		const amtColW = Math.min(Math.max(contentW - noColW - 6, 12 * scale), Math.max(12 * scale, widest([wide ? "AMOUNT" : "AMT", ...amountTexts]) + 1.5));
		const columnGap = wide ? 2 * scale : 1 * scale;
		const labelColW = contentW - noColW - qtyColW - amtColW - columnGap;
		const rowH = (wide ? 6.5 : 5) * scale;
		const headerBandH = (wide ? 7 : 5.5) * scale;
		pdf.setFillColor(...navy);
		pdf.rect(marginX, y, contentW, headerBandH, "F");
		pdf.setTextColor(255, 255, 255);
		pdf.setFont("helvetica", "bold");
		pdf.setFontSize((wide ? 8.5 : 6.5) * scale);
		const midY = y + headerBandH / 2 + 1.2;
		const amountHeader = wide ? "AMOUNT" : "AMT";
		pdf.text("#", marginX + 2, midY);
		pdf.text("DESCRIPTION", marginX + noColW, midY);
		pdf.text("QTY", marginX + noColW + labelColW + qtyColW, midY, { align: "right" });
		pdf.text(amountHeader, width - marginX - 1, midY, { align: "right" });
		y += headerBandH;
		pdf.setFont("helvetica", "normal");
		pdf.setFontSize(bodyFont * scale);
		doc.lines.forEach((line, i) => {
			const rawLines = pdf.splitTextToSize(line.label, labelColW - 2);
			const MAX_DESC_LINES = 4;
			const shownLines = rawLines.slice(0, MAX_DESC_LINES);
			if (rawLines.length > MAX_DESC_LINES) {
				const li = shownLines.length - 1;
				shownLines[li] = `${(shownLines[li] ?? "").replace(/\s+\S*$/, "")}…`;
			}
			const nLines = shownLines.length + (line.sub ? 1 : 0);
			const bandH = rowH * Math.max(1, nLines * .72);
			if (i % 2 === 1) {
				pdf.setFillColor(...fill);
				pdf.rect(marginX, y, contentW, bandH, "F");
			}
			pdf.setTextColor(30, 30, 30);
			const ty = y + rowH * .62;
			pdf.setFont("helvetica", "normal");
			pdf.setFontSize(bodyFont * scale);
			pdf.text(String(i + 1), marginX + 2, ty);
			shownLines.forEach((lbl, li) => {
				pdf.text(lbl, marginX + noColW, ty + li * rowH * .62);
			});
			pdf.text(fitTextToWidth(pdf, line.qty !== void 0 ? String(line.qty) : "", qtyColW - 1), marginX + noColW + labelColW + qtyColW, ty, { align: "right" });
			pdf.text(fitTextToWidth(pdf, line.amountText ?? money(line.amount ?? 0), amtColW - 1), width - marginX - 1, ty, { align: "right" });
			if (line.sub) {
				const subY = ty + shownLines.length * rowH * .62;
				pdf.setFont("helvetica", "normal");
				pdf.setFontSize((wide ? 7.5 : 6) * scale);
				pdf.setTextColor(110, 110, 110);
				pdf.text(fitTextToWidth(pdf, line.sub, labelColW - 2), marginX + noColW, subY);
				pdf.setFontSize(bodyFont * scale);
			}
			pdf.setDrawColor(...RULE);
			pdf.line(marginX, y + bandH, width - marginX, y + bandH);
			y += bandH;
		});
		y += wide ? 4 : 5;
		const totalsW = wide ? contentW * .46 : contentW;
		const totalsX = width - marginX - totalsW;
		const shrinkToFit = (text, maxW) => {
			let size = pdf.getFontSize();
			while (size > 6 && pdf.getTextWidth(text) > maxW) {
				size -= .5;
				pdf.setFontSize(size);
			}
			return fitTextToWidth(pdf, text, maxW);
		};
		const grand = doc.totals.find((t) => t.strong);
		const grandIdx = grand ? doc.totals.indexOf(grand) : doc.totals.length;
		const visibleTotal = (t) => t !== grand && t.label !== "Status" && !t.printHide;
		const totalsBefore = doc.totals.slice(0, grandIdx).filter(visibleTotal);
		const totalsAfter = doc.totals.slice(grandIdx + 1).filter(visibleTotal);
		pdf.setFont("helvetica", "normal");
		pdf.setFontSize(bodyFont * scale);
		const drawTotalRows = (rows) => {
			pdf.setFont("helvetica", "normal");
			pdf.setFontSize(bodyFont * scale);
			for (const t of rows) {
				const isDiscount = t.value.trim().startsWith("-");
				pdf.setFontSize(bodyFont * scale * (t.small ? .8 : 1));
				pdf.setTextColor(isDiscount ? red[0] : t.small ? 110 : 60, isDiscount ? red[1] : t.small ? 110 : 60, isDiscount ? red[2] : t.small ? 110 : 60);
				const value = shrinkToFit(t.value, Math.max(4, totalsW - 6));
				const valueW = pdf.getTextWidth(value);
				pdf.text(fitTextToWidth(pdf, t.label, Math.max(4, totalsW - valueW - 8)), totalsX, y);
				pdf.text(value, width - marginX, y, { align: "right" });
				y += rowH * .8;
			}
		};
		drawTotalRows(totalsBefore);
		if (grand) {
			y += 1;
			const barH = (wide ? 9 : 7) * scale;
			pdf.setFillColor(...navy);
			pdf.rect(totalsX, y, totalsW, barH, "F");
			pdf.setTextColor(255, 255, 255);
			pdf.setFont("helvetica", "bold");
			pdf.setFontSize((wide ? 11 : 9) * scale);
			const grandValue = shrinkToFit(grand.value, Math.max(4, totalsW - 6));
			const grandValueW = pdf.getTextWidth(grandValue);
			pdf.text(fitTextToWidth(pdf, grand.label, Math.max(4, totalsW - grandValueW - 8)), totalsX + 3, y + barH / 2 + 1.4);
			pdf.text(grandValue, width - marginX - 3, y + barH / 2 + 1.4, { align: "right" });
			y += barH;
			if (totalsAfter.length) {
				y += rowH * .9;
				drawTotalRows(totalsAfter);
			}
		}
		y += wide ? 6 : 5;
		let deferredUpi = false;
		if (includeUpi && s.upiId.trim()) {
			const balanceRow = (doc.balanceDue ?? 0) > 0 ? doc.totals.find((t) => t.label === REMAINING_LABEL) : void 0;
			const hasBalance = !!balanceRow;
			const paidFlag = statusVal === "PAID";
			let qrSize;
			if (wide) {
				const available = pageH - footH - 2 - y;
				const maxQr = 30;
				const minQr = 10;
				let candidate = maxQr;
				while (candidate > minQr) {
					if (estimateUpiPanelHeight({
						width: contentW,
						scale,
						variant: "wide",
						qrSize: candidate,
						hasBalance,
						paid: paidFlag
					}) <= available) break;
					candidate -= 1;
				}
				qrSize = candidate;
			}
			const requiredPanelH = estimateUpiPanelHeight({
				width: contentW,
				scale,
				variant: wide ? "wide" : "roll",
				qrSize,
				hasBalance,
				paid: paidFlag
			});
			if (wide && y + requiredPanelH > pageH - footH - 2) deferredUpi = true;
			else {
				const panelH = drawUpiPanel(pdf, {
					amount: doc.balanceDue ?? null,
					x: marginX,
					y,
					width: contentW,
					upiId: s.upiId,
					payeeName: s.upiPayeeName?.trim() || s.shopName,
					reference: doc.docNo,
					balanceText: balanceRow?.value ?? null,
					status: statusVal,
					scale,
					variant: wide ? "wide" : "roll",
					mono: !wantColor,
					apps: s.upiApps,
					prefillAmount: s.upiPrefillAmount,
					navy,
					gold,
					fill,
					green,
					...qrSize !== void 0 ? { qrSize } : {}
				});
				y += panelH + (wide ? 6 : 5);
			}
		}
		if (doc.note) {
			pdf.setFont("helvetica", "italic");
			pdf.setFontSize(smallFont * scale);
			pdf.setTextColor(90, 90, 90);
			const noteLines = pdf.splitTextToSize(`Note: ${doc.note}`, contentW);
			for (const line of noteLines) {
				pdf.text(line, marginX, y);
				y += smallFont * scale * .5;
			}
			y += 3;
		}
		if (footerText || addrLines.length) {
			pdf.setFillColor(...navy);
			pdf.rect(0, pageH - footH, width, footH, "F");
			pdf.setTextColor(255, 255, 255);
			pdf.setFont("helvetica", "normal");
			pdf.setFontSize(smallFont * scale);
			let fy = pageH - footH + footPad + smallFont * scale * .45;
			for (const line of addrLines) {
				pdf.text(line, width / 2, fy, { align: "center" });
				fy += addrLineH;
			}
			if (addrLines.length && footerText) fy += 1.5;
			if (footerText) pdf.text(fitTextToWidth(pdf, footerText, contentW), width / 2, fy, { align: "center" });
		}
		if (deferredUpi) {
			pdf.addPage([width, pageH]);
			const paymentY = kind === "a4" ? 24 : 18;
			const balanceRow = (doc.balanceDue ?? 0) > 0 ? doc.totals.find((t) => t.label === REMAINING_LABEL) : void 0;
			const panelH = drawUpiPanel(pdf, {
				amount: doc.balanceDue ?? null,
				x: marginX,
				y: paymentY,
				width: contentW,
				upiId: s.upiId,
				payeeName: s.upiPayeeName?.trim() || s.shopName,
				reference: doc.docNo,
				balanceText: balanceRow?.value ?? null,
				status: statusVal,
				scale,
				variant: "wide",
				apps: s.upiApps,
				prefillAmount: s.upiPrefillAmount,
				navy,
				gold,
				fill,
				green,
				qrSize: kind === "a4" ? 30 : 24
			});
			pdf.setFont("helvetica", "normal");
			pdf.setFontSize(smallFont * scale);
			pdf.setTextColor(...navy);
			pdf.text("Payment details", width / 2, paymentY - 7, { align: "center" });
			if (footerText || addrLines.length) {
				pdf.setFillColor(...navy);
				pdf.rect(0, pageH - footH, width, footH, "F");
				pdf.setTextColor(255, 255, 255);
				pdf.setFont("helvetica", "normal");
				pdf.setFontSize(smallFont * scale);
				let fy = pageH - footH + footPad + smallFont * scale * .45;
				for (const line of addrLines) {
					pdf.text(line, width / 2, fy, { align: "center" });
					fy += addrLineH;
				}
				if (addrLines.length && footerText) fy += 1.5;
				if (footerText) pdf.text(fitTextToWidth(pdf, footerText, contentW), width / 2, fy, { align: "center" });
			}
			y = Math.max(y, paymentY + panelH);
		}
		return y;
	};
	if (wide) {
		const height = paperInfo(s.paper).heightMm;
		const measured = renderBody(new E({
			unit: "mm",
			format: [width, height]
		}), height, false);
		const usableHeight = height - (wide ? 28 : 14);
		if (measured > usableHeight) scale = Math.max(.72, scale * (usableHeight / measured));
		const pdf = new E({
			unit: "mm",
			format: [width, height]
		});
		renderBody(pdf, height);
		return pdf;
	}
	const SCRATCH = 3e3;
	const height = renderBody(new E({
		unit: "mm",
		format: [width, SCRATCH]
	}), SCRATCH) + 14;
	const pdf = new E({
		unit: "mm",
		format: [width, height]
	});
	renderBody(pdf, height);
	return pdf;
}
function renderCondensed(doc, s) {
	const width = paperWidthMm(s);
	const scale = s.fontScale || 1;
	const marginX = 4;
	const contentW = width - 8;
	const sym = s.currencySymbol;
	const money = (v) => pmoney$1(v, sym);
	const renderBody = (pdf, pageH) => {
		let y = 6;
		const titleFont = 10 * scale;
		const bodyFont = 7 * scale;
		const smallFont = 6 * scale;
		if (s.showLogo && s.logo) {
			const logoH = 12;
			const logoW = logoH * (s.logo.width / s.logo.height);
			pdf.addImage(s.logo.dataUrl, imgFormat$1(s.logo.dataUrl), (width - logoW) / 2, y, logoW, logoH);
			y += 14;
		}
		pdf.setFont("helvetica", "bold");
		pdf.setFontSize(titleFont);
		pdf.setTextColor(20, 20, 20);
		const nameLines = pdf.splitTextToSize((s.shopName || "Receipt").toUpperCase(), contentW);
		for (const line of nameLines) {
			pdf.text(line, width / 2, y, { align: "center" });
			y += titleFont * .45;
		}
		if (s.headerLine) {
			pdf.setFont("helvetica", "normal");
			pdf.setFontSize(smallFont);
			pdf.text(fitTextToWidth(pdf, s.headerLine, contentW), width / 2, y, { align: "center" });
			y += smallFont * .55;
		}
		y += 1;
		pdf.setDrawColor(...RULE);
		pdf.setLineDashPattern([1, .8], 0);
		pdf.line(marginX, y, width - marginX, y);
		pdf.setLineDashPattern([], 0);
		y += 4;
		const field = (label, value) => {
			pdf.setFont("helvetica", "bold");
			pdf.setFontSize(bodyFont);
			pdf.setTextColor(20, 20, 20);
			pdf.text(`${label}:`, marginX, y);
			const labelW = pdf.getTextWidth(`${label}: `);
			pdf.setFont("helvetica", "normal");
			const maxW = contentW - labelW;
			pdf.text(fitTextToWidth(pdf, value, maxW), marginX + labelW, y);
			y += bodyFont * .6;
		};
		field("INV", doc.docNo);
		field("DATE", doc.dateText);
		if (doc.customer) field("CUST", doc.customer);
		if (doc.phone && s.showPhone) field("PH", doc.phone);
		y += 1;
		pdf.setLineDashPattern([1, .8], 0);
		pdf.line(marginX, y, width - marginX, y);
		pdf.setLineDashPattern([], 0);
		y += 4;
		pdf.setFont("helvetica", "bold");
		pdf.setFontSize(smallFont);
		const qtyTexts = doc.lines.map((l) => l.qty !== void 0 ? String(l.qty) : "");
		const amtTexts = doc.lines.map((l) => l.amountText ?? money(l.amount ?? 0));
		const valW = (t) => {
			pdf.setFont("helvetica", "normal");
			pdf.setFontSize(bodyFont);
			const w = pdf.getTextWidth(t);
			pdf.setFont("helvetica", "bold");
			pdf.setFontSize(smallFont);
			return w;
		};
		const qtyColW = Math.max(pdf.getTextWidth("QTY"), ...qtyTexts.map((t) => valW(t))) + 1.5;
		const amtColW = Math.max(pdf.getTextWidth("AMT"), ...amtTexts.map((t) => valW(t))) + 1.5;
		const amtX = width - marginX;
		const qtyX = amtX - amtColW - 3;
		const labelMaxW = Math.max(10, qtyX - qtyColW - 3 - marginX);
		pdf.text(fitTextToWidth(pdf, "ITEM", labelMaxW), marginX, y);
		pdf.text("QTY", qtyX, y, { align: "right" });
		pdf.text("AMT", amtX, y, { align: "right" });
		y += bodyFont * .6;
		pdf.setFont("helvetica", "normal");
		pdf.setFontSize(bodyFont);
		doc.lines.forEach((line, i) => {
			const labelLines = pdf.splitTextToSize(line.label, labelMaxW);
			pdf.text(labelLines[0] ?? "", marginX, y);
			pdf.text(fitTextToWidth(pdf, qtyTexts[i] ?? "", qtyColW), qtyX, y, { align: "right" });
			pdf.text(fitTextToWidth(pdf, amtTexts[i] ?? "", amtColW), amtX, y, { align: "right" });
			y += bodyFont * .62;
			for (let j = 1; j < labelLines.length; j++) {
				pdf.text(labelLines[j] ?? "", marginX, y);
				y += bodyFont * .62;
			}
			if (line.sub) {
				pdf.setFontSize(smallFont);
				for (const part of pdf.splitTextToSize(line.sub, contentW)) {
					pdf.text(part, marginX, y);
					y += smallFont * .62;
				}
				pdf.setFontSize(bodyFont);
			}
		});
		y += 1;
		pdf.setLineDashPattern([1, .8], 0);
		pdf.line(marginX, y, width - marginX, y);
		pdf.setLineDashPattern([], 0);
		y += 4;
		const grand = doc.totals.find((t) => t.strong);
		for (const t of doc.totals) {
			if (t.printHide) continue;
			const bold = t === grand;
			pdf.setFont("helvetica", bold ? "bold" : "normal");
			pdf.setFontSize(bold ? bodyFont * 1.15 : t.small ? bodyFont * .8 : bodyFont);
			const label = t.label.toUpperCase();
			if (pdf.getTextWidth(label) + pdf.getTextWidth(t.value) + 2 <= contentW) {
				pdf.text(label, marginX, y);
				pdf.text(t.value, width - marginX, y, { align: "right" });
			} else {
				const gap = (bold ? bodyFont * 1.15 : t.small ? bodyFont * .8 : bodyFont) * .5;
				const labels = pdf.splitTextToSize(label, contentW);
				const values = pdf.splitTextToSize(t.value, contentW);
				labels.forEach((part, k) => {
					if (k) y += gap;
					pdf.text(part, marginX, y);
				});
				for (const part of values) {
					y += gap;
					pdf.text(part, width - marginX, y, { align: "right" });
				}
			}
			y += (bold ? bodyFont * 1.15 : t.small ? bodyFont * .8 : bodyFont) * .65;
			if (bold) {
				pdf.setDrawColor(...RULE);
				pdf.line(marginX, y - 1, width - marginX, y - 1);
				y += 2.5;
			}
		}
		y += 2;
		if (doc.note) {
			pdf.setFont("helvetica", "italic");
			pdf.setFontSize(smallFont);
			const noteLines = pdf.splitTextToSize(`Note: ${doc.note}`, contentW);
			for (const line of noteLines) {
				pdf.text(line, marginX, y);
				y += smallFont * .6;
			}
			y += 2;
		}
		if (s.upiId.trim()) {
			const balanceRow = (doc.balanceDue ?? 0) > 0 ? doc.totals.find((t) => t.label === REMAINING_LABEL) : void 0;
			const statusVal = (doc.totals.find((t) => t.label === "Status")?.value || "").toUpperCase();
			const panelH = drawUpiPanel(pdf, {
				amount: doc.balanceDue ?? null,
				x: marginX,
				y,
				width: contentW,
				upiId: s.upiId,
				payeeName: s.upiPayeeName?.trim() || s.shopName,
				reference: doc.docNo,
				balanceText: balanceRow?.value ?? null,
				status: statusVal,
				scale,
				variant: "slim",
				apps: s.upiApps,
				prefillAmount: s.upiPrefillAmount,
				navy: NAVY,
				gold: GOLD,
				fill: LIGHT_FILL,
				green: GREEN
			});
			y += panelH + 2;
		}
		pdf.setLineDashPattern([1, .8], 0);
		pdf.setDrawColor(...RULE);
		pdf.line(marginX, y, width - marginX, y);
		pdf.setLineDashPattern([], 0);
		y += 4;
		pdf.setFont("helvetica", "bold");
		pdf.setFontSize(bodyFont);
		pdf.text("THANK YOU!", width / 2, y, { align: "center" });
		y += bodyFont * .6;
		if (s.footerLine) {
			pdf.setFont("helvetica", "normal");
			pdf.setFontSize(smallFont);
			pdf.text(fitTextToWidth(pdf, s.footerLine, contentW), width / 2, y, { align: "center" });
			y += smallFont * .6;
		}
		if (s.shopPhone && s.showPhone) {
			pdf.text(fitTextToWidth(pdf, s.shopPhone, contentW), width / 2, y, { align: "center" });
			y += smallFont * .6;
		}
		const cutFeedMm = Math.max(0, Math.min(40, s.cutFeedMm || 0));
		if (cutFeedMm) y += cutFeedMm;
		return y;
	};
	const SCRATCH = 3e3;
	const height = renderBody(new E({
		unit: "mm",
		format: [width, SCRATCH]
	}), SCRATCH) + 2;
	const pdf = new E({
		unit: "mm",
		format: [width, height]
	});
	renderBody(pdf, height);
	return pdf;
}
/** WhatsApp links get unreliable past this many characters once encoded. */
var WHATSAPP_SAFE_URL_CHARS = 6e3;
/** True when the encoded wa.me link is long enough that it may not open. */
var isLongForWhatsApp = (text) => encodeURIComponent(text).length > WHATSAPP_SAFE_URL_CHARS;
/** Symbols WhatsApp or the wa.me link can garble -> ASCII equivalents. */
function ascii(s) {
	return pdfSafeText(s).replace(/\r/g, "").replace(/\t/g, " ").replace(/[\u00a0\u2007\u202f]/g, " ").replace(/[\u00b7\u2022|]/g, "|").replace(/[\u00d7]/g, "x").replace(/[\u2013\u2014\u2212]/g, "-").replace(/\u2192/g, "->").replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, "\"").replace(/\u2026/g, "...").replace(/[\u200b-\u200d\ufeff]/g, "").replace(/ {2,}/g, " ").trim();
}
/** Free text typed by the user (names, items, notes). In WhatsApp the markup
* characters are removed so they cannot reformat the message. */
function userText(s, style) {
	let t = ascii(String(s ?? ""));
	if (style === "whatsapp") t = t.replace(/\*/g, "").replace(/_/g, " ").replace(/~/g, "-").replace(/`/g, "'").replace(/^[>\-\u2022]+\s*/, "").replace(/ {2,}/g, " ").trim();
	return t;
}
var bold = (style, s) => style === "whatsapp" && s ? `*${s}*` : s;
function render(rows, style) {
	const out = [];
	for (const r of rows) if (r.t === "blank") {
		if (out.length && out[out.length - 1] !== "") out.push("");
	} else if (r.s) out.push(r.t === "line" ? r.s : bold(style, r.s));
	while (out.length && out[out.length - 1] === "") out.pop();
	return out.join("\n");
}
/** "Chips - 2 kg x Rs 100 = Rs 200" */
function itemLine(l, n, o) {
	const label = userText(l.label, o.style) || "Item";
	const qty = l.qty !== void 0 && String(l.qty) !== "" ? String(l.qty) : "";
	const sub = l.sub ? userText(l.sub, o.style) : "";
	const qtyText = qty ? /^\d+$/.test(qty) ? `Qty ${qty}` : qty : "";
	const detail = sub && /^x\s/i.test(sub) && qty ? `${qty} ${sub}` : sub && qtyText && !/^Qty /.test(qtyText) && !sub.includes(qtyText) ? `${qtyText}, ${sub}` : sub || qtyText;
	const amount = l.amountText !== void 0 ? ascii(l.amountText) : l.amount !== void 0 ? ascii(o.formatAmount(l.amount)) : "";
	return `${n}. ${label}${detail ? ` - ${detail}` : ""}${amount ? ` = ${amount}` : ""}`;
}
var isAdjustment = (l) => l.amount !== void 0 && Number(l.amount) < 0;
function noteRows(note, style) {
	const parts = String(note ?? "").split("\n").map((p) => userText(p, style)).filter(Boolean);
	return parts.length ? [{ t: "blank" }, ...parts.map((p) => ({
		t: "line",
		s: p
	}))] : [];
}
function buildShareText(doc, o) {
	const style = o.style;
	const rows = [{
		t: "bold",
		s: userText(o.shopName, style)
	}];
	if (doc.details) {
		rows.push({
			t: "bold",
			s: ascii((doc.title ?? doc.kind).toUpperCase())
		});
		for (const d of doc.details) rows.push({
			t: "line",
			s: `${ascii(d.label)}: ${userText(d.value, style)}`
		});
		for (const t of doc.totals) if (t.strong) rows.push({
			t: "bold",
			s: `${ascii(t.label)}: ${ascii(t.value)}`
		});
		rows.push(...noteRows(doc.note, style));
		return render(rows, style);
	}
	rows.push({
		t: "line",
		s: ascii(`${doc.kind} ${doc.docNo} | ${doc.dateText}`)
	});
	if (doc.customer) rows.push({
		t: "line",
		s: `Customer: ${userText(doc.customer, style)}`
	});
	if (doc.phone && o.showPhone) rows.push({
		t: "line",
		s: `Phone: ${ascii(doc.phone)}`
	});
	const items = doc.lines.filter((l) => !isAdjustment(l));
	if (items.length) {
		rows.push({ t: "blank" }, {
			t: "head",
			s: "Items"
		});
		items.forEach((l, i) => rows.push({
			t: "line",
			s: itemLine(l, i + 1, o)
		}));
	}
	const snacksPaid = doc.lines.find((l) => isAdjustment(l) && /^snacks paid/i.test(l.label));
	const hasHidden = doc.totals.some((t) => t.printHide);
	const totals = doc.totals.filter((t) => (!t.printHide || t.label === "Paid") && !(hasHidden && t.label === "Status")).map((t) => ({
		label: ascii(t.label),
		value: t.label === "Mode" && doc.textMode ? ascii(doc.textMode) : ascii(t.value),
		strong: Boolean(t.strong) || t.label === "Remaining to be paid"
	}));
	const grandAt = totals.findIndex((t) => /^grand total$/i.test(t.label));
	const row = (t, label = t.label) => ({
		t: t.strong ? "bold" : "line",
		s: `${label}: ${t.value}`
	});
	if (grandAt >= 0) {
		const before = totals.slice(0, grandAt);
		const grand = totals[grandAt];
		rows.push({ t: "blank" }, {
			t: "head",
			s: "Amount"
		});
		for (const t of before) rows.push(row(t));
		rows.push({
			t: "bold",
			s: `Grand total: ${grand.value}`
		});
		const after = totals.slice(grandAt + 1);
		const advanceText = hasHidden ? void 0 : doc.textAdvance;
		if (after.length || advanceText) {
			rows.push({ t: "blank" }, {
				t: "head",
				s: "Payment"
			});
			let advanceDone = false;
			let snacksDone = false;
			for (const t of after) {
				if ((t.label === "Paid" || t.label === "Balance paid") && advanceText && !advanceDone) {
					rows.push({
						t: "line",
						s: `Advance collected: ${ascii(advanceText)}`
					});
					advanceDone = true;
				}
				if (t.label === "Paid" && snacksPaid && !snacksDone) {
					rows.push({
						t: "line",
						s: `Snacks paid: ${ascii(o.formatAmount(Math.abs(Number(snacksPaid.amount))))}`
					});
					snacksDone = true;
				}
				rows.push(row(t));
			}
			if (!advanceDone && advanceText) rows.push({
				t: "line",
				s: `Advance collected: ${ascii(advanceText)}`
			});
		}
	} else if (totals.length) {
		rows.push({ t: "blank" }, {
			t: "head",
			s: doc.kind === "Payment" ? "Payment" : "Summary"
		});
		for (const t of totals) rows.push(row(t));
	}
	rows.push(...noteRows(doc.note, style));
	const footer = userText(o.footerLine ?? "", style);
	if (footer) rows.push({ t: "blank" }, {
		t: "line",
		s: footer
	});
	return render(rows, style);
}
var receipt_exports = /* @__PURE__ */ __exportAll$1({
	billReceipt: () => billReceipt,
	billShareText: () => billShareText,
	bookingReceipt: () => bookingReceipt,
	buildReceiptPdf: () => buildReceiptPdf,
	buildReceiptPdfWithPhoto: () => buildReceiptPdfWithPhoto,
	customerStatementReceipt: () => customerStatementReceipt,
	downloadBillPdf: () => downloadBillPdf,
	downloadReceipt: () => downloadReceipt,
	paymentReceipt: () => paymentReceipt,
	printBillPdf: () => printBillPdf,
	printReceipt: () => printReceipt,
	receiptText: () => receiptText,
	safeFilePart: () => safeFilePart,
	shareBillPdf: () => shareBillPdf,
	shareReceipt: () => shareReceipt,
	snackSaleReceipt: () => snackSaleReceipt
});
/** PDF-safe money: helvetica has no rupee glyph, and receipts drop paise.
*  Handles negative amounts (used for the "Advance paid" / "Offer" line
*  items, which are shown as deductions) as "-Rs 500" rather than the
*  confusing "Rs -500". */
var pmoney = (n, symbol = readPrintSettings().currencySymbol) => {
	const v = rupees(n);
	const sym = (symbol || "Rs").trim();
	const prefix = sym ? `${sym} ` : "";
	return (v < 0 ? "-" : "") + prefix + Math.abs(v).toLocaleString("en-IN");
};
/** jsPDF's addImage wants an explicit format string matching the data URL's
* actual encoding — branding images may be PNG (small crisp logos/headers)
* or JPEG (large photo-like backgrounds, kept small via lossy compression). */
var imgFormat = (dataUrl) => dataUrl.startsWith("data:image/jpeg") ? "JPEG" : "PNG";
/** Line-height multipliers for the "compact / normal / relaxed" line-spacing
* setting, applied on top of the paper's base line height. */
var LINE_SPACING_SCALE = {
	compact: .85,
	normal: 1,
	relaxed: 1.2
};
/** Text darkness for the "light / normal / dark" density setting. Lower is
* darker (0 = pure black); mirrors a thermal printer's darkness dial. */
var DENSITY_SHADE = {
	light: 90,
	normal: 30,
	dark: 0
};
/** Builds a receipt PDF sized for the printer selected in Settings.
*
* When Settings has the "premium" template style on, this first tries the
* boxed/two-tone letterhead layout in receipt-premium.ts — it only covers
* A4/A5/80mm/58mm/50mm paper, so any other paper (Letter, 76mm, a custom
* roll width) silently falls through to the classic renderer below, same as
* if "classic" had been selected. */
function buildReceiptPdf(docIn, s = readPrintSettings()) {
	const doc = rupeeSafe(docIn);
	if (s.templateStyle === "premium" && !doc.details) {
		const premium = buildPremiumReceiptPdf(doc, s);
		if (premium) return premium;
	}
	const paper = paperInfo(s.paper);
	const width = paperWidthMm(s);
	const wide = paper.kind === "sheet";
	const scale = s.fontScale || 1;
	const spacing = LINE_SPACING_SCALE[s.lineSpacing] || 1;
	const shade = DENSITY_SHADE[s.density] ?? 30;
	const lineH = (wide ? 6 : 5) * scale * spacing;
	const showBranding = s.showLogo;
	const salesArtwork = !doc.details;
	const showFullBackground = showBranding && wide && paper.id === "a4" && !!s.background && salesArtwork;
	const showRollHeader = showBranding && !wide && !!s.rollHeader && salesArtwork;
	const showBanner = showBranding && wide && !!s.banner && !showFullBackground;
	const showLogo = showBranding && !!s.logo && !showBanner && !showFullBackground && !showRollHeader;
	const marginX = s.marginMm > 0 ? Math.min(s.marginMm, width / 3) : wide ? showFullBackground ? 20 : 12 : 5;
	const rollHeaderMaxW = width - marginX * 2;
	const rollHeaderNaturalH = showRollHeader && s.rollHeader ? rollHeaderMaxW * (s.rollHeader.height / s.rollHeader.width) : 0;
	const MAX_ROLL_HEADER_HEIGHT_MM = 45;
	const ROLL_ART_VISIBLE_FRACTION = .84;
	const rollHeaderH = Math.min(rollHeaderNaturalH, MAX_ROLL_HEADER_HEIGHT_MM);
	const rollHeaderDrawW = showRollHeader && s.rollHeader && rollHeaderNaturalH > MAX_ROLL_HEADER_HEIGHT_MM ? rollHeaderH * (s.rollHeader.width / s.rollHeader.height) : rollHeaderMaxW;
	const cutFeedMm = wide ? 0 : Math.max(0, Math.min(40, s.cutFeedMm || 0));
	const renderBody = (pdf, pageHeightMm) => {
		let y = wide ? 16 : 10;
		const bodyFont = wide ? 10 : 8;
		const noteFont = wide ? 8 : 7;
		const center = (text, size, bold = false) => {
			pdf.setFont("helvetica", bold ? "bold" : "normal");
			pdf.setFontSize(size * scale);
			pdf.text(text, width / 2, y, { align: "center" });
			y += lineH;
		};
		const centerFit = (text, size, bold = true) => {
			pdf.setFont("helvetica", bold ? "bold" : "normal");
			const maxW = width - marginX * 2;
			let fitSize = size;
			pdf.setFontSize(fitSize * scale);
			while (fitSize > size * .7 && pdf.getTextWidth(text) > maxW) {
				fitSize -= .5;
				pdf.setFontSize(fitSize * scale);
			}
			const lines = pdf.splitTextToSize(text, maxW);
			for (const line of lines) center(line, fitSize, bold);
		};
		const fitToWidth = (text, maxW) => {
			const safeMaxW = Math.max(4, maxW);
			if (pdf.getTextWidth(text) <= safeMaxW) return text;
			let t = text;
			while (t.length > 1 && pdf.getTextWidth(`${t}…`) > safeMaxW) t = t.slice(0, -1);
			return `${t}…`;
		};
		const left = (text, size = bodyFont, bold = false) => {
			pdf.setFont("helvetica", bold ? "bold" : "normal");
			pdf.setFontSize(size * scale);
			pdf.text(fitToWidth(text, width - marginX * 2), marginX, y);
			y += lineH - .6;
		};
		const row = (l, r, bold = false, small = false) => {
			pdf.setFont("helvetica", bold ? "bold" : "normal");
			pdf.setFontSize(bodyFont * scale * (small ? .8 : 1));
			const rW = pdf.getTextWidth(r);
			const maxLabelW = Math.max(6, width - marginX * 2 - rW - 1.5);
			pdf.text(fitToWidth(l, maxLabelW), marginX, y);
			pdf.text(r, width - marginX, y, { align: "right" });
			y += lineH - .6;
		};
		const rule = () => {
			pdf.setDrawColor(120);
			pdf.line(marginX, y - 3, width - marginX, y - 3);
			y += 1.5;
		};
		const dashedRule = () => {
			pdf.setDrawColor(120);
			pdf.setLineDashPattern([wide ? 1.5 : 1, wide ? 1.2 : .8], 0);
			pdf.line(marginX, y - 3, width - marginX, y - 3);
			pdf.setLineDashPattern([], 0);
			y += 1.5;
		};
		pdf.setFont("helvetica", "bold");
		pdf.setFontSize(bodyFont * scale);
		const labelColW = Math.min((width - marginX * 2) * .5, Math.max(wide ? 24 : 17, ...(doc.details ? doc.details.map((d) => d.label) : [
			"Bill To",
			"Phone",
			"Email",
			"Date",
			`${doc.kind} No.`
		]).map((l) => pdf.getTextWidth(l) + 2.5)));
		const field = (label, value, size = bodyFont, bold = false) => {
			pdf.setFont("helvetica", "bold");
			pdf.setFontSize(size * scale);
			pdf.text(label, marginX, y);
			pdf.setFont("helvetica", bold ? "bold" : "normal");
			const availW = Math.max(6, width - marginX - (marginX + labelColW));
			pdf.text(fitToWidth(`: ${value}`, availW), marginX + labelColW, y);
			y += lineH - .6;
		};
		const noColW = (wide ? 9 : 7) * scale;
		const tableGap = Math.max(1.5, scale * (wide ? 1.8 : 1.2));
		const contentW = width - marginX * 2;
		const moneyText = (value) => pmoney(value, s.currencySymbol);
		pdf.setFont("helvetica", "normal");
		pdf.setFontSize(bodyFont * scale);
		const itemQtys = ["QTY", ...doc.lines.map((line) => line.qty === void 0 ? "" : String(line.qty))];
		const amountHeader = wide ? "AMOUNT" : "AMT";
		const itemAmounts = [amountHeader, ...doc.lines.map((line) => line.amountText ?? moneyText(line.amount ?? 0))];
		const widest = (values) => Math.max(...values.map((value) => pdf.getTextWidth(value)));
		const qtyColW = Math.min(contentW * (wide ? .24 : .35), Math.max(7 * scale, widest(itemQtys)));
		const amountColW = Math.min(Math.max(contentW - noColW - 6, 12 * scale), Math.max(12 * scale, widest(itemAmounts)));
		const numericW = qtyColW + amountColW + tableGap;
		const normalLabelW = contentW - noColW - numericW - tableGap;
		const compactThermalTable = !wide && normalLabelW < 10 * scale;
		const itemRow = (no, label, qty, amount, bold = false) => {
			pdf.setFont("helvetica", bold ? "bold" : "normal");
			pdf.setFontSize(bodyFont * scale);
			const amountText = fitToWidth(amount, amountColW);
			const qtyText = fitToWidth(qty, qtyColW);
			const qtyX = width - marginX - amountColW - tableGap;
			const labelMaxW = compactThermalTable ? Math.max(10, contentW - noColW - tableGap) : Math.max(6, normalLabelW);
			const wrapped = pdf.splitTextToSize(label, labelMaxW);
			const labelLines = wrapped.length <= 2 ? wrapped : [wrapped[0] ?? "", fitToWidth(wrapped.slice(1).join(" "), labelMaxW)];
			pdf.text(no, marginX, y);
			pdf.text(labelLines[0] ?? "", marginX + noColW, y);
			if (!compactThermalTable) {
				pdf.text(qtyText, qtyX, y, { align: "right" });
				pdf.text(amountText, width - marginX, y, { align: "right" });
			}
			y += lineH - .6;
			for (let li = 1; li < labelLines.length; li++) {
				pdf.text(labelLines[li] ?? "", marginX + noColW, y);
				y += lineH - .6;
			}
			if (compactThermalTable) {
				const compactQtyW = Math.max(6, contentW - pdf.getTextWidth(amountText) - tableGap);
				pdf.text(fitToWidth(qtyText, compactQtyW), marginX, y);
				pdf.text(amountText, width - marginX, y, { align: "right" });
				y += lineH - .6;
			}
		};
		const TABLE_HEADER_FILL = [
			223,
			240,
			231
		];
		const TABLE_HEADER_TEXT = [
			21,
			105,
			60
		];
		const TABLE_ZEBRA_FILL = [
			246,
			248,
			247
		];
		const TABLE_RULE = 205;
		const sheetItemTable = (lines) => {
			const qtyX = width - marginX - amountColW - tableGap;
			const labelX = marginX + noColW;
			const labelColW = Math.max(10, qtyX - qtyColW - tableGap - labelX);
			const rowLineH = lineH - .6;
			const fontMm = bodyFont * scale * .3528;
			const topPad = fontMm * .8;
			const bottomPad = fontMm * .4;
			pdf.setFont("helvetica", "normal");
			pdf.setFontSize(bodyFont * scale);
			const rows = lines.map((it) => ({
				it,
				labelLines: pdf.splitTextToSize(it.label || "", labelColW).slice(0, 2)
			}));
			const headerBaseline = y;
			const headerTop = headerBaseline - topPad;
			const headerBottom = headerBaseline + bottomPad;
			pdf.setFillColor(...TABLE_HEADER_FILL);
			pdf.rect(marginX, headerTop, width - marginX * 2, headerBottom - headerTop, "F");
			pdf.setFont("helvetica", "bold");
			pdf.setFontSize(bodyFont * scale);
			pdf.setTextColor(...TABLE_HEADER_TEXT);
			pdf.text("#", marginX + 1, headerBaseline);
			pdf.text("ITEM", labelX, headerBaseline);
			pdf.text("QTY", qtyX, headerBaseline, { align: "right" });
			pdf.text("AMOUNT", width - marginX, headerBaseline, { align: "right" });
			pdf.setTextColor(shade);
			pdf.setDrawColor(TABLE_RULE);
			pdf.line(marginX, headerBottom, width - marginX, headerBottom);
			let nextBaseline = headerBottom + topPad;
			rows.forEach(({ it, labelLines }, i) => {
				const lineCount = Math.max(1, labelLines.length);
				const firstBaseline = nextBaseline;
				const lastLabelBaseline = firstBaseline + (lineCount - 1) * rowLineH;
				const subBaseline = it.sub ? lastLabelBaseline + rowLineH * .85 : null;
				const lastBaseline = subBaseline ?? lastLabelBaseline;
				const bandTop = firstBaseline - topPad;
				const bandBottom = lastBaseline + bottomPad;
				if (i % 2 === 1) {
					pdf.setFillColor(...TABLE_ZEBRA_FILL);
					pdf.rect(marginX, bandTop, width - marginX * 2, bandBottom - bandTop, "F");
				}
				pdf.setFont("helvetica", "normal");
				pdf.setFontSize(bodyFont * scale);
				pdf.setTextColor(shade);
				pdf.text(String(i + 1), marginX + 1, firstBaseline);
				labelLines.forEach((line, li) => pdf.text(line, labelX, firstBaseline + li * rowLineH));
				const qty = it.qty !== void 0 ? String(it.qty) : "";
				pdf.text(fitToWidth(qty, qtyColW), qtyX, firstBaseline, { align: "right" });
				pdf.text(fitToWidth(it.amountText ?? moneyText(it.amount ?? 0), amountColW), width - marginX, firstBaseline, { align: "right" });
				if (it.sub && subBaseline !== null) {
					pdf.setFontSize((wide ? 9 : 7) * scale);
					pdf.text(fitToWidth(`   ${it.sub}`, labelColW), labelX, subBaseline);
					pdf.setFontSize(bodyFont * scale);
				}
				pdf.setDrawColor(TABLE_RULE);
				pdf.line(marginX, bandBottom, width - marginX, bandBottom);
				nextBaseline = bandBottom + topPad;
			});
			y = nextBaseline;
		};
		if (showFullBackground && s.background) {
			pdf.addImage(s.background.dataUrl, imgFormat(s.background.dataUrl), 0, 0, width, pageHeightMm);
			y = s.a4ContentTopMm;
		} else if (showBanner && s.banner) {
			const maxW = width - marginX * 2;
			const maxH = 28;
			let drawW = maxW;
			let drawH = drawW * (s.banner.height / s.banner.width);
			if (drawH > maxH) {
				drawH = maxH;
				drawW = drawH * (s.banner.width / s.banner.height);
			}
			pdf.addImage(s.banner.dataUrl, imgFormat(s.banner.dataUrl), (width - drawW) / 2, y, drawW, drawH);
			y += drawH + 3;
		} else if (showLogo && s.logo) {
			const drawH = wide ? 20 : 14;
			const drawW = drawH * (s.logo.width / s.logo.height);
			pdf.addImage(s.logo.dataUrl, imgFormat(s.logo.dataUrl), (width - drawW) / 2, y, drawW, drawH);
			const nameCapMm = (wide ? 16 : 12) * scale * .3528 * .72;
			y += drawH + Math.max(wide ? 6 : 4, nameCapMm + 2.5);
		} else if (showRollHeader && s.rollHeader) {
			const drawY = 3;
			const visH = rollHeaderH * ROLL_ART_VISIBLE_FRACTION;
			pdf.saveGraphicsState();
			pdf.rect(0, drawY, width, visH, null);
			pdf.clip();
			pdf.discardPath();
			pdf.addImage(s.rollHeader.dataUrl, imgFormat(s.rollHeader.dataUrl), (width - rollHeaderDrawW) / 2, drawY, rollHeaderDrawW, rollHeaderH);
			pdf.restoreGraphicsState();
			y = drawY + visH + 3;
		}
		pdf.setTextColor(21, 105, 60);
		if (!showBanner && !showFullBackground && !showRollHeader) centerFit((s.shopName || "Chennai Soccer & Sports School").toUpperCase(), wide ? 16 : 12, true);
		pdf.setTextColor(shade);
		if (!showFullBackground && !showRollHeader) {
			if (s.headerLine) center(s.headerLine, wide ? 9 : 7);
			if (s.shopAddress.trim()) {
				pdf.setFont("helvetica", "normal");
				pdf.setFontSize((wide ? 9 : 7) * scale);
				for (const line of pdf.splitTextToSize(s.shopAddress.trim(), width - marginX * 2)) center(line, wide ? 9 : 7);
			}
			if (s.shopPhone.trim()) center(`Ph: ${s.shopPhone.trim()}`, wide ? 9 : 7);
			if (s.shopEmail.trim()) center(s.shopEmail.trim(), wide ? 9 : 7);
		}
		const app = readAppSettings();
		if (app.gstinEnabled && app.gstin) center(`GSTIN: ${app.gstin}`, wide ? 8 : 6);
		if (app.fssaiEnabled && app.fssaiNumber) center(`FSSAI: ${app.fssaiNumber}`, wide ? 8 : 6);
		if (!wide && !showRollHeader) y += 4;
		y += 1;
		if (!showFullBackground) {
			dashedRule();
			y += wide ? 2.5 : 2;
			centerFit((doc.title ?? doc.kind).toUpperCase(), wide ? 14 : 11, true);
			rule();
		} else rule();
		y += .5;
		if (doc.details) {
			const valueX = marginX + labelColW;
			const valueW = Math.max(6, width - marginX - valueX);
			for (const d of doc.details) {
				pdf.setFont("helvetica", "bold");
				let labelPt = bodyFont * scale;
				pdf.setFontSize(labelPt);
				while (pdf.getTextWidth(d.label) > labelColW - 1.5 && labelPt > 5) {
					labelPt -= .25;
					pdf.setFontSize(labelPt);
				}
				pdf.text(d.label, marginX, y);
				pdf.setFontSize(bodyFont * scale);
				pdf.setFont("helvetica", d.strong ? "bold" : "normal");
				const sepW = pdf.getTextWidth(": ");
				const wrapped = pdf.splitTextToSize(d.value, Math.max(6, valueW - sepW));
				(wrapped.length <= 3 ? wrapped : [
					wrapped[0] ?? "",
					wrapped[1] ?? "",
					fitToWidth(wrapped.slice(2).join(" "), Math.max(6, valueW - sepW))
				]).forEach((line, i) => {
					pdf.text(i === 0 ? `: ${line}` : line, i === 0 ? valueX : valueX + sepW, y);
					y += lineH - .6;
				});
			}
			y += 1;
			rule();
			for (const t of doc.totals) if (t.strong) row(t.label, t.value, true);
		} else {
			if (doc.customer) field("Bill To", doc.customer);
			if (doc.phone && s.showPhone) field("Phone", doc.phone);
			if (doc.email) field("Email", doc.email);
			field("Date", doc.dateText);
			field(`${doc.kind} No.`, doc.docNo);
			y += 1;
			rule();
			if (wide) {
				y += 1;
				sheetItemTable(doc.lines);
			} else {
				itemRow("#", "ITEM", "QTY", amountHeader, true);
				y += 1;
				doc.lines.forEach((it, i) => {
					itemRow(String(i + 1), it.label, it.qty !== void 0 ? String(it.qty) : "", it.amountText ?? moneyText(it.amount ?? 0));
					if (it.sub) left(`   ${it.sub}`, wide ? 9 : 7, false);
				});
			}
			y += 1;
			rule();
			for (const t of doc.totals.filter((x) => !x.printHide)) row(t.label, t.label === "Status" ? t.value.toUpperCase() : t.value, t.strong, t.small);
		}
		if (doc.note) {
			y += 1;
			left(`Note: ${doc.note}`, noteFont);
		}
		y += 2;
		if (!showFullBackground) {
			rule();
			if (s.footerLine && !doc.details) center(s.footerLine, wide ? 10 : 8);
		}
		if (cutFeedMm) y += cutFeedMm;
		return y;
	};
	if (wide) {
		const height = paper.heightMm;
		const pdf = new E({
			unit: "mm",
			format: [width, height]
		});
		renderBody(pdf, height);
		return pdf;
	}
	const SCRATCH_HEIGHT_MM = 3e3;
	const height = renderBody(new E({
		unit: "mm",
		format: [width, SCRATCH_HEIGHT_MM]
	}), SCRATCH_HEIGHT_MM) + 2;
	const pdf = new E({
		unit: "mm",
		format: [width, height]
	});
	renderBody(pdf, height);
	return pdf;
}
/**
* `buildReceiptPdf` plus, when the record has an attached photo
* (`doc.photoPath` — expenses and investments), that photo as the last
* page(s). Every Print / PDF / Share path builds its PDF through this so the
* photo always follows the receipt.
*
* A photo that can't be read must not stop the receipt itself from printing
* or sharing, so by default that case warns and carries on without it;
* `strict` makes it throw instead (used by the explicit "PDF" export, which
* promises the photo is in the file).
*/
async function buildReceiptPdfWithPhoto(doc, s = readPrintSettings(), opts = {}) {
	const pdf = buildReceiptPdf(doc, s);
	if (!doc.photoPath) return pdf;
	try {
		const { appendReceiptPhotoPages } = await import("./receipt-photo-BbsWZaFu.mjs");
		await appendReceiptPhotoPages(pdf, doc.photoPath, doc.docNo, s);
	} catch (e) {
		if (opts.strict) throw e;
		toast.warning("Receipt photo not added", { description: `${e instanceof Error ? e.message : String(e)} The receipt itself is unaffected.` });
	}
	return pdf;
}
/**
* Saves the receipt PDF. In the browser/PWA this is jsPDF's own Blob-download
* `save()`. In the desktop shell it writes straight into the app's shared
* `Invoices/` folder (see `saveToInvoicesFolder` in desktop.ts) and reveals
* the file in Explorer — no Save dialog, so every bill PDF lands in one
* predictable place instead of scattered across whatever folder the user
* last browsed to. Kept async so both branches share one call site;
* existing unawaited callers (`downloadBillPdf`, print/share fallbacks below)
* keep working unchanged.
*
* Returns `false` when the save genuinely failed (currently only reachable
* on Android, via `saveExportFile`) so callers can skip a false-positive
* "saved"/"shared" message instead of always assuming success.
*/
async function downloadReceipt(doc, s = readPrintSettings(), section) {
	const pdf = await buildReceiptPdfWithPhoto(doc, s);
	if (isAndroid()) {
		const bytes = pdf.output("arraybuffer");
		const result = await saveExportFile(new Uint8Array(bytes), `${doc.fileName}.pdf`, "application/pdf");
		if (result.saved) toast.success("PDF saved to Downloads", { description: `${doc.fileName}.pdf` });
		else toast.error("Couldn't save PDF", { description: result.error ?? `${doc.fileName}.pdf` });
		return result.saved;
	}
	if (isDesktop()) {
		const bytes = pdf.output("arraybuffer");
		const abs = await saveToInvoicesFolder(new Uint8Array(bytes), `${doc.fileName}.pdf`, section);
		await revealInFolder(abs);
		toast.success("PDF saved", { description: `${doc.fileName}.pdf` });
		return true;
	}
	pdf.save(`${doc.fileName}.pdf`);
	toast.success("PDF downloaded", { description: `${doc.fileName}.pdf` });
	return true;
}
/** Prints one loaded PDF frame and removes it before the next copy starts. */
function printPdfFrame(url) {
	return new Promise((resolve) => {
		const frame = document.createElement("iframe");
		let finished = false;
		const finish = (printed) => {
			if (finished) return;
			finished = true;
			window.clearTimeout(loadTimeout);
			frame.remove();
			resolve(printed);
		};
		const loadTimeout = window.setTimeout(() => finish(false), 2e4);
		frame.style.cssText = "position:fixed;left:0;top:0;width:800px;height:1000px;border:0;opacity:0;pointer-events:none;z-index:-1";
		frame.onload = () => {
			try {
				const printWindow = frame.contentWindow;
				if (!printWindow) throw new Error("Print frame is unavailable");
				let afterPrintFired = false;
				printWindow.addEventListener("afterprint", () => {
					afterPrintFired = true;
					finish(true);
				}, { once: true });
				printWindow.focus();
				printWindow.print();
				window.setTimeout(() => {
					if (!afterPrintFired) finish(false);
				}, 3e3);
			} catch {
				finish(false);
			}
		};
		frame.src = url;
		document.body.appendChild(frame);
	});
}
/** Opens the print dialog with one serialized job per requested copy. */
async function printReceipt(doc, settings = readPrintSettings(), section) {
	const s = isAndroid() && settings.printMethod !== "system" ? {
		...settings,
		printMethod: "system"
	} : settings;
	const pdf = await buildReceiptPdfWithPhoto(doc, s);
	const url = pdf.output("bloburl");
	const desktopSave = isDesktop() && !isAndroid() ? saveToInvoicesFolder(new Uint8Array(pdf.output("arraybuffer")), `${doc.fileName}.pdf`, section).catch(() => void 0) : void 0;
	const openSavedOrPreview = async (failureMessage) => {
		const savedPath = await desktopSave;
		if (savedPath) try {
			const { openPath } = await import("../_libs/tauri-apps__plugin-opener.mjs").then((n) => n.t);
			await openPath(savedPath);
			URL.revokeObjectURL(url);
			return;
		} catch {}
		if (!window.open(url, "_blank", "noopener")) {
			toast.error(failureMessage, { description: isDesktop() ? void 0 : "Allow pop-ups for the app, then try again." });
			URL.revokeObjectURL(url);
			return;
		}
		window.setTimeout(() => URL.revokeObjectURL(url), 6e4);
	};
	if (s.printMethod === "pdf") {
		await openSavedOrPreview("Couldn't open receipt for printing");
		return;
	}
	if (s.printMethod === "named-printer") {
		if (!isDesktop() || isAndroid()) {
			toast.error("Direct printer selection needs the Windows desktop app", { description: "Switch to PDF print or Default print in Print Settings." });
			URL.revokeObjectURL(url);
			return;
		}
		const savedPath = await desktopSave;
		if (!savedPath) {
			toast.error("Couldn't save the receipt to print it", { description: "Switch to PDF print or Default print in Print Settings, then try again." });
			URL.revokeObjectURL(url);
			return;
		}
		try {
			const { printFileToPrinter } = await import("./printers-DyT-lK6H.mjs");
			for (let i = 0; i < Math.max(1, Math.min(5, Math.round(s.copies || 1))); i++) await printFileToPrinter(savedPath, s.selectedPrinter);
		} catch (err) {
			toast.error("Couldn't print to the chosen printer", {
				description: `${err instanceof Error ? err.message : String(err)} — switch to PDF print or Default print in Print Settings, or try again.`,
				duration: 1e4
			});
		}
		URL.revokeObjectURL(url);
		return;
	}
	if (isAndroid()) {
		const bytes = new Uint8Array(pdf.output("arraybuffer"));
		const result = await printPdfFile(bytes, `${doc.fileName}.pdf`);
		URL.revokeObjectURL(url);
		if (result.printed) return;
		const saved = await saveExportFile(bytes, `${doc.fileName}.pdf`, "application/pdf", true);
		toast.error("Couldn't open the Android print dialog", {
			description: saved.saved ? `${result.error ?? "Unknown error"} — the PDF was saved to Downloads and opened instead.` : result.error ?? saved.error ?? "Unknown error",
			duration: 1e4
		});
		return;
	}
	const copies = Math.max(1, Math.min(5, Math.round(s.copies || 1)));
	let printed = true;
	if (isDesktop() && !isAndroid()) {
		let failureReason = null;
		try {
			printed = await printPdfBytesAsImages(new Uint8Array(pdf.output("arraybuffer")), copies);
		} catch (err) {
			printed = false;
			failureReason = err instanceof Error ? err.message : String(err);
		}
		URL.revokeObjectURL(url);
		if (!printed) toast.error("Couldn't open the Windows print dialog", {
			description: failureReason ? `${failureReason} — switch to PDF print in Print Settings, or try again.` : "Switch to PDF print in Print Settings, then try again.",
			duration: 1e4
		});
		return;
	}
	for (let i = 0; i < copies; i++) {
		printed = await printPdfFrame(url);
		if (!printed) break;
	}
	if (!printed) {
		toast.error("Couldn't open the printer dialog", { description: "Switch to PDF print in Print Settings, then try again." });
		URL.revokeObjectURL(url);
		return;
	}
	URL.revokeObjectURL(url);
}
async function shareReceipt(doc, fallbackUrl, s = readPrintSettings(), section) {
	const blob = (await buildReceiptPdfWithPhoto(doc, s)).output("blob");
	const file = new File([blob], `${doc.fileName}.pdf`, { type: "application/pdf" });
	const nav = navigator;
	if (isDesktop() && !isAndroid()) {
		await downloadReceipt(doc, s, section);
		await openExternal(fallbackUrl);
		return "fallback";
	}
	if (nav.canShare?.({ files: [file] }) && nav.share) try {
		await nav.share({
			files: [file],
			title: `${BUSINESS_NAME} ${doc.docNo}`
		});
		return "shared";
	} catch {
		return "cancelled";
	}
	if (isAndroid()) {
		if (!await downloadReceipt(doc, s, section)) return "cancelled";
		await openExternal(fallbackUrl);
		return "fallback";
	}
	downloadReceipt(doc, s, section);
	await openExternal(fallbackUrl);
	return "fallback";
}
/** Swaps the rupee sign (which the PDF fonts cannot draw) for "Rs " in every
* printed text of a document. Display only. */
function rupeeSafe(doc) {
	return {
		...doc,
		lines: doc.lines.map((l) => ({
			...l,
			label: pdfSafeText(l.label),
			...l.sub !== void 0 ? { sub: pdfSafeText(l.sub) } : {},
			...l.amountText !== void 0 ? { amountText: pdfSafeText(l.amountText) } : {}
		})),
		totals: doc.totals.map((t) => ({
			...t,
			label: pdfSafeText(t.label),
			value: pdfSafeText(t.value)
		})),
		...doc.note ? { note: pdfSafeText(doc.note) } : {},
		...doc.details ? { details: doc.details.map((d) => ({
			...d,
			label: pdfSafeText(d.label),
			value: pdfSafeText(d.value)
		})) } : {}
	};
}
var billReceipt = (bill, tabEntries) => rupeeSafe(billReceiptRaw(bill, tabEntries ?? receiptTabEntries()));
var bookingReceipt = (b, tabEntries) => rupeeSafe(bookingReceiptRaw(b, tabEntries ?? receiptTabEntries()));
var snackSaleReceipt = (s, tabEntries) => rupeeSafe(snackSaleReceiptRaw(s, tabEntries ?? receiptTabEntries()));
/** The printed status word: the SAME vocabulary the Bills screen and the
* Excel export use (Cancelled / Moved to dues / Pending / Paid), not the raw
* stored word. */
function billPrintStatus(cancelled, movedToDues, due) {
	if (cancelled) return "CANCELLED";
	if (movedToDues) return "MOVED TO DUES";
	return due > 0 ? "PENDING" : "PAID";
}
function billReceiptRaw(bill, tabEntries) {
	const taxLines = billTaxLines(bill);
	const grandTotal = billGrossTotal(bill);
	const taxAmount = grandTotal - rupees(bill.total);
	const paid = billPaidAmount(bill);
	const ownDue = Math.max(0, grandTotal - paid);
	const cancelledBill = isCancelled(bill);
	const onTabAmount = cancelledBill ? 0 : (bill.payment_mode ?? "") === "On tab" ? ownDue : Math.min(ownDue, tabEntries ? netTabAmountFor(tabEntries, TAB_REF_BILL, bill.id) : 0);
	const due = cancelledBill ? 0 : Math.max(0, ownDue - onTabAmount);
	const movedToDues = ownDue > 0 && onTabAmount > 0 && due === 0;
	const merged = mergedBillBreakdown({
		breakdown: bill.merged_breakdown,
		paid,
		grandTotal,
		itemCount: bill.items.length
	});
	const received = modeBreakdown(receiptPaymentRows("bill", bill.id));
	const showReceived = Boolean(merged) && received.total > 0;
	const turfPaid = modeBreakdownOf(bill.merged_breakdown?.turf_modes);
	const turfFirst = modeBreakdownOf(bill.merged_breakdown?.turf_first_modes);
	const turfAdvanceDetail = bill.merged_breakdown?.turf_first_modes ? turfFirst.detail : turfPaid.detail;
	const turfBalanceModes = bill.merged_breakdown?.turf_balance_modes;
	const turfBalanceDetail = turfBalanceModes ? modeBreakdownOf(turfBalanceModes).detail : "";
	const remainingView = remainingSummary({
		grandTotal,
		advances: merged ? merged.advancePaid + merged.snacksPaid : paid ? Math.min(paid, receiptAdvanceAmount("bill", bill.id, paid)) : 0,
		paid,
		fmt: pmoney,
		cancelled: cancelledBill,
		onTab: onTabAmount > 0,
		onTabAmount,
		payments: receiptPaymentRows("bill", bill.id),
		fallbackMode: bill.payment_mode,
		fallbackDate: bill.bill_date,
		fmtDate: formatDMY
	});
	const modeValue = showReceived ? received.split ? `Split (${received.modes.map((m) => m.mode).join(" + ")})` : received.modes[0]?.mode ?? "" : remainingView.modeLabel ?? bill.payment_mode;
	paperInfo(readPrintSettings().paper).kind;
	return {
		kind: "Bill",
		docNo: bill.invoice_no,
		dateText: formatDMY(bill.bill_date),
		customer: bill.customer_name,
		phone: bill.customer_phone,
		lines: merged ? [
			...merged.groups.flatMap((g) => bill.items.slice(g.start, g.end).map((it) => ({
				label: g.kind === "snack" ? `Snacks \u2014 ${it.item || "Item"}` : it.item || "Item",
				sub: g.kind === "snack" && g.bill_no ? `${g.bill_no} \u00b7 ${it.qty} ${it.unit ?? "kg"} x ${pmoney(it.rate)}` : `${it.qty} ${it.unit ?? "kg"} x ${pmoney(it.rate)}`,
				qty: `${it.qty} ${it.unit ?? "kg"}`,
				amount: it.total
			}))),
			...bill.discount ? [{
				label: "Offer / Discount",
				amount: -bill.discount
			}] : [],
			...merged.advancePaid > 0 ? [{
				label: "Advance paid",
				...turfAdvanceDetail ? { sub: turfAdvanceDetail } : {},
				amount: -merged.advancePaid
			}] : [],
			...merged.turfBalancePaid > 0 ? [{
				label: "Balance paid",
				...turfBalanceDetail ? { sub: turfBalanceDetail } : {},
				amount: -merged.turfBalancePaid
			}] : [],
			...merged.snacksPaid > 0 ? [{
				label: "Snacks paid",
				amount: -merged.snacksPaid
			}] : []
		] : [
			...bill.items.map((it) => ({
				label: it.item || "Item",
				sub: `${it.qty} ${it.unit ?? "kg"} x ${pmoney(it.rate)}`,
				qty: `${it.qty} ${it.unit ?? "kg"}`,
				amount: it.total
			})),
			...bill.discount ? [{
				label: "Offer / Discount",
				amount: -bill.discount
			}] : [],
			...paid ? [{
				label: "Advance paid",
				...remainingView.advanceDetail ? { sub: remainingView.advanceDetail } : {},
				amount: -Math.min(paid, receiptAdvanceAmount("bill", bill.id, paid))
			}] : [],
			...remainingView.balancePaid > 0 ? [{
				label: "Balance paid",
				...remainingView.balanceModeText ? { sub: remainingView.balanceModeText } : {},
				amount: -remainingView.balancePaid
			}] : []
		],
		totals: [
			{
				label: "Subtotal",
				value: pmoney(bill.subtotal)
			},
			...bill.discount ? [{
				label: "Discount",
				value: "-" + pmoney(bill.discount)
			}] : [],
			...taxAmount > 0 ? [{
				label: "Taxable Amount",
				value: pmoney(bill.total)
			}, ...taxLines.map((l) => ({
				label: l.label,
				value: pmoney(l.value)
			}))] : [],
			{
				label: "GRAND TOTAL",
				value: pmoney(grandTotal),
				strong: true
			},
			...remainingView.payableRow ? [remainingView.payableRow] : [],
			...remainingView.balanceRow ? [remainingView.balanceRow] : [],
			...merged && merged.turfBalancePaid > 0 ? [{
				label: BALANCE_PAID_LABEL,
				value: pmoney(merged.turfBalancePaid)
			}] : [],
			{
				label: "Paid",
				value: pmoney(paid)
			},
			...remainingView.remainingRows,
			...showReceived ? modeLines(received, pmoney).filter((l) => !(merged && merged.turfBalancePaid > 0 && l.label === "Split payment")) : [],
			...showReceived && turfPaid.total > 0 && !(merged && merged.turfBalancePaid > 0) ? [{
				label: "Turf paid",
				value: turfPaid.detail
			}] : [],
			...showReceived ? (bill.merged_breakdown?.snacks ?? []).flatMap((sn) => {
				const d = modeBreakdownOf(sn.modes);
				return d.total > 0 ? [{
					label: `Snacks paid${sn.bill_no ? ` (${sn.bill_no})` : ""}`,
					value: d.detail
				}] : [];
			}) : [],
			...!merged && remainingView.balancePaid > 0 ? [...remainingView.advanceModeText ? [{
				label: "Advance mode",
				value: remainingView.advanceModeText
			}] : [], ...remainingView.balanceModeText ? [{
				label: "Balance mode",
				value: remainingView.balanceModeText
			}] : []] : modeValue ? [{
				label: "Mode",
				value: modeValue
			}] : [],
			{
				label: "Status",
				value: billPrintStatus(cancelledBill, movedToDues, due)
			}
		],
		note: remainingView.note,
		textMode: showReceived && received.split ? received.split : void 0,
		textAdvance: merged ? merged.advancePaid > 0 ? `${pmoney(merged.advancePaid)}${turfAdvanceDetail ? ` (${turfAdvanceDetail})` : ""}` : void 0 : advanceCollectedText("bill", bill.id, paid ? Math.min(paid, receiptAdvanceAmount("bill", bill.id, paid)) : 0, bill.payment_mode) ?? void 0,
		balanceDue: due,
		fileName: `${safeFilePart(bill.invoice_no)}-${safeFilePart(bill.customer_name, "customer")}`
	};
}
/** "Rs 500 via UPI" / "Rs 500 (UPI Rs 300 + Cash Rs 200)" for the money taken
* up front, from the first receipt on file (a split is written within a
* second). Null when no advance was taken. Used by the copy / WhatsApp text. */
function advanceCollectedText(parentType, parentId, amount, fallbackMode) {
	if (!(amount > 0)) return null;
	const canon = (m) => {
		const k = String(m ?? "").trim().toLowerCase();
		return k === "upi" ? "UPI" : k === "card" ? "Card" : "Cash";
	};
	const rows = receiptPaymentRows(parentType, parentId).filter((r) => Number(r.amount) > 0).slice().sort((a, b) => a.created_at < b.created_at ? -1 : 1);
	const t0 = Date.parse(rows[0]?.created_at ?? "");
	const first = rows.filter((r) => Number.isFinite(t0) && Math.abs(Date.parse(r.created_at) - t0) <= 1e3);
	const byMode = /* @__PURE__ */ new Map();
	for (const r of first) byMode.set(canon(r.mode), (byMode.get(canon(r.mode)) ?? 0) + Number(r.amount));
	const money2 = pmoney(amount);
	if (byMode.size > 1) return `${money2} (${[...byMode].map(([m, v]) => `${m} ${pmoney(v)}`).join(" + ")})`;
	const mode = byMode.size === 1 ? [...byMode.keys()][0] : fallbackMode ? canon(fallbackMode) : "";
	return mode ? `${money2} via ${mode}` : money2;
}
/** "1 hr 30 min" from fractional hours. */
var durationText = (hours) => {
	const mins = Math.round((Number(hours) || 0) * 60);
	const h = Math.floor(mins / 60);
	const m = mins % 60;
	if (h > 0 && m > 0) return `${h} hr ${m} min`;
	if (h > 0) return `${h} hr`;
	return `${m} min`;
};
function bookingReceiptRaw(b, tabEntries) {
	const courts = b.courts ?? 1;
	const snacks = b.snacks ?? [];
	const snacksTotal = b.snacks_total ?? 0;
	const turfAmount = storedTurfAmount(b);
	const taxable = bookingTaxable(b);
	const taxLines = taxLinesWithFallback(taxable, b);
	const grandTotal = bookingGrossTotal(b);
	const taxAmount = grandTotal - taxable;
	const cancelledBooking = isCancelled(b);
	const onTabAmount = cancelledBooking || !tabEntries ? 0 : netTabAmountFor(tabEntries, TAB_REF_TURF_BOOKING, b.id);
	const paidCash = tabEntries ? bookingCashCollected(b, tabEntries) : b.advance_paid;
	const due = cancelledBooking ? 0 : Math.max(0, rupees(grandTotal - b.advance_paid - onTabAmount));
	const remainingView = remainingSummary({
		grandTotal,
		advances: b.advance_paid ? Math.min(b.advance_paid, receiptAdvanceAmount("turf_booking", b.id, b.advance_paid)) : 0,
		paid: paidCash,
		fmt: pmoney,
		cancelled: cancelledBooking,
		onTab: onTabAmount > 0,
		onTabAmount,
		payments: receiptPaymentRows("turf_booking", b.id),
		fallbackMode: b.payment_mode,
		fallbackDate: b.booking_date,
		fmtDate: formatDMY
	});
	const timeText = b.start_time && b.end_time ? ` ${b.start_time}-${b.end_time}` : "";
	paperInfo(readPrintSettings().paper).kind;
	const courtText = savedCourtText(b);
	return {
		kind: "Booking",
		docNo: b.booking_no,
		dateText: formatDMY(b.booking_date),
		customer: b.customer_name,
		phone: b.phone,
		lines: [
			{
				label: `${b.slot_name} slot${timeText}`,
				...courtText ? { sub: courtText } : courts > 1 ? { sub: `${courts} courts` } : {},
				qty: durationText(b.hours),
				amount: turfAmount
			},
			...snacks.map((it) => ({
				label: it.item_name,
				sub: `x ${pmoney(it.unit_price)}`,
				qty: it.qty,
				amount: it.amount
			})),
			...b.discount ? [{
				label: "Offer / Discount",
				amount: -b.discount
			}] : [],
			...b.advance_paid ? [{
				label: "Advance paid",
				...remainingView.advanceDetail ? { sub: remainingView.advanceDetail } : {},
				amount: -Math.min(b.advance_paid, receiptAdvanceAmount("turf_booking", b.id, b.advance_paid))
			}] : [],
			...remainingView.balancePaid > 0 ? [{
				label: "Balance paid",
				...remainingView.balanceModeText ? { sub: remainingView.balanceModeText } : {},
				amount: -remainingView.balancePaid
			}] : []
		],
		totals: [
			{
				label: "Turf",
				value: pmoney(turfAmount)
			},
			...snacksTotal ? [{
				label: "Snacks",
				value: pmoney(snacksTotal)
			}] : [],
			...b.discount ? [{
				label: "Discount",
				value: "-" + pmoney(b.discount)
			}] : [],
			...taxAmount > 0 ? [{
				label: "Taxable Amount",
				value: pmoney(taxable)
			}, ...taxLines.map((l) => ({
				label: l.label,
				value: pmoney(l.value)
			}))] : [],
			{
				label: "GRAND TOTAL",
				value: pmoney(grandTotal),
				strong: true
			},
			...remainingView.payableRow ? [{
				...remainingView.payableRow,
				printHide: true
			}] : [],
			...remainingView.balanceRow ? [{
				...remainingView.balanceRow,
				printHide: true
			}] : [],
			{
				label: "Paid",
				value: pmoney(paidCash),
				small: true,
				printHide: true
			},
			...remainingView.remainingRows.map((r) => due > 0 ? r : {
				...r,
				printHide: true
			}),
			...remainingView.balancePaid > 0 ? [...remainingView.advanceModeText ? [{
				label: "Advance mode",
				value: remainingView.advanceModeText,
				printHide: true
			}] : [], ...remainingView.balanceModeText ? [{
				label: "Balance mode",
				value: remainingView.balanceModeText,
				printHide: true
			}] : []] : [{
				label: "Mode",
				printHide: true,
				value: remainingView.modeLabel ?? receiptModeLabel("turf_booking", b.id, b.payment_mode)
			}],
			{
				label: "Status",
				value: b.status
			}
		],
		note: joinNotes(b.notes, remainingView.note),
		textAdvance: advanceCollectedText("turf_booking", b.id, b.advance_paid ? Math.min(b.advance_paid, receiptAdvanceAmount("turf_booking", b.id, b.advance_paid)) : 0, b.payment_mode) ?? void 0,
		balanceDue: due,
		fileName: `${safeFilePart(b.booking_no)}-${safeFilePart(b.customer_name, "customer")}`
	};
}
function snackSaleReceiptRaw(s, tabEntries) {
	const taxLines = taxLinesWithFallback(s.total, s);
	const grandTotal = snackSaleGrossTotal(s);
	const taxAmount = grandTotal - rupees(s.total);
	const snackOnTab = s.payment_mode === "On tab";
	const snackOwed = isCancelled(s) ? 0 : tabEntries ? Math.min(grandTotal, netTabAmountFor(tabEntries, TAB_REF_SNACK_SALE, s.id)) : snackOnTab ? grandTotal : 0;
	const snackStillOnTab = snackOnTab && snackOwed > 0;
	const remainingView = remainingSummary({
		grandTotal,
		advances: 0,
		paid: snackOnTab ? grandTotal - snackOwed : grandTotal,
		fmt: pmoney,
		cancelled: isCancelled(s),
		onTab: snackStillOnTab,
		payments: receiptPaymentRows("snack_sale", s.id),
		fallbackMode: s.payment_mode,
		fallbackDate: s.sale_date,
		fmtDate: formatDMY
	});
	return {
		kind: "Bill",
		docNo: s.bill_no,
		dateText: formatDMY(s.sale_date),
		customer: s.customer_name,
		lines: s.items.map((it) => ({
			label: it.item_name,
			sub: `x ${pmoney(it.unit_price)}`,
			qty: it.qty,
			amount: it.amount
		})),
		totals: [
			...taxAmount > 0 ? [{
				label: "Taxable Amount",
				value: pmoney(s.total)
			}, ...taxLines.map((l) => ({
				label: l.label,
				value: pmoney(l.value)
			}))] : [],
			{
				label: "GRAND TOTAL",
				value: pmoney(grandTotal),
				strong: true
			},
			{
				label: "Mode",
				value: receiptModeLabel("snack_sale", s.id, s.payment_mode)
			},
			...s.booking_no ? [{
				label: "Linked booking",
				value: s.booking_no
			}] : [],
			...isCancelled(s) ? [{
				label: "Status",
				value: "CANCELLED"
			}] : snackOnTab ? [
				{
					label: "Paid",
					value: pmoney(Math.max(0, grandTotal - Math.max(0, snackOwed)))
				},
				...remainingView.remainingRows,
				{
					label: "Status",
					value: snackStillOnTab ? "MOVED TO DUES" : "PAID"
				}
			] : [
				{
					label: "Paid",
					value: pmoney(grandTotal)
				},
				...remainingView.remainingRows,
				{
					label: "Status",
					value: "PAID"
				}
			]
		],
		note: joinNotes(s.notes, remainingView.note),
		balanceDue: snackStillOnTab ? snackOwed : 0,
		fileName: `${safeFilePart(s.bill_no)}-snacks`
	};
}
/** Compact `PREFIX-YYYYMMDD-HHMMSS` doc number (same date order as INV-/TB- numbers) for receipts that aren't tied
* to a stored record with its own invoice/booking/bill number — a payment
* collection or a customer statement is generated at print time, not saved,
* so there's no natural id to reuse. Includes time-of-day (not just date)
* so two same-day payments against the same customer don't share a docNo. */
var generatedDocNo = (prefix, d = /* @__PURE__ */ new Date()) => {
	const pad = (n) => String(n).padStart(2, "0");
	return `${prefix}-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
};
/** Receipt for a payment collected against a customer's outstanding
* balance — either one line/booking's due (Customer detail dialog's
* per-line "Collect") or the whole balance at once (`useSettleCustomer`'s
* "Settle all"). Unlike `billReceipt`/`bookingReceipt`, there's no single
* stored record this prints from: `against` names what the payment covers
* in plain text (e.g. "Booking TB-0012", "Full balance") and `balanceAfter`
* is what's left once this payment lands. */
function paymentReceipt(p) {
	const now = /* @__PURE__ */ new Date();
	const docNo = generatedDocNo("PAY", now);
	const left = Math.max(0, Number(p.balanceAfter) || 0);
	return {
		kind: "Payment",
		docNo,
		dateText: formatDMY(now.toISOString()),
		customer: p.customer,
		phone: p.phone ?? null,
		lines: [{
			label: p.against,
			amount: p.amount
		}],
		totals: [
			{
				label: "Amount received",
				value: pmoney(p.amount),
				strong: true
			},
			{
				label: "Mode",
				value: p.mode
			},
			{
				label: "Balance before this payment",
				value: pmoney(Math.max(0, left + p.amount))
			},
			{
				label: "Balance remaining",
				value: pmoney(left)
			}
		],
		note: left > 0 ? `Received ${pmoney(p.amount)} via ${p.mode} on ${formatDMY(now.toISOString())}. Remaining ${pmoney(left)}.` : `Received ${pmoney(p.amount)} via ${p.mode} on ${formatDMY(now.toISOString())}. Remaining ${pmoney(0)} - settled in full.`,
		fileName: `${docNo}-${safeFilePart(p.customer, "customer")}`
	};
}
/** Full account-statement receipt for one customer — every bill, booking,
* and snack-sale line together (already merged and date-sorted by the
* caller) plus running totals, for the Customer detail dialog's "Print
* statement" action. Each line's `sub` carries the original date and status
* since a statement, unlike a single bill, spans many dates at once. */
function customerStatementReceipt(p) {
	const now = /* @__PURE__ */ new Date();
	const docNo = generatedDocNo("STMT", now);
	return {
		kind: "Statement",
		docNo,
		dateText: formatDMY(now.toISOString()),
		customer: p.customer,
		phone: p.phone ?? null,
		lines: p.lines.map((l) => ({
			label: l.label,
			sub: `${formatDMY(l.date)} · ${l.status}`,
			amount: l.amount
		})),
		totals: [
			{
				label: "Total spent",
				value: pmoney(p.totalSpent)
			},
			{
				label: "Total paid",
				value: pmoney(p.totalPaid)
			},
			{
				label: "Outstanding",
				value: pmoney(p.totalOutstanding),
				strong: true
			}
		],
		fileName: `${docNo}-${safeFilePart(p.customer, "customer")}`
	};
}
/** Plain-text bill for the Copy / WhatsApp buttons. Built from the same
* ReceiptDoc as the printed bill (see share-text.ts), so every line matches
* the PDF. */
function billShareText(bill, style = "plain") {
	return receiptText(billReceipt(bill), style);
}
/** Plain-text version, used for WhatsApp / copy actions. Pass "whatsapp" for
* the WhatsApp button (bold headings, markup in names neutralised) and leave
* the default for Copy (no markup). */
function receiptText(doc, style = "plain") {
	const s = readPrintSettings();
	return buildShareText(doc, {
		style,
		shopName: s.shopName.trim() || "Chennai Soccer & Sports School",
		showPhone: Boolean(s.showPhone),
		footerLine: doc.details ? void 0 : s.footerLine,
		formatAmount: (n) => pmoney(n, s.currencySymbol)
	});
}
var downloadBillPdf = (bill, section) => downloadReceipt(billReceipt(bill), readPrintSettings(), section);
var printBillPdf = (bill, section) => printReceipt(billReceipt(bill), readPrintSettings(), section);
var shareBillPdf = (bill, fallbackUrl, section) => shareReceipt(billReceipt(bill), fallbackUrl, readPrintSettings(), section);
//#endregion
export { customerStatementReceipt as a, isLongForWhatsApp as c, printReceipt as d, receiptText as f, snackSaleReceipt as g, shareReceipt as h, buildReceiptPdf as i, paymentReceipt as l, shareBillPdf as m, billShareText as n, downloadBillPdf as o, receipt_CoX3ty87_exports as p, bookingReceipt as r, downloadReceipt as s, billReceipt as t, printBillPdf as u };
