/** "Quick summary": the first tab of a report — big totals, two small tables, two charts. */
import type { Worksheet } from "exceljs";
import { buildDashboardSheet, type DashboardData } from "./dashboard-xlsx";
import type { CourtPerformanceRow } from "./courts";
import { registerChart } from "./xlsx-charts";
import {
  COLOR,
  inrFormat,
  setPrintSetup,
  solidFill,
  styleBodyRow,
  styleTableHeader,
  styleTitleBand,
} from "./xlsx-style";

export const SUMMARY_SHEET = "Quick summary";

const KPI_ORDER = [
  /incl|^revenue/i,
  /expense/i,
  /profit/i,
  /collected/i,
  /dues/i,
  /rate/i,
];

function pickKpis(all: DashboardData["kpis"]) {
  const picked = new Set(
    KPI_ORDER.map((re) => all.find((k) => re.test(k.label))).filter(
      (k) => k !== undefined,
    ),
  );
  for (const k of all) if (picked.size < 6) picked.add(k);
  return [...picked].slice(0, 6);
}

/** Months as they are; beyond two years they are added up by year. */
function periods(pnl: DashboardData["pnl"]) {
  const byYear = pnl.length > 24;
  const out = new Map<string, [number, number, number]>();
  for (const r of pnl) {
    const key = byYear ? (/\d{4}/.exec(r.month)?.[0] ?? r.month) : r.month;
    const t = out.get(key) ?? [0, 0, 0];
    out.set(key, [t[0] + r.Revenue, t[1] + r.Expenses, t[2] + r.Profit]);
  }
  return {
    head: byYear ? "Year" : "Month",
    rows: [...out].map(([k, v]) => [k, ...v]),
  };
}

/** Largest six, the rest as "Other". */
export function topSix(list: { name: string; value: number }[] = []) {
  const sorted = list
    .filter((r) => r.value > 0)
    .sort((a, b) => b.value - a.value);
  const rows: (string | number)[][] = sorted
    .slice(0, 6)
    .map((r) => [r.name, r.value]);
  const rest = sorted.slice(6).reduce((s, r) => s + r.value, 0);
  if (rest > 0) rows.push(["Other", rest]);
  return rows;
}

export type Overview = {
  shopName: string;
  /** Text after "Quick summary" in the title band. */
  label: string;
  symbol: string;
  kpis: { label: string; value: number; format: "money" | "count" | "pct" }[];
  /** First column is the label, the rest are numbers. */
  trend: { header: string[]; rows: (string | number)[][] };
  split: { title: string; header: string[]; rows: (string | number)[][] };
  trendTitle: string;
  sheetName?: string;
  note?: string;
};

/** Totals, two small tables and two charts, on a sheet named SUMMARY_SHEET. */
export function drawOverview(ws: Worksheet, o: Overview) {
  ws.columns = [20, 18, 18, 18, 26, 18].map((width) => ({ width }));
  const sheet = o.sheetName ?? SUMMARY_SHEET;
  styleTitleBand(ws, 6, o.shopName, `${sheet}  ·  ${o.label}`);
  if (o.note) ws.getCell(3, 1).value = o.note;

  o.kpis.slice(0, 6).forEach((k, i) => {
    const row = i < 3 ? 4 : 7;
    const col = (i % 3) * 2 + 1;
    [k.label.toUpperCase(), k.value].forEach((value, j) => {
      ws.mergeCells(row + j, col, row + j, col + 1);
      const cell = ws.getCell(row + j, col);
      cell.value = value;
      cell.fill = solidFill(COLOR.totalBg);
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.font = j
        ? { size: 18, bold: true, color: { argb: COLOR.text } }
        : { size: 9, bold: true, color: { argb: COLOR.muted } };
      if (j)
        cell.numFmt =
          k.format === "pct"
            ? '0.0"%"'
            : k.format === "money"
              ? inrFormat({ symbol: o.symbol })
              : inrFormat();
    });
    ws.getRow(row).height = 20;
    ws.getRow(row + 1).height = 32;
  });

  const HEAD = 10;
  const table = (
    col: number,
    header: string[],
    rows: (string | number)[][],
  ) => {
    header.forEach((h, i) => {
      const isMoney =
        i > 0 && !/bookings|hours|quantity|visits|players/i.test(h);
      ws.getCell(HEAD, col + i).value = isMoney ? `${h} (${o.symbol})` : h;
    });
    rows.forEach((r, ri) =>
      r.forEach((v, i) => {
        const cell = ws.getCell(HEAD + 1 + ri, col + i);
        cell.value = v;
        if (typeof v === "number") cell.numFmt = inrFormat();
      }),
    );
  };
  const trend = o.trend;
  const split = o.split.rows;
  table(1, trend.header, trend.rows);
  if (split.length) table(5, o.split.header, split);

  // Style both tables together so shared rows are not restyled.
  styleTableHeader(ws, HEAD, 6);
  const depth = Math.max(trend.rows.length, split.length);
  for (let i = 0; i < depth; i++) {
    styleBodyRow(ws, HEAD + 1 + i, 6, i % 2 === 1);
    ws.getRow(HEAD + 1 + i).height = 20;
  }
  // No empty boxes: clear the cells that belong to neither table.
  for (let i = -1; i < depth; i++) {
    for (let c = 1; c <= 6; c++) {
      const inTrend = c <= trend.header.length && i < trend.rows.length;
      const inSplit = c >= 5 && split.length > 0 && i < split.length;
      if (!inTrend && !inSplit) ws.getCell(HEAD + 1 + i, c).style = {};
    }
  }

  const top = HEAD + depth + 1; // 0-based anchor, one blank row below
  const ref = (col: string, n: number) =>
    `'${sheet}'!$${col}$${HEAD + 1}:$${col}$${HEAD + n}`;
  let charts = 0;
  if (trend.rows.some((r) => r.slice(1).some((v) => v !== 0))) {
    charts++;
    const names = trend.header.slice(1);
    registerChart(ws, {
      type: "combo",
      title: o.trendTitle,
      anchor: { fromCol: 0, fromRow: top, toCol: 4, toRow: top + 18 },
      categoriesRef: ref("A", trend.rows.length),
      categories: trend.rows.map((r) => String(r[0])),
      numFmt: inrFormat(),
      series: names.map((name, i) => ({
        name,
        ref: ref("BCD"[i]!, trend.rows.length),
        values: trend.rows.map((r) => Number(r[i + 1])),
        kind: name === "Profit" ? "line" : "bar",
      })),
    });
  }
  if (split.length) {
    charts++;
    registerChart(ws, {
      type: "doughnut",
      title: o.split.title,
      anchor: { fromCol: 4, fromRow: top, toCol: 6, toRow: top + 18 },
      categoriesRef: ref("E", split.length),
      categories: split.map((r) => String(r[0])),
      series: [
        {
          name: o.split.header[1] ?? "Amount",
          ref: ref("F", split.length),
          values: split.map((r) => Number(r[1])),
        },
      ],
    });
  }
  ws.views = [{ showGridLines: false }];
  // Print: the whole summary on one upright page. Charts float over rows that
  // hold no cells, so mark the last one to keep them inside the printed area.
  setPrintSetup(ws, { landscape: false, footerText: o.shopName });
  ws.pageSetup.fitToHeight = 1;
  if (charts) ws.pageSetup.printArea = `A1:F${top + 18}`;
}

