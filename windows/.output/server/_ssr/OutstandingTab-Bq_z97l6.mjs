import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as ChevronLeft } from "../_libs/lucide-react3.mjs";
import { t as ChevronRight } from "../_libs/lucide-react17.mjs";
import { a as CirclePlus, n as Merge, r as HandCoins } from "../_libs/lucide-react20.mjs";
import { t as Receipt } from "../_libs/lucide-react43.mjs";
import { t as Search } from "../_libs/lucide-react49.mjs";
import { _ as localDateStr, d as cn, m as errorMessage } from "./receipt-storage-Cfwc252O.mjs";
import { i as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { An as pendingLabel, Gi as useTurfBookings, Ht as formatDMY, Ir as sumRupees, Kr as useAddTabEntry, Vi as useTabSummaries, Xr as useBills, f as TAB_BUSINESSES, it as cleanAmountInput, jn as pendingMoneyIndex, ni as useCustomers, on as mergePendingForCustomer, un as money, zi as useTabEntries } from "./biz-DhCD0ju1.mjs";
import { n as Button } from "./arrange-mode-DuiNpMo2.mjs";
import { t as Input } from "./input-DyzPKzE4.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
import { i as LayoutSections, n as LayoutParts, r as LayoutSection, t as LayoutPart } from "./LayoutSection-CkVXA-dK.mjs";
import { t as Badge } from "./badge-UKYNBZM-.mjs";
import { n as CardContent, t as Card } from "./card-BGOM0LDw.mjs";
import { a as SectionHeading, l as useSortState, o as SortMenu, s as compareBy } from "./SortMenu-CeHPDn0q.mjs";
import { t as CustomerFields } from "./CustomerFields-BsH9Uuze.mjs";
import { n as CustomerDetailDialog } from "./CustomerDetailDialog-DjH2lVsS.mjs";
import { t as ListDisclosure } from "./ListDisclosure-r53SEBRJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/OutstandingTab-Bq_z97l6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* "New due" entry point: puts an amount on a customer's running tab.
* Tab dues stay separate from bill / booking balances so no rupee is
* counted twice — see lib/tabs.ts.
*/
function NewDueCard() {
	const addEntry = useAddTabEntry();
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [business, setBusiness] = (0, import_react.useState)("Turf");
	const [amount, setAmount] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [date, setDate] = (0, import_react.useState)(() => localDateStr());
	const value = Number(amount) || 0;
	const canSave = name.trim().length > 0 && value > 0 && !addEntry.isPending;
	const save = () => {
		addEntry.mutate({
			name: name.trim(),
			phone: phone.trim() || null,
			kind: "charge",
			business,
			amount: value,
			note,
			entry_date: date
		}, {
			onSuccess: () => {
				toast.success(`${money(value)} added to ${name.trim()}'s tab`);
				setAmount("");
				setNote("");
			},
			onError: (e) => toast.error(errorMessage(e))
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "frost",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "pt-5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
				sectionId: "dues.new-due",
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "dues.new-due.customer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerFields, {
							name,
							phone,
							onChange: (next) => {
								setName(next.name);
								setPhone(next.phone);
							}
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
						id: "dues.new-due.business",
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs",
							children: "Business"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-2",
							children: TAB_BUSINESSES.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: business === b ? "default" : "outline",
								className: cn("flex-1"),
								onClick: () => setBusiness(b),
								children: b
							}, b))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
						id: "dues.new-due.amount",
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs",
							children: "Amount"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "text",
							inputMode: "decimal",
							placeholder: "0",
							value: amount,
							onChange: (e) => setAmount(cleanAmountInput(e.target.value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
						id: "dues.new-due.date",
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs",
							children: "Date"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "date",
							value: date,
							onChange: (e) => setDate(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
						id: "dues.new-due.reason",
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs",
							children: "Note (optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "What is this due for?",
							value: note,
							onChange: (e) => setNote(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
						id: "dues.new-due.save",
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "w-full",
							disabled: !canSave,
							onClick: save,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlus, { className: "mr-1 size-4" }),
								"Add due ",
								value > 0 ? money(value) : ""
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Dues on bills and turf bookings are collected from those tabs — only add manual dues here so the same amount is never owed twice."
						})]
					})
				]
			})
		})
	});
}
var OUTSTANDING_SORT_OPTIONS = [
	{
		value: "amount",
		label: "Amount owed",
		defaultDir: "desc"
	},
	{
		value: "name",
		label: "Name (A–Z)",
		defaultDir: "asc"
	},
	{
		value: "oldest",
		label: "Oldest due first",
		defaultDir: "asc"
	}
];
/** "8 days" style age of the oldest still-open item, for the summary line. */
function ageLabel(iso) {
	const then = (/* @__PURE__ */ new Date(`${iso}T00:00:00`)).getTime();
	const now = (/* @__PURE__ */ new Date(`${localDateStr()}T00:00:00`)).getTime();
	const days = Math.max(0, Math.round((now - then) / 864e5));
	if (days === 0) return "today";
	return `${days} day${days === 1 ? "" : "s"}`;
}
/**
* Outstanding: the single screen for every rupee a customer still owes,
* whatever it came from — a turf booking balance, a bill balance, or the
* running tab. Superseded `DuesTab`, which only ever showed customers with a
* tab entry; a customer who only had an unpaid booking or bill never
* appeared there at all. See dues.ts for the underlying "what's owed" rules.
*/
function OutstandingTab() {
	const { data: customers = [] } = useCustomers();
	const { data: bills = [] } = useBills();
	const { data: bookings = [] } = useTurfBookings();
	const { data: tabEntries = [] } = useTabEntries();
	const tabSummaries = useTabSummaries();
	const qc = useQueryClient();
	const [merging, setMerging] = (0, import_react.useState)(null);
	const [q, setQ] = (0, import_react.useState)("");
	const [openCustomer, setOpenCustomer] = (0, import_react.useState)(null);
	const sort = useSortState("outstanding", OUTSTANDING_SORT_OPTIONS, {
		field: "amount",
		dir: "desc"
	});
	const deferredQ = (0, import_react.useDeferredValue)(q.trim().toLowerCase());
	const rows = (0, import_react.useMemo)(() => {
		const tabs = [...tabSummaries.values()].flatMap((s) => s.tab ? [{
			customer_key: s.tab.customer_key,
			customer_name: s.tab.customer_name,
			phone: s.tab.phone
		}] : []);
		const { rows: owing } = pendingMoneyIndex({
			customers,
			tabs,
			bills,
			bookings,
			tabEntries
		});
		return owing.map((o) => {
			const oldest = o.dues.lines.reduce((min, l) => {
				if (!l.date) return min;
				return !min || l.date < min ? l.date : min;
			}, null);
			return {
				key: o.key,
				name: o.name,
				phone: o.phone,
				total: o.dues.total,
				itemCount: o.dues.lines.length,
				oldest,
				canMerge: o.dues.lines.some((l) => l.kind === "booking") && o.dues.lines.some((l) => l.kind === "tab")
			};
		});
	}, [
		customers,
		bills,
		bookings,
		tabEntries,
		tabSummaries
	]);
	const mergeOne = async (r) => {
		setMerging(r.key);
		try {
			const bill = await mergePendingForCustomer({
				name: r.name,
				phone: r.phone
			});
			for (const key of [
				"bills",
				"turf_bookings",
				"snack_sales",
				"tab_entries",
				"customer_tabs",
				"payments"
			]) qc.invalidateQueries({ queryKey: [key] });
			toast.success(`Merged into ${bill.invoice_no} · ${pendingLabel(r.total)}`);
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setMerging(null);
		}
	};
	const filtered = (0, import_react.useMemo)(() => {
		const term = deferredQ;
		return [...term ? rows.filter((r) => r.name.toLowerCase().includes(term) || (r.phone ?? "").includes(term.replace(/\D/g, "") || term)) : rows].sort((a, b) => {
			switch (sort.field) {
				case "name": return compareBy(a.name.toLowerCase(), b.name.toLowerCase(), sort.dir);
				case "oldest": return compareBy(a.oldest ?? "", b.oldest ?? "", sort.dir);
				default: return compareBy(a.total, b.total, sort.dir);
			}
		});
	}, [
		rows,
		deferredQ,
		sort.field,
		sort.dir
	]);
	const OUTSTANDING_PAGE_SIZE = 25;
	const [page, setPage] = (0, import_react.useState)(1);
	const pageCount = Math.max(1, Math.ceil(filtered.length / OUTSTANDING_PAGE_SIZE));
	const safePage = Math.min(page, pageCount);
	const pageRows = (0, import_react.useMemo)(() => filtered.slice((safePage - 1) * OUTSTANDING_PAGE_SIZE, safePage * OUTSTANDING_PAGE_SIZE), [filtered, safePage]);
	(0, import_react.useEffect)(() => {
		setPage(1);
	}, [
		q,
		sort.field,
		sort.dir,
		rows.length
	]);
	const totalOwed = sumRupees(rows.map((r) => r.total));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "BILLS & MONEY",
				title: "Outstanding",
				icon: HandCoins
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerDetailDialog, {
				name: openCustomer?.name ?? null,
				phone: openCustomer?.phone ?? null,
				onOpenChange: (o) => !o && setOpenCustomer(null)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutSections, {
				tabId: "dues",
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "dues.summary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
							sectionId: "dues.summary",
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
								id: "dues.summary.count",
								className: "frost-well rounded-2xl border p-3.5 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "micro-label whitespace-nowrap",
									children: "Customers owing"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "stat-value mt-1 text-lg",
									children: rows.length
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
								id: "dues.summary.total",
								className: "frost-well rounded-2xl border border-primary/30 p-3.5 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "micro-label whitespace-nowrap",
									children: "Total outstanding"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "stat-value mt-1 text-lg text-destructive",
									children: money(totalOwed)
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "dues.new-due",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
								eyebrow: "LOG",
								title: "New due",
								icon: Receipt
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewDueCard, {})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
						id: "dues.open-tabs",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "space-y-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
								sectionId: "dues.open-tabs",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
									id: "dues.open-tabs.toolbar",
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
										eyebrow: "COLLECT",
										title: "Outstanding balances",
										icon: HandCoins,
										action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
											options: OUTSTANDING_SORT_OPTIONS,
											field: sort.field,
											dir: sort.dir,
											onFieldChange: sort.setField,
											onToggleDir: sort.toggleDir
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
										className: "frost",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
											className: "pt-5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													className: "pl-9",
													placeholder: "Search name or phone",
													value: q,
													onChange: (e) => setQ(e.target.value),
													"data-shortcut": "search"
												})]
											})
										})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
									id: "dues.open-tabs.list",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ListDisclosure, {
										storageKey: "dues.open-tabs",
										label: "Balance list",
										count: filtered.length,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
											className: "frost",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
												className: "space-y-2 pt-5",
												children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "py-6 text-center text-sm text-muted-foreground",
													children: rows.length ? "No matches." : "Nothing outstanding — everyone's settled up."
												}) : pageRows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "frost-soft lift flex w-full items-center gap-2 rounded-2xl border p-3.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														className: "flex min-w-0 flex-1 items-center justify-between gap-3 text-left",
														onClick: () => setOpenCustomer({
															name: r.name,
															phone: r.phone
														}),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "truncate font-medium underline decoration-dotted underline-offset-2",
																children: r.name
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "break-words text-xs text-muted-foreground",
																children: [
																	r.phone ? `${r.phone} · ` : "",
																	r.itemCount,
																	" item",
																	r.itemCount === 1 ? "" : "s",
																	r.oldest ? ` · oldest ${ageLabel(r.oldest)}` : "",
																	r.oldest ? ` (${formatDMY(r.oldest)})` : ""
																]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
															variant: "destructive",
															className: "shrink-0",
															children: pendingLabel(r.total)
														})]
													}), r.canMerge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "icon",
														variant: "outline",
														className: "size-11 shrink-0",
														"aria-label": `Merge ${r.name}'s turf booking and snack bill into one bill`,
														title: "Merge turf + snacks into one bill",
														disabled: merging !== null,
														onClick: () => mergeOne(r),
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Merge, { className: "size-5" })
													})]
												}, r.key))
											})
										}), filtered.length > OUTSTANDING_PAGE_SIZE && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 pt-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: "outline",
													className: "h-12",
													disabled: safePage <= 1,
													onClick: () => setPage(safePage - 1),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }), " Prev"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-sm text-muted-foreground",
													children: [
														"Page ",
														safePage,
														" of ",
														pageCount,
														" · ",
														filtered.length,
														" ",
														"outstanding"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: "outline",
													className: "h-12",
													disabled: safePage >= pageCount,
													onClick: () => setPage(safePage + 1),
													children: ["Next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })]
												})
											]
										})]
									})
								})]
							})
						})
					})
				]
			})
		]
	});
}
//#endregion
export { OutstandingTab };
