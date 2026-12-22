import { o as __toESM } from "../_runtime.mjs";
import { t as INVOICE_SECTIONS } from "./desktop-dn9qHbF3.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as ChevronLeft } from "../_libs/lucide-react3.mjs";
import { t as CalendarClock } from "../_libs/lucide-react11.mjs";
import { t as CalendarDays } from "../_libs/lucide-react12.mjs";
import { n as TicketPercent, r as ChartPie, t as WalletMinimal } from "../_libs/lucide-react15.mjs";
import { o as ChevronDown } from "../_libs/lucide-react16.mjs";
import { t as ChevronRight } from "../_libs/lucide-react17.mjs";
import { t as CircleCheck } from "../_libs/lucide-react19.mjs";
import { t as FileDown } from "../_libs/lucide-react29.mjs";
import { t as FileText } from "../_libs/lucide-react30.mjs";
import { t as Percent } from "../_libs/lucide-react39.mjs";
import { t as Receipt } from "../_libs/lucide-react43.mjs";
import { t as Sparkles } from "../_libs/lucide-react53.mjs";
import { t as Users } from "../_libs/lucide-react60.mjs";
import { t as Wallet } from "../_libs/lucide-react61.mjs";
import { d as cn, m as errorMessage } from "./receipt-storage-Cfwc252O.mjs";
import { _ as readPrintSettings } from "./print-DrmKwY7M.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { F as billGrossTotal, G as bookingGrossTotal, Gi as useTurfBookings, H as bookingCashCollected, Ht as formatDMY, Ii as useSnackSales, Jt as isCancelled, Kn as receiptModeLabel, M as billCollected, Ni as useSlotDurations, U as bookingDue, Vn as readAppSettings, Xr as useBills, Xt as isFinancialSale, Yt as isFinancialBooking, Z as bookingTaxable, Zt as isLive, _t as customerLifetimeStats, ct as courtColumns, dn as moneyAxis, dr as rupees, jr as snackSaleCollected, mi as useExpensesV2, mt as courtPerformance, ni as useCustomers, oa as whatsappUrl, rr as resolveCourtIds, un as money, y as activeTaxes, yi as usePayments, zi as useTabEntries } from "./biz-PA5RPPvM.mjs";
import { T as turfOccupancy, _ as pctChange, a as dataDateRange, b as prevMonthKey, c as duesAgeing, d as lastMonthKeys, f as monthKey, g as paymentSplit, h as owedBy, i as customerRanking, l as expenseByCategory, m as monthsBetween, n as ageBucket, p as monthLabel, t as AGE_BUCKET_META, u as itemPerformance, w as taxReport, x as profitAndLoss, y as periodStatsByKey } from "./analytics-BKm2_qH3.mjs";
import { t as billExportStatus } from "./bill-export-CX93Qukw.mjs";
import { n as exportToExcel, r as exportWorkbook, t as buildDashboardSheet } from "./xlsx-BlHpnSek.mjs";
import { n as Button } from "./arrange-mode-ga5NNdxy.mjs";
import { i as useCollectBookingPayment } from "./collect-Dnv4ZZE2.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
import { i as LayoutSections, n as LayoutParts, r as LayoutSection, t as LayoutPart } from "./LayoutSection-D1ObV2E3.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-vg7WUlyy.mjs";
import { n as buildPaymentModeLookup, r as mergedModeColumns, t as PAYMENT_MODE_MONEY_COLUMNS } from "./payment-columns-D5mA89yV.mjs";
import { a as SectionHeading, c as sortSuffix, i as PopoverTrigger, l as useSortState, n as Popover, o as SortMenu, r as PopoverContent, s as compareBy } from "./SortMenu-Ca643OH4.mjs";
import { n as ToggleGroupItem, t as ToggleGroup } from "./toggle-group-CM3dbYdq.mjs";
import { n as DropdownMenuContent, o as DropdownMenuTrigger, r as DropdownMenuItem, t as DropdownMenu } from "./dropdown-menu-BIiYwm3Q.mjs";
import { t as usePersistedState } from "./ui-prefs-QlVgAG00.mjs";
import { t as useIsMobile } from "./use-mobile-D7hCUPdX.mjs";
import { i as shareReportPdf, n as downloadReportPdf, r as pmoney } from "./report-pdf-M0m-fGJe.mjs";
import { a as turfPaymentsSheetRows, i as turfBookingExportColumns, r as groupBookingPayments, t as TURF_EXPORT_MONEY_COLUMNS } from "./turf-payments-zffUbP07.mjs";
import { n as HeroStat, r as MiniStat, t as DeltaStat } from "./HeroStat-DeZkYZjp.mjs";
import { A as ResponsiveContainer, N as Legend, i as XAxis, j as Tooltip, k as Cell, p as Bar, r as YAxis, t as BarChart } from "../_libs/recharts~SnacksTab-D1C8YCBB~ReportsTab-BqfBBEYf~DashboardTab-De45xKv1+[...].mjs";
import { n as PieChart, r as Pie, t as ComposedChart } from "../_libs/recharts.mjs";
import { n as CartesianGrid, t as Line } from "../_libs/recharts2.mjs";
import { n as SettingsSection, t as Accordion } from "./SettingsSection-vjbfdHBL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ReportsTab-BqfBBEYf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Court-wise bookings, hours and turf revenue for the report period. */
function CourtPerformanceCard({ rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium",
				children: "By court"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-xs text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-1 text-left font-medium",
							children: "Court"
						}), [
							"Bookings",
							"Hours",
							"Turf revenue",
							"Share"
						].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-1 pl-3 text-right font-medium",
							children: h
						}, h))] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5",
								children: r.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5 pl-3 text-right",
								children: r.bookings
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5 pl-3 text-right",
								children: r.hours
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "whitespace-nowrap py-1.5 pl-3 text-right",
								children: money(r.revenue)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "py-1.5 pl-3 text-right",
								children: [r.sharePct, "%"]
							})
						]
					}, r.id)) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: "Turf amount before discount, split equally between a booking’s courts. Snacks are not included."
			})
		]
	}) });
}
var MONTHS = [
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
/**
* "YYYY-MM" month picker that reads "Sept 2026" like everywhere else in the
* app. It replaces <input type="month">, which shows the raw "2026-09"
* string wherever the browser has no native month control.
*/
function MonthPicker({ id, value, onChange, className }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const selYear = Number(value.slice(0, 4));
	const selMonth = Number(value.slice(5, 7));
	const [year, setYear] = (0, import_react.useState)(selYear);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: (o) => {
			if (o) setYear(selYear);
			setOpen(o);
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				id,
				type: "button",
				variant: "outline",
				"aria-label": `Report month: ${monthLabel(value)}. Change month`,
				className: cn("frost-soft h-12 min-w-40 justify-between gap-3 rounded-xl px-3 font-normal", className),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: monthLabel(value) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-4 text-muted-foreground" })]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
			align: "start",
			className: "w-64 p-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-2 flex items-center justify-between",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						size: "icon",
						"aria-label": "Previous year",
						onClick: () => setYear((y) => y - 1),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-semibold tabular-nums",
						children: year
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						size: "icon",
						"aria-label": "Next year",
						onClick: () => setYear((y) => y + 1),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-1.5",
				children: MONTHS.map((m, i) => {
					const active = year === selYear && i + 1 === selMonth;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						size: "sm",
						variant: active ? "default" : "outline",
						"aria-pressed": active,
						onClick: () => {
							onChange(`${year}-${String(i + 1).padStart(2, "0")}`);
							setOpen(false);
						},
						children: m
					}, m);
				})
			})]
		})]
	});
}
var SOURCE_COLORS = [
	"var(--chart-1)",
	"var(--chart-2)",
	"var(--chart-4)"
];
/**
* Replaces the payment-mode pie on Reports. Payment mode rarely changes a
* decision; which part of the business earned the money — and what it cost —
* does.
*/
function ProfitMixCard({ turf, snacks, bills, expenses, profit, subtitle }) {
	const sources = [
		{
			name: "Turf",
			value: turf
		},
		{
			name: "Snacks",
			value: snacks
		},
		{
			name: "Bills",
			value: bills
		}
	].filter((s) => s.value > 0);
	const revenue = turf + snacks + bills;
	const chart = [...sources, {
		name: "Expenses",
		value: expenses
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "PROFIT MIX",
			title: "Where the profit came from",
			icon: ChartPie,
			...subtitle ? { hint: subtitle } : {}
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "frost",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "space-y-3 pt-5",
				children: revenue === 0 && expenses === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-6 text-center text-sm text-muted-foreground",
					children: "No income or spending recorded for this month yet."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-56",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data: chart,
							layout: "vertical",
							margin: {
								left: 8,
								right: 16
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									opacity: .2,
									horizontal: false
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									type: "number",
									fontSize: 10
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									type: "category",
									dataKey: "name",
									width: 64,
									fontSize: 11
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (v) => money(v) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									isAnimationActive: false,
									dataKey: "value",
									radius: 4,
									children: chart.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: d.name === "Expenses" ? "var(--chart-3)" : SOURCE_COLORS[i % SOURCE_COLORS.length] }, d.name))
								})
							]
						})
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2 lg:grid-cols-4",
					children: [sources.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "frost-soft lift rounded-xl border p-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "micro-label",
								children: s.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "stat-value text-sm",
								children: money(s.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-muted-foreground",
								children: [revenue > 0 ? (s.value / revenue * 100).toFixed(1) : "0.0", "% of income"]
							})
						]
					}, s.name)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "frost-soft lift rounded-xl border p-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "micro-label",
								children: "Profit after costs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("stat-value text-sm", profit < 0 && "text-destructive"),
								children: money(profit)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-muted-foreground",
								children: [
									"after ",
									money(expenses),
									" of spending"
								]
							})
						]
					})]
				})] })
			})
		})]
	});
}
function List({ title, rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "micro-label",
			children: title
		}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted-foreground",
			children: "Nothing to show yet."
		}) : rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "frost-soft flex items-center gap-2 rounded-xl border p-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate text-sm font-medium",
					children: r.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "break-words text-xs text-muted-foreground",
					children: r.detail
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: r.bad ? "text-sm font-bold text-destructive" : "text-sm font-semibold",
				children: r.value
			})]
		}, r.id))]
	});
}
/** Who is worth keeping happy, who visits most, and who still owes. */
function TopCustomersCard({ ranking }) {
	const { topSpenders, mostFrequent, owing } = ranking;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "CUSTOMERS",
			title: "Best customers",
			icon: Users
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "frost",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "grid gap-4 p-4 lg:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
						title: "Top spenders (lifetime)",
						rows: topSpenders.map((c) => ({
							id: `spend-${c.id}`,
							name: c.name,
							detail: `${c.bookingsCount} booking${c.bookingsCount === 1 ? "" : "s"}`,
							value: money(c.totalSpend)
						}))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
						title: "Most frequent visitors",
						rows: mostFrequent.map((c) => ({
							id: `freq-${c.id}`,
							name: c.name,
							detail: `avg ${money(c.avgBookingValue)} per booking`,
							value: `${c.bookingsCount}`
						}))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
						title: "Still owes",
						rows: owing.map((c) => ({
							id: `due-${c.id}`,
							name: c.name,
							detail: c.phone ?? "No phone on file",
							value: money(owedBy(c)),
							bad: true
						}))
					})
				]
			})
		})]
	});
}
function Bars({ title, rows, empty }) {
	const max = Math.max(0, ...rows.map((r) => r.hours));
	const shown = rows.filter((r) => r.hours > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "micro-label",
			children: title
		}), shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted-foreground",
			children: empty
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-1.5",
			children: rows.filter((r) => r.hours > 0).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "w-12 shrink-0 text-xs text-muted-foreground",
						children: r.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-4 flex-1 overflow-hidden rounded-full bg-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-primary/70",
							style: { width: `${max > 0 ? r.hours / max * 100 : 0}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "w-24 shrink-0 text-right text-xs tabular-nums text-muted-foreground",
						children: [
							r.hours.toFixed(1),
							" hrs · ",
							r.sharePct.toFixed(0),
							"%"
						]
					})
				]
			}, r.key))
		})]
	});
}
/**
* The deep turf view for Reports: how full each weekday and each hour ran in
* the selected month, what an average slot was worth, and what was lost to
* cancelled or still-unpaid slots.
*/
function TurfUsageDetailCard({ occupancy }) {
	const tiles = [
		{
			label: "Bookings",
			value: String(occupancy.bookingCount)
		},
		{
			label: "Booked hours",
			value: occupancy.bookedHours.toFixed(1)
		},
		{
			label: "Average slot value",
			value: money(occupancy.avgSlotValue)
		},
		{
			label: "Average slot length",
			value: `${occupancy.avgSlotHours.toFixed(1)} hrs`
		},
		{
			label: "Cancelled slots",
			value: `${occupancy.cancelled.count} · ${money(occupancy.cancelled.amount)}`,
			bad: occupancy.cancelled.count > 0
		},
		{
			label: "Unpaid slots",
			value: `${occupancy.unpaid.count} · ${money(occupancy.unpaid.amount)}`,
			bad: occupancy.unpaid.count > 0
		}
	];
	const busiest = occupancy.busiestWeekday && occupancy.busiestHour ? `Busiest: ${occupancy.busiestWeekday.label} around ${occupancy.busiestHour.label}` : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "TURF",
			title: "Turf usage detail",
			...busiest ? { hint: busiest } : {},
			icon: CalendarClock
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "frost",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "space-y-4 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2 lg:grid-cols-3",
					children: tiles.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "frost-well rounded-xl p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "micro-label",
							children: t.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("mt-1 text-sm font-semibold tabular-nums", t.bad && "text-destructive"),
							children: t.value
						})]
					}, t.label))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, {
						title: "Occupancy by weekday",
						rows: occupancy.byWeekday,
						empty: "No timed bookings this month."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, {
						title: "Occupancy by hour",
						rows: occupancy.byHour,
						empty: "No start/end times recorded this month."
					})]
				})]
			})
		})]
	});
}
function Column({ title, rows, value, detail, muted }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "micro-label",
			children: title
		}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted-foreground",
			children: "No snack sales this month."
		}) : rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "frost-soft flex items-center gap-2 rounded-xl border p-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate text-sm font-medium",
					children: r.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "break-words text-xs text-muted-foreground",
					children: detail(r)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: muted ? "text-sm font-semibold text-muted-foreground" : "text-sm font-semibold",
				children: value(r)
			})]
		}, r.name))]
	});
}
/** Which snacks earn their shelf space, and which ones don't. */
function ItemPerformanceCard({ performance }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "SNACKS",
			title: "Best & slow items",
			icon: Sparkles
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "frost",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "grid gap-4 p-4 lg:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Column, {
						title: "Top snacks by revenue",
						rows: performance.topByRevenue,
						value: (r) => money(r.revenue),
						detail: (r) => `${r.qty} sold`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Column, {
						title: "Top snacks by profit",
						rows: performance.topByProfit,
						value: (r) => money(r.profit),
						detail: (r) => `${r.marginPct.toFixed(0)}% margin`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Column, {
						title: "Slow movers",
						rows: performance.slowMovers,
						value: (r) => money(r.revenue),
						detail: (r) => `only ${r.qty} sold`,
						muted: true
					})
				]
			})
		})]
	});
}
var PIE_COLORS = [
	"var(--chart-1)",
	"var(--chart-2)",
	"var(--chart-3)",
	"var(--chart-4)",
	"var(--chart-5)"
];
var ITEM_SORT_OPTIONS = [
	{
		value: "revenue",
		label: "Revenue",
		defaultDir: "desc"
	},
	{
		value: "qty",
		label: "Qty",
		defaultDir: "desc"
	},
	{
		value: "profit",
		label: "Profit",
		defaultDir: "desc"
	},
	{
		value: "name",
		label: "Name",
		defaultDir: "asc"
	}
];
var TURF_DUES_SORT_OPTIONS = [
	{
		value: "due",
		label: "Due amount",
		defaultDir: "desc"
	},
	{
		value: "name",
		label: "Customer",
		defaultDir: "asc"
	},
	{
		value: "date",
		label: "Booking date",
		defaultDir: "desc"
	}
];
/** Quick-jump targets shown as chips under the month picker. */
function quickMonthTargets() {
	const now = /* @__PURE__ */ new Date();
	const thisMonth = monthKey(now);
	const lastMonth = prevMonthKey(thisMonth);
	const threeAgo = monthKey(new Date(now.getFullYear(), now.getMonth() - 3, 1));
	const lastYear = monthKey(new Date(now.getFullYear() - 1, now.getMonth(), 1));
	return [
		{
			label: "This month",
			key: thisMonth
		},
		{
			label: "Last month",
			key: lastMonth
		},
		{
			label: "3 months ago",
			key: threeAgo
		},
		{
			label: "Same month last year",
			key: lastYear
		}
	];
}
function ReportsTab() {
	const { data: bills = [] } = useBills();
	const { data: bookings = [] } = useTurfBookings();
	const { data: sales = [] } = useSnackSales();
	const { data: expenses = [] } = useExpensesV2();
	const { data: customers = [] } = useCustomers();
	const collectBooking = useCollectBookingPayment();
	const isMobile = useIsMobile();
	const [month, setMonth] = (0, import_react.useState)(() => monthKey(/* @__PURE__ */ new Date()));
	const monthChips = (0, import_react.useMemo)(quickMonthTargets, []);
	const [reportView, setReportView] = usePersistedState("reports-view", "summary", (value) => value === "summary" || value === "detailed");
	const itemSort = useSortState("reports-items", ITEM_SORT_OPTIONS, {
		field: "revenue",
		dir: "desc"
	});
	const inMonth = (0, import_react.useMemo)(() => {
		return {
			b: bookings.filter((x) => monthKey(x.booking_date) === month && isFinancialBooking(x)),
			s: sales.filter((x) => monthKey(x.sale_date) === month),
			e: expenses.filter((x) => monthKey(x.spent_at) === month)
		};
	}, [
		bookings,
		sales,
		expenses,
		month
	]);
	const { data: tabEntries = [] } = useTabEntries();
	const { data: payments = [] } = usePayments();
	const src = (0, import_react.useMemo)(() => ({
		bills,
		bookings,
		sales,
		expenses,
		tabEntries,
		payments
	}), [
		bills,
		bookings,
		sales,
		expenses,
		tabEntries,
		payments
	]);
	const reportMonthKeys = (0, import_react.useMemo)(() => lastMonthKeys(month, 6), [month]);
	const reportMonthStats = (0, import_react.useMemo)(() => periodStatsByKey(src, reportMonthKeys, monthKey), [src, reportMonthKeys]);
	const cur = reportMonthStats.get(month);
	const kpis = (0, import_react.useMemo)(() => {
		const dues = inMonth.b.reduce((n, x) => n + bookingDue(x, tabEntries), 0);
		return {
			turf: cur.turfRevenue,
			snacks: cur.snacksRevenue,
			spend: cur.expenses,
			profit: cur.profit,
			dues,
			snackProfit: cur.snackProfit
		};
	}, [
		inMonth,
		cur,
		tabEntries
	]);
	const itemRows = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const s of inMonth.s.filter(isFinancialSale)) for (const it of s.items ?? []) {
			const name = (it.item_name || "Item").trim();
			const prev = map.get(name) ?? {
				name,
				qty: 0,
				revenue: 0,
				profit: 0
			};
			prev.qty += Number(it.qty) || 0;
			prev.revenue += Number(it.amount) || 0;
			prev.profit += (Number(it.amount) || 0) - (Number(it.qty) || 0) * (Number(it.cost_price) || 0);
			map.set(name, prev);
		}
		return [...map.values()].sort((a, b) => {
			switch (itemSort.field) {
				case "qty": return compareBy(a.qty, b.qty, itemSort.dir);
				case "profit": return compareBy(a.profit, b.profit, itemSort.dir);
				case "name": return compareBy(a.name.toLowerCase(), b.name.toLowerCase(), itemSort.dir);
				default: return compareBy(a.revenue, b.revenue, itemSort.dir);
			}
		});
	}, [
		inMonth,
		itemSort.field,
		itemSort.dir
	]);
	const pieData = (0, import_react.useMemo)(() => itemRows.slice(0, 5).map((r) => ({
		name: r.name,
		value: r.revenue
	})), [itemRows]);
	const dues = (0, import_react.useMemo)(() => bookings.filter((b) => bookingDue(b, tabEntries) > 0).map((b) => ({
		...b,
		gross: bookingGrossTotal(b),
		paid: rupees(b.advance_paid),
		cashPaid: bookingCashCollected(b, tabEntries),
		due: bookingDue(b, tabEntries)
	})), [bookings, tabEntries]);
	const turfDuesSort = useSortState("reports-turf-dues", TURF_DUES_SORT_OPTIONS, {
		field: "due",
		dir: "desc"
	});
	const [duesSectionOpen, setDuesSectionOpen] = usePersistedState("reports-open-sections", ["turf-dues"]);
	const sortedDues = (0, import_react.useMemo)(() => reportView === "detailed" ? [...dues].sort((a, b) => {
		switch (turfDuesSort.field) {
			case "name": return compareBy(a.customer_name.toLowerCase(), b.customer_name.toLowerCase(), turfDuesSort.dir);
			case "date": return compareBy(a.booking_date, b.booking_date, turfDuesSort.dir);
			default: return compareBy(a.due, b.due, turfDuesSort.dir);
		}
	}) : [], [
		dues,
		reportView,
		turfDuesSort.field,
		turfDuesSort.dir
	]);
	const duesByAge = (0, import_react.useMemo)(() => duesAgeing(bookings, Date.now(), tabEntries), [bookings, tabEntries]);
	const supporting = [
		{
			label: "Turf revenue",
			value: kpis.turf
		},
		{
			label: "Snacks revenue",
			value: kpis.snacks
		},
		{
			label: "Total expenses",
			value: kpis.spend
		},
		{
			label: "Outstanding turf dues",
			value: kpis.dues
		},
		{
			label: "Snacks gross profit",
			value: kpis.snackProfit
		}
	];
	const prev = reportMonthStats.get(prevMonthKey(month));
	const pnl = (0, import_react.useMemo)(() => profitAndLoss(src, reportMonthKeys, reportMonthStats), [
		src,
		reportMonthKeys,
		reportMonthStats
	]);
	const appSettings = (0, import_react.useMemo)(() => readAppSettings(), []);
	const taxesActive = (0, import_react.useMemo)(() => activeTaxes(appSettings), [appSettings]);
	const billModes = (0, import_react.useMemo)(() => buildPaymentModeLookup("bill", bills.filter((b) => isLive(b)).map((b) => ({
		id: b.id,
		collected: billCollected(b, appSettings),
		mode: b.payment_mode ?? null,
		date: b.bill_date
	})), payments), [
		bills,
		payments,
		appSettings
	]);
	const saleModes = (0, import_react.useMemo)(() => buildPaymentModeLookup("snack_sale", sales.map((x) => ({
		id: x.id,
		collected: snackSaleCollected(x, appSettings),
		mode: x.payment_mode ?? null,
		date: x.sale_date
	})), payments), [
		sales,
		payments,
		appSettings
	]);
	/** Bill ids that own merged turf bookings / snack sales. */
	const billMergeCounts = (0, import_react.useMemo)(() => {
		const m = /* @__PURE__ */ new Map();
		const bump = (id, k) => {
			const cur = m.get(id) ?? {
				turf: 0,
				snacks: 0
			};
			cur[k] += 1;
			m.set(id, cur);
		};
		for (const b of bookings) if (b.merged_into_bill_id) bump(b.merged_into_bill_id, "turf");
		for (const x of sales) if (x.merged_into_bill_id) bump(x.merged_into_bill_id, "snacks");
		return m;
	}, [bookings, sales]);
	const snackSalesSheet = () => ({
		name: "Snack sales",
		autofilter: true,
		moneyColumns: [
			"Unit price",
			"Amount",
			"Profit",
			...PAYMENT_MODE_MONEY_COLUMNS
		],
		rows: sales.flatMap((s) => {
			const modes = saleModes(s.id);
			const cols = s.merged_into_bill_id ? mergedModeColumns(modes) : modes;
			return (s.items ?? []).map((it, i) => ({
				"Bill No": s.bill_no,
				Date: formatDMY(s.sale_date),
				Customer: s.customer_name ?? "",
				Item: it.item_name,
				Qty: it.qty,
				"Unit price": it.unit_price,
				Amount: isFinancialSale(s) ? it.amount : 0,
				Profit: isFinancialSale(s) ? it.amount - it.qty * it.cost_price : 0,
				"Payment mode": receiptModeLabel("snack_sale", s.id, s.payment_mode),
				Status: isCancelled(s) ? "Cancelled" : "",
				"Merged into bill": s.merged_into_bill_id ? "Yes — see Bills" : "No",
				"Paid - Cash": i === 0 ? cols["Paid - Cash"] : 0,
				"Paid - Online": i === 0 ? cols["Paid - Online"] : 0,
				"Payment type": cols["Payment type"],
				"Split detail": cols["Split detail"]
			}));
		})
	});
	const billsSheet = () => ({
		name: "Bills",
		autofilter: true,
		moneyColumns: [
			"Subtotal",
			"Total",
			"Paid",
			"Balance",
			...PAYMENT_MODE_MONEY_COLUMNS
		],
		rows: bills.map((b) => {
			const merged = billMergeCounts.get(b.id);
			return {
				Invoice: b.invoice_no,
				Date: formatDMY(b.bill_date),
				Customer: b.customer_name,
				Phone: b.customer_phone ?? "",
				Subtotal: Number(b.subtotal) || 0,
				Total: billGrossTotal(b),
				...billExportStatus(b, tabEntries),
				"Merged bill": merged ? "Yes" : "No",
				"Merged turf bookings": merged?.turf ?? 0,
				"Merged snack sales": merged?.snacks ?? 0,
				...billModes(b.id)
			};
		})
	});
	const taxRows = (0, import_react.useMemo)(() => taxesActive.length > 0 ? taxReport(src, lastMonthKeys(month, 6), appSettings) : [], [
		src,
		month,
		taxesActive.length,
		appSettings
	]);
	const curTaxRow = taxRows[taxRows.length - 1] ?? null;
	const split = (0, import_react.useMemo)(() => paymentSplit(src, (iso) => monthKey(iso) === month), [src, month]);
	const categories = (0, import_react.useMemo)(() => expenseByCategory(src, (iso) => monthKey(iso) === month), [src, month]);
	const lifetimeStats = (0, import_react.useMemo)(() => reportView === "detailed" ? customerLifetimeStats(customers, {
		bills,
		bookings,
		sales,
		tabEntries
	}) : [], [
		reportView,
		customers,
		bills,
		bookings,
		sales,
		tabEntries
	]);
	const ranking = (0, import_react.useMemo)(() => customerRanking(lifetimeStats), [lifetimeStats]);
	const occupancy = (0, import_react.useMemo)(() => reportView === "detailed" ? turfOccupancy(bookings, (iso) => monthKey(iso) === month, tabEntries) : turfOccupancy([], () => false, []), [
		reportView,
		bookings,
		month,
		tabEntries
	]);
	const { data: slotDurations } = useSlotDurations();
	const totalCourts = Math.max(1, Number(slotDurations?.total_courts ?? 1));
	const courtNames = slotDurations?.court_names;
	const heldCourts = (0, import_react.useMemo)(() => resolveCourtIds(bookings, totalCourts), [bookings, totalCourts]);
	const courtRowsFor = (0, import_react.useCallback)((matches) => totalCourts > 1 ? courtPerformance(bookings.filter((b) => matches(b.booking_date) && isFinancialBooking(b)), heldCourts, totalCourts, courtNames) : [], [
		bookings,
		heldCourts,
		totalCourts,
		courtNames
	]);
	const courtRows = (0, import_react.useMemo)(() => courtRowsFor((iso) => monthKey(iso) === month), [courtRowsFor, month]);
	const itemPerf = (0, import_react.useMemo)(() => reportView === "detailed" ? itemPerformance(sales, (iso) => monthKey(iso) === month) : itemPerformance([], () => false), [
		reportView,
		sales,
		month
	]);
	const revenueTrend = (0, import_react.useMemo)(() => pnl.map((r) => ({
		month: r.month,
		Turf: r.Turf,
		Snacks: r.Snacks,
		Bills: r.Bills,
		Margin: r.NetRevenue > 0 ? r.Profit / r.NetRevenue * 100 : 0
	})), [pnl]);
	const expenseTrend = (0, import_react.useMemo)(() => pnl.map((r) => ({
		month: r.month,
		Expenses: r.Expenses
	})), [pnl]);
	const insights = (0, import_react.useMemo)(() => {
		return {
			collectionRate: cur.revenue > 0 ? cur.collected / cur.revenue * 100 : 0,
			topExpense: categories[0] ?? null,
			avgBookingValue: inMonth.b.length > 0 ? kpis.turf / inMonth.b.length : 0
		};
	}, [
		cur,
		categories,
		inMonth.b.length,
		kpis.turf
	]);
	const compareCards = [
		{
			label: "Net revenue",
			value: cur.netRevenue,
			previous: prev.netRevenue,
			change: pctChange(cur.netRevenue, prev.netRevenue),
			invert: false
		},
		{
			label: "Tax",
			value: cur.tax,
			previous: prev.tax,
			change: pctChange(cur.tax, prev.tax),
			invert: false
		},
		{
			label: "Revenue (incl. tax)",
			value: cur.revenue,
			previous: prev.revenue,
			change: pctChange(cur.revenue, prev.revenue),
			invert: false
		},
		{
			label: "Collected",
			value: cur.collected,
			previous: prev.collected,
			change: pctChange(cur.collected, prev.collected),
			invert: false
		},
		{
			label: "Expenses",
			value: cur.expenses,
			previous: prev.expenses,
			change: pctChange(cur.expenses, prev.expenses),
			invert: true
		},
		{
			label: "Profit",
			value: cur.profit,
			previous: prev.profit,
			change: pctChange(cur.profit, prev.profit),
			invert: false
		}
	];
	const courtSheets = (rows) => rows.length === 0 ? [] : [{
		name: "By court",
		moneyColumns: ["Turf revenue"],
		rows: rows.map((r) => ({
			Court: r.name,
			Bookings: r.bookings,
			Hours: r.hours,
			"Turf revenue": r.revenue,
			"Share of hours %": r.sharePct
		}))
	}];
	const exportReport = () => {
		const printSettings = readPrintSettings();
		const prevCollectionRate = prev.revenue > 0 ? prev.collected / prev.revenue * 100 : 0;
		const dashboardKpis = [
			{
				label: "Net revenue",
				value: cur.netRevenue,
				previous: prev.netRevenue,
				change: pctChange(cur.netRevenue, prev.netRevenue),
				invert: false
			},
			{
				label: "Tax",
				value: cur.tax,
				previous: prev.tax,
				change: pctChange(cur.tax, prev.tax),
				invert: false
			},
			{
				label: "Revenue (incl. tax)",
				value: cur.revenue,
				previous: prev.revenue,
				change: pctChange(cur.revenue, prev.revenue),
				invert: false
			},
			{
				label: "Profit",
				value: cur.profit,
				previous: prev.profit,
				change: pctChange(cur.profit, prev.profit),
				invert: false
			},
			{
				label: "Collected",
				value: cur.collected,
				previous: prev.collected,
				change: pctChange(cur.collected, prev.collected),
				invert: false
			},
			{
				label: "Expenses",
				value: cur.expenses,
				previous: prev.expenses,
				change: pctChange(cur.expenses, prev.expenses),
				invert: true
			},
			{
				label: "Dues",
				value: cur.dues,
				previous: prev.dues,
				change: pctChange(cur.dues, prev.dues),
				invert: true
			},
			{
				label: "Collection rate",
				value: insights.collectionRate,
				previous: prevCollectionRate,
				change: pctChange(insights.collectionRate, prevCollectionRate),
				invert: false,
				isCurrency: false
			}
		];
		const byBooking = groupBookingPayments(payments);
		exportWorkbook([
			{
				name: "Dashboard",
				build: (ws) => buildDashboardSheet(ws, {
					shopName: printSettings.shopName || "Business",
					periodLabel: monthLabel(month),
					currencySymbol: printSettings.currencySymbol,
					kpis: dashboardKpis,
					collectionRatePct: insights.collectionRate,
					topExpense: insights.topExpense,
					avgBookingValue: insights.avgBookingValue,
					pnl: pnl.map((r) => ({
						month: r.month,
						Revenue: r.Revenue,
						Expenses: r.Expenses,
						Profit: r.Profit,
						Turf: r.Turf,
						Snacks: r.Snacks,
						Bills: r.Bills,
						Collected: r.Collected,
						Dues: r.Dues
					})),
					paymentSplit: split.map((s) => ({
						name: s.name,
						value: s.value
					})),
					expenseCategories: categories.map((c) => ({
						name: c.name,
						value: c.value
					})),
					weekdayBookings: occupancy.byWeekday.map((r) => ({
						label: r.label,
						bookings: r.bookings
					})),
					topItems: itemRows.map((r) => ({
						name: r.name,
						revenue: r.revenue
					}))
				})
			},
			{
				name: "Summary",
				noTotals: true,
				moneyColumns: [monthLabel(month), monthLabel(prevMonthKey(month))],
				rows: compareCards.map((c) => ({
					Metric: c.label,
					[monthLabel(month)]: c.value,
					[monthLabel(prevMonthKey(month))]: c.previous,
					"Change %": c.change === null ? "n/a" : Number(c.change.toFixed(1))
				}))
			},
			{
				name: "Profit and loss",
				rows: pnl.map((r) => ({
					Month: r.month,
					Turf: r.Turf,
					Snacks: r.Snacks,
					Bills: r.Bills,
					"Revenue (incl. tax)": r.Revenue,
					Expenses: r.Expenses,
					Profit: r.Profit,
					Collected: r.Collected,
					Dues: r.Dues
				}))
			},
			{
				name: "Payment modes",
				rows: split.map((s) => ({
					Mode: s.name,
					Amount: s.value
				}))
			},
			{
				name: "Expenses",
				rows: categories.map((c) => ({
					Category: c.name,
					Amount: c.value
				}))
			},
			...taxRows.length > 0 ? [{
				name: "Tax",
				rows: taxRows.map((r) => ({
					Month: r.month,
					"Taxable value": r.taxableValue,
					...Object.fromEntries(r.lines.map((l) => [l.label, l.value])),
					"Total tax": r.totalTax,
					"Gross value": r.grossValue
				}))
			}] : [],
			{
				name: "Items",
				rows: itemRows.map((r) => ({
					Item: r.name,
					Qty: r.qty,
					Revenue: r.revenue,
					Profit: r.profit
				}))
			},
			{
				name: "Turf usage",
				rows: [{
					Bookings: occupancy.bookingCount,
					"Booked hours": occupancy.bookedHours,
					Revenue: occupancy.revenue,
					"Avg. slot value": occupancy.avgSlotValue,
					"Avg. slot hours": occupancy.avgSlotHours,
					"Cancelled slots": occupancy.cancelled.count,
					"Cancelled amount": occupancy.cancelled.amount,
					"Unpaid slots": occupancy.unpaid.count,
					"Unpaid amount": occupancy.unpaid.amount,
					"Busiest weekday": occupancy.busiestWeekday?.label ?? "",
					"Busiest hour": occupancy.busiestHour?.label ?? ""
				}]
			},
			...courtSheets(courtRows),
			{
				name: "Turf usage by weekday",
				rows: occupancy.byWeekday.map((r) => ({
					Weekday: r.label,
					Bookings: r.bookings,
					Hours: r.hours,
					Revenue: r.revenue,
					"Share %": Number(r.sharePct.toFixed(1))
				}))
			},
			{
				name: "Turf usage by hour",
				rows: occupancy.byHour.map((r) => ({
					Hour: r.label,
					Bookings: r.bookings,
					Hours: r.hours,
					Revenue: r.revenue,
					"Share %": Number(r.sharePct.toFixed(1))
				}))
			},
			{
				name: "Best & slow items",
				rows: [
					...itemPerf.topByRevenue.map((r) => ({
						List: "Top by revenue",
						Item: r.name,
						Qty: r.qty,
						Revenue: r.revenue,
						Profit: r.profit,
						"Margin %": Number(r.marginPct.toFixed(1))
					})),
					...itemPerf.topByProfit.map((r) => ({
						List: "Top by profit",
						Item: r.name,
						Qty: r.qty,
						Revenue: r.revenue,
						Profit: r.profit,
						"Margin %": Number(r.marginPct.toFixed(1))
					})),
					...itemPerf.slowMovers.map((r) => ({
						List: "Slow movers",
						Item: r.name,
						Qty: r.qty,
						Revenue: r.revenue,
						Profit: r.profit,
						"Margin %": Number(r.marginPct.toFixed(1))
					}))
				]
			},
			{
				name: "Outstanding dues by age",
				rows: duesByAge.map((r) => ({
					"Age bucket": r.label,
					Count: r.count,
					Amount: r.amount
				}))
			},
			{
				name: "Outstanding dues",
				autofilter: true,
				moneyColumns: [
					"Total",
					"Paid",
					"Due",
					"Remaining collected"
				],
				rows: dues.map((b) => {
					const extra = turfBookingExportColumns(b, byBooking.get(b.id) ?? [], tabEntries);
					return {
						"Booking ID": b.booking_no,
						Date: formatDMY(b.booking_date),
						Customer: b.customer_name,
						Phone: b.phone ?? "",
						Total: b.gross,
						Paid: b.paid,
						Due: b.due,
						"Age bucket": AGE_BUCKET_META[ageBucket(b.booking_date)],
						"Booking type": extra["Booking type"] ?? "",
						"Remaining collected": extra["Remaining collected"] ?? 0,
						"Remaining status": extra["Remaining status"] ?? ""
					};
				})
			},
			{
				name: "Turf bookings",
				autofilter: true,
				moneyColumns: [
					"Rate/hr",
					"Amount",
					"Tax",
					"Total",
					"Total paid so far",
					"Balance due",
					...TURF_EXPORT_MONEY_COLUMNS
				],
				rows: bookings.map((b) => ({
					"Booking ID": b.booking_no,
					Date: formatDMY(b.booking_date),
					Customer: b.customer_name,
					Phone: b.phone ?? "",
					Slot: b.slot_name,
					Hours: b.hours,
					...courtColumns(b),
					"Rate/hr": b.rate_per_hour,
					Amount: isFinancialBooking(b) ? rupees(b.total_amount) : 0,
					Tax: isFinancialBooking(b) ? bookingGrossTotal(b) - bookingTaxable(b) : 0,
					Total: isFinancialBooking(b) ? bookingGrossTotal(b) : 0,
					"Total paid so far": isFinancialBooking(b) ? bookingCashCollected(b, tabEntries) : 0,
					"Balance due": bookingDue(b, tabEntries),
					"Payment mode": receiptModeLabel("turf_booking", b.id, b.payment_mode),
					Status: b.status,
					"Merged into bill": b.merged_into_bill_id ? "Yes — see Bills" : "No",
					...turfBookingExportColumns(b, byBooking.get(b.id) ?? [], tabEntries)
				}))
			},
			{
				name: "Turf payments",
				autofilter: true,
				moneyColumns: ["Amount"],
				rows: turfPaymentsSheetRows(bookings, byBooking, tabEntries)
			},
			snackSalesSheet(),
			billsSheet(),
			{
				name: "Expenses (raw)",
				autofilter: true,
				moneyColumns: ["Amount"],
				rows: expenses.map((e) => ({
					"Expense ID": e.expense_no ?? "",
					Date: formatDMY(e.spent_at),
					Business: e.business,
					Category: e.category,
					Description: e.description ?? "",
					Amount: e.amount,
					Notes: e.note ?? ""
				}))
			},
			{
				name: "Customers",
				autofilter: true,
				moneyColumns: [
					"Lifetime spend",
					"Bills spend",
					"Turf spend",
					"Snacks spend",
					"Avg. booking value",
					"Outstanding turf dues",
					"Outstanding bill dues",
					"Running tab",
					"Total owed"
				],
				rows: lifetimeStats.slice().sort((a, b) => b.totalSpend - a.totalSpend).map((c) => ({
					Name: c.name,
					Phone: c.phone ?? "",
					"Turf bookings": c.bookingsCount,
					"Lifetime spend": c.totalSpend,
					"Bills spend": c.billsSpend,
					"Turf spend": c.turfSpend,
					"Snacks spend": c.snacksSpend,
					"Avg. booking value": c.avgBookingValue,
					"Outstanding turf dues": c.outstandingTurfDues,
					"Outstanding bill dues": c.outstandingBillDues,
					"Running tab": c.outstandingTab,
					"Total owed": c.outstandingTotal,
					"First visit": c.firstActivity ? formatDMY(c.firstActivity) : "",
					"Last activity": c.lastActivity ? formatDMY(c.lastActivity) : ""
				}))
			}
		], `report-${month}`, INVOICE_SECTIONS.reports, {
			shopName: printSettings.shopName || "Business",
			currencySymbol: printSettings.currencySymbol,
			periodLabel: monthLabel(month)
		});
		toast.success("Report exported");
	};
	/**
	* "All time" export — #7's actual fix. The button above is scoped to
	* `month` (plus a trailing 6-month P&L/tax trend baked in via
	* `lastMonthKeys`), so there was previously no way to export the
	* business's complete history regardless of how many years of data
	* exist. This determines the true range from the data itself
	* (`dataDateRange`) rather than assuming any fixed window, spans it with
	* `monthsBetween` (extends `profitAndLoss`/`taxReport` cleanly — they
	* already aggregate per month), and drops the `monthKey(iso) === month`
	* filter for the other sheets (`() => true` matches every record) so
	* they aggregate across the whole range instead of collapsing to one
	* month.
	*
	* Deliberately built from scratch here rather than as a `useMemo` at
	* component level — this tab stays mounted, and re-scanning years of
	* bookings/sales/expenses on every render for an export that might
	* never be clicked would be wasted work. Everything below only runs
	* when the person actually picks "All time".
	*
	* The Dashboard is included with lifetime totals and no "vs last month"
	* arrows (there's no previous period to compare all of history against —
	* each KPI card says "All time" instead). The month-vs-previous-month
	* Summary sheet is still omitted for the same reason.
	*/
	const exportFullReport = async () => {
		const range = dataDateRange(src);
		if (!range) {
			toast.error("Nothing to export yet", { description: "No records are loaded on this device." });
			return;
		}
		const keys = monthsBetween(range.earliest, range.latest);
		const pnlFull = profitAndLoss(src, keys);
		const taxRowsFull = taxesActive.length > 0 ? taxReport(src, keys, appSettings) : [];
		const splitFull = paymentSplit(src, () => true);
		const categoriesFull = expenseByCategory(src, () => true);
		const occupancyFull = turfOccupancy(bookings, () => true, tabEntries);
		const itemPerfFull = itemPerformance(sales, () => true);
		const printSettings = readPrintSettings();
		const total = (pick) => rupees(pnlFull.reduce((n, r) => n + pick(r), 0));
		const allRevenue = total((r) => r.Revenue);
		const allCollected = total((r) => r.Collected);
		const allCollectionRate = allRevenue > 0 ? allCollected / allRevenue * 100 : 0;
		const financialBookingCount = bookings.filter(isFinancialBooking).length;
		let topDebtor = null;
		for (const c of lifetimeStats) if (c.outstandingTotal > (topDebtor?.value ?? 0)) topDebtor = {
			name: c.name,
			value: c.outstandingTotal
		};
		const allTimeLabel = `All time · ${pnlFull[0]?.month ?? ""} – ${pnlFull[pnlFull.length - 1]?.month ?? ""}`;
		const allKpi = (label, value, invert = false) => ({
			label,
			value,
			previous: 0,
			change: null,
			invert,
			caption: "All time"
		});
		const byBooking = groupBookingPayments(payments);
		await exportWorkbook([
			{
				name: "Dashboard",
				build: (ws) => buildDashboardSheet(ws, {
					shopName: printSettings.shopName || "Business",
					periodLabel: allTimeLabel,
					currencySymbol: printSettings.currencySymbol,
					kpis: [
						allKpi("Net revenue", total((r) => r.NetRevenue)),
						allKpi("Tax", total((r) => r.Tax)),
						allKpi("Revenue (incl. tax)", allRevenue),
						allKpi("Profit", total((r) => r.Profit)),
						allKpi("Collected", allCollected),
						allKpi("Expenses", total((r) => r.Expenses), true),
						allKpi("Dues", total((r) => r.Dues), true),
						{
							...allKpi("Collection rate", allCollectionRate),
							isCurrency: false
						}
					],
					collectionRatePct: allCollectionRate,
					topExpense: categoriesFull[0] ?? null,
					avgBookingValue: financialBookingCount > 0 ? total((r) => r.Turf) / financialBookingCount : 0,
					topDebtor,
					pnlHeading: `PROFIT & LOSS — ALL ${keys.length} MONTHS`,
					pnl: pnlFull.map((r) => ({
						month: r.month,
						Revenue: r.Revenue,
						Expenses: r.Expenses,
						Profit: r.Profit,
						Turf: r.Turf,
						Snacks: r.Snacks,
						Bills: r.Bills,
						Collected: r.Collected,
						Dues: r.Dues
					})),
					paymentSplit: splitFull.map((s) => ({
						name: s.name,
						value: s.value
					})),
					expenseCategories: categoriesFull.map((c) => ({
						name: c.name,
						value: c.value
					})),
					weekdayBookings: occupancyFull.byWeekday.map((r) => ({
						label: r.label,
						bookings: r.bookings
					})),
					topItems: itemPerfFull.rows.map((r) => ({
						name: r.name,
						revenue: r.revenue
					}))
				})
			},
			{
				name: "Profit and loss",
				rows: pnlFull.map((r) => ({
					Month: r.month,
					Turf: r.Turf,
					Snacks: r.Snacks,
					Bills: r.Bills,
					"Revenue (incl. tax)": r.Revenue,
					Expenses: r.Expenses,
					Profit: r.Profit,
					Collected: r.Collected,
					Dues: r.Dues
				}))
			},
			{
				name: "Payment modes",
				rows: splitFull.map((s) => ({
					Mode: s.name,
					Amount: s.value
				}))
			},
			{
				name: "Expenses",
				rows: categoriesFull.map((c) => ({
					Category: c.name,
					Amount: c.value
				}))
			},
			...taxRowsFull.length > 0 ? [{
				name: "Tax",
				rows: taxRowsFull.map((r) => ({
					Month: r.month,
					"Taxable value": r.taxableValue,
					...Object.fromEntries(r.lines.map((l) => [l.label, l.value])),
					"Total tax": r.totalTax,
					"Gross value": r.grossValue
				}))
			}] : [],
			{
				name: "Items",
				rows: itemPerfFull.rows.map((r) => ({
					Item: r.name,
					Qty: r.qty,
					Revenue: r.revenue,
					Profit: r.profit
				}))
			},
			{
				name: "Turf usage",
				rows: [{
					Bookings: occupancyFull.bookingCount,
					"Booked hours": occupancyFull.bookedHours,
					Revenue: occupancyFull.revenue,
					"Avg. slot value": occupancyFull.avgSlotValue,
					"Avg. slot hours": occupancyFull.avgSlotHours,
					"Cancelled slots": occupancyFull.cancelled.count,
					"Cancelled amount": occupancyFull.cancelled.amount,
					"Unpaid slots": occupancyFull.unpaid.count,
					"Unpaid amount": occupancyFull.unpaid.amount,
					"Busiest weekday": occupancyFull.busiestWeekday?.label ?? "",
					"Busiest hour": occupancyFull.busiestHour?.label ?? ""
				}]
			},
			...courtSheets(courtRowsFor(() => true)),
			{
				name: "Turf usage by weekday",
				rows: occupancyFull.byWeekday.map((r) => ({
					Weekday: r.label,
					Bookings: r.bookings,
					Hours: r.hours,
					Revenue: r.revenue,
					"Share %": Number(r.sharePct.toFixed(1))
				}))
			},
			{
				name: "Turf usage by hour",
				rows: occupancyFull.byHour.map((r) => ({
					Hour: r.label,
					Bookings: r.bookings,
					Hours: r.hours,
					Revenue: r.revenue,
					"Share %": Number(r.sharePct.toFixed(1))
				}))
			},
			{
				name: "Best & slow items",
				rows: [
					...itemPerfFull.topByRevenue.map((r) => ({
						List: "Top by revenue",
						Item: r.name,
						Qty: r.qty,
						Revenue: r.revenue,
						Profit: r.profit,
						"Margin %": Number(r.marginPct.toFixed(1))
					})),
					...itemPerfFull.topByProfit.map((r) => ({
						List: "Top by profit",
						Item: r.name,
						Qty: r.qty,
						Revenue: r.revenue,
						Profit: r.profit,
						"Margin %": Number(r.marginPct.toFixed(1))
					})),
					...itemPerfFull.slowMovers.map((r) => ({
						List: "Slow movers",
						Item: r.name,
						Qty: r.qty,
						Revenue: r.revenue,
						Profit: r.profit,
						"Margin %": Number(r.marginPct.toFixed(1))
					}))
				]
			},
			{
				name: "Outstanding dues by age",
				rows: duesByAge.map((r) => ({
					"Age bucket": r.label,
					Count: r.count,
					Amount: r.amount
				}))
			},
			{
				name: "Outstanding dues",
				autofilter: true,
				moneyColumns: [
					"Total",
					"Paid",
					"Due",
					"Remaining collected"
				],
				rows: dues.map((b) => {
					const extra = turfBookingExportColumns(b, byBooking.get(b.id) ?? [], tabEntries);
					return {
						"Booking ID": b.booking_no,
						Date: formatDMY(b.booking_date),
						Customer: b.customer_name,
						Phone: b.phone ?? "",
						Total: b.gross,
						Paid: b.paid,
						Due: b.due,
						"Age bucket": AGE_BUCKET_META[ageBucket(b.booking_date)],
						"Booking type": extra["Booking type"] ?? "",
						"Remaining collected": extra["Remaining collected"] ?? 0,
						"Remaining status": extra["Remaining status"] ?? ""
					};
				})
			},
			{
				name: "Turf bookings",
				autofilter: true,
				moneyColumns: [
					"Rate/hr",
					"Amount",
					"Tax",
					"Total",
					"Total paid so far",
					"Balance due",
					...TURF_EXPORT_MONEY_COLUMNS
				],
				rows: bookings.map((b) => ({
					"Booking ID": b.booking_no,
					Date: formatDMY(b.booking_date),
					Customer: b.customer_name,
					Phone: b.phone ?? "",
					Slot: b.slot_name,
					Hours: b.hours,
					...courtColumns(b),
					"Rate/hr": b.rate_per_hour,
					Amount: isFinancialBooking(b) ? rupees(b.total_amount) : 0,
					Tax: isFinancialBooking(b) ? bookingGrossTotal(b) - bookingTaxable(b) : 0,
					Total: isFinancialBooking(b) ? bookingGrossTotal(b) : 0,
					"Total paid so far": isFinancialBooking(b) ? bookingCashCollected(b, tabEntries) : 0,
					"Balance due": bookingDue(b, tabEntries),
					"Payment mode": receiptModeLabel("turf_booking", b.id, b.payment_mode),
					Status: b.status,
					"Merged into bill": b.merged_into_bill_id ? "Yes — see Bills" : "No",
					...turfBookingExportColumns(b, byBooking.get(b.id) ?? [], tabEntries)
				}))
			},
			{
				name: "Turf payments",
				autofilter: true,
				moneyColumns: ["Amount"],
				rows: turfPaymentsSheetRows(bookings, byBooking, tabEntries)
			},
			snackSalesSheet(),
			billsSheet(),
			{
				name: "Expenses (raw)",
				autofilter: true,
				moneyColumns: ["Amount"],
				rows: expenses.map((e) => ({
					"Expense ID": e.expense_no ?? "",
					Date: formatDMY(e.spent_at),
					Business: e.business,
					Category: e.category,
					Description: e.description ?? "",
					Amount: e.amount,
					Notes: e.note ?? ""
				}))
			},
			{
				name: "Customers",
				autofilter: true,
				moneyColumns: [
					"Lifetime spend",
					"Bills spend",
					"Turf spend",
					"Snacks spend",
					"Avg. booking value",
					"Outstanding turf dues",
					"Outstanding bill dues",
					"Running tab",
					"Total owed"
				],
				rows: lifetimeStats.slice().sort((a, b) => b.totalSpend - a.totalSpend).map((c) => ({
					Name: c.name,
					Phone: c.phone ?? "",
					"Turf bookings": c.bookingsCount,
					"Lifetime spend": c.totalSpend,
					"Bills spend": c.billsSpend,
					"Turf spend": c.turfSpend,
					"Snacks spend": c.snacksSpend,
					"Avg. booking value": c.avgBookingValue,
					"Outstanding turf dues": c.outstandingTurfDues,
					"Outstanding bill dues": c.outstandingBillDues,
					"Running tab": c.outstandingTab,
					"Total owed": c.outstandingTotal,
					"First visit": c.firstActivity ? formatDMY(c.firstActivity) : "",
					"Last activity": c.lastActivity ? formatDMY(c.lastActivity) : ""
				}))
			}
		], `reports-full-${range.earliest}_${range.latest}`, INVOICE_SECTIONS.reports, {
			shopName: printSettings.shopName || "Business",
			currencySymbol: printSettings.currencySymbol,
			periodLabel: allTimeLabel
		});
		toast.success("Full history exported", { description: `${keys.length} months · ${formatDMY(range.earliest)} to ${formatDMY(range.latest)}` });
	};
	const buildStatementDoc = () => {
		const s = readPrintSettings();
		return {
			title: `Monthly statement — ${monthLabel(month)}`,
			subtitle: `${s.shopName || "Business"} · generated for ${monthLabel(month)}`,
			fileName: `statement-${month}`,
			tables: [
				{
					title: `${monthLabel(month)} vs ${monthLabel(prevMonthKey(month))}`,
					columns: [
						"Metric",
						monthLabel(month),
						monthLabel(prevMonthKey(month)),
						"Change"
					],
					rows: compareCards.map((c) => ({
						cells: [
							c.label,
							pmoney(c.value, s.currencySymbol),
							pmoney(c.previous, s.currencySymbol),
							c.change === null ? "n/a" : `${c.change > 0 ? "+" : ""}${c.change.toFixed(1)}%`
						],
						strong: c.label === "Profit",
						negative: c.label === "Profit" && c.value < 0
					}))
				},
				{
					title: "Profit & loss — last 6 months",
					columns: [
						"Month",
						"Revenue (incl. tax)",
						"Expenses",
						"Profit",
						"Collected"
					],
					rows: pnl.map((r) => ({
						cells: [
							r.month,
							pmoney(r.Revenue, s.currencySymbol),
							pmoney(r.Expenses, s.currencySymbol),
							pmoney(r.Profit, s.currencySymbol),
							pmoney(r.Collected, s.currencySymbol)
						],
						negative: r.Profit < 0
					}))
				},
				{
					title: "Payment modes",
					columns: ["Mode", "Amount"],
					rows: split.map((p) => ({ cells: [p.name, pmoney(p.value, s.currencySymbol)] }))
				},
				{
					title: "Expenses by category",
					columns: ["Category", "Amount"],
					rows: categories.map((c) => ({ cells: [c.name, pmoney(c.value, s.currencySymbol)] }))
				},
				{
					title: `Turf usage — ${monthLabel(month)}`,
					columns: ["Metric", "Value"],
					rows: [
						{ cells: ["Bookings", String(occupancy.bookingCount)] },
						{ cells: ["Booked hours", occupancy.bookedHours.toFixed(1)] },
						{ cells: ["Avg. slot value", pmoney(occupancy.avgSlotValue, s.currencySymbol)] },
						{ cells: ["Avg. slot length", `${occupancy.avgSlotHours.toFixed(1)} hrs`] },
						{ cells: ["Cancelled slots", `${occupancy.cancelled.count} · ${pmoney(occupancy.cancelled.amount, s.currencySymbol)}`] },
						{
							cells: ["Unpaid slots", `${occupancy.unpaid.count} · ${pmoney(occupancy.unpaid.amount, s.currencySymbol)}`],
							negative: occupancy.unpaid.count > 0
						},
						{ cells: ["Busiest weekday", occupancy.busiestWeekday?.label ?? "—"] },
						{ cells: ["Busiest hour", occupancy.busiestHour?.label ?? "—"] }
					]
				},
				...courtRows.length > 0 ? [{
					title: "By court",
					columns: [
						"Court",
						"Bookings",
						"Hours",
						"Turf revenue",
						"Share"
					],
					rows: courtRows.map((r) => ({ cells: [
						r.name,
						String(r.bookings),
						r.hours.toFixed(1),
						pmoney(r.revenue, s.currencySymbol),
						`${r.sharePct}%`
					] }))
				}] : [],
				{
					title: "Turf usage by weekday",
					columns: [
						"Weekday",
						"Bookings",
						"Hours",
						"Revenue"
					],
					rows: occupancy.byWeekday.filter((r) => r.hours > 0).map((r) => ({ cells: [
						r.label,
						String(r.bookings),
						r.hours.toFixed(1),
						pmoney(r.revenue, s.currencySymbol)
					] }))
				},
				{
					title: "Best snacks by revenue",
					columns: [
						"Item",
						"Qty",
						"Revenue"
					],
					rows: itemPerf.topByRevenue.map((r) => ({ cells: [
						r.name,
						String(r.qty),
						pmoney(r.revenue, s.currencySymbol)
					] }))
				},
				{
					title: "Best snacks by profit",
					columns: [
						"Item",
						"Margin",
						"Profit"
					],
					rows: itemPerf.topByProfit.map((r) => ({ cells: [
						r.name,
						`${r.marginPct.toFixed(0)}%`,
						pmoney(r.profit, s.currencySymbol)
					] }))
				},
				{
					title: "Slow-moving snacks",
					columns: [
						"Item",
						"Qty",
						"Revenue"
					],
					rows: itemPerf.slowMovers.map((r) => ({ cells: [
						r.name,
						String(r.qty),
						pmoney(r.revenue, s.currencySymbol)
					] }))
				},
				{
					title: "Outstanding dues by age",
					columns: [
						"Age",
						"Count",
						"Amount"
					],
					rows: duesByAge.map((r) => ({
						cells: [
							r.label,
							String(r.count),
							pmoney(r.amount, s.currencySymbol)
						],
						negative: r.bucket === "overdue" && r.amount > 0
					}))
				},
				...taxRows.length > 0 ? [{
					title: "GST / tax — last 6 months",
					columns: [
						"Month",
						"Taxable value",
						...taxRows[0]?.lines.map((l) => l.label) ?? [],
						"Total tax"
					],
					rows: taxRows.map((r) => ({ cells: [
						r.month,
						pmoney(r.taxableValue, s.currencySymbol),
						...r.lines.map((l) => pmoney(l.value, s.currencySymbol)),
						pmoney(r.totalTax, s.currencySymbol)
					] }))
				}] : []
			]
		};
	};
	const exportPdf = () => {
		downloadReportPdf(buildStatementDoc()).then((saved) => {
			if (saved) toast.success("Statement saved");
			else toast.error("Could not save PDF");
		}, (e) => toast.error(errorMessage(e, "Could not save PDF")));
	};
	const sharePdf = () => {
		const text = `${monthLabel(month)} statement: revenue ${money(cur.revenue)} (incl. tax), profit ${money(cur.profit)}.`;
		shareReportPdf(buildStatementDoc(), whatsappUrl(text)).then((result) => {
			if (result !== "cancelled") toast.success("Statement ready to share");
		}, (e) => toast.error(errorMessage(e, "Could not share PDF")));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "REPORTS",
			title: "Reports",
			hint: monthLabel(month),
			icon: FileText,
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ToggleGroup, {
				type: "single",
				variant: "outline",
				value: reportView,
				onValueChange: (v) => v && setReportView(v),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroupItem, {
					value: "summary",
					className: "text-xs",
					children: "Owner summary"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroupItem, {
					value: "detailed",
					className: "text-xs",
					children: "Detailed"
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutSections, {
			tabId: "reports",
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
					id: "reports.month-picker",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						className: "frost",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "pt-5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
								sectionId: "reports.month-picker",
								className: "flex flex-wrap items-end gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
									id: "reports.month-picker.month",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "reports-month",
										className: "stat-label text-muted-foreground",
										children: "Month"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthPicker, {
										id: "reports-month",
										value: month,
										onChange: setMonth
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "reports.month-picker.quick-months",
									className: "flex flex-wrap gap-1.5 pb-0.5",
									children: monthChips.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										size: "sm",
										variant: month === c.key ? "default" : "outline",
										className: "frost-soft lift h-8 rounded-full px-3 text-xs",
										onClick: () => setMonth(c.key),
										children: c.label
									}, c.label))
								})]
							})
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
					id: "reports.hero-kpis",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroStat, {
							label: "Net profit",
							value: money(kpis.profit),
							hint: `${monthLabel(month)} · after all expenses`,
							tone: kpis.profit < 0 ? "bad" : "good",
							footer: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeltaStat, { change: pctChange(cur.profit, prev.profit) })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroStat, {
							label: "Total revenue",
							value: money(cur.revenue),
							hint: `Collected ${money(cur.collected)}`,
							tone: "primary",
							footer: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeltaStat, { change: pctChange(cur.revenue, prev.revenue) })
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
					id: "reports.supporting-kpis",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-3 lg:grid-cols-5",
						children: supporting.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniStat, {
							label: c.label,
							value: money(c.value)
						}, c.label))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
					id: "reports.payment-split",
					children: split.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "No payments recorded this month."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-3 lg:grid-cols-4",
						children: split.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniStat, {
							label: s.name,
							value: money(s.value)
						}, s.name))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
					id: "reports.tax",
					children: curTaxRow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "frost",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
							className: "pb-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
								className: "flex items-center gap-2 text-base page-title",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "h-4 w-4" }),
									"GST / tax — ",
									monthLabel(month)
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "frost-well rounded-lg border p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "micro-label text-muted-foreground",
										children: "Taxable value"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "stat-value text-lg",
										children: money(curTaxRow.taxableValue)
									})]
								}),
								curTaxRow.lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "frost-well rounded-lg border p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "micro-label text-muted-foreground",
										children: l.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "stat-value text-lg",
										children: money(l.value)
									})]
								}, l.label)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "frost-well rounded-lg border p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "micro-label text-muted-foreground",
										children: "Total tax"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "stat-value text-lg",
										children: money(curTaxRow.totalTax)
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xs text-muted-foreground",
							children: "Applies today's tax settings across every month shown — it isn't a record of what each bill charged at the time. Full 6-month breakdown is in the Excel export and PDF statement."
						})] })]
					})
				}),
				reportView === "detailed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "reports.insight-kpis",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 gap-3 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniStat, {
									label: "Collection rate",
									value: `${insights.collectionRate.toFixed(0)}%`,
									hint: "Collected vs revenue billed",
									icon: Percent
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniStat, {
									label: "Avg. booking value",
									value: money(insights.avgBookingValue),
									hint: `${inMonth.b.length} turf booking${inMonth.b.length === 1 ? "" : "s"} this month`,
									icon: TicketPercent
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "frost",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "stat-label min-w-0 break-words leading-snug text-muted-foreground",
												children: "Top expense category"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "h-3.5 w-3.5 shrink-0 text-muted-foreground" })]
										}), insights.topExpense ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "stat-value mt-1 text-base leading-tight",
												children: insights.topExpense.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-muted-foreground",
												children: [
													money(insights.topExpense.value),
													" of",
													" ",
													money(kpis.spend)
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "h-full rounded-full bg-primary",
													style: { width: `${kpis.spend > 0 ? Math.min(100, insights.topExpense.value / kpis.spend * 100) : 0}%` }
												})
											})
										] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "stat-value mt-1 text-base leading-tight text-muted-foreground",
											children: "No expenses yet"
										})]
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "reports.comparison",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutParts, {
							sectionId: "reports.comparison",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "frost",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "reports.comparison.toolbar",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
										className: "flex-row flex-wrap items-center justify-between gap-2 space-y-0 pb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
											className: "page-title text-base",
											children: [
												monthLabel(month),
												" vs ",
												monthLabel(prevMonthKey(month))
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													size: "sm",
													variant: "outline",
													onClick: exportPdf,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " PDF statement"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													size: "sm",
													variant: "outline",
													onClick: sharePdf,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Share"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
													asChild: true,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
														size: "sm",
														variant: "outline",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4" }),
															" Export Excel",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5" })
														]
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
													align: "end",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
														onClick: exportReport,
														children: "This month"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
														onClick: () => void exportFullReport(),
														children: "All time (full history)"
													})]
												})] })
											]
										})]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "reports.comparison.tiles",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
										className: "grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6",
										children: compareCards.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "frost-soft lift rounded-lg border p-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "micro-label text-muted-foreground",
													children: c.label
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "stat-value mt-0.5 break-words text-lg leading-tight",
													children: money(c.value)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-muted-foreground",
													children: ["was ", money(c.previous)]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeltaStat, {
													change: c.change,
													invert: c.invert
												})
											]
										}, c.label))
									})
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "reports.pnl-table",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "frost",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
								className: "pb-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
									className: "page-title text-base",
									children: "Profit & loss by month"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full min-w-[34rem] text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "text-left text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 pr-3",
												children: "Month"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "whitespace-nowrap py-2 pl-3 text-right",
												children: "Revenue (incl. tax)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "whitespace-nowrap py-2 pl-3 text-right",
												children: "Expenses"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "whitespace-nowrap py-2 pl-3 text-right",
												children: "Profit"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "whitespace-nowrap py-2 pl-3 text-right",
												children: "Dues"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: pnl.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "whitespace-nowrap py-2 pr-3",
												children: r.month
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "whitespace-nowrap py-2 pl-3 text-right",
												children: money(r.Revenue)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "whitespace-nowrap py-2 pl-3 text-right",
												children: money(r.Expenses)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: r.Profit < 0 ? "whitespace-nowrap py-2 pl-3 text-right font-semibold text-destructive" : "whitespace-nowrap py-2 pl-3 text-right font-semibold",
												children: money(r.Profit)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "whitespace-nowrap py-2 pl-3 text-right",
												children: money(r.Dues)
											})
										]
									}, r.key)) })]
								})
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "reports.profit-mix",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfitMixCard, {
							turf: cur.turfRevenue,
							snacks: cur.snacksRevenue,
							bills: cur.billsRevenue,
							expenses: cur.expenses,
							profit: cur.profit,
							subtitle: monthLabel(month)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutSection, {
						id: "reports.turf-usage",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TurfUsageDetailCard, { occupancy }), courtRows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourtPerformanceCard, { rows: courtRows })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "reports.top-customers",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopCustomersCard, { ranking })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "reports.item-insights",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemPerformanceCard, { performance: itemPerf })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "reports.revenue-by-source",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "frost",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
								className: "pb-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
									className: "page-title text-base",
									children: "Revenue by source · last 6 months"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "h-64 px-2 md:h-80",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ComposedChart, {
										data: revenueTrend,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
												strokeDasharray: "3 3",
												opacity: .2
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
												dataKey: "month",
												fontSize: 11
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
												yAxisId: "money",
												fontSize: 11,
												width: 48,
												tickFormatter: moneyAxis
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
												yAxisId: "pct",
												orientation: "right",
												fontSize: 11,
												width: 40,
												tickFormatter: (v) => `${v}%`
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (v, name) => name === "Margin" ? `${v.toFixed(1)}%` : money(v) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
												isAnimationActive: false,
												yAxisId: "money",
												dataKey: "Bills",
												name: "Bills",
												stackId: "rev",
												fill: "var(--chart-4)",
												radius: 0
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
												isAnimationActive: false,
												yAxisId: "money",
												dataKey: "Turf",
												name: "Turf",
												stackId: "rev",
												fill: "var(--chart-1)",
												radius: 0
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
												isAnimationActive: false,
												yAxisId: "money",
												dataKey: "Snacks",
												name: "Snacks",
												stackId: "rev",
												fill: "var(--chart-2)",
												radius: 4
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
												isAnimationActive: false,
												yAxisId: "pct",
												type: "monotone",
												dataKey: "Margin",
												name: "Profit margin",
												stroke: "var(--chart-5)",
												strokeWidth: 2,
												dot: { r: 3 }
											})
										]
									})
								})
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "reports.expense-trend",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "frost",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
								className: "pb-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
									className: "page-title text-base",
									children: "Expenses · last 6 months"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "h-56 px-2 md:h-64",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ComposedChart, {
										data: expenseTrend,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
												strokeDasharray: "3 3",
												opacity: .2
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
												dataKey: "month",
												fontSize: 11
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
												fontSize: 11,
												width: 48,
												tickFormatter: moneyAxis
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (v) => money(v) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
												isAnimationActive: false,
												dataKey: "Expenses",
												fill: "var(--chart-3)",
												radius: 4
											})
										]
									})
								})
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "reports.snack-share",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "frost",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
								className: "pb-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
									className: "page-title text-base",
									children: "Snack revenue share"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								className: "h-64 px-2 md:h-80",
								children: pieData.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "p-4 text-sm text-muted-foreground",
									children: "No snack sales this month."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
										isAnimationActive: false,
										data: pieData,
										dataKey: "value",
										nameKey: "name",
										outerRadius: "75%",
										label: true,
										children: pieData.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: PIE_COLORS[i % PIE_COLORS.length] }, i))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (v) => money(v) })] })
								})
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "reports.item-sales",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutParts, {
							sectionId: "reports.item-sales",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "frost",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "reports.item-sales.toolbar",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
										className: "flex-col items-stretch gap-3 space-y-0 sm:flex-row sm:items-center sm:justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
											className: "page-title text-base",
											children: "Item-wise sales"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
												options: ITEM_SORT_OPTIONS,
												field: itemSort.field,
												dir: itemSort.dir,
												onFieldChange: itemSort.setField,
												onToggleDir: itemSort.toggleDir
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
												asChild: true,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													size: "sm",
													variant: "outline",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4" }),
														" Excel",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5" })
													]
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
												align: "end",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
													onClick: () => exportToExcel(itemRows.map((r) => ({
														Item: r.name,
														Qty: r.qty,
														Revenue: r.revenue,
														Profit: r.profit
													})), `items-${month}-${sortSuffix(itemSort.field, itemSort.dir)}`, "Items", INVOICE_SECTIONS.reports),
													children: "This month"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
													onClick: () => {
														const allTime = itemPerformance(sales, () => true);
														exportToExcel(allTime.rows.map((r) => ({
															Item: r.name,
															Qty: r.qty,
															Revenue: r.revenue,
															Profit: r.profit
														})), `items-full-history`, "Items", INVOICE_SECTIONS.reports);
													},
													children: "All time (full history)"
												})]
											})] })]
										})]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "reports.item-sales.table",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: itemRows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "No snack sales this month."
									}) : isMobile ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2",
										children: itemRows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "frost-soft lift rounded-lg border p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-medium",
													children: r.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "stat-value text-sm",
													children: money(r.revenue)
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-1 flex items-center justify-between text-xs text-muted-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Qty ", r.qty] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: r.profit < 0 ? "font-medium text-destructive" : "font-medium",
													children: ["Profit ", money(r.profit)]
												})]
											})]
										}, r.name))
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-x-auto",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "text-left text-muted-foreground",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2",
														children: "Item"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 text-right",
														children: "Qty"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 text-right",
														children: "Revenue"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 text-right",
														children: "Profit"
													})
												]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: itemRows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "border-t",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2",
														children: r.name
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2 text-right",
														children: r.qty
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2 text-right",
														children: money(r.revenue)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2 text-right",
														children: money(r.profit)
													})
												]
											}, r.name)) })]
										})
									}) })
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "reports.turf-dues",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutParts, {
							sectionId: "reports.turf-dues",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
								type: "multiple",
								value: duesSectionOpen,
								onValueChange: setDuesSectionOpen,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSection, {
									value: "turf-dues",
									eyebrow: "OUTSTANDING",
									title: "Turf dues",
									icon: WalletMinimal,
									action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
										id: "reports.turf-dues.toolbar",
										children: dues.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
											options: TURF_DUES_SORT_OPTIONS,
											field: turfDuesSort.field,
											dir: turfDuesSort.dir,
											onFieldChange: turfDuesSort.setField,
											onToggleDir: turfDuesSort.toggleDir
										}) : null
									}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
										id: "reports.turf-dues.list",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-2",
											children: dues.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "No pending dues."
											}) : sortedDues.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "frost-soft lift flex items-center justify-between gap-3 rounded-lg border p-3 text-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "font-semibold",
														children: [
															b.booking_no,
															" · ",
															b.customer_name
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-muted-foreground",
														children: [
															"Total ",
															money(b.gross),
															b.discount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · Offer -", money(b.discount)] }),
															" ",
															"· Paid ",
															money(b.cashPaid)
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "font-medium text-destructive",
														children: [
															"Due ",
															money(b.due),
															" ·",
															" ",
															AGE_BUCKET_META[ageBucket(b.booking_date)]
														]
													})
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													size: "sm",
													disabled: collectBooking.isPending,
													onClick: () => collectBooking.mutate({
														booking: b,
														tabEntries,
														entries: [{
															amount: b.due,
															mode: b.payment_mode === "UPI" || b.payment_mode === "Card" ? b.payment_mode : "Cash"
														}],
														markCompleted: true
													}, {
														onSuccess: () => toast.success("Marked as paid"),
														onError: (e) => toast.error(`Couldn't mark paid: ${e.message}`)
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), " Mark paid"]
												})]
											}, b.id))
										})
									})
								})
							})
						})
					})
				] })
			]
		})]
	});
}
//#endregion
export { ReportsTab };
