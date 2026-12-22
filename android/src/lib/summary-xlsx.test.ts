import ExcelJS from "exceljs";
import { describe, expect, it } from "vitest";
import { dashboardSheets, SUMMARY_SHEET } from "./summary-xlsx";
import { fillWorkbook } from "./xlsx-build";
import { chartsFor, injectCharts } from "./xlsx-charts";

const data = (months: number) => ({
  shopName: "Test",
  periodLabel: "All time",
  currencySymbol: "₹",
  kpis: [
    { label: "Revenue (incl. tax)", value: 100, previous: 0, change: null },
  ],
  collectionRatePct: 0,
  topExpense: null,
  avgBookingValue: 0,
  pnl: Array.from({ length: months }, (_, i) => ({
    month: `M${(i % 12) + 1} ${2024 + Math.floor(i / 12)}`,
    Revenue: 10,
    Expenses: 4,
    Profit: 6,
  })),
  expenseCategories: [{ name: "Rent", value: 4 }],
});

describe("quick summary sheet", () => {
  it("is the first tab, keeps Dashboard, and groups long periods by year", async () => {
    const wb = new ExcelJS.Workbook();
    fillWorkbook(wb, dashboardSheets(data(36)));
    expect(wb.worksheets.slice(0, 2).map((w) => w.name)).toEqual([
      SUMMARY_SHEET,
      "Dashboard",
    ]);
    const ws = wb.getWorksheet(SUMMARY_SHEET)!;
    expect(ws.getCell("A11").value).toBe("2024");
    expect(ws.getCell("B11").value).toBe(120);
    expect(chartsFor(ws)).toHaveLength(2);
    const out = await injectCharts(
      (await wb.xlsx.writeBuffer()) as ArrayBuffer,
      wb,
    );
    expect(out.byteLength).toBeGreaterThan(0);
  });

  it("leaves charts out when there is nothing to draw", () => {
    const wb = new ExcelJS.Workbook();
    fillWorkbook(wb, dashboardSheets({ ...data(0), expenseCategories: [] }));
    expect(chartsFor(wb.getWorksheet(SUMMARY_SHEET)!)).toHaveLength(0);
  });
});