const courtNote = (rows: CourtPerformanceRow[]) =>
  `Courts used: ${rows.filter((r) => r.bookings > 0).length} of ${rows.length}`;

function buildCourtSheet(ws: Worksheet, data: DashboardData) {
  const courts = data.courts ?? [];
  const total = (key: "hours" | "revenue") =>
    courts.reduce((s, r) => s + r[key], 0);
  drawOverview(ws, {
    sheetName: "Courts",
    shopName: data.shopName,
    label: data.periodLabel,
    symbol: data.currencySymbol || "₹",
    note: courtNote(courts),
    kpis: [
      {
        label: "Courts used",
        value: courts.filter((r) => r.bookings > 0).length,
        format: "count",
      },
      { label: "Total courts", value: courts.length, format: "count" },
      { label: "Court-hours", value: total("hours"), format: "count" },
      { label: "Turf revenue", value: total("revenue"), format: "money" },
    ],
    trend: {
      header: ["Court", "Hours"],
      rows: courts.map((r) => [r.name, r.hours]),
    },
    trendTitle: "Hours by court",
    split: {
      title: "Revenue share by court",
      header: ["Court", "Revenue"],
      rows: courts.filter((r) => r.revenue > 0).map((r) => [r.name, r.revenue]),
    },
  });
}

export function buildSummarySheet(ws: Worksheet, data: DashboardData) {
  const trend = periods(data.pnl);
  const hasExpenses = (data.expenseCategories ?? []).some((r) => r.value > 0);
  drawOverview(ws, {
    shopName: data.shopName,
    label: data.periodLabel,
    symbol: data.currencySymbol || "₹",
    kpis: pickKpis(data.kpis).map((k) => ({
      label: k.label,
      value: k.value,
      format: k.isCurrency === false ? "pct" : "money",
    })),
    trend: {
      header: [trend.head, "Revenue", "Expenses", "Profit"],
      rows: trend.rows as (string | number)[][],
    },
    split: {
      title: hasExpenses ? "Expenses by category" : "Payment modes",
      header: [hasExpenses ? "Category" : "Mode", "Amount"],
      rows: topSix(hasExpenses ? data.expenseCategories : data.paymentSplit),
    },
    trendTitle: "Revenue, expenses and profit",
    ...(data.courts?.length ? { note: courtNote(data.courts) } : {}),
  });
}

/** The report's opening tabs: the new summary, then the existing Dashboard. */
export function dashboardSheets(data: DashboardData) {
  return [
    {
      name: SUMMARY_SHEET,
      build: (ws: Worksheet) => buildSummarySheet(ws, data),
    },
    ...(data.courts?.length
      ? [
          {
            name: "Courts",
            build: (ws: Worksheet) => buildCourtSheet(ws, data),
          },
        ]
      : []),
    {
      name: "Dashboard",
      build: (ws: Worksheet) => buildDashboardSheet(ws, data),
    },
  ];
}
