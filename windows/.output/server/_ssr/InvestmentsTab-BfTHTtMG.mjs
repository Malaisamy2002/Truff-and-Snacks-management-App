import { o as __toESM } from "../_runtime.mjs";
import { t as INVOICE_SECTIONS, u as isAndroid, y as saveExportFile } from "./desktop-dn9qHbF3.mjs";
import { t as describeError } from "./ssr.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as X } from "../_libs/lucide-react16.mjs";
import { t as Copy } from "../_libs/lucide-react24.mjs";
import { t as Download } from "../_libs/lucide-react25.mjs";
import { t as EllipsisVertical } from "../_libs/lucide-react26.mjs";
import { i as ExternalLink, n as ZoomIn, r as Paperclip, t as ZoomOut } from "../_libs/lucide-react27.mjs";
import { t as FileText } from "../_libs/lucide-react30.mjs";
import { n as Pencil, t as Plus } from "../_libs/lucide-react38.mjs";
import { n as Printer, t as Share2 } from "../_libs/lucide-react41.mjs";
import { t as RotateCcw } from "../_libs/lucide-react46.mjs";
import { t as RotateCw } from "../_libs/lucide-react47.mjs";
import { t as Search } from "../_libs/lucide-react49.mjs";
import { t as Trash2 } from "../_libs/lucide-react55.mjs";
import { N as readReceiptBytes, _ as localDateStr, m as errorMessage } from "./receipt-storage-Cfwc252O.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { Ht as formatDMY, fn as moneyDecimal, it as cleanAmountInput, oa as whatsappUrl, st as copyText, wt as decimalRupees } from "./biz-DhCD0ju1.mjs";
import { n as Button } from "./arrange-mode-DuiNpMo2.mjs";
import { t as Input } from "./input-DyzPKzE4.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, d as DialogContent, f as DialogDescription, h as DialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, m as DialogHeader, n as AlertDialogAction, o as AlertDialogFooter, p as DialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog, u as Dialog } from "./alert-dialog-CoIYVYhN.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
import { i as LayoutSections, n as LayoutParts, r as LayoutSection, t as LayoutPart } from "./LayoutSection-CkVXA-dK.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-BGOM0LDw.mjs";
import { d as receiptText, m as shareReceipt, u as printReceipt } from "./receipt-Dw513j6P.mjs";
import { a as DropdownMenuSeparator, n as DropdownMenuContent, o as DropdownMenuTrigger, r as DropdownMenuItem, t as DropdownMenu } from "./dropdown-menu-BIiYwm3Q.mjs";
import { t as Textarea } from "./textarea-BvCIbRO_.mjs";
import { S as useInvestments, T as useSaveInvestment, a as deleteReceipt, c as investmentInvoice, f as openReceipt, h as sortInvestments, l as investmentReceiptDoc, n as INVESTMENT_PAYMENT_MODES, o as exportInvestmentsToExcel, p as receiptPreviewUrl, r as addInvestmentPhoto, t as INVESTMENT_CATEGORIES, x as useInvestmentTotals, y as useDeleteInvestment } from "./investments-BC-Swz47.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/InvestmentsTab-BfTHTtMG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** 44 px tall on touch screens (Android), a compact 36 px with a mouse. */
var BTN = "h-11 gap-1.5 px-3 [@media(pointer:fine)]:sm:h-9";
var ITEM = "min-h-11 gap-2 text-sm [@media(pointer:fine)]:min-h-9";
/**
* The action row of one investment record.
*
* Replaces seven mixed, wrapping icon buttons (edit / photo / delete next to
* each other, three outline icons from the shared receipt row, then a lone
* PDF icon) with a short, stable layout:
*
*   [ Edit ] [ PDF ] [ Print ]  [ ⋮ ]
*
* - The three things done most — edit, PDF (with the receipt photo) and print
*   — are labelled buttons that share the row width equally on a phone, so
*   nothing is a tiny unlabeled icon.
* - Everything occasional lives in the ⋮ menu: View receipt photo, WhatsApp,
*   Copy, and — last, separated and red — Delete, which still asks to confirm.
*   Delete is no longer one tap away from Edit.
*/
function InvestmentActions({ r, onEdit, onShowReceipt, onDelete }) {
	const [confirming, setConfirming] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const run = async (kind, fn) => {
		if (busy) return;
		setBusy(kind);
		try {
			await fn();
		} catch (e) {
			toast.error(kind === "pdf" ? "Couldn't create the investment PDF" : "Couldn't print", { description: describeError(e) });
		} finally {
			setBusy(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex w-full items-center gap-2 sm:w-auto sm:shrink-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: `${BTN} flex-1 sm:flex-none`,
				"aria-label": "Edit investment",
				onClick: () => onEdit(r),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }), "Edit"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: `${BTN} flex-1 sm:flex-none`,
				"aria-label": "Create investment PDF",
				title: r.receipt_path ? "PDF with the receipt photo" : "PDF",
				disabled: busy !== null,
				onClick: () => run("pdf", () => investmentInvoice(r)),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }), busy === "pdf" ? "Creating…" : "PDF"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: `${BTN} flex-1 sm:flex-none`,
				"aria-label": "Print investment statement",
				disabled: busy !== null,
				onClick: () => run("print", () => printReceipt(investmentReceiptDoc(r), void 0, INVOICE_SECTIONS.investments)),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4" }), "Print"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "icon",
					className: "h-11 w-11 shrink-0 [@media(pointer:fine)]:sm:h-9 [@media(pointer:fine)]:sm:w-9",
					"aria-label": "More actions",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, { className: "size-4" })
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
				align: "end",
				className: "min-w-52",
				children: [
					r.receipt_path ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
						className: ITEM,
						onSelect: () => onShowReceipt(r),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "size-4" }), "View receipt photo"]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
						className: ITEM,
						onSelect: async () => {
							try {
								const doc = investmentReceiptDoc(r);
								const url = whatsappUrl(receiptText(doc, "whatsapp"), null);
								if (await shareReceipt(doc, url, void 0, INVOICE_SECTIONS.investments) === "fallback") toast.info("PDF saved — attach it in WhatsApp");
							} catch (e) {
								toast.error("Couldn't share", { description: describeError(e) });
							}
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4" }), "Share PDF (WhatsApp)"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
						className: ITEM,
						onSelect: async () => {
							if (await copyText(receiptText(investmentReceiptDoc(r)))) toast.success("Copied");
							else toast.error("Copy failed");
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), "Copy details"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
						className: `${ITEM} text-destructive focus:text-destructive`,
						onSelect: () => setConfirming(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), "Delete investment"]
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: confirming,
				onOpenChange: setConfirming,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Delete investment?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [r.bill_no ?? "This investment", " will be removed and excluded from totals."] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
					onClick: () => onDelete(r),
					children: "Delete"
				})] })] })
			})
		]
	});
}
var MAX_PHOTO_MB = 10;
/** One investment row. Memoized so typing in the add/edit form (or moving a
* filter) doesn't re-render every visible row — only rows whose data or
* handlers actually changed. */
var InvestmentListRow = (0, import_react.memo)(function InvestmentListRow({ r, onEdit, onShowReceipt, onDelete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-2 border-b py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 sm:flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 font-medium",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs",
						children: r.bill_no || "No bill number"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: moneyDecimal(r.amount) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r.note || "Business investment" })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1 text-xs text-muted-foreground",
				children: [
					formatDMY(r.investment_date.slice(0, 10)),
					" · ",
					r.category || "—",
					" ·",
					" ",
					r.payment_mode || "—",
					r.receipt_path ? " · receipt attached" : ""
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvestmentActions, {
			r,
			onEdit,
			onShowReceipt,
			onDelete
		})]
	});
});
function InvestmentsTab() {
	const { data = [] } = useInvestments();
	const totals = useInvestmentTotals();
	const save = useSaveInvestment();
	const del = useDeleteInvestment();
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [amount, setAmount] = (0, import_react.useState)("");
	const [date, setDate] = (0, import_react.useState)(localDateStr());
	const [category, setCategory] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [mode, setMode] = (0, import_react.useState)("");
	const [receiptPath, setReceiptPath] = (0, import_react.useState)(null);
	const [photo, setPhoto] = (0, import_react.useState)(null);
	const [photoUrl, setPhotoUrl] = (0, import_react.useState)(null);
	const [viewer, setViewer] = (0, import_react.useState)(null);
	const [viewerPath, setViewerPath] = (0, import_react.useState)(null);
	const [viewerInvestmentId, setViewerInvestmentId] = (0, import_react.useState)(null);
	const [zoom, setZoom] = (0, import_react.useState)(1);
	const [rotation, setRotation] = (0, import_react.useState)(0);
	const [limit, setLimit] = (0, import_react.useState)(100);
	const [sortKey, setSortKey] = (0, import_react.useState)("date");
	const [sortDir, setSortDir] = (0, import_react.useState)("desc");
	const [search, setSearch] = (0, import_react.useState)("");
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	const [minAmount, setMinAmount] = (0, import_react.useState)("");
	const [maxAmount, setMaxAmount] = (0, import_react.useState)("");
	const [filterCategory, setFilterCategory] = (0, import_react.useState)("");
	const [filterMode, setFilterMode] = (0, import_react.useState)("");
	const inputRef = (0, import_react.useRef)(null);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [viewerBillNo, setViewerBillNo] = (0, import_react.useState)("");
	const [formOpen, setFormOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => () => {
		if (photoUrl) URL.revokeObjectURL(photoUrl);
	}, [photoUrl]);
	const [pickAfterOpen, setPickAfterOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!formOpen || !pickAfterOpen) return;
		setPickAfterOpen(false);
		const id = requestAnimationFrame(() => inputRef.current?.click());
		return () => cancelAnimationFrame(id);
	}, [formOpen, pickAfterOpen]);
	const reset = () => {
		setEditing(null);
		setAmount("");
		setDate(localDateStr());
		setCategory("");
		setNote("");
		setMode("");
		setReceiptPath(null);
		setPhoto(null);
		if (photoUrl) URL.revokeObjectURL(photoUrl);
		setPhotoUrl(null);
	};
	const openNew = () => {
		reset();
		setFormOpen(true);
	};
	const openEdit = (r) => {
		reset();
		setEditing(r);
		setAmount(String(r.amount));
		setDate(r.investment_date);
		setCategory(r.category || "");
		setNote(r.note || "");
		setMode(r.payment_mode || "");
		setReceiptPath(r.receipt_path ?? null);
		setFormOpen(true);
	};
	const choosePhoto = (f) => {
		if (f.size > MAX_PHOTO_MB * 1024 * 1024) {
			toast.error(`Receipt photo must be ${MAX_PHOTO_MB} MB or smaller.`);
			return;
		}
		if (!f.type.startsWith("image/")) {
			toast.error("Please choose an image receipt.");
			return;
		}
		if (photoUrl) URL.revokeObjectURL(photoUrl);
		setPhoto(f);
		setPhotoUrl(URL.createObjectURL(f));
	};
	const submit = async () => {
		let uploadedPath = null;
		try {
			const parsed = decimalRupees(amount);
			if (!category) throw new Error("Category is required");
			if (!mode) throw new Error("Payment method is required");
			let path = receiptPath;
			if (photo) {
				setUploading(true);
				path = await addInvestmentPhoto(photo, date);
				uploadedPath = path;
				setReceiptPath(path);
			}
			const row = await save.mutateAsync({
				...editing?.id ? { id: editing.id } : {},
				amount: parsed,
				investment_date: date,
				note: note.trim() || null,
				category,
				payment_mode: mode,
				receipt_path: path ?? null
			});
			if (photo && path && editing?.receipt_path && editing.receipt_path !== path) await deleteReceipt(editing.receipt_path);
			uploadedPath = null;
			setFormOpen(false);
			reset();
			toast.success(`Investment ${row.bill_no} saved`);
		} catch (e) {
			if (uploadedPath) await deleteReceipt(uploadedPath).catch(() => {});
			toast.error(errorMessage(e, "Could not save investment"));
		} finally {
			setUploading(false);
		}
	};
	const categoryOptions = (0, import_react.useMemo)(() => Array.from(/* @__PURE__ */ new Set([...INVESTMENT_CATEGORIES, ...data.map((r) => r.category).filter((x) => !!x)])).sort(), [data]);
	const paymentOptions = (0, import_react.useMemo)(() => Array.from(/* @__PURE__ */ new Set([...INVESTMENT_PAYMENT_MODES, ...data.map((r) => r.payment_mode).filter((x) => !!x)])).sort(), [data]);
	const rowHandlers = (0, import_react.useRef)({
		edit: (_r) => {},
		receipt: (_r) => {},
		remove: (_r) => {}
	});
	(0, import_react.useEffect)(() => {
		rowHandlers.current = {
			edit: openEdit,
			receipt: (r) => void showReceipt(r.receipt_path, r.bill_no || "", r.id),
			remove: (r) => del.mutate(r)
		};
	});
	const onEditRow = (0, import_react.useCallback)((r) => rowHandlers.current.edit(r), []);
	const onShowReceiptRow = (0, import_react.useCallback)((r) => rowHandlers.current.receipt(r), []);
	const onDeleteRow = (0, import_react.useCallback)((r) => rowHandlers.current.remove(r), []);
	const filtered = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		const f = data.filter((r) => (!q || [
			r.bill_no,
			r.note,
			r.category,
			r.payment_mode,
			r.id
		].some((v) => String(v ?? "").toLowerCase().includes(q))) && (!from || r.investment_date >= from) && (!to || r.investment_date <= to) && (!minAmount || r.amount >= Number(minAmount)) && (!maxAmount || r.amount <= Number(maxAmount)) && (!filterCategory || r.category === filterCategory) && (!filterMode || r.payment_mode === filterMode));
		return sortInvestments(f, sortKey, sortDir);
	}, [
		data,
		search,
		from,
		to,
		minAmount,
		maxAmount,
		filterCategory,
		filterMode,
		sortKey,
		sortDir
	]);
	const hasFilters = !!(search || from || to || minAmount || maxAmount || filterCategory || filterMode);
	const clearFilters = () => {
		setSearch("");
		setFrom("");
		setTo("");
		setMinAmount("");
		setMaxAmount("");
		setFilterCategory("");
		setFilterMode("");
	};
	const showReceipt = async (path, billNo = "", investmentId = null) => {
		try {
			const url = await receiptPreviewUrl(path);
			if (!url) throw new Error("Investment receipt photo is unavailable on this device.");
			setViewer(url);
			setViewerPath(path);
			setViewerBillNo(billNo);
			setViewerInvestmentId(investmentId);
			setZoom(1);
			setRotation(0);
		} catch (e) {
			toast.error(errorMessage(e, "Could not open receipt"));
		}
	};
	const closeViewer = () => {
		if (viewer) URL.revokeObjectURL(viewer);
		setViewer(null);
		setViewerPath(null);
		setViewerInvestmentId(null);
		setViewerBillNo("");
		setZoom(1);
		setRotation(0);
	};
	const activeExport = filtered.slice();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSections, {
				tabId: "investments",
				className: "space-y-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
					id: "investments.summary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Investments" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
							sectionId: "investments.summary",
							className: "flex min-w-0 max-w-full flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
								id: "investments.summary.export",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									onClick: () => void exportInvestmentsToExcel(activeExport),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1 size-4" }), "Export Excel"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
								id: "investments.summary.add",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: openNew,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1 size-4" }), "Add investment"]
								})
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
								id: "investments.summary.total",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "micro-label",
											children: "Selected period"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "stat-value",
											children: moneyDecimal(totals.period)
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "micro-label",
											children: "All time"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "stat-value",
											children: moneyDecimal(totals.allTime)
										})]
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border p-3 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 text-muted-foreground" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: search,
												onChange: (e) => setSearch(e.target.value),
												placeholder: "Search bill number or purpose",
												"aria-label": "Search bill number or purpose"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "outline",
												onClick: clearFilters,
												disabled: !hasFilters,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "mr-1 size-3" }), "Reset"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "inv-f-from-date",
													children: "From date"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "inv-f-from-date",
													type: "date",
													value: from,
													onChange: (e) => setFrom(e.target.value)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "inv-f-to-date",
													children: "To date"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "inv-f-to-date",
													type: "date",
													value: to,
													onChange: (e) => setTo(e.target.value)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "inv-f-minimum-amount",
													children: "Minimum amount"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "inv-f-minimum-amount",
													inputMode: "decimal",
													value: minAmount,
													onChange: (e) => setMinAmount(cleanAmountInput(e.target.value))
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "inv-f-maximum-amount",
													children: "Maximum amount"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "inv-f-maximum-amount",
													inputMode: "decimal",
													value: maxAmount,
													onChange: (e) => setMaxAmount(cleanAmountInput(e.target.value))
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "inv-f-category",
													children: "Category"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													id: "inv-f-category",
													className: "h-10 rounded-md border bg-background px-3 text-base md:text-sm",
													value: filterCategory,
													onChange: (e) => setFilterCategory(e.target.value),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "",
														children: "All categories"
													}), categoryOptions.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: x }, x))]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "inv-f-payment-method",
													children: "Payment method"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													id: "inv-f-payment-method",
													className: "h-10 rounded-md border bg-background px-3 text-base md:text-sm",
													value: filterMode,
													onChange: (e) => setFilterMode(e.target.value),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "",
														children: "All methods"
													}), paymentOptions.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: x }, x))]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "inv-f-sort-by",
													children: "Sort by"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													id: "inv-f-sort-by",
													className: "h-10 rounded-md border bg-background px-3 text-base md:text-sm",
													value: sortKey,
													onChange: (e) => setSortKey(e.target.value),
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "date",
															children: "Date"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "amount",
															children: "Amount"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "category",
															children: "Category"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "payment_mode",
															children: "Payment method"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "bill_no",
															children: "Bill number"
														})
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													id: "inv-f-order",
													children: "Order"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													"aria-labelledby": "inv-f-order",
													variant: "outline",
													onClick: () => setSortDir((d) => d === "asc" ? "desc" : "asc"),
													children: sortDir === "asc" ? "Ascending ↑" : "Descending ↓"
												})]
											})
										]
									}),
									hasFilters ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-muted-foreground",
										children: [
											"Active filters · ",
											filtered.length,
											" matching investment",
											filtered.length === 1 ? "" : "s"
										]
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
								id: "investments.summary.list",
								className: "space-y-4",
								children: [
									filtered.slice(0, limit).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvestmentListRow, {
										r,
										onEdit: onEditRow,
										onShowReceipt: onShowReceiptRow,
										onDelete: onDeleteRow
									}, r.id)),
									filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground",
										children: "No investments match the current filters."
									}) : null,
									filtered.length > limit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										className: "w-full",
										onClick: () => setLimit((n) => n + 100),
										children: "Show 100 more investments"
									}) : null
								]
							})
						]
					})] })
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: formOpen,
				onOpenChange: (v) => {
					setFormOpen(v);
					if (!v) reset();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden p-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
							className: "border-b px-5 pb-3 pt-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: editing?.id ? "Edit investment" : "Add investment" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Bill number is generated once and stays stable even if the investment date is edited." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-h-0 overflow-y-auto px-5 py-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "inv-d-bill-number",
											children: "Bill number"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "inv-d-bill-number",
											value: editing?.bill_no || "Generated on save",
											readOnly: true,
											className: "bg-muted"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "inv-d-amount",
											children: "Amount"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "inv-d-amount",
											inputMode: "decimal",
											value: amount,
											onChange: (e) => setAmount(cleanAmountInput(e.target.value)),
											placeholder: "0.00"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "inv-d-investment-date",
											children: "Investment date"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "inv-d-investment-date",
											type: "date",
											value: date,
											onChange: (e) => setDate(e.target.value)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "inv-d-category-purpose-type",
											children: "Category / purpose type"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											id: "inv-d-category-purpose-type",
											className: "h-10 rounded-md border bg-background px-3 text-base md:text-sm",
											value: category,
											onChange: (e) => setCategory(e.target.value),
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: "Select category"
												}),
												INVESTMENT_CATEGORIES.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: x }, x)),
												category && !INVESTMENT_CATEGORIES.includes(category) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: category,
													children: [category, " (existing)"]
												}) : null
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-1.5 sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "inv-d-purpose-details",
											children: "Purpose / details"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											id: "inv-d-purpose-details",
											value: note,
											onChange: (e) => setNote(e.target.value),
											placeholder: "What was this investment for?"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "inv-d-payment-method",
											children: "Payment method"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											id: "inv-d-payment-method",
											className: "h-10 rounded-md border bg-background px-3 text-base md:text-sm",
											value: mode,
											onChange: (e) => setMode(e.target.value),
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: "Select payment method"
												}),
												INVESTMENT_PAYMENT_MODES.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: x }, x)),
												mode && !INVESTMENT_PAYMENT_MODES.includes(mode) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: mode,
													children: [mode, " (existing)"]
												}) : null
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Receipt photo" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "inv-d-receipt-photo",
												ref: inputRef,
												type: "file",
												accept: "image/*",
												className: "hidden",
												onChange: (e) => {
													const f = e.target.files?.[0];
													if (f) choosePhoto(f);
													e.target.value = "";
												}
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												type: "button",
												variant: "outline",
												onClick: () => inputRef.current?.click(),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "mr-2 size-4" }), "Choose photo"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "sm:col-span-2",
										children: photoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 rounded-lg border p-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: photoUrl,
													alt: "Selected receipt thumbnail",
													className: "size-20 rounded object-cover"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0 flex-1 text-sm",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "truncate font-medium",
														children: photo?.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-xs text-muted-foreground",
														children: [
															"Ready to attach ·",
															" ",
															photo ? Math.round(photo.size / 1024) : 0,
															" KB"
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "icon",
													variant: "ghost",
													title: "Remove selected photo",
													"aria-label": "Remove selected photo",
													onClick: () => {
														if (photoUrl) URL.revokeObjectURL(photoUrl);
														setPhotoUrl(null);
														setPhoto(null);
													},
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
												})
											]
										}) : receiptPath ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 rounded-lg border p-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "size-20 overflow-hidden rounded bg-muted",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptThumb, { path: receiptPath })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0 flex-1 text-sm",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-medium",
														children: "Receipt attached"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-xs text-muted-foreground",
														children: receiptPath
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "sm",
													variant: "outline",
													onClick: () => void showReceipt(receiptPath, editing?.bill_no || "", editing?.id || null),
													children: "View"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "icon",
													variant: "ghost",
													title: "Replace receipt",
													"aria-label": "Replace receipt",
													onClick: () => inputRef.current?.click(),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "size-4" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
													asChild: true,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "icon",
														variant: "ghost",
														title: "Remove receipt",
														"aria-label": "Remove receipt",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Remove receipt?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "The attached receipt photo will be removed from this investment. This cannot be undone." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
													onClick: () => {
														setReceiptPath(null);
													},
													children: "Remove"
												})] })] })] })
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border border-dashed p-3 text-xs text-muted-foreground",
											children: [
												"No receipt attached. Images are validated and limited to",
												" ",
												MAX_PHOTO_MB,
												" MB."
											]
										})
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
							className: "border-t bg-background px-5 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => setFormOpen(false),
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => void submit(),
								disabled: save.isPending || uploading,
								children: uploading ? "Uploading…" : save.isPending ? "Saving…" : editing?.id ? "Save changes" : "Save investment"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: !!viewer,
				onOpenChange: (v) => !v && closeViewer(),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-w-5xl grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden p-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
							className: "border-b px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Investment receipt ", viewerBillNo ? `· ${viewerBillNo}` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Zoom, pan, rotate, replace, remove, and use the platform viewer or Downloads flow." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex min-h-0 overflow-auto bg-muted/30 p-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: viewer || "",
								alt: `Investment receipt ${viewerBillNo}`,
								className: "m-auto max-w-none object-contain transition-transform",
								style: {
									width: `${zoom * 100}%`,
									maxHeight: zoom === 1 ? "60dvh" : void 0,
									transform: `rotate(${rotation}deg)`
								}
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
							className: "flex-row flex-wrap justify-end gap-2 border-t px-4 py-3 sm:space-x-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => setZoom((z) => Math.min(4, z + .25)),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "mr-1 size-4" }), "Zoom in"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => setZoom((z) => Math.max(.5, z - .25)),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { className: "mr-1 size-4" }), "Zoom out"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => setRotation((r) => r + 90),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "mr-1 size-4" }), "Rotate"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => {
										if (viewerPath) openReceipt(viewerPath).catch((e) => toast.error(errorMessage(e)));
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "mr-1 size-4" }), "Open with device"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => {
										if (viewerPath) readReceiptBytes(viewerPath).then(async (b) => {
											if (!b) throw new Error("Receipt is unavailable");
											const bb = b;
											if (isAndroid()) {
												await saveExportFile(bb, viewerPath.split("/").pop() || "investment-receipt.jpg", "image/jpeg");
												return;
											}
											await openReceipt(viewerPath);
										}).catch((e) => toast.error(errorMessage(e)));
									},
									children: "Download"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => {
										const row = viewerInvestmentId ? data.find((x) => x.id === viewerInvestmentId) : null;
										if (row) {
											openEdit(row);
											setReceiptPath(null);
										}
										closeViewer();
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mr-1 size-4" }), "Remove"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									onClick: () => {
										const row = viewerInvestmentId ? data.find((x) => x.id === viewerInvestmentId) : null;
										closeViewer();
										if (row) {
											openEdit(row);
											setPickAfterOpen(true);
										}
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "mr-1 size-4" }), "Replace"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: closeViewer,
									children: "Close"
								})
							]
						})
					]
				})
			})
		]
	});
}
function ReceiptThumb({ path }) {
	const [url, setUrl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let alive = true;
		let created = null;
		receiptPreviewUrl(path).then((x) => {
			created = x;
			if (alive) setUrl(x);
			else if (x) URL.revokeObjectURL(x);
		});
		return () => {
			alive = false;
			if (created) URL.revokeObjectURL(created);
		};
	}, [path]);
	return url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: url,
		alt: "Receipt thumbnail",
		className: "size-full object-cover"
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex size-full items-center justify-center text-[10px] text-muted-foreground",
		children: "Unavailable"
	});
}
//#endregion
export { InvestmentsTab };
