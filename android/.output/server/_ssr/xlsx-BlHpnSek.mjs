import { o as __toESM } from "../_runtime.mjs";
import { c as describeSaveError, d as isDesktop, u as isAndroid, v as revealInFolder, x as saveToInvoicesFolder, y as saveExportFile } from "./desktop-dn9qHbF3.mjs";
import { _ as readPrintSettings } from "./print-DrmKwY7M.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { o as dayKey } from "./analytics-BKm2_qH3.mjs";
import { t as require_excel } from "../_libs/exceljs~BillsTab-DM-vnrK0~CustomersTab-vdIPA3Yd~ExpensesTab-Cux4RBga~InvestmentsTab-D~e1rv72yl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/xlsx-BlHpnSek.js
var import_excel = /* @__PURE__ */ __toESM(require_excel());
/**
* Shared look for every exported workbook. The palette is lifted from the
* app's CSS custom properties (styles.css, light theme) so an export reads as
* the same product. ARGB, no leading "#".
*/
var COLOR = {
	primary: "FF3B5FCC",
	primaryDark: "FF23408F",
	onPrimary: "FFFFFFFF",
	success: "FF1E9E70",
	destructive: "FFD8483F",
	headerBg: "FFEFF3FC",
	cardBg: "FFF7F9FE",
	zebra: "FFF6F8FD",
	border: "FFD8E0F2",
	muted: "FF6B7690",
	text: "FF1B2436",
	totalBg: "FFE3EAF9"
};
/** Series colours used by charts, in order (hex without alpha for chart XML). */
var CHART_COLORS = [
	"3B5FCC",
	"1E9E70",
	"F2A23A",
	"D8483F",
	"8E5CD9",
	"2BB0C9",
	"E26FA8",
	"7A8599"
];
var thinBorder = {
	top: {
		style: "thin",
		color: { argb: COLOR.border }
	},
	left: {
		style: "thin",
		color: { argb: COLOR.border }
	},
	bottom: {
		style: "thin",
		color: { argb: COLOR.border }
	},
	right: {
		style: "thin",
		color: { argb: COLOR.border }
	}
};
var solidFill = (argb) => ({
	type: "pattern",
	pattern: "solid",
	fgColor: { argb }
});
/**
* Indian digit grouping (12,34,567), written into the number format itself so
* it looks the same on every PC / phone regardless of regional settings.
* Three sections: crore and above, lakh and above, everything else. Negatives
* fall in the last section (fine up to -99,999); larger negatives and the red
* colour come from `addNegativeMoneyRules` below.
*/
var INR_CRORE = "##\\,##\\,##\\,##0";
var INR_LAKH = "##\\,##\\,##0";
var INR_SMALL = "##,##0";
/** Builds the 3-section Indian money format, optionally with a currency prefix. */
function inrFormat(opts = {}) {
	const dp = opts.decimals ? ".00" : "";
	const pre = opts.symbol ? `"${opts.symbol.replace(/"/g, "")} "` : "";
	return `[>=10000000]${pre}${INR_CRORE}${dp};[>=100000]${pre}${INR_LAKH}${dp};${pre}${INR_SMALL}${dp}`;
}
inrFormat();
inrFormat({ decimals: true });
/** Same grouping as `inrFormat`, as plain text (for labels like "Rent (₹ 20,000)"). */
function formatInr(n, decimals = false) {
	if (!Number.isFinite(n)) return "0";
	const neg = n < 0;
	const [int = "0", frac] = Math.abs(n).toFixed(decimals ? 2 : 0).split(".");
	const head = int.length > 3 ? int.slice(0, -3) : "";
	const tail = int.slice(-3);
	const grouped = head ? `${head.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${tail}` : tail;
	return `${neg ? "-" : ""}${grouped}${frac ? `.${frac}` : ""}`;
}
/**
* Red negatives + correct lakh/crore grouping for negatives beyond -99,999
* (a conditional number format, since the base format only has two conditions).
*/
function addNegativeMoneyRules(ws, ref, opts = {}) {
	const dp = opts.decimals ? ".00" : "";
	const pre = opts.symbol ? `"${opts.symbol.replace(/"/g, "")} "` : "";
	const red = {
		bold: false,
		color: { argb: COLOR.destructive }
	};
	ws.addConditionalFormatting({
		ref,
		rules: [
			{
				type: "cellIs",
				operator: "lessThan",
				formulae: [-9999999.995],
				priority: 1,
				style: {
					font: red,
					numFmt: `${pre}${INR_CRORE}${dp}`
				}
			},
			{
				type: "cellIs",
				operator: "lessThan",
				formulae: [-99999.995],
				priority: 2,
				style: {
					font: red,
					numFmt: `${pre}${INR_LAKH}${dp}`
				}
			},
			{
				type: "cellIs",
				operator: "lessThan",
				formulae: [0],
				priority: 3,
				style: { font: red }
			}
		]
	});
}
/** "30 Sep 2026, 2:31 pm" — same 3-letter month style as the rest of the report. */
function formatStamp(d) {
	const MON = [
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
	const h = d.getHours();
	const h12 = h % 12 === 0 ? 12 : h % 12;
	const mm = String(d.getMinutes()).padStart(2, "0");
	return `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}, ${h12}:${mm} ${h < 12 ? "am" : "pm"}`;
}
/** dd/mm/yyyy text -> a real Excel date (UTC midnight), or null. */
function parseDmy(v) {
	if (typeof v !== "string") return null;
	const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(v.trim());
	if (!m) return null;
	const [d, mo, y] = [
		Number(m[1]),
		Number(m[2]),
		Number(m[3])
	];
	const dt = new Date(Date.UTC(y, mo - 1, d));
	return dt.getUTCDate() === d && dt.getUTCMonth() === mo - 1 ? dt : null;
}
var DATE_FMT = "dd/mm/yyyy";
/** Headers that hold rupee amounts — formatted as money automatically. */
var MONEY_HEADER = /amount|total|paid|due|balance|revenue|expense|profit|price|cost|tax|collected|spend|value|advance|owed|discount|sales|turf|snacks|bills|rate\/hr|\btab\b/i;
/** Headers that must stay untouched even if the values happen to be numeric. */
var IDENTIFIER_HEADER = /\b(id|no\.?|number|phone|mobile|contact|gstin|pin)\b/i;
function isMoneyHeader(header) {
	if (header.includes("%")) return false;
	if (/^(qty|quantity|hours?|bookings?|count|stock)/i.test(header)) return false;
	if (IDENTIFIER_HEADER.test(header)) return false;
	return MONEY_HEADER.test(header);
}
/** Excel sheet names: max 31 chars, none of []:*?/\ . Never empty. */
function sanitizeSheetName(name, fallback = "Sheet") {
	return (name.replace(/[[\]:*?/\\]/g, " ").replace(/\s+/g, " ").trim() || fallback).slice(0, 31);
}
/** 1 -> A, 27 -> AA */
function colLetter(n) {
	let s = "";
	while (n > 0) {
		const m = (n - 1) % 26;
		s = String.fromCharCode(65 + m) + s;
		n = Math.floor((n - 1) / 26);
	}
	return s;
}
/**
* How many columns the title band must span so the shop name and subtitle are
* never cut off, even on a 2-column sheet. Extra columns beyond the table get
* a default width so the band looks the same on every sheet.
*/
function bandSpan(ws, tableCols, title, subtitle) {
	const need = Math.max(title.length * 1.9 + 4, subtitle.length * 1.1 + 4);
	let total = 0;
	let cols = 0;
	while ((total < need || cols < tableCols) && cols < 14) {
		cols += 1;
		const col = ws.getColumn(cols);
		if (cols > tableCols && !col.width) col.width = 12;
		total += col.width ?? 12;
	}
	return Math.max(cols, 2);
}
/** Full-width title band (shop name) plus a subtitle band beneath it. */
function styleTitleBand(ws, totalCols, title, subtitle, startRow = 1) {
	const cols = Math.max(totalCols, 2);
	ws.mergeCells(startRow, 1, startRow, cols);
	const t = ws.getCell(startRow, 1);
	t.value = title;
	t.font = {
		size: 16,
		bold: true,
		color: { argb: COLOR.onPrimary }
	};
	t.alignment = {
		vertical: "middle",
		horizontal: "left",
		indent: 1
	};
	ws.getRow(startRow).height = 28;
	ws.mergeCells(startRow + 1, 1, startRow + 1, cols);
	const s = ws.getCell(startRow + 1, 1);
	s.value = subtitle;
	s.font = {
		size: 10,
		color: { argb: COLOR.onPrimary }
	};
	s.alignment = {
		vertical: "middle",
		horizontal: "left",
		indent: 1
	};
	ws.getRow(startRow + 1).height = 18;
	for (let c = 1; c <= cols; c++) {
		ws.getCell(startRow, c).fill = solidFill(COLOR.primaryDark);
		ws.getCell(startRow + 1, c).fill = solidFill(COLOR.primary);
	}
}
function styleTableHeader(ws, row, cols, opts = {}) {
	const r = ws.getRow(row);
	r.height = opts.height ?? 24;
	for (let c = 1; c <= cols; c++) {
		const cell = r.getCell(c);
		cell.font = {
			bold: true,
			color: { argb: COLOR.onPrimary }
		};
		cell.fill = solidFill(COLOR.primaryDark);
		cell.alignment = {
			vertical: "middle",
			horizontal: opts.rightCols?.has(c) ? "right" : "left",
			wrapText: true,
			indent: 1
		};
		cell.border = thinBorder;
	}
}
function styleBodyRow(ws, row, cols, zebra) {
	for (let c = 1; c <= cols; c++) {
		const cell = ws.getCell(row, c);
		cell.border = thinBorder;
		if (zebra) cell.fill = solidFill(COLOR.zebra);
		const numeric = typeof cell.value === "number";
		const isDate = cell.value instanceof Date;
		cell.alignment = {
			vertical: "top",
			horizontal: numeric ? "right" : "left",
			wrapText: !numeric && !isDate,
			indent: 1
		};
	}
}
function styleTotalsRow(ws, row, cols) {
	for (let c = 1; c <= cols; c++) {
		const cell = ws.getCell(row, c);
		cell.font = {
			bold: true,
			color: { argb: COLOR.text }
		};
		cell.fill = solidFill(COLOR.totalBg);
		cell.border = {
			...thinBorder,
			top: {
				style: "medium",
				color: { argb: COLOR.primaryDark }
			}
		};
		if (typeof cell.value !== "string") cell.alignment = {
			horizontal: "right",
			vertical: "middle",
			indent: 1
		};
	}
}
/** A4, repeat header row on every printed page, "Page x of y" footer. */
function setPrintSetup(ws, opts) {
	ws.pageSetup = {
		paperSize: 9,
		orientation: opts.landscape ? "landscape" : "portrait",
		fitToPage: true,
		fitToWidth: 1,
		fitToHeight: 0,
		margins: {
			left: .4,
			right: .4,
			top: .5,
			bottom: .6,
			header: .2,
			footer: .3
		},
		...opts.headerRow ? { printTitlesRow: `${opts.headerRow}:${opts.headerRow}` } : {}
	};
	ws.headerFooter = { oddFooter: `&L&8${(opts.footerText ?? "").replace(/&/g, "&&")}&R&8Page &P of &N` };
}
/** Column width from header + content, clamped to a readable range. */
function fitWidth(header, values) {
	let max = header.length + 2;
	for (const v of values) {
		const len = typeof v === "number" ? formatInr(v, !Number.isInteger(v)).length + 2 : String(v ?? "").length + 2;
		if (len > max) max = len;
	}
	return Math.min(40, Math.max(10, max));
}
var registry = /* @__PURE__ */ new WeakMap();
function registerChart(ws, spec) {
	const list = registry.get(ws) ?? [];
	list.push(spec);
	registry.set(ws, list);
}
function chartsFor(ws) {
	return registry.get(ws) ?? [];
}
var xmlEscape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
var NS = "xmlns:c=\"http://schemas.openxmlformats.org/drawingml/2006/chart\" xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\"";
var solid = (hex) => `<a:solidFill><a:srgbClr val="${hex}"/></a:solidFill>`;
var strCache = (vals) => `<c:strCache><c:ptCount val="${vals.length}"/>${vals.map((v, i) => `<c:pt idx="${i}"><c:v>${xmlEscape(v)}</c:v></c:pt>`).join("")}</c:strCache>`;
var numCache = (vals, fmt) => `<c:numCache><c:formatCode>${xmlEscape(fmt)}</c:formatCode><c:ptCount val="${vals.length}"/>${vals.map((v, i) => `<c:pt idx="${i}"><c:v>${Number.isFinite(v) ? v : 0}</c:v></c:pt>`).join("")}</c:numCache>`;
function serName(s) {
	return s.nameRef ? `<c:tx><c:strRef><c:f>${xmlEscape(s.nameRef)}</c:f>${strCache([s.name])}</c:strRef></c:tx>` : `<c:tx><c:v>${xmlEscape(s.name)}</c:v></c:tx>`;
}
var catXml = (spec) => `<c:cat><c:strRef><c:f>${xmlEscape(spec.categoriesRef)}</c:f>${strCache(spec.categories)}</c:strRef></c:cat>`;
var valXml = (s, fmt) => `<c:val><c:numRef><c:f>${xmlEscape(s.ref)}</c:f>${numCache(s.values, fmt)}</c:numRef></c:val>`;
function labels(fmt, on, pct = false) {
	if (!on && !pct) return "";
	return `<c:dLbls><c:numFmt formatCode="${xmlEscape(pct ? "0%" : fmt)}" sourceLinked="0"/><c:spPr><a:noFill/><a:ln><a:noFill/></a:ln></c:spPr><c:showLegendKey val="0"/><c:showVal val="${pct ? 0 : 1}"/><c:showCatName val="0"/><c:showSerName val="0"/><c:showPercent val="${pct ? 1 : 0}"/><c:showBubbleSize val="0"/>` + (pct ? `<c:showLeaderLines val="1"/>` : "") + `</c:dLbls>`;
}
var colorOf = (s, i) => s.color ?? CHART_COLORS[i % CHART_COLORS.length] ?? "3B5FCC";
function barSer(spec, s, i, fmt) {
	return `<c:ser><c:idx val="${i}"/><c:order val="${i}"/>${serName(s)}<c:spPr>${solid(colorOf(s, i))}</c:spPr><c:invertIfNegative val="0"/>${labels(fmt, !!spec.dataLabels)}${catXml(spec)}${valXml(s, fmt)}</c:ser>`;
}
function lineSer(spec, s, i, fmt) {
	const c = colorOf(s, i);
	return `<c:ser><c:idx val="${i}"/><c:order val="${i}"/>${serName(s)}<c:spPr><a:ln w="28575" cap="rnd">${solid(c)}<a:round/></a:ln></c:spPr><c:marker><c:symbol val="circle"/><c:size val="6"/><c:spPr>${solid(c)}</c:spPr></c:marker>${labels(fmt, !!spec.dataLabels)}${catXml(spec)}${valXml(s, fmt)}<c:smooth val="0"/></c:ser>`;
}
function pieSer(spec, s, fmt) {
	const pts = spec.categories.map((_, i) => `<c:dPt><c:idx val="${i}"/><c:bubble3D val="0"/><c:spPr>${solid(CHART_COLORS[i % CHART_COLORS.length] ?? "3B5FCC")}<a:ln w="12700"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill></a:ln></c:spPr></c:dPt>`).join("");
	return `<c:ser><c:idx val="0"/><c:order val="0"/>${serName(s)}${pts}${labels(fmt, false, true)}${catXml(spec)}${valXml(s, fmt)}</c:ser>`;
}
var AX_CAT = 111111;
var AX_VAL = 222222;
var axisText = `<c:txPr><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="900"><a:solidFill><a:srgbClr val="6B7690"/></a:solidFill></a:defRPr></a:pPr><a:endParaRPr lang="en-US"/></a:p></c:txPr>`;
var axLine = `<c:spPr><a:ln w="9525"><a:solidFill><a:srgbClr val="D8E0F2"/></a:solidFill></a:ln></c:spPr>`;
function axes(horizontal, fmt) {
	return `<c:catAx><c:axId val="${AX_CAT}"/><c:scaling><c:orientation val="${horizontal ? "maxMin" : "minMax"}"/></c:scaling><c:delete val="0"/><c:axPos val="${horizontal ? "l" : "b"}"/><c:numFmt formatCode="General" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="low"/>${axLine}${axisText}<c:crossAx val="${AX_VAL}"/><c:crosses val="autoZero"/><c:auto val="1"/><c:lblAlgn val="ctr"/><c:lblOffset val="100"/><c:noMultiLvlLbl val="0"/></c:catAx><c:valAx><c:axId val="${AX_VAL}"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="${horizontal ? "b" : "l"}"/><c:majorGridlines><c:spPr><a:ln w="6350"><a:solidFill><a:srgbClr val="E6EBF6"/></a:solidFill></a:ln></c:spPr></c:majorGridlines><c:numFmt formatCode="${xmlEscape(fmt)}" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/><c:spPr><a:ln><a:noFill/></a:ln></c:spPr>${axisText}<c:crossAx val="${AX_CAT}"/><c:crosses val="${horizontal ? "max" : "autoZero"}"/><c:crossBetween val="between"/></c:valAx>`;
}
/** Builds the complete chartN.xml for one spec. Exported for tests. */
function buildChartXml(spec) {
	const fmt = spec.numFmt ?? inrFormat();
	let plot = "";
	const isPie = spec.type === "pie" || spec.type === "doughnut";
	if (isPie) {
		const s = spec.series[0];
		const inner = s ? pieSer(spec, s, fmt) : "";
		plot = spec.type === "pie" ? `<c:pieChart><c:varyColors val="1"/>${inner}<c:firstSliceAng val="0"/></c:pieChart>` : `<c:doughnutChart><c:varyColors val="1"/>${inner}<c:firstSliceAng val="0"/><c:holeSize val="55"/></c:doughnutChart>`;
	} else {
		const horizontal = spec.type === "bar";
		const bars = [];
		const lines = [];
		spec.series.forEach((s, i) => {
			const asLine = spec.type === "line" || spec.type === "combo" && s.kind === "line";
			(asLine ? lines : bars).push(asLine ? lineSer(spec, s, i, fmt) : barSer(spec, s, i, fmt));
		});
		const ax = `<c:axId val="${AX_CAT}"/><c:axId val="${AX_VAL}"/>`;
		if (bars.length) plot += `<c:barChart><c:barDir val="${horizontal ? "bar" : "col"}"/><c:grouping val="${spec.stacked ? "stacked" : "clustered"}"/><c:varyColors val="0"/>${bars.join("")}<c:gapWidth val="70"/>${spec.stacked ? "<c:overlap val=\"100\"/>" : ""}${ax}</c:barChart>`;
		if (lines.length) plot += `<c:lineChart><c:grouping val="standard"/><c:varyColors val="0"/>${lines.join("")}<c:marker val="1"/>${ax}</c:lineChart>`;
		plot += axes(horizontal, fmt);
	}
	const legend = spec.legend ?? (isPie ? "r" : "b");
	return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><c:chartSpace ${NS}><c:roundedCorners val="0"/><c:chart><c:title><c:tx><c:rich><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="1200" b="1"><a:solidFill><a:srgbClr val="1B2436"/></a:solidFill></a:defRPr></a:pPr><a:r><a:rPr lang="en-US" sz="1200" b="1"><a:solidFill><a:srgbClr val="1B2436"/></a:solidFill></a:rPr><a:t>${xmlEscape(spec.title)}</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title><c:autoTitleDeleted val="0"/><c:plotArea><c:layout/>${plot}</c:plotArea>` + (legend === "none" ? "" : `<c:legend><c:legendPos val="${legend}"/><c:overlay val="0"/>${axisText}</c:legend>`) + `<c:plotVisOnly val="1"/><c:dispBlanksAs val="gap"/></c:chart><c:spPr>${solid("FFFFFF")}<a:ln w="9525"><a:solidFill><a:srgbClr val="D8E0F2"/></a:solidFill></a:ln></c:spPr></c:chartSpace>`;
}
function buildDrawingXml(specs, relIds) {
	return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">${specs.map((s, i) => {
		const a = s.anchor;
		return `<xdr:twoCellAnchor editAs="oneCell"><xdr:from><xdr:col>${a.fromCol}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${a.fromRow}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:to><xdr:col>${a.toCol}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${a.toRow}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to><xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="${i + 2}" name="Chart ${i + 1}"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" r:id="${relIds[i]}"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:twoCellAnchor>`;
	}).join("")}</xdr:wsDr>`;
}
var REL_NS = "http://schemas.openxmlformats.org/package/2006/relationships";
var REL_TYPE = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
/** Maps worksheet name -> zip path of its sheet xml, via workbook.xml + rels. */
async function sheetPaths(zip) {
	const wbXml = await zip.file("xl/workbook.xml")?.async("string");
	const relXml = await zip.file("xl/_rels/workbook.xml.rels")?.async("string");
	if (!wbXml || !relXml) throw new Error("workbook parts missing");
	const targets = /* @__PURE__ */ new Map();
	for (const m of relXml.matchAll(/<Relationship\b[^>]*>/g)) {
		const id = /\bId="([^"]+)"/.exec(m[0])?.[1];
		const target = /\bTarget="([^"]+)"/.exec(m[0])?.[1];
		if (id && target) targets.set(id, target);
	}
	const out = /* @__PURE__ */ new Map();
	for (const m of wbXml.matchAll(/<sheet\b[^>]*>/g)) {
		const name = /\bname="([^"]*)"/.exec(m[0])?.[1];
		const rid = /\br:id="([^"]+)"/.exec(m[0])?.[1];
		const target = rid ? targets.get(rid) : void 0;
		if (!name || !target) continue;
		const path = target.startsWith("/") ? target.slice(1) : `xl/${target}`;
		out.set(name, path);
	}
	return out;
}
/**
* Injects every registered chart into the xlsx bytes and returns the new
* bytes. Returns the input untouched when no sheet has charts. Throws on any
* structural surprise (caller falls back to the chart-less workbook).
*/
async function injectCharts(buffer, wb) {
	const hosts = wb.worksheets.filter((ws) => chartsFor(ws).length > 0);
	if (hosts.length === 0) return new Uint8Array(buffer);
	const { default: JSZip } = await import("../_libs/exceljs~BillsTab-DM-vnrK0~CustomersTab-vdIPA3Yd~ExpensesTab-Cux4RBga~InvestmentsTab-D~l9ndpg1h+[...].mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
	const zip = await JSZip.loadAsync(buffer);
	const paths = await sheetPaths(zip);
	let chartN = Object.keys(zip.files).filter((f) => /^xl\/charts\/chart\d+\.xml$/.test(f)).length;
	let drawingN = Object.keys(zip.files).filter((f) => /^xl\/drawings\/drawing\d+\.xml$/.test(f)).length;
	const overrides = [];
	for (const ws of hosts) {
		const specs = chartsFor(ws);
		const sheetPath = paths.get(xmlEscape(ws.name));
		if (!sheetPath) throw new Error(`sheet not found: ${ws.name}`);
		let sheetXml = await zip.file(sheetPath).async("string");
		if (/<drawing\b/.test(sheetXml)) throw new Error("sheet already has a drawing");
		drawingN += 1;
		const relIds = [];
		let drawingRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${REL_NS}">`;
		specs.forEach((spec, i) => {
			chartN += 1;
			const rid = `rId${i + 1}`;
			relIds.push(rid);
			zip.file(`xl/charts/chart${chartN}.xml`, buildChartXml(spec));
			drawingRels += `<Relationship Id="${rid}" Type="${REL_TYPE}/chart" Target="../charts/chart${chartN}.xml"/>`;
			overrides.push(`<Override PartName="/xl/charts/chart${chartN}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/>`);
		});
		drawingRels += "</Relationships>";
		zip.file(`xl/drawings/drawing${drawingN}.xml`, buildDrawingXml(specs, relIds));
		zip.file(`xl/drawings/_rels/drawing${drawingN}.xml.rels`, drawingRels);
		overrides.push(`<Override PartName="/xl/drawings/drawing${drawingN}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>`);
		const relsPath = `xl/worksheets/_rels/${sheetPath.split("/").pop()}.rels`;
		const relEntry = `<Relationship Id="rIdCharts1" Type="${REL_TYPE}/drawing" Target="../drawings/drawing${drawingN}.xml"/>`;
		const existing = await zip.file(relsPath)?.async("string");
		zip.file(relsPath, existing ? existing.replace("</Relationships>", `${relEntry}</Relationships>`) : `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${REL_NS}">${relEntry}</Relationships>`);
		const tag = `<drawing r:id="rIdCharts1"/>`;
		if (!/<worksheet\b[^>]*xmlns:r=/.test(sheetXml)) sheetXml = sheetXml.replace(/<worksheet\b/, `<worksheet xmlns:r="${REL_TYPE}"`);
		const following = [
			"legacyDrawing",
			"legacyDrawingHF",
			"picture",
			"oleObjects",
			"controls",
			"webPublishItems",
			"tableParts"
		].map((n) => sheetXml.indexOf(`<${n}`)).filter((i) => i >= 0);
		const extAt = sheetXml.lastIndexOf("<extLst");
		if (extAt >= 0 && /^<extLst[\s\S]*<\/extLst>\s*<\/worksheet>\s*$/.test(sheetXml.slice(extAt))) following.push(extAt);
		const at = following.length ? Math.min(...following) : sheetXml.lastIndexOf("</worksheet>");
		if (at < 0) throw new Error("malformed sheet xml");
		sheetXml = sheetXml.slice(0, at) + tag + sheetXml.slice(at);
		zip.file(sheetPath, sheetXml);
	}
	const ctPath = "[Content_Types].xml";
	const ct = await zip.file(ctPath).async("string");
	zip.file(ctPath, ct.replace("</Types>", `${overrides.join("")}</Types>`));
	return zip.generateAsync({
		type: "uint8array",
		compression: "DEFLATE"
	});
}
/** "₹ 1,38,000" — same Indian grouping as the number formats in the cells. */
var fmtMoney = (symbol, v) => `${symbol} ${formatInr(Math.round(v))}`;
var fmtDelta = (change, invert) => {
	if (change === null) return {
		text: "n/a",
		good: null
	};
	const good = invert ? change <= 0 : change >= 0;
	return {
		text: `${change > 0 ? "▲ " : change < 0 ? "▼ " : ""}${change > 0 ? "+" : ""}${change.toFixed(1)}% vs last month`,
		good
	};
};
/** Writes one KPI card into a 3-row x 3-col block starting at (row, col). */
function writeKpiCard(ws, row, col, kpi, currencySymbol) {
	const valueText = kpi.isCurrency === false ? `${kpi.value.toFixed(1)}%` : fmtMoney(currencySymbol, kpi.value);
	const delta = kpi.caption !== void 0 ? {
		text: kpi.caption,
		good: null
	} : fmtDelta(kpi.change, kpi.invert ?? false);
	ws.mergeCells(row, col, row, col + 2);
	const labelCell = ws.getCell(row, col);
	labelCell.value = kpi.label.toUpperCase();
	labelCell.font = {
		size: 9,
		bold: true,
		color: { argb: COLOR.muted }
	};
	labelCell.alignment = {
		vertical: "middle",
		horizontal: "left",
		indent: 1
	};
	ws.mergeCells(row + 1, col, row + 1, col + 2);
	const valueCell = ws.getCell(row + 1, col);
	valueCell.value = valueText;
	valueCell.font = {
		size: 16,
		bold: true,
		color: { argb: COLOR.text }
	};
	valueCell.alignment = {
		vertical: "middle",
		horizontal: "left",
		indent: 1
	};
	ws.mergeCells(row + 2, col, row + 2, col + 2);
	const deltaCell = ws.getCell(row + 2, col);
	deltaCell.value = delta.text;
	deltaCell.font = {
		size: 9,
		bold: true,
		color: { argb: delta.good === null ? COLOR.muted : delta.good ? COLOR.success : COLOR.destructive }
	};
	deltaCell.alignment = {
		vertical: "middle",
		horizontal: "left",
		indent: 1
	};
	const edge = {
		style: "thin",
		color: { argb: COLOR.border }
	};
	for (let r = row; r < row + 3; r++) for (let c = col; c < col + 3; c++) {
		const cell = ws.getCell(r, c);
		cell.style = {
			...cell.style,
			fill: solidFill(COLOR.cardBg),
			border: {
				...r === row ? { top: edge } : {},
				...r === row + 2 ? { bottom: edge } : {},
				...c === col ? { left: {
					style: "medium",
					color: { argb: COLOR.primary }
				} } : {},
				...c === col + 2 ? { right: edge } : {}
			}
		};
	}
}
/**
* Builds the full Dashboard sheet in place. Meant to be passed as a
* `build` callback to `exportWorkbook`'s sheet spec.
*/
function buildDashboardSheet(ws, data) {
	const CARD_W = 3;
	const CARDS_PER_ROW = 3;
	const totalCols = 11;
	ws.columns = Array.from({ length: totalCols }, () => ({ width: 12 }));
	ws.pageSetup = {
		orientation: "landscape",
		fitToPage: true,
		fitToWidth: 1,
		fitToHeight: 0,
		margins: {
			left: .3,
			right: .3,
			top: .4,
			bottom: .4,
			header: 0,
			footer: 0
		}
	};
	ws.views = [{ showGridLines: false }];
	styleTitleBand(ws, totalCols, data.shopName, [
		"Dashboard",
		data.periodLabel,
		`Generated ${formatStamp(/* @__PURE__ */ new Date())}`
	].filter(Boolean).join("  ·  "));
	let row = 4;
	for (let i = 0; i < data.kpis.length; i += CARDS_PER_ROW) {
		data.kpis.slice(i, i + CARDS_PER_ROW).forEach((kpi, idx) => {
			const col = 1 + idx * 4;
			writeKpiCard(ws, row, col, kpi, data.currencySymbol);
		});
		row += 4;
	}
	row += 1;
	ws.mergeCells(row, 1, row, totalCols);
	const insightsHeader = ws.getCell(row, 1);
	insightsHeader.value = "AT A GLANCE";
	insightsHeader.font = {
		size: 9,
		bold: true,
		color: { argb: COLOR.muted }
	};
	insightsHeader.alignment = { indent: 1 };
	row += 1;
	const insight = (label, value) => {
		ws.mergeCells(row, 1, row, CARD_W);
		ws.mergeCells(row, 4, row, totalCols);
		const l = ws.getCell(row, 1);
		l.value = label;
		l.font = {
			bold: true,
			color: { argb: COLOR.text }
		};
		l.alignment = {
			vertical: "middle",
			horizontal: "left",
			indent: 1
		};
		const v = ws.getCell(row, 4);
		v.value = value;
		v.font = { color: { argb: COLOR.text } };
		v.alignment = {
			vertical: "middle",
			horizontal: "left"
		};
		for (let c = 1; c <= totalCols; c++) ws.getCell(row, c).border = { bottom: {
			style: "hair",
			color: { argb: COLOR.border }
		} };
		row += 1;
	};
	insight("Collection rate", `${data.collectionRatePct.toFixed(1)}%`);
	insight("Top expense category", data.topExpense ? `${data.topExpense.name} (${fmtMoney(data.currencySymbol, data.topExpense.value)})` : "—");
	insight("Avg. booking value", fmtMoney(data.currencySymbol, data.avgBookingValue));
	const best = data.pnl.reduce((b, r) => b === null || r.Profit > b.Profit ? r : b, null);
	if (best && data.pnl.length > 1) insight("Best month (profit)", `${best.month} (${fmtMoney(data.currencySymbol, best.Profit)})`);
	if (data.topDebtor && data.topDebtor.value > 0) insight("Biggest outstanding", `${data.topDebtor.name} (${fmtMoney(data.currencySymbol, data.topDebtor.value)})`);
	row += 1;
	const charts = buildChartDefs(data);
	const CHART_ROWS = 16;
	if (charts.length > 0) {
		ws.getRow(row - 1).addPageBreak();
		ws.mergeCells(row, 1, row, totalCols);
		const h = ws.getCell(row, 1);
		h.value = "CHARTS";
		h.font = {
			size: 9,
			bold: true,
			color: { argb: COLOR.muted }
		};
		h.alignment = { indent: 1 };
		row += 1;
		charts.forEach((def, i) => {
			const left = i % 2 === 0;
			const block = Math.floor(i / 2);
			const top = row - 1 + block * 17;
			if (i % 4 === 0 && i > 0) ws.getRow(top).addPageBreak();
			registerChart(ws, {
				...def.spec,
				anchor: {
					fromCol: left ? 0 : 7,
					toCol: left ? 5 : totalCols,
					fromRow: top,
					toRow: top + CHART_ROWS
				}
			});
		});
		row += Math.ceil(charts.length / 2) * 17 + 1;
	}
	pendingChartData.set(ws.workbook, charts);
	if (charts.length > 0) ws.getRow(row - 1).addPageBreak();
	ws.mergeCells(row, 1, row, totalCols);
	const pnlHeader = ws.getCell(row, 1);
	pnlHeader.value = data.pnlHeading ?? "PROFIT & LOSS — LAST 6 MONTHS";
	pnlHeader.font = {
		size: 9,
		bold: true,
		color: { argb: COLOR.muted }
	};
	pnlHeader.alignment = { indent: 1 };
	row += 1;
	const sym = data.currencySymbol;
	[
		"Month",
		`Revenue incl. tax (${sym})`,
		`Expenses (${sym})`,
		`Profit (${sym})`
	].forEach((h, idx) => {
		ws.getCell(row, 1 + idx).value = h;
	});
	styleTableHeader(ws, row, 4, {
		rightCols: /* @__PURE__ */ new Set([
			2,
			3,
			4
		]),
		height: 34
	});
	row += 1;
	const dataStartRow = row;
	for (const r of data.pnl) {
		ws.getCell(row, 1).value = r.month;
		ws.getCell(row, 2).value = r.Revenue;
		ws.getCell(row, 3).value = r.Expenses;
		ws.getCell(row, 4).value = r.Profit;
		for (let c = 1; c <= 4; c++) {
			const cell = ws.getCell(row, c);
			cell.border = thinBorder;
			if ((row - dataStartRow) % 2 === 1) cell.fill = solidFill(COLOR.zebra);
			if (c > 1) {
				cell.numFmt = inrFormat();
				cell.alignment = {
					horizontal: "right",
					vertical: "middle",
					indent: 1
				};
			}
		}
		row += 1;
	}
	const dataEndRow = row - 1;
	if (dataEndRow >= dataStartRow) {
		addNegativeMoneyRules(ws, `B${dataStartRow}:D${dataEndRow}`);
		for (const [col, argb] of [["B", COLOR.primary], ["D", COLOR.success]]) ws.addConditionalFormatting({
			ref: `${col}${dataStartRow}:${col}${dataEndRow}`,
			rules: [{
				type: "dataBar",
				priority: 1,
				gradient: false,
				border: false,
				cfvo: [{ type: "min" }, { type: "max" }],
				color: { argb }
			}]
		});
	}
	ws.getColumn(1).width = 16;
	for (let c = 2; c <= totalCols; c++) ws.getColumn(c).width = 14;
	setPrintSetup(ws, {
		landscape: true,
		footerText: data.shopName
	});
	ws.pageSetup.printArea = `A1:${String.fromCharCode(75)}${row}`;
}
var CHART_DATA_SHEET = "Chart Data";
var topN = (rows, n) => {
	const sorted = rows.filter((r) => r.value > 0).sort((a, b) => b.value - a.value);
	const head = sorted.slice(0, n).map((r) => ({
		name: r.name,
		value: r.value
	}));
	const rest = sorted.slice(n).reduce((s, r) => s + r.value, 0);
	return rest > 0 ? [...head, {
		name: "Other",
		value: rest
	}] : head;
};
/** Pure: decides which charts exist and lays their data out. Exported for tests. */
function buildChartDefs(data) {
	const out = [];
	let nextRow = 3;
	const q = `'${CHART_DATA_SHEET}'!`;
	const add = (title, header, rows, make, opts) => {
		if (rows.length === 0) return;
		const headerRow = nextRow + 1;
		const first = headerRow + 1;
		const last = headerRow + rows.length;
		const col = (c) => String.fromCharCode(65 + c);
		const colRef = (i) => `${q}$${col(i)}$${first}:$${col(i)}$${last}`;
		const nameRef = (i) => `${q}$${col(i)}$${headerRow}`;
		const { series, ...rest } = make({
			catRef: colRef(0),
			colRef,
			nameRef
		});
		out.push({
			title,
			count: opts?.count ?? false,
			header,
			rows,
			spec: {
				...rest,
				title,
				categoriesRef: colRef(0),
				categories: rows.map((r) => String(r[0])),
				series: header.slice(1).map((name, i) => ({
					name,
					nameRef: nameRef(i + 1),
					ref: colRef(i + 1),
					values: rows.map((r) => Number(r[i + 1]) || 0),
					...series(i)
				}))
			}
		});
		nextRow = last + 2;
	};
	const pnl = data.pnl;
	if (pnl.length > 0) add("Revenue vs expenses vs profit", [
		"Month",
		"Revenue",
		"Expenses",
		"Profit"
	], pnl.map((r) => [
		r.month,
		r.Revenue,
		r.Expenses,
		r.Profit
	]), () => ({
		type: "combo",
		numFmt: inrFormat(),
		series: (i) => i === 2 ? {
			kind: "line",
			color: "1E9E70"
		} : { kind: "bar" }
	}));
	add("Revenue mix", ["Source", "Revenue"], [
		["Turf", pnl.reduce((s, r) => s + (r.Turf ?? 0), 0)],
		["Snacks", pnl.reduce((s, r) => s + (r.Snacks ?? 0), 0)],
		["Bills", pnl.reduce((s, r) => s + (r.Bills ?? 0), 0)]
	].filter(([, v]) => v > 0), () => ({
		type: "doughnut",
		series: () => ({})
	}));
	add("Payment modes", ["Mode", "Amount"], topN(data.paymentSplit ?? [], 6).map((r) => [r.name, r.value]), () => ({
		type: "pie",
		series: () => ({})
	}));
	add("Expenses by category", ["Category", "Amount"], topN(data.expenseCategories ?? [], 8).map((r) => [r.name, r.value]), () => ({
		type: "bar",
		legend: "none",
		dataLabels: true,
		series: () => ({ color: "D8483F" })
	}));
	const wk = (data.weekdayBookings ?? []).map((r) => [r.label, r.bookings]);
	add("Bookings by weekday", ["Weekday", "Bookings"], wk.some((r) => Number(r[1]) > 0) ? wk : [], () => ({
		type: "column",
		legend: "none",
		dataLabels: true,
		numFmt: "0",
		series: () => ({ color: "3B5FCC" })
	}), { count: true });
	add("Top snack items by revenue", ["Item", "Revenue"], (data.topItems ?? []).filter((r) => r.revenue > 0).sort((a, b) => b.revenue - a.revenue).slice(0, 10).map((r) => [r.name, r.revenue]), () => ({
		type: "bar",
		legend: "none",
		dataLabels: true,
		series: () => ({ color: "F2A23A" })
	}));
	if (pnl.some((r) => r.Collected !== void 0 || r.Dues !== void 0)) add("Collected vs dues", [
		"Month",
		"Collected",
		"Dues"
	], pnl.map((r) => [
		r.month,
		r.Collected ?? 0,
		r.Dues ?? 0
	]), () => ({
		type: "line",
		series: (i) => ({ color: i === 0 ? "1E9E70" : "D8483F" })
	}));
	return out;
}
var pendingChartData = /* @__PURE__ */ new WeakMap();
/**
* Called by fillWorkbook once every other sheet exists, so "Chart Data"
* lands last (the Dashboard must stay the first tab).
*/
function writeChartDataSheet(wb) {
	const defs = pendingChartData.get(wb);
	if (!defs || defs.length === 0) return;
	pendingChartData.delete(wb);
	const ws = wb.addWorksheet(CHART_DATA_SHEET);
	ws.getCell(1, 1).value = "Chart data — the Dashboard charts read from these cells. Edit a value and its chart updates.";
	ws.getCell(1, 1).font = {
		bold: true,
		size: 12,
		color: { argb: COLOR.text }
	};
	let row = 3;
	for (const d of defs) {
		ws.getCell(row, 1).value = d.title.toUpperCase();
		ws.getCell(row, 1).font = {
			size: 9,
			bold: true,
			color: { argb: COLOR.muted }
		};
		row += 1;
		d.header.forEach((h, i) => ws.getCell(row, 1 + i).value = h);
		styleTableHeader(ws, row, d.header.length);
		for (const r of d.rows) {
			row += 1;
			r.forEach((v, i) => {
				const cell = ws.getCell(row, 1 + i);
				cell.value = v;
				cell.border = thinBorder;
				if (typeof v === "number" && !d.count) cell.numFmt = inrFormat();
				if (typeof v === "number") cell.alignment = { horizontal: "right" };
			});
		}
		row += 2;
	}
	ws.getColumn(1).width = 28;
	for (let c = 2; c <= 5; c++) ws.getColumn(c).width = 16;
}
var isNum = (v) => typeof v === "number" && Number.isFinite(v);
/** Headers that must never be summed even though they are money-like. */
var NOT_SUMMABLE = /avg|average|rate|per |share|%|change|price|balance after/i;
var DUE_HEADER = /due|balance|outstanding|owed|unpaid/i;
function styleFlatSheet(ws, rows, hasData, spec, meta) {
	const keys = Object.keys(rows[0] ?? {});
	const withTitle = !!meta.shopName;
	const headerRow = withTitle ? 4 : 1;
	const symbol = meta.currencySymbol?.trim() || "₹";
	const moneyIdx = /* @__PURE__ */ new Set();
	const dateIdx = /* @__PURE__ */ new Set();
	keys.forEach((k, i) => {
		if (!hasData) return;
		if (rows.every((r) => isNum(r[k]))) {
			if (spec.moneyColumns?.includes(k) || isMoneyHeader(k)) moneyIdx.add(i);
		} else if (rows.every((r) => parseDmy(r[k]) !== null)) dateIdx.add(i);
	});
	keys.forEach((k, i) => {
		ws.getCell(headerRow, i + 1).value = moneyIdx.has(i) ? `${k} (${symbol})` : k;
	});
	styleTableHeader(ws, headerRow, keys.length, { rightCols: new Set([...moneyIdx].map((i) => i + 1)) });
	rows.forEach((r, ri) => {
		const rowNo = headerRow + 1 + ri;
		keys.forEach((k, ci) => {
			const cell = ws.getCell(rowNo, ci + 1);
			const v = r[k] ?? "";
			const d = dateIdx.has(ci) ? parseDmy(v) : null;
			cell.value = d ?? v;
			if (d) cell.numFmt = DATE_FMT;
		});
		styleBodyRow(ws, rowNo, keys.length, ri % 2 === 1);
		if (!hasData) ws.getCell(rowNo, 1).font = {
			italic: true,
			color: { argb: COLOR.muted }
		};
	});
	keys.forEach((k, i) => {
		const col = ws.getColumn(i + 1);
		col.width = Math.max(fitWidth(k, rows.map((r) => r[k])), moneyIdx.has(i) ? `${k} (${symbol})`.length + 3 : 0);
		if (moneyIdx.has(i)) {
			const decimals = rows.some((r) => isNum(r[k]) && !Number.isInteger(r[k]));
			col.eachCell({ includeEmpty: false }, (cell, rn) => {
				if (rn > headerRow) cell.numFmt = inrFormat({ decimals });
			});
		}
	});
	if (withTitle) {
		const subtitle = [
			spec.title ?? spec.name,
			meta.periodLabel,
			`Generated ${formatStamp(/* @__PURE__ */ new Date())}`
		].filter(Boolean).join("  ·  ");
		styleTitleBand(ws, bandSpan(ws, keys.length, meta.shopName, subtitle), meta.shopName, subtitle);
		ws.getCell(3, 1).value = hasData ? `${rows.length} record${rows.length === 1 ? "" : "s"}` : "No records for this period";
		ws.getCell(3, 1).font = {
			italic: true,
			size: 9,
			color: { argb: COLOR.muted }
		};
	}
	if (!hasData) {
		setPrintSetup(ws, {
			landscape: false,
			footerText: meta.shopName
		});
		return;
	}
	const lastData = headerRow + rows.length;
	const summable = [...moneyIdx].filter((i) => !NOT_SUMMABLE.test(keys[i]));
	if (!spec.noTotals && rows.length > 1 && summable.length > 0) {
		const totalRow = lastData + 1;
		ws.getCell(totalRow, 1).value = "TOTAL";
		for (const i of summable) {
			const k = keys[i];
			const L = colLetter(i + 1);
			const result = rows.reduce((s, r) => s + r[k], 0);
			const cell = ws.getCell(totalRow, i + 1);
			cell.value = {
				formula: `SUBTOTAL(109,${L}${headerRow + 1}:${L}${lastData})`,
				result
			};
			cell.numFmt = inrFormat({ decimals: rows.some((r) => !Number.isInteger(r[k])) });
		}
		styleTotalsRow(ws, totalRow, keys.length);
		ws.getCell(totalRow, 1).alignment = {
			horizontal: "left",
			vertical: "middle",
			indent: 1
		};
	}
	if (spec.autofilter !== false && rows.length > 1) ws.autoFilter = {
		from: {
			row: headerRow,
			column: 1
		},
		to: {
			row: lastData,
			column: keys.length
		}
	};
	ws.views = [{
		state: "frozen",
		ySplit: headerRow,
		showGridLines: false
	}];
	keys.forEach((k, i) => {
		const L = colLetter(i + 1);
		const ref = `${L}${headerRow + 1}:${L}${lastData}`;
		if (moneyIdx.has(i)) {
			const decimals = rows.some((r) => isNum(r[k]) && !Number.isInteger(r[k]));
			const last = lastData + (spec.noTotals || rows.length < 2 ? 0 : 1);
			addNegativeMoneyRules(ws, `${L}${headerRow + 1}:${L}${last}`, { decimals });
		}
		if (moneyIdx.has(i) && DUE_HEADER.test(k)) ws.addConditionalFormatting({
			ref,
			rules: [{
				type: "cellIs",
				operator: "greaterThan",
				formulae: [0],
				priority: 1,
				style: { font: {
					bold: true,
					color: { argb: COLOR.destructive }
				} }
			}]
		});
		if (/status/i.test(k)) {
			const rule = (text, argb, strike = false, p = 1) => ({
				type: "containsText",
				operator: "containsText",
				text,
				priority: p,
				formulae: [`NOT(ISERROR(SEARCH("${text}",${L}${headerRow + 1})))`],
				style: { font: {
					bold: true,
					strike,
					color: { argb }
				} }
			});
			ws.addConditionalFormatting({
				ref,
				rules: [
					rule("Cancel", "FF8A93A6", true, 1),
					rule("Paid", COLOR.success, false, 2),
					rule("Due", COLOR.destructive, false, 3),
					rule("Unpaid", COLOR.destructive, false, 4),
					rule("Partial", "FFC77700", false, 5)
				]
			});
		}
	});
	setPrintSetup(ws, {
		landscape: keys.length > 6,
		headerRow,
		footerText: meta.shopName
	});
}
/** Fills `wb` from the sheet specs. Pure w.r.t. saving — used by tests too. */
function fillWorkbook(wb, sheets, meta = {}) {
	const used = /* @__PURE__ */ new Set();
	for (const s of sheets) {
		let name = sanitizeSheetName(s.name);
		for (let n = 2; used.has(name.toLowerCase()); n++) name = `${sanitizeSheetName(s.name).slice(0, 28)} ${n}`;
		used.add(name.toLowerCase());
		const ws = wb.addWorksheet(name);
		if ("build" in s) {
			s.build(ws);
			continue;
		}
		const hasData = s.rows.length > 0;
		styleFlatSheet(ws, hasData ? s.rows : [{ Info: "No records" }], hasData, s, meta);
	}
	writeChartDataSheet(wb);
	wb.views = [{
		x: 0,
		y: 0,
		width: 1e4,
		height: 2e4,
		firstSheet: 0,
		activeTab: 0,
		visibility: "visible"
	}];
}
/** Download an array of flat objects as an .xlsx file. */
/** Shop name for the title band, from the same settings the receipts use. */
function defaultMeta() {
	try {
		const ps = readPrintSettings();
		const name = ps.shopName?.trim();
		const symbol = ps.currencySymbol?.trim();
		return name ? {
			shopName: name,
			...symbol ? { currencySymbol: symbol } : {}
		} : {};
	} catch {
		return {};
	}
}
function exportToExcel(rows, filename, sheetName = "Sheet1", section) {
	return exportWorkbook([{
		name: sheetName,
		rows
	}], filename, section);
}
/**
* Download several sheets in one workbook. Empty flat-row sheets are kept
* with a placeholder row.
*
* In the browser/PWA we build the workbook bytes with ExcelJS and trigger a
* Blob + `<a download>` click ourselves (ExcelJS has no writeFile-style
* browser helper like SheetJS did). The desktop shell's Tauri WebView can't
* do that trick either — same reason receipt.ts and backup.ts fork on
* `isDesktop()` — so there we write the same bytes straight into the app's
* shared `Invoices/` folder via `saveToInvoicesFolder` (desktop.ts) and
* reveal the file in Explorer, exactly like `downloadReceipt` does.
*/
async function exportWorkbook(sheets, filename, section, meta) {
	const wb = new import_excel.default.Workbook();
	fillWorkbook(wb, sheets, meta ?? defaultMeta());
	const name = `${filename}-${dayKey(/* @__PURE__ */ new Date())}.xlsx`;
	let buffer;
	try {
		buffer = await wb.xlsx.writeBuffer();
		try {
			buffer = await injectCharts(buffer, wb);
		} catch (chartErr) {
			console.warn("Excel charts skipped:", chartErr);
		}
	} catch (e) {
		toast.error("Excel export failed", { description: describeSaveError(e) });
		return false;
	}
	if (!buffer || buffer.byteLength === 0) {
		toast.error("Excel export failed", { description: "No data was produced for the file." });
		return false;
	}
	if (isAndroid()) {
		const result = await saveExportFile(new Uint8Array(buffer), name, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
		if (result.saved) {
			toast.success("Excel file saved to Downloads", { description: name });
			return true;
		}
		toast.error("Couldn't save Excel file", { description: result.error ?? name });
		return false;
	}
	if (isDesktop()) {
		try {
			const abs = await saveToInvoicesFolder(new Uint8Array(buffer), name, section);
			await revealInFolder(abs);
		} catch (e) {
			toast.error("Couldn't save Excel file", { description: describeSaveError(e) });
			return false;
		}
		toast.success("Excel file saved", { description: name });
		return true;
	}
	const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = name;
	document.body.appendChild(a);
	a.click();
	a.remove();
	URL.revokeObjectURL(url);
	toast.success("Excel file downloaded", { description: name });
	return true;
}
//#endregion
export { exportToExcel as n, exportWorkbook as r, buildDashboardSheet as t };
