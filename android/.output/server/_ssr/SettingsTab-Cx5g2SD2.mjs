import { o as __toESM } from "../_runtime.mjs";
import { n as performance_default, t as init_performance } from "../_libs/unenv.mjs";
import { _ as removeAppDocument, b as saveToAppDocuments, d as isDesktop, g as readAppDocument, i as appDocumentExists, p as openExternal, u as isAndroid } from "./desktop-dn9qHbF3.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { i as Moon, r as Sun } from "../_libs/lucide-react.mjs";
import { a as CircleX, i as Clipboard, n as Ellipsis, o as Archive, r as CloudUpload, t as LayoutDashboard } from "../_libs/lucide-react2.mjs";
import { t as CalendarClock } from "../_libs/lucide-react11.mjs";
import { _ as CloudDownload, a as RefreshCw, c as Palette, d as KeyRound, f as HardDrive, g as Database, h as FlaskConical, i as ScanLine, l as Paintbrush, m as Gauge, n as WandSparkles, o as PlugZap, p as HardDriveDownload, r as Send, s as Play, t as Zap, u as Layers, v as Camera } from "../_libs/lucide-react13.mjs";
import { i as EyeOff, n as Lock, o as ChevronDown, r as Eye, s as Check, t as X } from "../_libs/lucide-react16.mjs";
import { t as ChevronRight } from "../_libs/lucide-react17.mjs";
import { t as CircleCheck } from "../_libs/lucide-react19.mjs";
import { t as Circle } from "../_libs/lucide-react21.mjs";
import { n as ClipboardList, t as Minus } from "../_libs/lucide-react22.mjs";
import { n as Cookie, t as History } from "../_libs/lucide-react23.mjs";
import { t as Copy } from "../_libs/lucide-react24.mjs";
import { t as Download } from "../_libs/lucide-react25.mjs";
import { t as FileDown } from "../_libs/lucide-react29.mjs";
import { t as Image$1 } from "../_libs/lucide-react33.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react36.mjs";
import { t as MessageCircle } from "../_libs/lucide-react37.mjs";
import { n as Pencil, t as Plus } from "../_libs/lucide-react38.mjs";
import { n as Printer, t as Share2 } from "../_libs/lucide-react41.mjs";
import { t as QrCode } from "../_libs/lucide-react42.mjs";
import { t as Receipt } from "../_libs/lucide-react43.mjs";
import { t as RotateCcw } from "../_libs/lucide-react46.mjs";
import { n as Save, t as Upload } from "../_libs/lucide-react48.mjs";
import { t as Search } from "../_libs/lucide-react49.mjs";
import { t as ShieldAlert } from "../_libs/lucide-react51.mjs";
import { t as SlidersHorizontal } from "../_libs/lucide-react52.mjs";
import { t as Trash2 } from "../_libs/lucide-react55.mjs";
import { t as TriangleAlert } from "../_libs/lucide-react57.mjs";
import { t as Trophy } from "../_libs/lucide-react58.mjs";
import { A as pendingReceiptPaths, D as nowIso, I as resyncCounters, N as readReceiptBytes, R as sha256Hex, V as table, _ as localDateStr, d as cn, f as db, m as errorMessage, r as DATA_TABLES, v as migrateReceiptBlobsToDisk, x as newId } from "./receipt-storage-Cfwc252O.mjs";
import { n as hasBackupPassphrase, r as readBackupPassphrase, s as writeBackupPassphrase } from "./backup-passphrase-Do1YAInN.mjs";
import { a as encryptFullBackupBytes, n as WrongPassphraseError, t as NoPassphraseSetError } from "./backup-crypto-B3vkNlrP.mjs";
import { a as PAPER_TYPES, b as usePrintSettings, f as isRollPaper, i as LINE_SPACING_OPTIONS, l as UPI_APPS, n as DEFAULT_PRINT_SETTINGS, o as PRINTER_PRESETS, r as DENSITY_OPTIONS, s as PRINT_METHOD_OPTIONS } from "./print-DrmKwY7M.mjs";
import { i as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { $n as reloadIfSettingsRestored, Ai as useSaveTurfRate, Ar as shortDate, Cn as orderedSections, Ei as useSaveSnackItem, Et as decodeBackupFile, F as billGrossTotal, Fi as useSnackItems, Fr as subscribe, G as bookingGrossTotal, Gi as useTurfBookings, Gt as freezeTax, Ht as formatDMY, Ii as useSnackSales, In as previewRestore, Jr as useAppSettings, Jt as isCancelled, Ki as useTurfRates, L as billPaidAmount, Ln as priceForDuration, Lr as tabKey, Mn as pickBackupFilePath, Mr as snackSaleGrossTotal, Mt as downloadBackup, Ni as useSlotDurations, O as backupReminderDue, Pi as useSnackCombos, Q as buildBackup, S as applyPreset, Sr as serializeBackupBytes, Ti as useSaveSnackCombo, Tn as parseBackup, Tt as decodeBackupBytes, Un as readLog, Ur as turfPrice, Ut as formatInvoiceNo, Vn as readAppSettings, Xr as useBills, Xt as isFinancialSale, Yt as isFinancialBooking, Zn as redact, Zt as isLive, aa as whatsappNumber, bi as usePresets, ca as writeAppSettings, dr as rupees, g as TAB_REF_TURF_BOOKING, gt as currentYear, hi as useLayoutPrefs, i as DEFAULT_SLOT_DURATIONS, j as beginOp, jn as pendingMoneyIndex, jt as distinctYears, k as backupSummary, m as TAB_REF_BILL, mi as useExpensesV2, oa as whatsappUrl, oi as useDeleteSnackCombo, or as restoreBackup, ot as clearPendingPhotoZip, pi as useDeleteTurfRate, pt as courtNamesFor, rt as clampCourts, si as useDeleteSnackItem, tn as keepCourtNames, un as money, vn as newCustomTaxId, wi as useSaveSlotDurations, yi as usePayments, yr as savedCourtText, zi as useTabEntries } from "./biz-PA5RPPvM.mjs";
import { C as statsForMonth, S as statsForDay, g as paymentSplit, o as dayKey, v as periodStats } from "./analytics-BKm2_qH3.mjs";
import { n as Button, o as useArrangeMode } from "./arrange-mode-ga5NNdxy.mjs";
import { t as Input } from "./input-DyzPKzE4.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, d as DialogContent, f as DialogDescription, h as DialogTitle, i as AlertDialogContent, m as DialogHeader, n as AlertDialogAction, o as AlertDialogFooter, p as DialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog, u as Dialog } from "./alert-dialog-BJZccZIv.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
import { i as LayoutSections, n as LayoutParts, r as LayoutSection, t as LayoutPart } from "./LayoutSection-D1ObV2E3.mjs";
import { t as Badge } from "./badge-UKYNBZM-.mjs";
import { t as Checkbox } from "./checkbox-D_yCynNz.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-vg7WUlyy.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-M3trfhPx.mjs";
import { a as SectionHeading, i as PopoverTrigger, l as useSortState, n as Popover, o as SortMenu, r as PopoverContent, s as compareBy } from "./SortMenu-Ca643OH4.mjs";
import { t as mergedBillBreakdown } from "./merge-breakdown-LodUGC4Y.mjs";
import { d as printReceipt, i as buildReceiptPdf } from "./receipt-CoX3ty87.mjs";
import { n as ToggleGroupItem, t as ToggleGroup } from "./toggle-group-CM3dbYdq.mjs";
import { n as DropdownMenuContent, o as DropdownMenuTrigger, r as DropdownMenuItem, t as DropdownMenu } from "./dropdown-menu-BIiYwm3Q.mjs";
import { t as Textarea } from "./textarea-BvCIbRO_.mjs";
import { t as usePersistedState } from "./ui-prefs-QlVgAG00.mjs";
import { t as goToTab } from "./nav-oMoZb3p1.mjs";
import { n as downloadReportPdf, t as buildReportPdf } from "./report-pdf-M0m-fGJe.mjs";
import { n as isLikelyImageFile, r as readImageResized, t as compressReceiptImage } from "./image-CHtnQOG3.mjs";
import { g as uploadReceipt, l as investmentReceiptDoc } from "./investments-CoosTaum.mjs";
import { n as bookingPaymentBreakdown } from "./turf-payments-zffUbP07.mjs";
import { _ as useDailyTableActions, a as CollapsibleTrigger, c as TABLE_TITLE, d as headlineFigures, f as parseOldCash, g as useDailyTable, h as totalCells, i as CollapsibleContent, l as countsText, m as todayKey, n as CashFlowList, o as EXPENSE_HEADERS, p as rowCells, r as Collapsible, s as EXPENSE_LABELS, t as COLUMN_HEADERS, u as formatCell } from "./CashFlowList-B51ASf_l.mjs";
import { t as Progress } from "./progress-C3vKYFcx.mjs";
import { t as expenseReceiptDoc } from "./expense-receipt-DJI0HPYd.mjs";
import { n as SettingsSection, t as Accordion } from "./SettingsSection-vjbfdHBL.mjs";
import { t as Switch } from "./switch-vUt_6Ved.mjs";
import { C as saveFullBackupLocally, D as validateTelegramConfig, O as writeTelegramConfig, S as restoreSummary, T as uploadShardedFullBackup, _ as previewFullBackup, a as defaultDeviceLabel, b as restoreFullBackup, c as encodePairingPayload, d as forgetAllTelegramPointers, f as fullBackupFileName, g as pickFullBackupFile, h as parseTelegramScan, i as buildShardedFullBackup, l as fetchLatestShardedFullBackup, m as isTelegramConfigured, n as assertLocalFullCopyWithinMemoryBudget, o as detectTelegramChatId, p as isStaleSelectionError, r as buildFullBackup, s as discoverTelegramBackups, t as DEFAULT_TELEGRAM_CONFIG, u as fetchShardedFullBackupByMessage, v as readTelegramConfig, w as testTelegramConnection, x as restoreFullBackupSharded } from "./telegram-backup-qzTLs4Ob.mjs";
import { C as yearRowCount, _ as setOperationProgress, c as archiveYear, f as isOperationRunning, l as beginProgress, m as readArchiveLog, n as OperationProgressBar, t as BackupLogSheet, u as invalidateAllDataQueries, v as setOperationResult, y as setOperationRetry } from "./archive-CaGSsxlS.mjs";
import { C as themeToCssVars, D as withLightness, E as withChroma, O as withPair, S as setActiveProfile, T as useTheme, _ as oklchToHex, a as activeProfileId, b as resetTheme, c as chromaOf, d as deriveDarkPair, f as deriveLightPair, g as loadTheme, h as listProfiles, i as THEME_PRESETS, l as createProfile, m as lightnessOf, n as EXTRA_SLOTS, o as applyTheme, s as applyThemePreview, t as DEFAULT_THEME, u as deleteProfile, v as pairFor, w as updateProfileTheme, x as saveTheme, y as renameProfile } from "./theme-Bbi4Szb8.mjs";
import { t as Separator$1 } from "../_libs/radix-ui__react-separator.mjs";
import { n as Z, t as Ue } from "../_libs/react-colorful.mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "../_libs/radix-ui__react-slider.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SettingsTab-Cx5g2SD2.js
init_performance();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* R6: receipt storage health - reconcile the business receipt owners
* (expenses, investments, and bills), the stored bytes, and `receipt_hashes` and
* repair items one at a time, safely.
*/
async function receiptStorageStats() {
	let photoCount = 0;
	let totalBytes = 0;
	await db.receipts.each((r) => {
		photoCount++;
		totalBytes += r.size ?? r.blob?.size ?? 0;
	});
	return {
		photoCount,
		totalBytes,
		avgBytes: photoCount ? Math.round(totalBytes / photoCount) : 0
	};
}
/** Full reconcile. Streams rows; re-reads bytes one photo at a time. */
async function reconcileReceiptStorage() {
	const stats = await receiptStorageStats();
	const claimed = /* @__PURE__ */ new Set();
	await db.expenses.each((e) => {
		if (e.receipt_path) claimed.add(e.receipt_path);
	});
	await db.investments.each((i) => {
		if (i.receipt_path) claimed.add(i.receipt_path);
	});
	await db.bills.each((b) => {
		if (b.receipt_path) claimed.add(b.receipt_path);
	});
	const missing = [];
	const orphans = [];
	const mismatched = [];
	for (const path of claimed) {
		const row = await db.receipts.get(path);
		if (!(isDesktop() ? await appDocumentExists(path) || !!row?.blob : !!row)) missing.push(path);
	}
	const keys = await db.receipts.toCollection().primaryKeys();
	for (const key of keys) {
		const row = await db.receipts.get(key);
		if (!row) continue;
		const hashRow = await db.receipt_hashes.get(row.path);
		if (!claimed.has(row.path) && !pendingReceiptPaths.has(row.path)) orphans.push(row.path);
		if (hashRow) {
			let bytes = null;
			if (isDesktop() && await appDocumentExists(row.path)) bytes = await readAppDocument(row.path);
			else if (row.blob) bytes = new Uint8Array(await row.blob.arrayBuffer());
			if (bytes && await sha256Hex(bytes) !== hashRow.sha256) mismatched.push(row.path);
		}
	}
	return {
		...stats,
		missing,
		orphans,
		mismatched
	};
}
/**
* Safe per-item repair. Returns a one-line result for the UI.
*  - missing/mismatch: re-hash whatever bytes survive and, if they verify
*    against themselves, refresh the capture-time hash row. (A true
*    mismatch means the bytes changed after capture; recording the new
*    hash makes the CURRENT bytes the verified truth and stops every
*    backup/restore from rejecting them.)
*  - orphan: remove the unclaimed copy (disk + Dexie + hash row).
*/
async function repairReceiptItem(kind, path) {
	if (kind === "orphan") {
		const claimedNow = await db.expenses.filter((e) => e.receipt_path === path).first();
		const investmentClaim = await db.investments.filter((i) => i.receipt_path === path).first();
		const billClaim = await db.bills.filter((b) => b.receipt_path === path).first();
		if (claimedNow || investmentClaim || billClaim || pendingReceiptPaths.has(path)) return `${path}: now used by an expense, investment, or bill - not removed.`;
		if (isDesktop()) await removeAppDocument(path);
		await db.receipts.delete(path);
		await db.receipt_hashes.delete(path);
		return `${path}: orphaned copy removed.`;
	}
	const bytes = await readReceiptBytes(path);
	if (!bytes) return `${path}: no bytes found anywhere - nothing to repair.`;
	const existing = await db.receipt_hashes.get(path);
	if (kind === "mismatch" && existing) return `${path}: hash mismatch detected; the stored bytes were not re-approved. Replace the receipt from a trusted copy.`;
	const sha256 = await sha256Hex(bytes);
	await db.receipt_hashes.put({
		path,
		sha256,
		created_at: existing?.created_at ?? (/* @__PURE__ */ new Date()).toISOString()
	});
	return `${path}: hash recorded and verified.`;
}
/**
* Web-only persistent-storage request (so IndexedDB isn't evicted under
* pressure). No-op on Tauri shells, which don't use the browser quota.
*/
async function requestPersistentStorage() {
	if (isDesktop() || typeof navigator === "undefined" || !navigator.storage) return false;
	try {
		return await navigator.storage.persist();
	} catch {
		return false;
	}
}
/**
* R6: Receipt storage health - photo count/size stats, a reconcile action
* that cross-checks expenses vs stored bytes vs capture-time hashes, and
* safe per-item repair.
*/
function ReceiptStorageCard() {
	const [stats, setStats] = (0, import_react.useState)(null);
	const [report, setReport] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const refresh = (0, import_react.useCallback)(async () => {
		setStats(await receiptStorageStats());
	}, []);
	(0, import_react.useEffect)(() => {
		refresh();
		requestPersistentStorage();
	}, [refresh]);
	const fmtBytes = (n) => n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.round(n / 1024)} KB`;
	const reconcile = async () => {
		setBusy(true);
		try {
			const r = await reconcileReceiptStorage();
			setReport(r);
			setStats({
				photoCount: r.photoCount,
				totalBytes: r.totalBytes,
				avgBytes: r.avgBytes
			});
			const issues = r.missing.length + r.orphans.length + r.mismatched.length;
			if (issues === 0) toast.success("Receipt storage is consistent.");
			else toast.warning(`Found ${issues} receipt storage issue${issues === 1 ? "" : "s"}.`);
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setBusy(false);
		}
	};
	const repair = async (kind, path) => {
		if (kind === "orphan" && !window.confirm(`Delete orphaned receipt "${path}"? This removes the stored photo and its integrity record.`)) return;
		setBusy(true);
		try {
			const msg = await repairReceiptItem(kind, path);
			toast.success(msg);
			await reconcile();
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setBusy(false);
		}
	};
	const itemRow = (kind, label, paths) => paths.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm font-medium",
			children: [
				label,
				" (",
				paths.length,
				")"
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-1",
			children: paths.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center justify-between gap-2 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate text-muted-foreground",
					children: p
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "sm",
					disabled: busy,
					onClick: () => void repair(kind, p),
					children: "Repair"
				})]
			}, p))
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
		className: "text-base",
		children: "Receipt storage"
	}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
		className: "space-y-3",
		children: [
			stats ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground",
				children: [
					stats.photoCount,
					" photo",
					stats.photoCount === 1 ? "" : "s",
					" ·",
					" ",
					fmtBytes(stats.totalBytes),
					" total",
					stats.photoCount > 0 && ` · ${fmtBytes(stats.avgBytes)} average`
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Loading…"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				size: "sm",
				disabled: busy,
				onClick: () => void reconcile(),
				children: busy ? "Checking…" : "Reconcile"
			}),
			report && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 border-t pt-3",
				children: [
					itemRow("missing", "Photos missing", report.missing),
					itemRow("orphan", "Unclaimed photos", report.orphans),
					itemRow("mismatch", "Hash mismatches", report.mismatched),
					report.missing.length + report.orphans.length + report.mismatched.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "No issues — every claimed photo exists and verifies."
					})
				]
			})
		]
	})] });
}
var FIRST_RUN_STEPS = [
	{
		id: "business-details",
		title: "Business details",
		description: "Shop name, address, phone and GST/tax settings.",
		kind: "settings-section",
		sectionValue: "billing"
	},
	{
		id: "turf-rates",
		title: "Turf rates",
		description: "Hourly rates for each slot (weekday/weekend, etc.).",
		kind: "settings-section",
		sectionValue: "turf-rates"
	},
	{
		id: "courts-durations",
		title: "Courts & slot durations",
		description: "How many courts you have and which slot lengths to allow.",
		kind: "settings-section",
		sectionValue: "turf-rates"
	},
	{
		id: "snack-catalog",
		title: "Snack catalog",
		description: "Add the items you sell, with price and stock.",
		kind: "settings-section",
		sectionValue: "snack-items"
	},
	{
		id: "payment-methods",
		title: "Payment methods",
		description: "UPI ID and QR so bills can show a Scan & Pay code.",
		kind: "settings-section",
		sectionValue: "bills-printing"
	},
	{
		id: "printer",
		title: "Printer & receipt settings",
		description: "Paper size, template style and what prints on receipts.",
		kind: "settings-section",
		sectionValue: "bills-printing"
	},
	{
		id: "backup",
		title: "Backup setup",
		description: "Turn on backup reminders and take your first export.",
		kind: "settings-section",
		sectionValue: "backup"
	},
	{
		id: "first-booking",
		title: "First test booking",
		description: "Create one real (or test) booking to see the flow end to end.",
		kind: "goto-tab",
		tab: "turf"
	}
];
var DONE_KEY = "first-run-checklist-done";
var DISMISSED_KEY = "first-run-checklist-dismissed";
/**
* Persisted checklist completion, same `usePersistedState` pattern already
* used for `settings-open-sections` etc. Kept fully self-reported (see
* FIRST_RUN_STEPS' doc comment) rather than mixing in a couple of
* data-inferred steps — a checklist where most rows are "tick it yourself"
* but two silently tick themselves is a confusing inconsistency for the one
* screen whose whole job is being easy to trust at a glance.
*/
function useFirstRunChecklist() {
	const [doneIds, setDoneIds] = usePersistedState(DONE_KEY, []);
	const [dismissed, setDismissed] = usePersistedState(DISMISSED_KEY, false);
	const doneSet = new Set(doneIds);
	const toggle = (id) => {
		setDoneIds((ids) => ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
	};
	return {
		steps: FIRST_RUN_STEPS,
		doneSet,
		toggle,
		percent: Math.round(doneSet.size / FIRST_RUN_STEPS.length * 100),
		dismissed,
		setDismissed
	};
}
/**
* Section 6's first-run checklist: Business details → Turf rates → Courts &
* durations → Snack catalog → Payment methods → Printer → Backup → First
* test booking. Lives at the top of Settings, above the search box — see
* lib/first-run.ts for why every row is a plain owner-ticked checkbox rather
* than inferred from data.
*
* `onOpenSection` lets Settings expand + scroll to the right accordion card;
* the one cross-tab step ("First test booking") uses the existing
* `goToTab()` nav event directly instead, same as QuickActionsCard.
*/
function FirstRunChecklistCard({ onOpenSection }) {
	const { steps, doneSet, toggle, percent, dismissed, setDismissed } = useFirstRunChecklist();
	if (dismissed) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => setDismissed(false),
		className: "frost-soft flex w-full items-center justify-between gap-2 rounded-2xl border p-3 text-left text-sm text-muted-foreground hover:text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "size-4" }),
				" Setup checklist (",
				percent,
				"% complete)"
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "frost border-primary/30",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-4 pt-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "frost-soft grid size-9 shrink-0 place-items-center rounded-xl border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "size-4 text-primary" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "micro-label",
								children: "GETTING STARTED"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "page-title truncate",
								children: "Setup checklist"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": "Hide checklist",
						title: "Hide — you can reopen it any time",
						onClick: () => setDismissed(true),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							doneSet.size,
							" of ",
							steps.length,
							" done"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [percent, "%"] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: percent })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-1",
					children: steps.map((step) => {
						const done = doneSet.has(step.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("flex items-center gap-3 rounded-xl border p-2.5", done ? "frost-well opacity-70" : "frost-soft"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": done ? `Mark ${step.title} not done` : `Mark ${step.title} done`,
									onClick: () => toggle(step.id),
									className: "relative shrink-0 after:absolute after:-inset-3",
									children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-5 text-success" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "size-5 text-muted-foreground" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: cn("text-sm font-medium", done && "line-through decoration-muted-foreground/50"),
										children: step.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "break-words text-xs text-muted-foreground",
										children: step.description
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "sm",
									className: "shrink-0",
									onClick: () => step.kind === "goto-tab" ? goToTab(step.tab) : onOpenSection(step.sectionValue),
									children: "Open"
								})
							]
						}, step.id);
					})
				})
			]
		})
	});
}
/**
* Shared settings layout primitives.
*
* Every settings field renders with the same shape — one label line, the
* control, then a reserved slot for the small grey note — so neighbouring
* fields stay on the same baseline even when only one of them has a hint.
*/
/** A titled block of related fields inside a settings card. */
function SettingsGroup$1({ title, hint, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("space-y-3", className),
		children: [title ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-0.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "micro-label",
				children: title
			}), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: hint
			}) : null]
		}) : null, children]
	});
}
/** Responsive field grid: one column on phones, two, then three on wider windows. */
function SettingsGrid({ children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-3", className),
		children
	});
}
/** Label + control + reserved hint line. */
function SettingsField({ label, hint, children, full, reserveHint = true, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex min-w-0 flex-col gap-1.5", full && "sm:col-span-2 xl:col-span-3", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				className: "micro-label leading-4",
				children: label
			}),
			children,
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs leading-4 text-muted-foreground",
				children: hint
			}) : reserveHint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": true,
				className: "hidden h-4 sm:block"
			}) : null
		]
	});
}
/** Full-width on/off row: text on the left, switch pinned right. Pass
* `disabled` for a setting that has no effect on the current platform —
* the row dims and the switch stops responding, so the hint text can
* explain why instead of the control silently doing nothing when tapped. */
function SettingsSwitchRow({ label, hint, checked, onCheckedChange, disabled }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: cn("frost-soft grid min-h-12 cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border px-3 py-2.5", disabled && "cursor-not-allowed opacity-60"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-sm font-medium",
				children: label
			}), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-xs text-muted-foreground",
				children: hint
			}) : null]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
			checked,
			onCheckedChange,
			disabled,
			className: "shrink-0"
		})]
	});
}
/** Action row: stacked full-width buttons on phones, inline on desktop. */
function SettingsActions({ children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center [&>*]:w-full sm:[&>*]:w-auto", className),
		children
	});
}
/**
* Settings → Layout & arrangement.
*
* A short summary of the current arrangement plus the button that switches on
* arrange mode: the app itself becomes the editor, so this leaves Settings and
* drops you on the Home tab with every block framed.
*/
function LayoutSettingsCard() {
	const { layout } = useLayoutPrefs();
	const { presets, appliedId } = usePresets();
	const { setOn } = useArrangeMode();
	const applied = presets.find((p) => p.id === appliedId) ?? null;
	const { visibleTabs, totalSections, visibleSections } = (0, import_react.useMemo)(() => {
		const allSections = layout.tabs.flatMap((t) => orderedSections(layout, t.tabId));
		return {
			visibleTabs: layout.tabs.filter((t) => t.visible).length,
			totalSections: allSections.length,
			visibleSections: allSections.filter((s) => s.visible).length
		};
	}, [layout]);
	const start = () => {
		setOn(true);
		window.dispatchEvent(new CustomEvent("arrange:start"));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [presets.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "frost rounded-xl border p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-2 text-xs text-muted-foreground",
			children: "Layout presets - swipe sideways, tap one to switch"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1",
			style: { scrollbarWidth: "none" },
			children: presets.map((p) => {
				const active = p.id === appliedId;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						applyPreset(p.id);
						toast.success(`Layout preset "${p.name}" applied`);
					},
					className: "flex w-36 shrink-0 snap-start flex-col items-start gap-0.5 rounded-lg border px-3 py-2 text-left transition-colors " + (active ? "border-primary bg-primary/10" : "hover:bg-muted"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "w-full truncate text-sm font-medium",
						children: p.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] text-muted-foreground",
						children: active ? "Applied" : "Tap to apply"
					})]
				}, p.id);
			})
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "frost",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "flex flex-col gap-3 pt-5 sm:flex-row sm:items-center sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: applied ? applied.name : "Custom (unsaved)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs leading-4 text-muted-foreground",
					children: [
						visibleTabs,
						" of ",
						layout.tabs.length,
						" tabs · ",
						visibleSections,
						" of",
						" ",
						totalSections,
						" sections ·",
						" ",
						layout.density === "compact" ? "Compact" : "Comfortable"
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsActions, {
				className: "sm:shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					onClick: start,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "h-3.5 w-3.5" }), " Arrange this app"]
				})
			})]
		})
	})] });
}
/** Plain block when embedded in "Bills & printing" (the parent already is a
* card), the framed card when used on its own. */
function Wrapper({ embedded, children }) {
	if (embedded) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-4",
		children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "frost",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "space-y-4 p-4",
			children
		})
	});
}
function ImageSlot({ label, hint, value, onUpload, onRemove, maxDim = 480 }) {
	const inputRef = (0, import_react.useRef)(null);
	const pick = async (file) => {
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			toast.error("Please choose an image file");
			return;
		}
		try {
			onUpload(await readImageResized(file, maxDim));
			toast.success(`${label} updated`);
		} catch {
			toast.error("Couldn't read that image");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			className: "micro-label",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "frost-soft flex items-start gap-3 rounded-xl border p-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "frost-well flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg",
					children: value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: value.dataUrl,
						alt: label,
						className: "h-full w-full object-contain"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "h-6 w-6 text-muted-foreground" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: hint
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							size: "sm",
							variant: "outline",
							onClick: () => inputRef.current?.click(),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "mr-1 h-3.5 w-3.5" }),
								" ",
								value ? "Replace" : "Upload"
							]
						}), value && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							size: "sm",
							variant: "ghost",
							onClick: onRemove,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "mr-1 h-3.5 w-3.5" }), " Remove"]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: inputRef,
					type: "file",
					accept: "image/*",
					className: "hidden",
					onChange: (e) => {
						pick(e.target.files?.[0]);
						e.target.value = "";
					}
				})
			]
		})]
	});
}
/** Logo + banner + business name used to brand every generated bill (PDF,
* print, WhatsApp). Stored alongside the rest of the print/receipt settings
* so receipt.ts's buildReceiptPdf has one place to read branding from. */
function InvoiceBrandingCard({ embedded = false } = {}) {
	const { settings, save } = usePrintSettings();
	const set = (k, v) => save({
		...settings,
		[k]: v
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [embedded ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "BRANDING",
			title: "Invoice generator",
			icon: Image$1
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Wrapper, {
			embedded,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "micro-label",
							children: "Business name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: settings.shopName,
							onChange: (e) => set("shopName", e.target.value),
							placeholder: "e.g. Chennai Soccer School"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Shown on every bill, receipt and printout. Leave blank to use the app default."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageSlot, {
						label: "Logo",
						hint: "Square crest used on thermal receipts and as the invoice header icon.",
						value: settings.logo,
						onUpload: (img) => set("logo", img),
						onRemove: () => set("logo", null)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageSlot, {
						label: "Banner",
						hint: "Wide letterhead image used at the top of A5/A4 sheet invoices when there's no full-page background below.",
						value: settings.banner,
						onUpload: (img) => set("banner", img),
						onRemove: () => set("banner", null)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageSlot, {
						label: "Full-page background (A4)",
						hint: "Full-bleed A4 letterhead with header and footer baked in. Takes over the whole page on A4 bills, replacing the banner and the plain-text shop header/footer.",
						value: settings.background,
						onUpload: (img) => set("background", img),
						onRemove: () => set("background", null),
						maxDim: 1800
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageSlot, {
						label: "Thermal receipt header",
						hint: "Full-width artwork (name/address/phone/BILL title) for the top of 80mm-style thermal receipts, replacing the logo and plain-text header on roll paper.",
						value: settings.rollHeader,
						onUpload: (img) => set("rollHeader", img),
						onRemove: () => set("rollHeader", null),
						maxDim: 900
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSwitchRow, {
					label: "Show logo/banner/background on generated bills",
					hint: "Turn off to fall back to plain text headers without removing the uploaded images.",
					checked: settings.showLogo,
					onCheckedChange: (v) => set("showLogo", v)
				})
			]
		})]
	});
}
var Separator = import_react.forwardRef(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator$1, {
	ref,
	decorative,
	orientation,
	className: cn("shrink-0 bg-border", orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", className),
	...props
}));
Separator.displayName = Separator$1.displayName;
var SAMPLE_DOCUMENT_OPTIONS = [
	{
		id: "sales",
		label: "Sales bill"
	},
	{
		id: "expense",
		label: "Expense voucher"
	},
	{
		id: "investment",
		label: "Investment statement"
	}
];
/** Representative documents for the "Bills & printing" preview and test
* print. They are built by the SAME builders the real Print / PDF / Share
* actions use, so the preview cannot drift from real output. */
function sampleDocument(kind) {
	const today = dayKey(/* @__PURE__ */ new Date());
	if (kind === "expense") return {
		...expenseReceiptDoc({
			id: "sample000000",
			expense_no: "EXP-SAMPLE-001",
			business: "Turf",
			category: "Maintenance",
			description: "Net repair and ground levelling",
			note: "Sample voucher",
			amount: 1250.5,
			spent_at: today,
			receipt_path: null,
			payment_mode: "UPI"
		}),
		fileName: "print-test-expense"
	};
	if (kind === "investment") return {
		...investmentReceiptDoc({
			id: "sample000000",
			bill_no: "INVES-SAMPLE-001",
			amount: 125000.5,
			investment_date: today,
			note: "Floodlight installation",
			category: "Equipment",
			payment_mode: "Card",
			receipt_path: null,
			created_at: today,
			updated_at: today
		}),
		fileName: "print-test-investment"
	};
	return {
		kind: "Sample",
		docNo: "TEST-001",
		dateText: formatDMY(today),
		customer: "Test Customer",
		phone: "9876543210",
		lines: [{
			label: "Turf slot",
			sub: "1 hr x Rs 1,200",
			amount: 1200
		}, {
			label: "Tea",
			sub: "2 x Rs 15",
			amount: 30
		}],
		totals: [{
			label: "TOTAL",
			value: "Rs 1,230",
			strong: true
		}],
		fileName: "print-test"
	};
}
function PrintSettingsCard({ branding } = {}) {
	const [sampleKind, setSampleKind] = (0, import_react.useState)("sales");
	const sample = sampleDocument(sampleKind);
	const { settings, save } = usePrintSettings();
	const [vpaOpen, setVpaOpen] = (0, import_react.useState)(false);
	const [payeeOpen, setPayeeOpen] = (0, import_react.useState)(false);
	const [previewUrl, setPreviewUrl] = (0, import_react.useState)(null);
	const [printerList, setPrinterList] = (0, import_react.useState)([]);
	const [detectingPrinters, setDetectingPrinters] = (0, import_react.useState)(false);
	const detectPrinters = async () => {
		setDetectingPrinters(true);
		try {
			const { listAvailablePrinters } = await import("./printers-DyT-lK6H.mjs");
			const names = await listAvailablePrinters();
			setPrinterList(names);
			if (names.length === 0) toast.error("No printers found", { description: "Make sure a printer is installed in Windows, then try again." });
		} finally {
			setDetectingPrinters(false);
		}
	};
	const set = (k, v) => save({
		...settings,
		[k]: v
	});
	const rollPaper = isRollPaper(settings.paper);
	const [numberDrafts, setNumberDrafts] = (0, import_react.useState)({
		customWidthMm: String(settings.customWidthMm),
		copies: String(settings.copies),
		cutFeedMm: String(settings.cutFeedMm),
		marginMm: String(settings.marginMm),
		a4ContentTopMm: String(settings.a4ContentTopMm)
	});
	(0, import_react.useEffect)(() => {
		setNumberDrafts({
			customWidthMm: String(settings.customWidthMm),
			copies: String(settings.copies),
			cutFeedMm: String(settings.cutFeedMm),
			marginMm: String(settings.marginMm),
			a4ContentTopMm: String(settings.a4ContentTopMm)
		});
	}, [
		settings.customWidthMm,
		settings.copies,
		settings.cutFeedMm,
		settings.marginMm,
		settings.a4ContentTopMm
	]);
	const editNumber = (key, value) => setNumberDrafts((current) => ({
		...current,
		[key]: value
	}));
	const commitNumber = (key, min, max, fallback, round = false) => {
		const parsed = Number(numberDrafts[key]);
		const value = Number.isFinite(parsed) ? Math.max(min, Math.min(max, parsed)) : fallback;
		const final = round ? Math.round(value) : value;
		if (Number.isFinite(parsed) && parsed !== final) toast.info(`Adjusted to ${final} — allowed range is ${min}\u2013${max}`);
		set(key, final);
	};
	(0, import_react.useEffect)(() => {
		return () => {
			if (previewUrl) URL.revokeObjectURL(previewUrl);
		};
	}, [previewUrl]);
	const showLayoutPreview = () => {
		const pdf = buildReceiptPdf(sample, settings);
		setPreviewUrl(URL.createObjectURL(pdf.output("blob")));
	};
	const textSize = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
		value: String(settings.fontScale),
		onValueChange: (v) => set("fontScale", Number(v)),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
			className: "w-full",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: "0.9",
				children: "Small"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: "1",
				children: "Normal"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: "1.15",
				children: "Large"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: "1.3",
				children: "Extra large"
			})
		] })]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "frost",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-6 p-4 sm:p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup$1, {
							title: "1 · Business identity & artwork",
							hint: "Name, logo and letterhead artwork, plus the address lines printed under them.",
							children: [branding, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGrid, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Shop address on receipt",
									full: true,
									reserveHint: false,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										rows: 2,
										value: settings.shopAddress,
										onChange: (e) => set("shopAddress", e.target.value),
										placeholder: "Leave blank to skip printing the address"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Shop phone on receipt",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										inputMode: "tel",
										value: settings.shopPhone,
										onChange: (e) => set("shopPhone", e.target.value),
										placeholder: "Leave blank to skip"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Shop email on receipt",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "email",
										value: settings.shopEmail,
										onChange: (e) => set("shopEmail", e.target.value),
										placeholder: "Leave blank to skip"
									})
								})
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup$1, {
							title: "2 · Invoice layout",
							hint: "How sales bills, booking bills and snack receipts look. Expense vouchers and investment statements always use the plain layout with the same header.",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2 lg:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSwitchRow, {
									label: "Premium boxed & colored layout",
									hint: "Two-tone letterhead style for A4/A5/80mm/58mm/50mm. Other paper sizes keep the plain layout.",
									checked: settings.templateStyle === "premium",
									onCheckedChange: (v) => set("templateStyle", v ? "premium" : "classic")
								}), settings.templateStyle === "premium" && settings.paper === "80mm" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSwitchRow, {
									label: "Color on the 80mm premium layout",
									hint: "Off (default) keeps it ink-safe black & white for real thermal printers; on renders it in full color for a color printer or a screen/WhatsApp copy.",
									checked: settings.thermalColorMode === "color",
									onCheckedChange: (v) => set("thermalColorMode", v ? "color" : "bw")
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGrid, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Text size",
									children: textSize
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Line spacing",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: settings.lineSpacing,
										onValueChange: (v) => set("lineSpacing", v),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											className: "w-full",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: LINE_SPACING_OPTIONS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: l.id,
											children: l.label
										}, l.id)) })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Side margin (mm)",
									hint: "0 = automatic (5 mm on rolls, 12 mm on sheets)",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										inputMode: "numeric",
										value: numberDrafts.marginMm,
										onChange: (e) => editNumber("marginMm", e.target.value),
										onBlur: () => commitNumber("marginMm", 0, 40, 0),
										placeholder: "0"
									})
								}),
								settings.paper === "a4" && settings.background && settings.showLogo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "A4 letterhead content starts (mm)",
									hint: "Increase this if your uploaded letterhead header overlaps bill details.",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										inputMode: "numeric",
										value: numberDrafts.a4ContentTopMm,
										onChange: (e) => editNumber("a4ContentTopMm", e.target.value),
										onBlur: () => commitNumber("a4ContentTopMm", 40, 140, 68),
										placeholder: "68"
									})
								})
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup$1, {
							title: "3 · Paper & printer",
							hint: "Optional shortcut: pick a printer model to fill in paper size, darkness and spacing. Everything stays editable.",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: "",
								onValueChange: (id) => {
									const preset = PRINTER_PRESETS.find((p) => p.id === id);
									if (!preset) return;
									save({
										...settings,
										...preset.settings
									});
									toast.success(`Applied "${preset.label}" printer settings`);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "w-full max-w-xl",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose a printer to auto-fill the fields below…" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: PRINTER_PRESETS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: p.id,
									children: p.label
								}, p.id)) })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGrid, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Paper / printer type",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: settings.paper,
										onValueChange: (v) => set("paper", v),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											className: "w-full",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: PAPER_TYPES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: p.id,
											children: p.label
										}, p.id)) })]
									})
								}),
								settings.paper === "custom" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Custom roll width (mm)",
									hint: "Between 50 and 300 mm.",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										inputMode: "numeric",
										value: numberDrafts.customWidthMm,
										onChange: (e) => editNumber("customWidthMm", e.target.value),
										onBlur: () => commitNumber("customWidthMm", 50, 300, 72),
										placeholder: "e.g. 72"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Copies per print",
									hint: "1 to 5 copies.",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										inputMode: "numeric",
										value: numberDrafts.copies,
										onChange: (e) => editNumber("copies", e.target.value),
										onBlur: () => commitNumber("copies", 1, 5, 1, true)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Print darkness",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: settings.density,
										onValueChange: (v) => set("density", v),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											className: "w-full",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: DENSITY_OPTIONS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: d.id,
											children: d.label
										}, d.id)) })]
									})
								}),
								rollPaper && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Feed before cut (mm)",
									hint: "Blank paper fed after each bill.",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										inputMode: "numeric",
										value: numberDrafts.cutFeedMm,
										onChange: (e) => editNumber("cutFeedMm", e.target.value),
										onBlur: () => commitNumber("cutFeedMm", 0, 40, 0),
										placeholder: "0"
									})
								}),
								!isAndroid() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Print method",
									hint: "Pick exactly one — Print always uses just this, never both.",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroup, {
										type: "single",
										variant: "outline",
										value: settings.printMethod,
										onValueChange: (v) => v && set("printMethod", v),
										className: "w-full justify-stretch",
										children: PRINT_METHOD_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroupItem, {
											value: opt.id,
											className: "flex-1 text-xs",
											children: opt.label
										}, opt.id))
									})
								}),
								!isAndroid() && settings.printMethod === "named-printer" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Printer",
									hint: "Sends jobs straight to this printer — no dialog appears.",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											...settings.selectedPrinter ? { value: settings.selectedPrinter } : {},
											onValueChange: (v) => set("selectedPrinter", v),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
												className: "w-full",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose a printer…" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: (settings.selectedPrinter && !printerList.includes(settings.selectedPrinter) ? [settings.selectedPrinter, ...printerList] : printerList).map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: name,
												children: name
											}, name)) })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "outline",
											onClick: detectPrinters,
											disabled: detectingPrinters,
											children: detectingPrinters ? "Detecting…" : "Detect"
										})]
									})
								})
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsGroup$1, {
							title: "4 · Receipt content",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGrid, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Header line",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: settings.headerLine,
										onChange: (e) => set("headerLine", e.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Footer line",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: settings.footerLine,
										onChange: (e) => set("footerLine", e.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "Currency symbol",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: settings.currencySymbol,
										onChange: (e) => set("currencySymbol", e.target.value.slice(0, 4)),
										placeholder: "Rs"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "sm:col-span-2 xl:col-span-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSwitchRow, {
										label: "Print customer phone",
										checked: settings.showPhone,
										onCheckedChange: (v) => set("showPhone", v)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "UPI ID for Scan & Pay",
									hint: "Adds a UPI QR code to the premium A4/A5/80mm/58mm/50mm layouts. Leave blank to hide it.",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: settings.upiId,
										onChange: (e) => {
											const v = e.target.value.slice(0, 80);
											set("upiId", v);
											const handle = v.includes("@") ? v.split("@")[1]?.trim() : null;
											if (handle && !settings.upiPayeeName?.trim()) set("upiPayeeName", handle);
											if (handle && !settings.upiBankHandle?.trim()) set("upiBankHandle", handle);
										},
										placeholder: "yourshop@upi"
									})
								}),
								settings.upiId?.includes("@") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										"Bank handle:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: settings.upiId.split("@")[1]?.trim()
										}),
										" ",
										"- auto-filled as Payee name (edit it in the Payee name dialog to match your bank record exactly, else payers see the could-not-load-banking-name warning)."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex items-center justify-between gap-2 rounded-lg border p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-medium",
											children: "UPI ID (VPA)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-xs text-muted-foreground",
											children: settings.upiId?.trim() || "Not set"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "outline",
										size: "sm",
										onClick: () => setVpaOpen(true),
										children: "Change"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex items-center justify-between gap-2 rounded-lg border p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-medium",
											children: "Payee name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-xs text-muted-foreground",
											children: settings.upiPayeeName?.trim() || settings.shopName
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "outline",
										size: "sm",
										onClick: () => setPayeeOpen(true),
										children: "Change"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSwitchRow, {
									label: "Prefill amount in UPI QR / link",
									hint: "On: the payer's UPI app opens with the bill amount filled in. Off: the payer types the amount themselves (useful for advances and part payments).",
									checked: settings.upiPrefillAmount,
									onCheckedChange: (v) => set("upiPrefillAmount", v)
								}),
								settings.upiId && !/^[\w.-]{2,}@[a-zA-Z]{2,}/.test(settings.upiId) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-amber-600",
									children: "UPI ID should look like name@okhdfcbank - a bank handle after @ is required, otherwise payers get the name warning."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 rounded-lg border bg-muted/40 p-3 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-medium text-foreground",
											children: "Examples (Indian UPI)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: "UPI ID:"
											}),
											" ",
											"chennaisoccer@okhdfcbank, cssports@ybl, chennai.soccer@icici - the part after @ is your bank's handle; copy the VPA exactly from your bank app."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: "Payee name:"
										}), " CHENNAI SOCCER AND SPORTS SCHOOL - exactly as printed on your bank statement / UPI profile, not a short form or nickname."] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "When both match the bank's records, GPay / PhonePe show this name on scan - the \"could not load banking name\" warning disappears." })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
									label: "UPI apps shown",
									hint: "Which app chips print under the QR code. Defaults to GPay + PhonePe.",
									full: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-4",
										children: UPI_APPS.map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
												checked: settings.upiApps.includes(app.id),
												onCheckedChange: (checked) => {
													const next = checked ? [...settings.upiApps, app.id] : settings.upiApps.filter((id) => id !== app.id);
													if (next.length) set("upiApps", next);
												}
											}), app.name]
										}, app.id))
									})
								})
							] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsGroup$1, {
							title: "5 · Output options",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-2 lg:grid-cols-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSwitchRow, {
									label: "Auto-print after saving a bill",
									checked: settings.autoPrint,
									onCheckedChange: (v) => set("autoPrint", v)
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup$1, {
							title: "Test and reset",
							hint: "Previews use the settings above and the same builders as real Print, PDF and Share.",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									role: "radiogroup",
									"aria-label": "Document to preview",
									className: "flex flex-wrap gap-2",
									children: SAMPLE_DOCUMENT_OPTIONS.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										role: "radio",
										"aria-checked": sampleKind === o.id,
										variant: sampleKind === o.id ? "default" : "outline",
										className: "h-11 [@media(pointer:fine)]:sm:h-9",
										onClick: () => setSampleKind(o.id),
										children: o.label
									}, o.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsActions, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										onClick: () => !isAndroid() && settings.printMethod === "pdf" ? showLayoutPreview() : printReceipt(sample, settings),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "mr-1 h-4 w-4" }), " Test print"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										onClick: showLayoutPreview,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "mr-1 h-4 w-4" }), " Preview layout"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "ghost",
										onClick: () => {
											save(DEFAULT_PRINT_SETTINGS);
											toast.success("Reset to premium thermal 80 mm default");
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "mr-1 h-4 w-4" }), " Reset defaults"]
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-start gap-1.5 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "mt-0.5 h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tip: try the printer shortcut in Paper & printer first, then fine-tune darkness or spacing if receipts print too light or too cramped." })]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: vpaOpen,
				onOpenChange: setVpaOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "UPI ID (VPA)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "The name registered at your bank for this UPI ID. GPay / PhonePe show it on scan; if it differs from the bank record, payers see the could-not-load-banking-name warning." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3 py-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "bank-handle-input",
									children: "Bank handle (editable)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "bank-handle-input",
									value: settings.upiBankHandle,
									onChange: (e) => set("upiBankHandle", e.target.value.slice(0, 40)),
									placeholder: settings.upiId?.includes("@") ? settings.upiId.split("@")[1]?.trim() : "e.g. okhdfcbank"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "The part after @ in your UPI ID. Used for the could-not-load-banking-name check - set it to your bank's real handle if the VPA suffix differs."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "vpa-payee-name",
									children: "Payee name (as registered at bank)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "vpa-payee-name",
									value: settings.upiPayeeName,
									onChange: (e) => set("upiPayeeName", e.target.value.slice(0, 99)),
									placeholder: settings.shopName
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: () => setVpaOpen(false),
						children: "Done"
					}) })
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: payeeOpen,
				onOpenChange: setPayeeOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Payee name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "The name registered at your bank for this UPI ID. GPay / PhonePe show it on scan; if it differs from the bank record, payers see the could-not-load-banking-name warning." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3 py-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "payee-name-input",
								children: "Payee name (as registered at bank)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "payee-name-input",
								value: settings.upiPayeeName,
								onChange: (e) => set("upiPayeeName", e.target.value.slice(0, 99)),
								placeholder: settings.shopName
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: () => setPayeeOpen(false),
						children: "Done"
					}) })
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: previewUrl !== null,
				onOpenChange: (open) => {
					if (!open) setPreviewUrl(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "grid h-[85dvh] max-w-5xl grid-rows-[auto_minmax(0,1fr)] gap-3 p-4 sm:rounded-xl sm:p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
						className: "pr-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Receipt layout preview" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "This sample uses the paper, spacing, margins, and branding selected above." })]
					}), previewUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("object", {
						"aria-label": "Receipt layout PDF preview",
						className: "h-full min-h-0 w-full rounded-md border bg-muted",
						data: previewUrl,
						type: "application/pdf",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "p-4 text-sm text-muted-foreground",
							children: [
								"PDF preview is unavailable on this device.",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "underline",
									href: previewUrl,
									download: "print-test.pdf",
									children: "Download the sample receipt instead."
								})
							]
						})
					}) : null]
				})
			})
		]
	});
}
/**
* One Settings destination for everything about generated documents, in five
* groups: 1 business identity & artwork, 2 invoice layout, 3 paper & printer,
* 4 receipt content, 5 output options (plus test / preview of every document
* type). Both halves still read and write the same `usePrintSettings` store,
* so no stored value, migration or default changes. GST and invoice
* numbering stay in "Billing & tax".
*/
function BillsPrintingCard() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted-foreground",
			children: "Branding, paper and layout apply to sales bills, booking bills and snack receipts. Expenses and investments print as their own voucher and statement using the same header. GST and invoice numbering are in Billing & tax."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrintSettingsCard, { branding: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceBrandingCard, { embedded: true }) })]
	});
}
/** Friendly labels for the details disclosure only — `backupSummary()`'s
* toast text still uses raw table names, unchanged, so this doesn't affect
* anything but this dialog. Shared by `BackupCard` and `TelegramBackupCard`
* so their matching table-by-table breakdowns use the exact same wording
* instead of a second hand-maintained copy. */
var TABLE_LABELS = {
	customers: "Customers",
	bills: "Bills",
	expenses: "Expenses",
	history_entries: "History entries",
	turf_rates: "Turf rates",
	snack_items: "Snack items",
	snack_stock_history: "Snack stock history",
	turf_bookings: "Turf bookings",
	snack_sales: "Snack sales",
	snack_combos: "Snack combos",
	expense_budgets: "Expense budgets",
	recurring_expenses: "Recurring expenses",
	customer_tabs: "Customer tabs",
	tab_entries: "Tab entries",
	app_settings: "App settings",
	day_closes: "Day closes",
	day_close_history: "Day close amendments",
	payments: "Payments",
	investments: "Investments",
	teams: "Teams",
	team_players: "Team players",
	calendar_events: "Calendar events",
	calendar_event_exceptions: "Calendar event exceptions",
	counters: "Document counters"
};
/**
* The passphrase used to encrypt every backup archive before it leaves this
* device (see `backup-crypto.ts`) — the single-file `.db` export
* (`BackupCard`) as well as the Telegram/local full backup
* (`TelegramBackupCard`). Both cards render this component, since either one
* can be the first backup a person tries: `readBackupPassphrase`/
* `writeBackupPassphrase` (backup-passphrase.ts) are the single source of
* truth either way, so there's nothing to keep in sync between the two
* copies. `onSaved` lets a card that only shows this conditionally (see
* `BackupCard`) know to stop showing it once a passphrase exists.
*/
function BackupEncryptionSettings({ onSaved } = {}) {
	const [saved, setSaved] = (0, import_react.useState)("");
	const [value, setValue] = (0, import_react.useState)("");
	const [loaded, setLoaded] = (0, import_react.useState)(false);
	const [reveal, setReveal] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		(async () => {
			const current = await readBackupPassphrase();
			setSaved(current);
			setValue(current);
			setLoaded(true);
		})();
	}, []);
	const dirty = loaded && value !== saved;
	const save = async () => {
		setBusy(true);
		try {
			await writeBackupPassphrase(value);
			setSaved(value);
			toast.success(value ? "Backup passphrase saved on this device" : "Backup passphrase cleared");
			if (value) onSaved?.();
		} catch (e) {
			toast.error(errorMessage(e, "Could not save the backup passphrase on this device"));
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "frost",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
			className: "flex items-center gap-2 text-base",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-4 w-4" }), " Backup encryption"]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Every backup sent to Telegram (or saved locally) is encrypted with this passphrase before it leaves the device, so the ledger and receipt photos aren't readable by anyone who only has access to that chat or file. Use the same passphrase on every device that backs up or restores this ledger."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: reveal ? "text" : "password",
							value,
							onChange: (e) => setValue(e.target.value),
							placeholder: loaded && !saved ? "Set a backup passphrase" : "Backup passphrase",
							className: "pr-9"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setReveal((r) => !r),
							className: "absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground",
							"aria-label": reveal ? "Hide passphrase" : "Show passphrase",
							children: reveal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						disabled: !dirty || busy,
						onClick: () => void save(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-1 h-4 w-4" }), " Save"]
					})]
				}),
				loaded && !saved && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-destructive",
					children: "No passphrase set yet — backups can't be sent until one is saved here."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "If this is lost, backups already sent can't be decrypted. Write it down somewhere safe."
				})
			]
		})]
	});
}
/**
* Passphrase prompt shown BEFORE every Telegram / saved-file restore.
* The restore always decrypts with the passphrase typed here (never silently
* with the one stored on this device), so a backup made on another device or
* under an older passphrase opens as long as the user types the right one.
* A wrong passphrase keeps the dialog open with an inline error.
*
* Registered in Layout & arrangement as `surface.restore-passphrase`.
*/
function RestorePassphrasePrompt({ open, busy, error, onCancel, onSubmit }) {
	const [value, setValue] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!open) setValue("");
	}, [open]);
	const submit = () => {
		if (!value || busy) return;
		onSubmit(value);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (next) => {
			if (!next && !busy) {
				setValue("");
				onCancel();
			}
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-4 w-4" }), " Enter the backup passphrase"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Type the passphrase this backup was created with." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
			surfaceId: "surface.restore-passphrase",
			className: "space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "surface.restore-passphrase.explainer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "It is needed every time you restore, so a backup from another device or an older passphrase still opens."
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
					id: "surface.restore-passphrase.input",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "password",
						autoFocus: true,
						value,
						disabled: busy,
						onChange: (e) => setValue(e.target.value),
						placeholder: "Backup passphrase",
						"aria-invalid": Boolean(error),
						onKeyDown: (e) => {
							if (e.key === "Enter") submit();
						}
					}), error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "mt-1 text-sm text-destructive",
						children: error
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "surface.restore-passphrase.actions",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: onCancel,
						disabled: busy,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: !value || busy,
						onClick: submit,
						children: busy ? "Unlocking…" : "Unlock & restore"
					})] })
				})
			]
		})] })
	});
}
var progressLabel$1 = (phase, done, total) => {
	const base = {
		preparing: "Preparing backup",
		reading: "Reading backup data",
		compressing: "Compressing backup",
		encrypting: "Encrypting backup",
		uploading: "Uploading backup",
		downloading: "Downloading backup",
		verifying: "Verifying backup",
		writing: "Saving backup",
		"restoring-records": "Restoring records",
		"restoring-photos": "Restoring receipt photos",
		finalizing: "Finalizing backup"
	}[phase] ?? "Processing backup";
	return done != null && total != null ? `${base} (${done}/${total})` : base;
};
function BackupCard() {
	const qc = useQueryClient();
	const fileRef = (0, import_react.useRef)(null);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [merge, setMerge] = (0, import_react.useState)(true);
	const [pending, setPending] = (0, import_react.useState)(null);
	const [showDetails, setShowDetails] = (0, import_react.useState)(false);
	const [passphrasePrompt, setPassphrasePrompt] = (0, import_react.useState)(null);
	const { settings: appSettings, save: saveAppSettings } = useAppSettings();
	const [passphraseSet, setPassphraseSet] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		hasBackupPassphrase().then(setPassphraseSet);
	}, []);
	const run = async (label, fn) => {
		if (isOperationRunning()) {
			toast.error("Another backup is in progress");
			return;
		}
		setBusy(label);
		try {
			await fn();
			setOperationResult("success", `${label === "restore" ? "Restore" : "Backup"} completed`);
		} catch (e) {
			const cancelled = e instanceof DOMException && e.name === "AbortError";
			setOperationResult(cancelled ? "cancelled" : "error", cancelled ? "Restore cancelled" : errorMessage(e));
			toast.error(cancelled ? "Restore cancelled" : errorMessage(e));
		} finally {
			setBusy(null);
		}
	};
	/** Reads the file and computes what it would actually do, then always
	* surfaces the confirm dialog below — for merge as much as replace, since
	* "nothing to confirm" was itself misleading when a merge could still add
	* dozens of records the person hadn't seen listed anywhere.
	*
	* The first call for a picked file omits `passphraseOverride`, so
	* decoding tries this device's stored passphrase (the common case: same
	* device that made the backup). If that throws
	* `WrongPassphraseError`/`NoPassphraseSetError` — a file made under a
	* different passphrase, e.g. from another device or from before this
	* one's was last changed — this opens `RestorePassphrasePrompt` instead
	* of surfacing a dead-end toast; submitting it calls this again with the
	* typed passphrase as the override. Any other error (not a valid backup
	* at all, corrupted file) still surfaces the normal toast via `run`'s
	* catch, since no passphrase would fix that.
	*/
	const applyBackup = async (bytes, passphraseOverride) => {
		try {
			const text = await decodeBackupBytes(bytes, passphraseOverride);
			const backup = parseBackup(text);
			const mode = merge ? "merge" : "replace";
			const preview = await previewRestore(backup, mode);
			setPassphrasePrompt(null);
			setPending({
				backup,
				mode,
				preview
			});
		} catch (e) {
			if (e instanceof WrongPassphraseError || e instanceof NoPassphraseSetError) {
				if (passphraseOverride) {
					toast.error("That passphrase didn't open this file. Try again.");
					return;
				}
				setPassphrasePrompt({ bytes });
				return;
			}
			clearPendingPhotoZip();
			throw e;
		}
	};
	const applyBackupFromPath = async (path, passphraseOverride) => {
		try {
			const text = await decodeBackupFile(path, passphraseOverride);
			const backup = parseBackup(text);
			const mode = merge ? "merge" : "replace";
			const preview = await previewRestore(backup, mode);
			setPassphrasePrompt(null);
			setPending({
				backup,
				mode,
				preview
			});
		} catch (e) {
			if (e instanceof WrongPassphraseError || e instanceof NoPassphraseSetError) {
				setPassphrasePrompt({ path });
				return;
			}
			clearPendingPhotoZip();
			throw e;
		}
	};
	const confirmRestore = async () => {
		if (!pending) return;
		const { backup, mode, preview } = pending;
		setPending(null);
		setShowDetails(false);
		setBusy("restore");
		try {
			if (mode === "replace") {
				const safety = await buildBackup();
				if (!await downloadBackup(safety, `pre-restore-${Date.now()}.db`)) throw new Error("Pre-restore safety backup was cancelled; replace restore was aborted.");
			}
			const opId = crypto.randomUUID();
			const controller = new AbortController();
			beginProgress("local-restore", opId, "verifying", "Validating backup", true);
			setOperationProgress({
				opId,
				kind: "local-restore",
				phase: "verifying",
				label: "Validating backup",
				cancellable: true,
				cancel: () => controller.abort()
			});
			const count = await restoreBackup(backup, mode, {
				onProgress: (p) => setOperationProgress({
					opId,
					kind: "local-restore",
					phase: p.phase,
					label: p.label ?? p.phase,
					done: p.done,
					total: p.total,
					cancellable: p.cancellable ?? false,
					cancel: p.cancellable ? () => controller.abort() : void 0
				}),
				signal: controller.signal
			});
			setOperationResult("success", `Restored ${count} records`);
			await invalidateAllDataQueries(qc);
			if (reloadIfSettingsRestored()) toast.info("Restoring your settings — the app will refresh");
			const differing = preview.perTable.reduce((n, row) => n + (row.mode === "merge" ? row.differing : 0), 0);
			toast.success(`Restored ${count} records`, { description: `${backupSummary(backup)}${mode === "merge" ? ` · ${differing} existing record${differing === 1 ? "" : "s"} differed and were kept local` : ""}` });
		} catch (e) {
			const cancelled = e instanceof DOMException && e.name === "AbortError";
			setOperationResult(cancelled ? "cancelled" : "error", cancelled ? "Restore cancelled" : errorMessage(e));
			toast.error(cancelled ? "Restore cancelled" : errorMessage(e));
		} finally {
			setBusy(null);
		}
	};
	const submitUnlock = (passphrase) => {
		if (!passphrasePrompt) return;
		if (passphrasePrompt.path) run("import", () => applyBackupFromPath(passphrasePrompt.path, passphrase));
		else if (passphrasePrompt.bytes) run("import", () => applyBackup(passphrasePrompt.bytes, passphrase));
	};
	(0, import_react.useEffect)(() => {
		const retry = (event) => {
			if (event.detail?.kind === "local") run("backup", async () => {
				const opId = crypto.randomUUID();
				beginProgress("local-export", opId, "preparing", "Preparing local backup");
				const backup = await buildBackup((progress) => setOperationProgress({
					opId,
					kind: "local-export",
					phase: progress.phase,
					label: progressLabel$1(progress.phase, progress.done, progress.total),
					done: progress.done,
					total: progress.total,
					bytesDone: progress.bytesDone,
					bytesTotal: progress.bytesTotal,
					cancellable: false
				}));
				if (await downloadBackup(backup, void 0, (progress) => setOperationProgress({
					opId,
					kind: "local-export",
					phase: progress.phase,
					label: progressLabel$1(progress.phase, progress.done, progress.total),
					done: progress.done,
					total: progress.total,
					bytesDone: progress.bytesDone,
					bytesTotal: progress.bytesTotal,
					cancellable: false
				})) === null) throw new DOMException("The backup save was cancelled", "AbortError");
			});
		};
		window.addEventListener("truff-backup-retry", retry);
		return () => window.removeEventListener("truff-backup-retry", retry);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "settings.backup.progress",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OperationProgressBar, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "frost",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-base",
					children: "Single-file backup"
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"Exports every customer, bill, expense, booking and snack sale into one encrypted",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "mx-1 rounded bg-muted px-1",
									children: ".db"
								}),
								" file you can keep or move to another device."
							]
						}),
						passphraseSet === false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "frost-well space-y-2 rounded-xl p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-1.5 text-xs font-medium text-destructive",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-3.5 w-3.5" }), " Set a backup passphrase before exporting"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackupEncryptionSettings, { onSaved: () => setPassphraseSet(true) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									disabled: busy !== null,
									onClick: () => run("export", async () => {
										const opId = crypto.randomUUID();
										beginProgress("local-export", opId, "preparing", "Preparing local backup");
										const backup = await buildBackup((p) => setOperationProgress({
											opId,
											kind: "local-export",
											phase: p.phase,
											label: progressLabel$1(p.phase, p.done, p.total),
											done: p.done,
											total: p.total,
											bytesDone: p.bytesDone,
											bytesTotal: p.bytesTotal,
											cancellable: false
										}));
										const savedTo = await downloadBackup(backup, void 0, (p) => setOperationProgress({
											opId,
											kind: "local-export",
											phase: p.phase,
											label: progressLabel$1(p.phase, p.done, p.total),
											done: p.done,
											total: p.total,
											bytesDone: p.bytesDone,
											bytesTotal: p.bytesTotal,
											cancellable: false
										}));
										if (savedTo === null) throw new DOMException("The backup save was cancelled", "AbortError");
										if (backup.partial) toast.warning("Backup completed with missing receipts", {
											description: `${backup.warnings?.length ?? 0} receipt photo(s) were omitted. Repair them before relying on this backup as a complete archive.`,
											duration: 12e3
										});
										else toast.success(isDesktop() ? "Backup saved" : "Backup file downloaded", { description: `${backupSummary(backup)}${savedTo ? ` · ${savedTo}` : ""}` });
									}),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1 h-4 w-4" }), " Export .db file"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									disabled: busy !== null,
									onClick: () => {
										if (isDesktop()) {
											run("import", async () => {
												const path = await pickBackupFilePath();
												if (!path) return;
												await applyBackupFromPath(path);
											});
											return;
										}
										fileRef.current?.click();
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "mr-1 h-4 w-4" }), " Import .db file"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: fileRef,
									type: "file",
									accept: isAndroid() ? void 0 : ".db,.json",
									className: "hidden",
									onChange: (e) => {
										const file = e.target.files?.[0];
										e.target.value = "";
										if (!file) return;
										run("import", async () => applyBackup(new Uint8Array(await file.arrayBuffer())));
									}
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							htmlFor: "backup-merge-switch",
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								id: "backup-merge-switch",
								checked: merge,
								onCheckedChange: setMerge
							}), "Merge with existing data (off = replace everything)"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "frost-well flex flex-wrap items-center justify-between gap-2 rounded-xl p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "micro-label",
									children: "Automatic Telegram backup on app launch"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-muted-foreground",
									children: appSettings.lastBackupAt ? `Last backup: ${shortDate(appSettings.lastBackupAt)}` : "No successful backup recorded on this device."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "automatic-backup-switch",
									className: "flex items-center gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										id: "automatic-backup-switch",
										checked: appSettings.automaticBackup,
										onCheckedChange: (checked) => saveAppSettings({
											...appSettings,
											automaticBackup: checked
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Enable automatic Telegram backup on app launch" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex gap-2",
									children: [
										"off",
										"daily",
										"weekly"
									].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: appSettings.backupReminder === opt ? "default" : "outline",
										onClick: () => saveAppSettings({
											...appSettings,
											backupReminder: opt
										}),
										children: opt === "off" ? "Off" : opt === "daily" ? "Daily" : "Weekly"
									}, opt))
								})]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: pending != null,
				onOpenChange: (o) => {
					if (!o) {
						setPending(null);
						setShowDetails(false);
						clearPendingPhotoZip();
					}
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: pending?.mode === "merge" ? "Add these records to this device?" : "Replace all data with this backup?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 text-sm text-muted-foreground",
						children: [
							pending?.mode === "merge" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"This adds",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-medium text-foreground",
									children: [
										pending.preview.totalAdded,
										" new record",
										pending.preview.totalAdded === 1 ? "" : "s"
									]
								}),
								" ",
								"from the backup. The",
								" ",
								pending.preview.totalUnchangedOrRemoved,
								" record",
								pending.preview.totalUnchangedOrRemoved === 1 ? "" : "s",
								" ",
								"already on this device are left exactly as they are — nothing gets overwritten."
							] }) : pending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"This deletes",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-medium text-foreground",
									children: [
										pending.preview.totalUnchangedOrRemoved,
										" record",
										pending.preview.totalUnchangedOrRemoved === 1 ? "" : "s",
										" ",
										"currently on this device"
									]
								}),
								" ",
								"and replaces them with ",
								pending.preview.totalAdded,
								" from the backup. This can't be undone. Turn on \"Merge with existing data\" instead if you want to add these records without deleting anything."
							] }) : null,
							pending && pending.preview.photoCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Includes ",
								pending.preview.photoCount,
								" receipt photo",
								pending.preview.photoCount === 1 ? "" : "s",
								"."
							] }),
							pending && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "flex items-center gap-1 text-xs font-medium text-foreground underline-offset-2 hover:underline",
								onClick: () => setShowDetails((v) => !v),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-3.5 w-3.5 transition-transform ${showDetails ? "rotate-180" : ""}` }),
									showDetails ? "Hide" : "Show",
									" table-by-table breakdown"
								]
							}), showDetails && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 max-h-40 space-y-1 overflow-y-auto rounded-lg border p-2 text-xs",
								children: pending.preview.perTable.filter((row) => row.mode === "merge" ? row.added > 0 || row.alreadyPresent > 0 : row.willAdd > 0 || row.willRemove > 0).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: TABLE_LABELS[row.table] ?? row.table }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-right",
										children: row.mode === "merge" ? `+${row.added} new · ${row.alreadyPresent} already have` : `+${row.willAdd} · −${row.willRemove}`
									})]
								}, row.table))
							})] })
						]
					})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
					disabled: busy !== null,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: (e) => {
						e.preventDefault();
						confirmRestore();
					},
					disabled: busy !== null,
					children: pending?.mode === "merge" ? "Add records" : "Replace everything"
				})] })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RestorePassphrasePrompt, {
				open: passphrasePrompt !== null,
				busy: busy === "import",
				onCancel: () => setPassphrasePrompt(null),
				onSubmit: submitUnlock
			})
		]
	});
}
/**
* "Test connection" pop-up for the Telegram backup card. Runs the checks as
* soon as it opens and shows each step as it passes, stopping at the first
* failure.
*
* Registered in Layout & arrangement as `surface.connection-test`
* (see SURFACE_REGISTRY in `src/lib/layout-parts.ts`).
*/
function ConnectionTestDialog({ open, onOpenChange, cfg }) {
	const [steps, setSteps] = (0, import_react.useState)([]);
	const [running, setRunning] = (0, import_react.useState)(false);
	const [result, setResult] = (0, import_react.useState)(null);
	const runId = (0, import_react.useRef)(0);
	const cfgRef = (0, import_react.useRef)(cfg);
	cfgRef.current = cfg;
	const start = async () => {
		const id = ++runId.current;
		setSteps([]);
		setResult(null);
		setRunning(true);
		try {
			const r = await testTelegramConnection(cfgRef.current, (s) => {
				if (runId.current === id) setSteps((prev) => [...prev, s]);
			});
			if (runId.current === id) setResult(r);
		} catch (e) {
			if (runId.current === id) setResult({
				ok: false,
				steps: [],
				message: redact(e instanceof Error ? e.message : String(e))
			});
		} finally {
			if (runId.current === id) setRunning(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (open) start();
		else {
			runId.current++;
			setSteps([]);
			setResult(null);
			setRunning(false);
		}
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlugZap, { className: "h-4 w-4" }), " Test Telegram connection"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Checks everything backup and restore need." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
			surfaceId: "surface.connection-test",
			className: "space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "surface.connection-test.explainer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Sends one tiny test file to your chat, downloads it back, then deletes it. Stops at the first problem and says which step failed."
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "surface.connection-test.steps",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "space-y-1.5 text-sm",
						"aria-live": "polite",
						children: [steps.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2",
							children: [s.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mt-0.5 h-4 w-4 shrink-0 text-emerald-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mt-0.5 h-4 w-4 shrink-0 text-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [s.name, s.ok && s.detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground",
								children: [
									" ",
									"· ",
									s.detail
								]
							}) : null] })]
						}, s.name)), running && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-2 text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), " Checking…"]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "surface.connection-test.result",
					children: result ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: result.ok ? "status" : "alert",
						className: result.ok ? "text-sm text-emerald-600" : "text-sm text-destructive",
						children: result.message
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "surface.connection-test.actions",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: () => onOpenChange(false),
						children: "Close"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: running,
						onClick: () => void start(),
						children: "Run again"
					})] })
				})
			]
		})] })
	});
}
/**
* Android's WebView only honours `getUserMedia` when the app already holds the
* CAMERA runtime permission; the manifest entry by itself is not enough on
* API 23+. The android-save plugin owns that prompt (`request_camera_permission`).
*
* Resolves `true` everywhere else, and also when the plugin command is
* unavailable (older shell, desktop dev) so `getUserMedia` can still make the
* final call and report its own error.
*/
async function ensureCameraPermission() {
	if (!isAndroid()) return true;
	try {
		const { invoke } = await import("../_libs/tauri-apps__api.mjs").then((n) => n.r);
		return (await invoke("plugin:android-save|request_camera_permission"))?.granted !== false;
	} catch {
		return true;
	}
}
var logScanFailure = (summary, errorCode) => {
	try {
		beginOp("telegram-config", summary).finish("error", summary, { errorCode });
	} catch {}
};
/**
* Camera / image / paste QR scanner pop-up.
*
* Registered in Layout & arrangement as `surface.qr-scanner`
* (see SURFACE_REGISTRY in `src/lib/layout-parts.ts`). All three parts are
* locked: they can be moved but not hidden, because hiding any of them would
* remove a way to enter the details.
*/
function QrScannerDialog({ open, onOpenChange, onResult, title = "Scan QR code", hint = "Point the rear camera at a QR code." }) {
	const videoRef = (0, import_react.useRef)(null);
	const streamRef = (0, import_react.useRef)(null);
	const onResultRef = (0, import_react.useRef)(onResult);
	const onOpenChangeRef = (0, import_react.useRef)(onOpenChange);
	(0, import_react.useEffect)(() => {
		onResultRef.current = onResult;
		onOpenChangeRef.current = onOpenChange;
	}, [onResult, onOpenChange]);
	const fileRef = (0, import_react.useRef)(null);
	const run = (0, import_react.useRef)(0);
	const [error, setError] = (0, import_react.useState)(null);
	const [startingCamera, setStartingCamera] = (0, import_react.useState)(false);
	const [devices, setDevices] = (0, import_react.useState)([]);
	const [deviceId, setDeviceId] = (0, import_react.useState)("");
	const [attempt, setAttempt] = (0, import_react.useState)(0);
	const [torch, setTorch] = (0, import_react.useState)(false);
	const [torchAvailable, setTorchAvailable] = (0, import_react.useState)(false);
	const [manual, setManual] = (0, import_react.useState)(false);
	const [manualText, setManualText] = (0, import_react.useState)("");
	const stop = () => {
		run.current += 1;
		streamRef.current?.getTracks().forEach((track) => track.stop());
		streamRef.current = null;
		setTorchAvailable(false);
		if (videoRef.current) videoRef.current.srcObject = null;
	};
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const ticket = ++run.current;
		const current = () => ticket === run.current;
		setError(null);
		setManual(false);
		setStartingCamera(true);
		(async () => {
			try {
				if (!window.isSecureContext) throw new Error("insecure");
				if (!await ensureCameraPermission()) throw new DOMException("denied", "NotAllowedError");
				if (!current()) return;
				const jsQR = (await import("../_libs/jsqr.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()))).default;
				const candidates = [{
					video: deviceId ? { deviceId: { exact: deviceId } } : { facingMode: { ideal: "environment" } },
					audio: false
				}, {
					video: true,
					audio: false
				}];
				let stream = null;
				for (const [index, constraints] of candidates.entries()) try {
					stream = await navigator.mediaDevices.getUserMedia(constraints);
					break;
				} catch (e) {
					if (!(e instanceof DOMException && (e.name === "OverconstrainedError" || e.name === "NotFoundError")) || index === candidates.length - 1) throw e;
				}
				if (!stream) throw new DOMException("no stream", "NotFoundError");
				if (!current()) {
					stream.getTracks().forEach((track) => track.stop());
					return;
				}
				streamRef.current = stream;
				const capabilities = stream.getVideoTracks()[0]?.getCapabilities?.();
				setTorchAvailable(Boolean(capabilities?.torch));
				const cams = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === "videoinput");
				if (!current()) return;
				setDevices(cams);
				const video = videoRef.current;
				if (!video) {
					stop();
					return;
				}
				video.srcObject = stream;
				await video.play();
				if (!current()) return;
				const canvas = document.createElement("canvas");
				const ctx = canvas.getContext("2d", { willReadFrequently: true });
				let last = 0;
				const loop = (now) => {
					if (!current() || !ctx) return;
					if (now - last >= 150 && video.readyState >= 2 && video.videoWidth) {
						last = now;
						const scale = Math.min(1, 720 / video.videoWidth);
						canvas.width = Math.max(1, Math.floor(video.videoWidth * scale));
						canvas.height = Math.max(1, Math.floor(video.videoHeight * scale));
						ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
						const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
						const found = jsQR(image.data, image.width, image.height);
						if (found?.data) {
							stop();
							onResultRef.current(found.data);
							onOpenChangeRef.current(false);
							return;
						}
					}
					requestAnimationFrame(loop);
				};
				requestAnimationFrame(loop);
			} catch (e) {
				if (!current()) return;
				streamRef.current?.getTracks().forEach((track) => track.stop());
				streamRef.current = null;
				const name = e instanceof DOMException ? e.name : "";
				logScanFailure("Camera scanner could not start", name === "NotAllowedError" ? "camera-denied" : name === "NotFoundError" ? "camera-not-found" : name === "NotReadableError" ? "camera-busy" : name === "OverconstrainedError" ? "camera-constraints" : e instanceof Error && e.message === "insecure" ? "camera-insecure" : "unknown");
				setError(name === "NotAllowedError" ? "Camera permission was denied. On Android, allow Camera for this app in Settings > Apps > Truff Snacks > Permissions. On Windows, allow Camera in Settings > Privacy & security > Camera." : name === "NotFoundError" ? "No camera was found. Choose an image or enter the details manually." : name === "NotReadableError" ? "The camera is busy in another app. Close that app and try again, or choose an image." : name === "OverconstrainedError" ? "This camera can't start in the requested mode. Retry, or choose an image." : e instanceof Error && e.message === "insecure" ? "Camera access requires a secure app context. Choose an image or enter the details manually." : "Camera could not start. Choose an image, paste the details, or enter them manually.");
			} finally {
				if (current()) setStartingCamera(false);
			}
		})();
		return () => stop();
	}, [
		open,
		deviceId,
		attempt
	]);
	(0, import_react.useEffect)(() => {
		const track = streamRef.current?.getVideoTracks()[0];
		if (!track || !torchAvailable) return;
		track.applyConstraints({ advanced: [{ torch }] }).catch(() => setTorch(false));
	}, [torch, torchAvailable]);
	const chooseDevice = () => {
		if (devices.length < 2) return;
		const activeId = deviceId || streamRef.current?.getVideoTracks()[0]?.getSettings().deviceId || "";
		const index = devices.findIndex((d) => d.deviceId === activeId);
		const nextIndex = index >= 0 ? (index + 1) % devices.length : 1;
		setDeviceId(devices[nextIndex]?.deviceId ?? devices[0]?.deviceId ?? "");
	};
	const scanImage = async (e) => {
		const f = e.target.files?.[0];
		e.target.value = "";
		if (!f) return;
		let img = null;
		try {
			const jsQR = (await import("../_libs/jsqr.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()))).default;
			img = await createImageBitmap(f);
			const canvas = document.createElement("canvas");
			const scale = Math.min(1, 1200 / img.width);
			canvas.width = Math.max(1, Math.floor(img.width * scale));
			canvas.height = Math.max(1, Math.floor(img.height * scale));
			const ctx = canvas.getContext("2d", { willReadFrequently: true });
			if (!ctx) throw new Error("canvas");
			ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
			const d = ctx.getImageData(0, 0, canvas.width, canvas.height);
			const r = jsQR(d.data, d.width, d.height);
			if (!r) throw new Error("no-qr");
			onResultRef.current(r.data);
			stop();
			onOpenChangeRef.current(false);
		} catch {
			logScanFailure("No QR code found in chosen image", "no-qr");
			toast.error("No QR code was found in that image.");
		} finally {
			img?.close();
		}
	};
	const paste = async () => {
		try {
			const text = await navigator.clipboard.readText();
			if (!text.trim()) throw new Error();
			onResultRef.current(text);
			stop();
			onOpenChangeRef.current(false);
		} catch {
			logScanFailure("Clipboard was empty or unavailable", "clipboard-unavailable");
			toast.error("Clipboard is empty or unavailable.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (v) => {
			if (!v) stop();
			onOpenChange(v);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: hint })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
			surfaceId: "surface.qr-scanner",
			className: "space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "surface.qr-scanner.camera",
					children: error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border p-3 text-sm text-muted-foreground",
						children: error
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-xl bg-black",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								ref: videoRef,
								playsInline: true,
								muted: true,
								className: "aspect-square w-full object-cover"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-[18%] rounded-2xl border-2 border-white/80" }),
							startingCamera && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-0 flex items-center justify-center bg-black/45 text-sm font-medium text-white",
								children: "Camera starting…"
							})
						]
					})
				}),
				manual && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "surface.qr-scanner.manual",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 rounded-xl border p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-sm font-medium",
								htmlFor: "qr-manual-value",
								children: "Telegram details"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "qr-manual-value",
								value: manualText,
								onChange: (e) => setManualText(e.target.value),
								placeholder: "Paste a bot token, chat ID, or pairing text",
								autoCapitalize: "none",
								autoCorrect: "off"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								disabled: !manualText.trim(),
								onClick: () => {
									onResultRef.current(manualText.trim());
									setManual(false);
									setManualText("");
									onOpenChangeRef.current(false);
								},
								children: "Use entered details"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
					id: "surface.qr-scanner.tools",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								onClick: () => fileRef.current?.click(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "mr-1 h-4 w-4" }), "Choose image"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								onClick: paste,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clipboard, { className: "mr-1 h-4 w-4" }), "Paste"]
							}),
							devices.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								onClick: chooseDevice,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "mr-1 h-4 w-4" }), "Switch camera"]
							}),
							torchAvailable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: torch ? "default" : "outline",
								onClick: () => setTorch((v) => !v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "mr-1 h-4 w-4" }), "Torch"]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => {
									stop();
									setDeviceId("");
									setError(null);
									setAttempt((n) => n + 1);
								},
								children: "Retry camera"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								onClick: () => {
									stop();
									setManual(true);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "mr-1 h-4 w-4" }), "Enter manually"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileRef,
								type: "file",
								accept: "image/*",
								className: "hidden",
								onChange: scanImage
							})
						]
					})
				})
			]
		})] })
	});
}
var MAX_BOTS = 10;
/**
* The one backup surface: build the combined archive (rows + receipt photos)
* and send it to the person's own private Telegram chat, or save the exact
* same archive to the device when they'd rather not set anything up.
*/
var progressLabel = (phase, done, total) => {
	const base = {
		preparing: "Preparing backup",
		reading: "Reading backup data",
		compressing: "Compressing backup",
		encrypting: "Encrypting backup",
		uploading: "Uploading backup",
		downloading: "Downloading backup",
		verifying: "Verifying backup",
		writing: "Saving backup",
		"restoring-records": "Restoring records",
		"restoring-photos": "Restoring receipt photos",
		finalizing: "Finalizing backup"
	}[phase] ?? "Processing backup";
	return done != null && total != null ? `${base} (${done}/${total})` : base;
};
function originLabel(b) {
	const names = {
		device: "remembered on this device",
		pinned: "pinned in chat",
		updates: "seen in recent chat"
	};
	return b.origins.map((o) => names[o]).join(", ");
}
function TelegramBackupCard() {
	const qc = useQueryClient();
	const fileRef = (0, import_react.useRef)(null);
	const [cfg, setCfg] = (0, import_react.useState)(DEFAULT_TELEGRAM_CONFIG);
	const [loaded, setLoaded] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [progress, setProgress] = (0, import_react.useState)(null);
	const [merge, setMerge] = (0, import_react.useState)(false);
	const [pending, setPending] = (0, import_react.useState)(null);
	const [passphrasePrompt, setPassphrasePrompt] = (0, import_react.useState)(null);
	const [tgPrompt, setTgPrompt] = (0, import_react.useState)(null);
	const [promptError, setPromptError] = (0, import_react.useState)(null);
	const [showDetails, setShowDetails] = (0, import_react.useState)(false);
	const [qrOpen, setQrOpen] = (0, import_react.useState)(false);
	const [qrDataUrl, setQrDataUrl] = (0, import_react.useState)(null);
	const [scanOpen, setScanOpen] = (0, import_react.useState)(false);
	const [pendingScan, setPendingScan] = (0, import_react.useState)(null);
	const [helpOpen, setHelpOpen] = (0, import_react.useState)(false);
	const [testOpen, setTestOpen] = (0, import_react.useState)(false);
	const [messageLocator, setMessageLocator] = (0, import_react.useState)("");
	const [discovery, setDiscovery] = (0, import_react.useState)(null);
	const [recentLoading, setRecentLoading] = (0, import_react.useState)(false);
	const [recentError, setRecentError] = (0, import_react.useState)(null);
	const discoverAbort = (0, import_react.useRef)(null);
	/** Bounded (30 s) and cancellable; a failure never wipes the last list. */
	const loadRecent = async () => {
		if (discoverAbort.current) return;
		const controller = new AbortController();
		discoverAbort.current = controller;
		setRecentLoading(true);
		setRecentError(null);
		try {
			setDiscovery(await discoverTelegramBackups(cfg, { signal: controller.signal }));
		} catch (e) {
			if (e instanceof DOMException && e.name === "AbortError") setRecentError("Loading backups was cancelled. Tap Refresh to try again.");
			else setRecentError(`${redact(e instanceof Error ? e.message : String(e))} Tap Refresh to retry, paste a message link, or restore from a saved file.`);
		} finally {
			discoverAbort.current = null;
			setRecentLoading(false);
		}
	};
	const cancelLoadRecent = () => discoverAbort.current?.abort();
	(0, import_react.useEffect)(() => () => discoverAbort.current?.abort(), []);
	/** Moves a backup the restore just proved unusable out of the selectable list. */
	const markSelectionStale = (messageId, why) => {
		setDiscovery((d) => {
			if (!d) return d;
			const hit = d.backups.find((b) => b.manifestMessageId === messageId);
			if (!hit) return d;
			return {
				...d,
				backups: d.backups.filter((b) => b !== hit),
				stale: [...d.stale, {
					session: hit.session,
					manifestMessageId: hit.manifestMessageId,
					at: hit.at,
					origins: hit.origins,
					code: "message-gone",
					message: why
				}]
			};
		});
	};
	/** Restore one backup picked from the recent list (asks passphrase first). */
	const restoreRecent = (b) => {
		if (isOperationRunning() || busy !== null) {
			toast.error("Another backup is in progress");
			return;
		}
		setMessageLocator(String(b.manifestMessageId));
		setPromptError(null);
		setTgPrompt("message");
	};
	(0, import_react.useEffect)(() => {
		(async () => {
			const saved = await readTelegramConfig();
			setCfg({
				...saved,
				deviceLabel: saved.deviceLabel || defaultDeviceLabel()
			});
			setEditing(!isTelegramConfigured(saved));
			setLoaded(true);
		})();
	}, []);
	const configured = isTelegramConfigured(cfg);
	const run = async (label, fn) => {
		if (isOperationRunning()) {
			toast.error("Another backup is in progress");
			return;
		}
		setBusy(label);
		let succeeded = false;
		try {
			await fn();
			succeeded = true;
		} catch (e) {
			if (isPassphraseFailure(e) && label.startsWith("fetch")) {
				setOperationResult("error", "Backup passphrase needed");
				setTgPrompt(label === "fetch" ? "latest" : "message");
				setBusy(null);
				setProgress(null);
				return;
			}
			if (isPassphraseFailure(e) && label.startsWith("unlock")) {
				setPromptError("Wrong passphrase. Check it and try again.");
				setOperationResult("error", "That passphrase didn't open this backup");
				toast.error("That passphrase didn't open this backup. Try again.");
				setBusy(null);
				setProgress(null);
				return;
			}
			setOperationResult(e instanceof DOMException && e.name === "AbortError" ? "cancelled" : "error", e instanceof DOMException && e.name === "AbortError" ? "Backup cancelled" : errorMessage(e));
			if (!(e instanceof DOMException && e.name === "AbortError")) toast.error(redact(errorMessage(e)));
			if ((label.startsWith("fetch") || label.startsWith("unlock")) && (isStaleSelectionError(e) || /No complete (sharded )?backup found/i.test(errorMessage(e)))) {
				const id = Number(messageLocator.trim().match(/\d+$/)?.[0]);
				if (Number.isSafeInteger(id)) markSelectionStale(id, redact(errorMessage(e)));
				setMessageLocator("");
				setTgPrompt(null);
				setPromptError(null);
				loadRecent();
			}
		} finally {
			if (succeeded) setOperationResult("success", label === "backup" ? "Telegram backup completed" : label === "fetch" ? "Telegram restore completed" : label === "unlock-latest" ? "Telegram restore completed" : label === "fetch-message" || label === "unlock-message" ? "Selected Telegram restore completed" : label === "local-save" ? "Local backup saved" : label === "scan-save" ? "Telegram details saved" : "Operation completed");
			setBusy(null);
			setProgress(null);
		}
	};
	const saveCfg = (next) => {
		setCfg(next);
		writeTelegramConfig(next);
	};
	/** Reads the archive and computes what it would actually do — records and
	* receipt photos both — then always surfaces the confirm dialog below, for
	* merge as much as replace. A merge that silently added dozens of records
	* with nothing shown anywhere was itself the gap this closes: it matches
	* `BackupCard`'s single-file restore, which got the same treatment first.
	*
	* The first call for a fetched/picked archive omits `passphraseOverride`,
	* so `previewFullBackup` tries this device's stored passphrase. If that
	* throws `WrongPassphraseError`/`NoPassphraseSetError` — an archive from
	* another device, or from before this device's passphrase was last
	* changed — this opens `RestorePassphrasePrompt` instead of a dead-end
	* toast; submitting it calls this again with the typed passphrase, which
	* is then carried on `pending` so `confirmRestore` decrypts the same way.
	*/
	const applyRestore = async (bytes, from, passphraseOverride) => {
		if (!passphraseOverride) {
			setPromptError(null);
			setPassphrasePrompt({
				bytes,
				from
			});
			return;
		}
		try {
			const mode = merge ? "merge" : "replace";
			const preview = await previewFullBackup(bytes, mode, passphraseOverride);
			setPassphrasePrompt(null);
			setPromptError(null);
			setPending({
				bytes,
				from,
				mode,
				preview,
				passphraseOverride
			});
		} catch (e) {
			if (e instanceof WrongPassphraseError || e instanceof NoPassphraseSetError) {
				setPromptError("Wrong passphrase. Check it and try again.");
				toast.error("That passphrase didn't open this file. Try again.");
				return;
			}
			throw e;
		}
	};
	const submitUnlock = (passphrase) => {
		setPromptError(null);
		if (tgPrompt === "latest") {
			restoreLatest(passphrase);
			return;
		}
		if (tgPrompt === "message") {
			restoreByMessage(passphrase);
			return;
		}
		if (!passphrasePrompt) return;
		const { bytes, from } = passphrasePrompt;
		run("unlock", () => applyRestore(bytes, from, passphrase));
	};
	const confirmRestore = async () => {
		const job = pending;
		setPending(null);
		setShowDetails(false);
		if (!job) return;
		await run("restore", async () => {
			const result = await restoreFullBackup(job.bytes, job.mode, job.passphraseOverride);
			await invalidateAllDataQueries(qc);
			if (reloadIfSettingsRestored()) toast.info("Restoring your settings — the app will refresh");
			toast.success(`Restored from ${job.from}`, { description: restoreSummary(result) });
		});
	};
	const backupNow = () => run("backup", async () => {
		const opId = crypto.randomUUID();
		const controller = new AbortController();
		beginProgress("telegram-upload", opId, "preparing", "Preparing Telegram backup", true);
		setOperationProgress({
			opId,
			kind: "telegram-upload",
			phase: "preparing",
			label: "Preparing Telegram backup",
			cancellable: true,
			cancel: () => controller.abort()
		});
		setProgress("Packing everything into one file…");
		const result = await uploadShardedFullBackup(cfg, cfg.deviceLabel || defaultDeviceLabel(), (p) => {
			const retryLabel = p.retry ? ` · Telegram asked us to wait ${Math.ceil(p.retry.retryAfterMs / 1e3)} s, retrying (attempt ${p.retry.attempt} of ${p.retry.max})` : "";
			const phase = p.phase ?? "uploading";
			const label = phase === "encrypting" ? `Encrypting backup${p.total ? ` · shard ${p.shard} of ${p.total}` : ""}` : `Uploading part ${p.shard} of ${p.total}`;
			setProgress(label + retryLabel);
			setOperationProgress({
				opId,
				kind: "telegram-upload",
				phase,
				label,
				retry: p.retry ? {
					attempt: p.retry.attempt,
					max: p.retry.max,
					until: Date.now() + p.retry.retryAfterMs
				} : void 0,
				done: phase === "uploading" ? p.shard : void 0,
				total: phase === "uploading" ? p.total : void 0,
				bytesDone: p.bytesDone,
				bytesTotal: p.bytesTotal,
				cancellable: true,
				cancel: () => controller.abort()
			});
		}, { signal: controller.signal });
		const locator = String(result.messageIds.at(-1) ?? "");
		`${result.shardCount}`, result.shardCount, `${locator}`;
		try {
			await navigator.clipboard?.writeText(locator);
		} catch {}
		toast.success("Backup sent to your Telegram chat", {
			description: `${result.shardCount} encrypted shard${result.shardCount === 1 ? "" : "s"} sent`,
			duration: 1e4
		});
	});
	/** After a restore that needed a typed passphrase: close the prompt and, if
	* this install had no passphrase saved (fresh reinstall), keep the one that
	* just worked so the next backup from this device uses the same key. */
	const finishTelegramUnlock = async (passphrase) => {
		setTgPrompt(null);
		setPromptError(null);
		if (!passphrase) return;
		try {
			if (!await readBackupPassphrase()) await writeBackupPassphrase(passphrase);
		} catch {}
	};
	/** Telegram restores always start by asking for the backup passphrase. */
	const askPassphraseFor = (which) => {
		if (isOperationRunning() || busy !== null) {
			toast.error("Another backup is in progress");
			return;
		}
		if (which === "message" && !messageLocator.trim()) {
			toast.error("Enter a Telegram backup message ID or copied Telegram message link first.");
			return;
		}
		setPromptError(null);
		setTgPrompt(which);
	};
	const restoreLatest = (passphrase) => run(passphrase ? "unlock-latest" : "fetch", async () => {
		const opId = crypto.randomUUID();
		const controller = new AbortController();
		beginProgress("telegram-restore", opId, "preparing", "Finding latest Telegram backup", true, () => controller.abort());
		setProgress("Looking for the latest sharded backup…");
		const { top, shards } = await fetchLatestShardedFullBackup(cfg, {
			signal: controller.signal,
			passphrase,
			onProgress: (p) => {
				if (p.retry) setOperationRetry(p.retry);
			}
		});
		setProgress("Restoring backup…");
		const result = await restoreFullBackupSharded(shards, merge ? "merge" : "replace", top, {
			signal: controller.signal,
			onProgress: (p) => {
				if (p.retry) {
					setOperationRetry(p.retry);
					return;
				}
				const cancellable = p.phase === "downloading" || p.phase === "verifying";
				setOperationProgress({
					opId,
					kind: "telegram-restore",
					phase: p.phase,
					label: p.label ?? progressLabel(p.phase, p.done, p.total),
					done: p.done,
					total: p.total,
					cancellable,
					cancel: cancellable ? () => controller.abort() : void 0
				});
			}
		});
		await finishTelegramUnlock(passphrase);
		await invalidateAllDataQueries(qc);
		if (reloadIfSettingsRestored()) toast.info("Restoring your settings — the app will refresh");
		toast.success("Restored from Telegram", { description: restoreSummary(result) });
	});
	const restoreByMessage = (passphrase) => run(passphrase ? "unlock-message" : "fetch-message", async () => {
		const opId = crypto.randomUUID();
		const controller = new AbortController();
		beginProgress("telegram-restore", opId, "preparing", "Opening selected Telegram backup", true, () => controller.abort());
		if (!messageLocator.trim()) throw new Error("Enter a Telegram backup message ID or copied Telegram message link first.");
		setProgress("Opening the selected Telegram backup…");
		const { top, shards } = await fetchShardedFullBackupByMessage(cfg, messageLocator, {
			signal: controller.signal,
			passphrase,
			onProgress: (p) => {
				if (p.retry) setOperationRetry(p.retry);
			}
		});
		setProgress("Restoring selected backup…");
		const result = await restoreFullBackupSharded(shards, merge ? "merge" : "replace", top, {
			signal: controller.signal,
			onProgress: (p) => {
				if (p.retry) {
					setOperationRetry(p.retry);
					return;
				}
				const cancellable = p.phase === "downloading" || p.phase === "verifying";
				setOperationProgress({
					opId,
					kind: "telegram-restore",
					phase: p.phase,
					label: p.label ?? progressLabel(p.phase, p.done, p.total),
					done: p.done,
					total: p.total,
					cancellable,
					cancel: cancellable ? () => controller.abort() : void 0
				});
			}
		});
		await finishTelegramUnlock(passphrase);
		await invalidateAllDataQueries(qc);
		if (reloadIfSettingsRestored()) toast.info("Restoring your settings — the app will refresh");
		toast.success("Restored selected Telegram backup", { description: restoreSummary(result) });
	});
	const saveLocalCopy = () => run("local-save", async () => {
		const opId = crypto.randomUUID();
		beginProgress("local-export", opId, "preparing", "Preparing local full backup");
		await assertLocalFullCopyWithinMemoryBudget();
		setProgress("Packing everything into one file…");
		const { bytes: plainBytes, missingFiles } = await buildFullBackup(cfg.deviceLabel || defaultDeviceLabel(), (p) => setOperationProgress({
			opId,
			kind: "local-export",
			phase: p.phase,
			label: progressLabel(p.phase, p.done, p.total),
			done: p.done,
			total: p.total,
			bytesDone: p.bytesDone,
			bytesTotal: p.bytesTotal,
			cancellable: false
		}));
		if (missingFiles.length > 0) throw new Error(`Backup aborted: ${missingFiles.length} receipt photo(s) are missing or corrupt on this device.`);
		setProgress("Encrypting the backup…");
		const bytes = await encryptFullBackupBytes(plainBytes);
		if (await saveFullBackupLocally(bytes, fullBackupFileName(), (p) => setOperationProgress({
			opId,
			kind: "local-export",
			phase: p.phase,
			label: progressLabel(p.phase, p.done, p.total),
			done: p.done,
			total: p.total,
			bytesDone: p.bytesDone,
			bytesTotal: p.bytesTotal,
			cancellable: false
		})) === null) throw new DOMException("The backup save was cancelled", "AbortError");
		toast.success(isDesktop() ? "Backup saved" : "Backup file downloaded", { description: "Records and receipt photos are both inside this one file." });
	});
	(0, import_react.useEffect)(() => {
		const retry = (event) => {
			if (event.detail?.kind === "telegram") backupNow();
		};
		window.addEventListener("truff-backup-retry", retry);
		return () => window.removeEventListener("truff-backup-retry", retry);
	}, [cfg]);
	const showQr = () => run("qr", async () => {
		const QRCode = (await import("../_libs/qrcode.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()))).default;
		setQrDataUrl(await QRCode.toDataURL(encodePairingPayload(cfg), {
			width: 320,
			margin: 1
		}));
		setQrOpen(true);
	});
	const onScanned = (text) => {
		const op = beginOp("telegram-config", "Processing Telegram QR scan");
		try {
			const payload = parseTelegramScan(text);
			setPendingScan({
				...payload.botToken ? { botToken: payload.botToken } : {},
				...payload.chatId ? { chatId: payload.chatId } : {},
				...payload.extraBotTokens ? { extraBotTokens: payload.extraBotTokens } : {}
			});
			setScanOpen(false);
			op.finish("success", "Telegram QR details recognized");
		} catch (e) {
			op.finish("error", "Telegram QR scan was not recognized", { errorCode: "unknown" });
			toast.error(redact(errorMessage(e)));
		}
	};
	const confirmScan = () => {
		if (!pendingScan) return;
		run("scan-save", async () => {
			const next = {
				...cfg,
				...pendingScan,
				extraBotTokens: pendingScan.extraBotTokens ?? cfg.extraBotTokens
			};
			if (!next.chatId?.trim()) {
				setCfg(next);
				setPendingScan(null);
				setEditing(true);
				toast.success("Bot details loaded. Add or detect the chat ID, then save.");
				return;
			}
			const result = await validateTelegramConfig(next);
			await writeTelegramConfig(next);
			setCfg(next);
			setPendingScan(null);
			setEditing(false);
			toast.success(result.username ? `Telegram bot @${result.username} verified and saved` : "Telegram details verified and saved");
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackupEncryptionSettings, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "frost",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
					className: "flex items-center gap-2 text-base",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), " Telegram backup"]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"One backup with everything in it — every customer, bill, expense, booking, snack sale",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-foreground",
									children: "and"
								}),
								" every receipt photo — sent to a private Telegram chat only you can see. Restoring brings all of it back in one go."
							]
						}),
						!loaded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Checking this device…"
						}) : editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsGroup$1, {
								title: "Connect Telegram",
								hint: "Create a bot with @BotFather, add it to a private channel or group as an admin, then enter the details below.",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGrid, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsField, {
										label: "Bot token",
										full: true,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "password",
											value: cfg.botToken,
											onChange: (e) => saveCfg({
												...cfg,
												botToken: e.target.value.trim()
											}),
											placeholder: "123456:ABC-DEF..."
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "outline",
											size: "icon",
											"aria-label": "Scan bot token",
											onClick: () => setScanOpen(true),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-4 w-4" })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsField, {
										label: "Chat ID",
										hint: "Usually starts with -100.",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: cfg.chatId,
												onChange: (e) => saveCfg({
													...cfg,
													chatId: e.target.value.trim()
												}),
												placeholder: "-1001234567890"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "outline",
												size: "icon",
												"aria-label": "Scan chat ID",
												onClick: () => setScanOpen(true),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-4 w-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "outline",
												size: "sm",
												disabled: !cfg.botToken || busy !== null,
												onClick: () => run("detect-chat", async () => {
													const chatId = await detectTelegramChatId(cfg);
													if (!chatId) {
														toast.error("No recent chat found. Message the bot first, then try again.");
														return;
													}
													saveCfg({
														...cfg,
														chatId
													});
													toast.success(`Chat ID detected: …${chatId.slice(-4)}`);
												}),
												children: "Detect"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
										label: "Name for this device",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: cfg.deviceLabel,
											onChange: (e) => saveCfg({
												...cfg,
												deviceLabel: e.target.value
											}),
											placeholder: defaultDeviceLabel()
										})
									})
								] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsGroup$1, {
								title: "Large backups",
								hint: `Optional — spread large backups across up to ${MAX_BOTS} bots.`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [
										cfg.extraBotTokens.map((token, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsField, {
											label: `Extra bot ${i + 2}`,
											reserveHint: false,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-[minmax(0,1fr)_auto] gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														type: "password",
														value: token,
														onChange: (e) => {
															const next = [...cfg.extraBotTokens];
															next[i] = e.target.value.trim();
															saveCfg({
																...cfg,
																extraBotTokens: next
															});
														},
														placeholder: "234567:GHI-JKL..."
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														type: "button",
														variant: "outline",
														size: "icon",
														"aria-label": `Scan bot ${i + 2} token`,
														onClick: () => setScanOpen(true),
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-4 w-4" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														type: "button",
														variant: "ghost",
														size: "icon",
														"aria-label": `Remove bot ${i + 2}`,
														onClick: () => saveCfg({
															...cfg,
															extraBotTokens: cfg.extraBotTokens.filter((_, j) => j !== i)
														}),
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
													})
												]
											})
										}, i)),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsActions, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											variant: "outline",
											size: "sm",
											disabled: cfg.extraBotTokens.length >= 9,
											onClick: () => saveCfg({
												...cfg,
												extraBotTokens: [...cfg.extraBotTokens, ""]
											}),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1 h-4 w-4" }), " Add another bot"]
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground",
											children: [
												cfg.extraBotTokens.length + 1,
												" of ",
												MAX_BOTS,
												" bots in use",
												cfg.extraBotTokens.length >= 9 ? " — that's the maximum." : ""
											]
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup$1, {
								title: "Save and pair",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsActions, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										disabled: !isTelegramConfigured(cfg) || busy !== null,
										onClick: () => run("save", async () => {
											await validateTelegramConfig(cfg);
											await writeTelegramConfig(cfg);
											setEditing(false);
											toast.success(isDesktop() && !isAndroid() ? "Saved — the bot token is kept in Windows Credential Manager" : "Saved on this device");
										}),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-1 h-4 w-4" }), " Save details"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										disabled: busy !== null,
										onClick: () => setScanOpen(true),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanLine, { className: "mr-1 h-4 w-4" }), " Scan setup QR"]
									}),
									configured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										onClick: () => setEditing(false),
										children: "Cancel"
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "The bot token never leaves this device. Keep the chat private — anyone in it can read your backups."
								})]
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "frost-well flex items-start justify-between gap-3 rounded-xl p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate font-medium",
										children: ["Chat ", cfg.chatId]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate text-xs text-muted-foreground",
										children: [
											"This device: ",
											cfg.deviceLabel || defaultDeviceLabel(),
											cfg.extraBotTokens.length > 0 ? ` · ${cfg.extraBotTokens.length + 1} bots` : ""
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => setEditing(true),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "mr-1 h-3.5 w-3.5" }), " Edit"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsActions, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									disabled: busy !== null,
									onClick: () => setTestOpen(true),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlugZap, { className: "mr-1 h-4 w-4" }), " Test connection"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									disabled: busy !== null,
									onClick: backupNow,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "mr-1 h-4 w-4" }), " Backup now"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									disabled: busy !== null,
									onClick: () => askPassphraseFor("latest"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudDownload, { className: "mr-1 h-4 w-4" }), " Restore latest"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid min-w-[280px] grid-cols-[minmax(0,1fr)_auto] gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: messageLocator,
										onChange: (e) => setMessageLocator(e.target.value),
										placeholder: "Message ID (or use Last 5 backups)",
										"aria-label": "Telegram backup message ID or link",
										disabled: busy !== null
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										disabled: busy !== null || !messageLocator.trim(),
										onClick: () => askPassphraseFor("message"),
										children: "Restore selected"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									disabled: busy !== null || recentLoading,
									onClick: () => void loadRecent(),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "mr-1 h-4 w-4" }), recentLoading ? "Loading backups…" : discovery || recentError ? "Refresh list" : "Last 5 backups"]
								}),
								recentLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									onClick: cancelLoadRecent,
									children: "Cancel"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									disabled: busy !== null || recentLoading,
									onClick: () => {
										if (!window.confirm("Cleared your Telegram chat? This forgets the saved backup message numbers on this device. Your next backup starts fresh.")) return;
										forgetAllTelegramPointers();
										setDiscovery(null);
										setRecentError(null);
										setMessageLocator("");
										toast.success("Telegram backup links reset. Tap 'Backup now' to make a new backup.");
									},
									children: "Reset Telegram backup links"
								}),
								recentError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									role: "alert",
									className: "w-full text-sm text-destructive",
									children: recentError
								}),
								discovery !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-full space-y-2",
									"aria-label": "Last 5 Telegram backups",
									children: [
										discovery.backups.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "No restorable backup was confirmed in this Telegram chat."
										}) : discovery.backups.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: busy !== null,
											onClick: () => restoreRecent(b),
											className: "flex w-full items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2 text-left text-sm hover:bg-accent disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block font-medium text-foreground",
													children: new Date(b.at).toLocaleString()
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "block text-xs text-muted-foreground",
													children: [
														"Message #",
														b.manifestMessageId,
														" · ",
														originLabel(b),
														b.status === "unverified" ? " · not checked" : ""
													]
												}),
												b.warning && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-xs text-amber-600",
													children: b.warning
												})
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center text-primary",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudDownload, { className: "mr-1 h-4 w-4" }), " Restore"]
											})]
										}, b.session)),
										discovery.stale.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											role: "status",
											className: "rounded-lg border border-dashed border-border px-3 py-2 text-xs text-muted-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "block font-medium",
												children: [new Date(x.at).toLocaleString(), " — can't be restored"]
											}), x.message]
										}, `${x.session}#${x.manifestMessageId}`)),
										discovery.notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: n
										}, n))
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									disabled: busy !== null,
									onClick: showQr,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "mr-1 h-4 w-4" }), " Show setup QR"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									disabled: busy !== null,
									onClick: () => setScanOpen(true),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanLine, { className: "mr-1 h-4 w-4" }), " Scan setup QR"]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSwitchRow, {
								label: "Merge with what's already here",
								hint: "When off, restoring replaces everything on this device.",
								checked: merge,
								onCheckedChange: setMerge
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
							id: "settings.telegram.progress",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OperationProgressBar, {})
						}),
						progress && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: progress
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "frost-well space-y-2 rounded-xl p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										"No Telegram? You can",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "underline underline-offset-2",
											disabled: busy !== null,
											onClick: saveLocalCopy,
											children: "save a local copy instead"
										}),
										" ",
										"— the very same file, kept on this device."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									disabled: busy !== null,
									onClick: () => {
										if (isDesktop() && !isAndroid()) {
											run("local-open", async () => {
												const bytes = await pickFullBackupFile();
												if (bytes === null) return;
												await applyRestore(bytes, "this device");
											});
											return;
										}
										fileRef.current?.click();
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDriveDownload, { className: "mr-1 h-3.5 w-3.5" }), " Restore from a saved file"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: fileRef,
									type: "file",
									accept: ".zip,application/zip",
									className: "hidden",
									onChange: (e) => {
										const file = e.target.files?.[0];
										e.target.value = "";
										if (!file) return;
										run("local-open", async () => applyRestore(new Uint8Array(await file.arrayBuffer()), "this device"));
									}
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Collapsible, {
							open: helpOpen,
							onOpenChange: setHelpOpen,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapsibleTrigger, {
								className: "text-xs underline underline-offset-2 text-muted-foreground",
								children: "How do I set this up?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CollapsibleContent, {
								className: "pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
									className: "space-y-1 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "1. In Telegram, message @BotFather and send /newbot to get a bot token." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "2. Make a private channel or group and add your bot to it as an admin that can post." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "3. Send any message there, then paste that chat ID here (it usually starts with -100)." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "4. Tap \"Backup now\" — records and receipt photos go over as one file." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "5. On a second device, tap \"Scan setup QR\" and point it at the first device's \"Show setup QR\", then tap \"Restore latest\"." })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "pt-1 text-xs text-muted-foreground",
									children: "Keep the chat private — anyone in it can read your backups. The bot token stays on this device."
								})]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: pending != null,
				onOpenChange: (o) => {
					if (!o) {
						setPending(null);
						setShowDetails(false);
					}
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: pending?.mode === "merge" ? "Add these records to this device?" : "Replace everything with this backup?" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
					surfaceId: "surface.restore-confirm",
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
							id: "surface.restore-confirm.summary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-muted-foreground",
									children: pending?.mode === "merge" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"This adds",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-medium text-foreground",
											children: [
												pending.preview.tables.totalAdded,
												" new record",
												pending.preview.tables.totalAdded === 1 ? "" : "s"
											]
										}),
										" ",
										"from ",
										pending.from,
										". The",
										" ",
										pending.preview.tables.totalUnchangedOrRemoved,
										" record",
										pending.preview.tables.totalUnchangedOrRemoved === 1 ? "" : "s",
										" ",
										"already on this device are left exactly as they are — nothing gets overwritten."
									] }) : pending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"This deletes",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-medium text-foreground",
											children: [
												pending.preview.tables.totalUnchangedOrRemoved,
												" record",
												pending.preview.tables.totalUnchangedOrRemoved === 1 ? "" : "s",
												" ",
												"currently on this device"
											]
										}),
										" ",
										"and replaces them with ",
										pending.preview.tables.totalAdded,
										" ",
										"from ",
										pending.from,
										". It can't be undone — turn on \"Merge with what's already here\" first if you'd rather add to it."
									] }) : null
								})
							})
						}),
						pending && pending.preview.filesToAdd > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
							id: "surface.restore-confirm.photos",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									"Includes ",
									pending.preview.filesToAdd,
									" receipt photo",
									pending.preview.filesToAdd === 1 ? "" : "s",
									pending.preview.filesSkippedExisting > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										" ",
										"(",
										pending.preview.filesSkippedExisting,
										" already saved here, left alone)"
									] }) : null,
									"."
								]
							})
						}),
						pending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
							id: "surface.restore-confirm.breakdown",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "flex items-center gap-1 text-xs font-medium text-foreground underline-offset-2 hover:underline",
									onClick: () => setShowDetails((v) => !v),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-3.5 w-3.5 transition-transform ${showDetails ? "rotate-180" : ""}` }),
										showDetails ? "Hide" : "Show",
										" table-by-table breakdown"
									]
								}), showDetails && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2 max-h-40 space-y-1 overflow-y-auto rounded-lg border p-2 text-xs",
									children: pending.preview.tables.perTable.filter((row) => row.mode === "merge" ? row.added > 0 || row.alreadyPresent > 0 : row.willAdd > 0 || row.willRemove > 0).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: TABLE_LABELS[row.table] ?? row.table }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-right",
											children: row.mode === "merge" ? `+${row.added} new · ${row.alreadyPresent} already have` : `+${row.willAdd} · −${row.willRemove}`
										})]
									}, row.table))
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
							id: "surface.restore-confirm.actions",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
								disabled: busy !== null,
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
								onClick: (e) => {
									e.preventDefault();
									confirmRestore();
								},
								disabled: busy !== null,
								children: pending?.mode === "merge" ? "Add records" : "Replace everything"
							})] })
						})
					]
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: qrOpen,
				onOpenChange: setQrOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Scan this on the other device" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
					surfaceId: "surface.telegram-qr",
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.telegram-qr.code",
						children: qrDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: qrDataUrl,
							alt: "Telegram backup setup code",
							className: "mx-auto max-w-full h-auto w-56 rounded-lg"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.telegram-qr.instructions",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
							className: "text-xs",
							children: "Open Settings → Telegram backup there and tap \"Scan setup QR\". Only show this to devices you own — it carries the bot token."
						})
					})]
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectionTestDialog, {
				open: testOpen,
				onOpenChange: setTestOpen,
				cfg
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrScannerDialog, {
				open: scanOpen,
				onOpenChange: setScanOpen,
				onResult: onScanned,
				title: "Scan Telegram details",
				hint: "Scan the app setup QR, a Telegram bot-token QR, or a QR containing the chat ID."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: pendingScan !== null,
				onOpenChange: (v) => {
					if (!v) setPendingScan(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Use scanned Telegram details?" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
					surfaceId: "surface.scan-confirm",
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.scan-confirm.details",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
							"Only the fields present in the scan will be filled. Review them before saving. Token:",
							" ",
							pendingScan?.botToken ? `${pendingScan.botToken.slice(0, 6)}…:${pendingScan.botToken.slice(-3)}` : "unchanged",
							". Chat ID:",
							" ",
							pendingScan?.chatId ? `…${pendingScan.chatId.slice(-4)}` : "unchanged",
							"."
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.scan-confirm.actions",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
							onClick: confirmScan,
							children: "Use details"
						})] })
					})]
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RestorePassphrasePrompt, {
				open: passphrasePrompt !== null || tgPrompt !== null,
				busy: busy === "unlock" || (busy?.startsWith("unlock-") ?? false),
				error: promptError,
				onCancel: () => {
					setPassphrasePrompt(null);
					setTgPrompt(null);
					setPromptError(null);
				},
				onSubmit: submitUnlock
			})
		]
	});
}
/** Wrong/missing passphrase, including errors wrapped by shard restore. */
function isPassphraseFailure(e) {
	if (e instanceof WrongPassphraseError || e instanceof NoPassphraseSetError) return true;
	const msg = e instanceof Error ? e.message : String(e ?? "");
	return /passphrase|decrypt|OperationError|authentication tag/i.test(msg);
}
var relativeTime = (iso) => {
	const ms = Date.now() - Date.parse(iso);
	if (!Number.isFinite(ms)) return "unknown time";
	const sec = Math.max(0, Math.round(ms / 1e3));
	if (sec < 60) return `${sec}s ago`;
	const min = Math.round(sec / 60);
	if (min < 60) return `${min}m ago`;
	const hr = Math.round(min / 60);
	if (hr < 24) return `${hr}h ago`;
	return `${Math.round(hr / 24)}d ago`;
};
var successful = (e) => Boolean(e && e.status === "success");
function BackupStatusCard() {
	const { settings } = useAppSettings();
	const logs = (0, import_react.useSyncExternalStore)(subscribe, readLog, readLog);
	const [open, setOpen] = (0, import_react.useState)(false);
	const latestSuccess = (kind) => logs.find((e) => (kind === "local" ? e.kind === "local-export" : e.kind === "telegram-upload" || e.kind === "auto-backup") && successful(e));
	const local = latestSuccess("local");
	const tg = latestSuccess("telegram");
	const due = backupReminderDue(settings);
	const latestAttempt = logs.filter((e) => e.kind === "local-export" || e.kind === "telegram-upload" || e.kind === "auto-backup")[0];
	const failed = latestAttempt?.status === "error";
	const warning = latestAttempt?.status === "warning";
	const healthy = latestAttempt?.status === "success";
	const noBackup = !latestAttempt;
	const retryKind = latestAttempt?.kind === "telegram-upload" || latestAttempt?.kind === "auto-backup" ? "telegram" : latestAttempt?.kind === "local-export" ? "local" : null;
	const reminderMs = settings.backupReminder === "daily" ? 864e5 : settings.backupReminder === "weekly" ? 6048e5 : null;
	const nextDue = settings.automaticBackup && settings.lastBackupAt && reminderMs ? new Date(Date.parse(settings.lastBackupAt) + reminderMs) : null;
	const detailLabel = (e) => e ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: relativeTime(e.finishedAt ?? e.startedAt) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "sr-only",
			children: [" ", new Date(e.finishedAt ?? e.startedAt).toLocaleString()]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [" · ", new Date(e.finishedAt ?? e.startedAt).toLocaleString()] }),
		e.device ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [" · ", e.device] }) : null,
		e.detail?.bytes != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
			" · ",
			(e.detail.bytes / 1048576).toFixed(1),
			" MB"
		] }) : null
	] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "No successful backup yet" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "frost",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
			className: "flex items-center justify-between text-base",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "h-4 w-4" }), "Backup status"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
				variant: failed ? "destructive" : "outline",
				className: failed ? "gap-1" : warning || due ? "gap-1 border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-400" : healthy ? "gap-1 border-green-600/50 bg-green-600/10 text-green-700 dark:text-green-400" : "gap-1",
				children: [failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, {
					className: "h-3 w-3",
					"aria-hidden": true
				}) : warning || due ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "h-3 w-3",
					"aria-hidden": true
				}) : healthy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
					className: "h-3 w-3",
					"aria-hidden": true
				}) : null, failed ? "Needs attention" : warning ? "Backup incomplete" : due ? "Backup due" : healthy ? "Healthy" : noBackup ? "No backup yet" : "Needs attention"]
			})]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-2 sm:grid-cols-2",
					children: [{
						label: "Local file",
						entry: local
					}, {
						label: "Telegram",
						entry: tg
					}].map(({ label, entry }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 flex flex-wrap items-center gap-1.5 text-sm font-medium",
							children: [entry ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4" }), detailLabel(entry)]
						})]
					}, label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 text-xs text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: settings.automaticBackup ? "Automatic backup on" : "Automatic backup off" }),
						settings.automaticBackup && nextDue && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["· Next due: ", nextDue.toLocaleString()] }),
						latestAttempt?.status === "running" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: "· Backup running"
						}),
						settings.lastBackupAt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["· Last overall: ", new Date(settings.lastBackupAt).toLocaleString()] }),
						(failed || warning) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-destructive",
							children: ["· ", latestAttempt.summary]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1" }),
						(failed || warning) && retryKind && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => window.dispatchEvent(new CustomEvent("truff-backup-retry", { detail: { kind: retryKind } })),
							children: "Retry"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => setOpen(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "mr-1 h-3.5 w-3.5" }), "View log"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackupLogSheet, {
					open,
					onOpenChange: setOpen
				})
			]
		})]
	});
}
function MonthlyReportCard() {
	const { settings, save } = useAppSettings();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "space-y-3",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "frost",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "frost-soft lift rounded-xl p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					htmlFor: "monthly-report-reminder",
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm",
						children: ["Remind me to share last month's statement", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "micro-label mt-1 block font-normal text-muted-foreground",
							children: "Shows a banner on the dashboard once a new month starts, with the previous month's branded PDF ready to share on WhatsApp — there's no server here to send it automatically, so this is a one-tap prompt instead of a silent auto-send."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						id: "monthly-report-reminder",
						checked: settings.monthlyReportEnabled,
						onCheckedChange: (checked) => save({
							...settings,
							monthlyReportEnabled: checked
						})
					})]
				})
			})
		})
	});
}
/**
* R5: bulk import of existing receipt photos.
*
* - Concurrency-bounded (default 3) worker pool - never Promise.all over
*   all photos (rule 2).
* - Resumable after a rate limit or app kill: progress persists in
*   localStorage under `bulk-import-cursor` and completed items are
*   skipped on the next run.
* - Deduped by SHA-256 against both the incoming batch and every hash
*   already recorded in `receipt_hashes`.
* - Non-images are skipped and reported, never imported.
*/
var CURSOR_KEY = "bulk-import-cursor";
var memCursor = null;
var readRaw = () => {
	if (typeof localStorage !== "undefined") try {
		return localStorage.getItem(CURSOR_KEY);
	} catch {}
	return memCursor;
};
var writeRaw = (v) => {
	memCursor = v;
	if (typeof localStorage !== "undefined") try {
		localStorage.setItem(CURSOR_KEY, v);
	} catch {}
};
function readBulkImportCursor() {
	try {
		return JSON.parse(readRaw() ?? "[]");
	} catch {
		return [];
	}
}
function clearBulkImportCursor() {
	memCursor = null;
	if (typeof localStorage !== "undefined") try {
		localStorage.removeItem(CURSOR_KEY);
	} catch {}
}
async function bulkImportPhotos(files, opts = {}) {
	const { expenseDate, concurrency = 3, signal, onProgress, onWarning } = opts;
	const cursor = readBulkImportCursor();
	const byKey = new Map(cursor.map((c) => [`${c.name}:${c.size}:${c.lastModified ?? 0}`, c]));
	const knownHashes = new Set((await db.receipt_hashes.toArray()).map((h) => h.sha256));
	const progress = {
		done: 0,
		total: files.length,
		imported: 0,
		duplicates: 0,
		skipped: []
	};
	let idx = 0;
	let hashGate = Promise.resolve();
	const claimHash = (sha256) => new Promise((resolve) => {
		hashGate = hashGate.then(() => {
			const dup = knownHashes.has(sha256);
			if (!dup) knownHashes.add(sha256);
			resolve(dup);
		});
	});
	const worker = async () => {
		for (;;) {
			if (signal?.aborted) return;
			const i = idx++;
			if (i >= files.length) return;
			const file = files[i];
			const key = `${file.name}:${file.size}:${file.lastModified}`;
			if (byKey.get(key)) {
				progress.done++;
				onProgress?.(progress);
				continue;
			}
			if (!await isLikelyImageFile(file)) {
				progress.skipped.push(file.name);
				byKey.set(key, {
					name: file.name,
					size: file.size,
					lastModified: file.lastModified,
					status: "skipped"
				});
			} else {
				const prepared = typeof FileReader === "undefined" || typeof Image === "undefined" ? file : await compressReceiptImage(file);
				const bytes = new Uint8Array(await prepared.arrayBuffer());
				const sha256 = await sha256Hex(bytes);
				if (await claimHash(sha256)) {
					progress.duplicates++;
					byKey.set(key, {
						name: file.name,
						size: file.size,
						lastModified: file.lastModified,
						status: "duplicate"
					});
				} else try {
					await uploadReceipt(prepared, expenseDate, onWarning, true);
					progress.imported++;
					byKey.set(key, {
						name: file.name,
						size: file.size,
						lastModified: file.lastModified,
						status: "done"
					});
				} catch (e) {
					knownHashes.delete(sha256);
					progress.skipped.push(`${file.name} (failed: ${errorMessage(e)})`);
				}
			}
			progress.done++;
			writeRaw(JSON.stringify([...byKey.values()]));
			onProgress?.(progress);
			await new Promise((r) => setTimeout(r, 0));
		}
	};
	await Promise.all(Array.from({ length: Math.min(concurrency, files.length) }, worker));
	return progress;
}
/**
* Dev/maintenance helper: wipes transactional data from the local database.
* (The old 1,00,000-record load-test generator has been removed — it wrote
* synthetic rows straight into live data.)
*/
async function clearTestData() {
	await db.turf_bookings.clear();
	await db.snack_sales.clear();
	await db.expenses.clear();
	await db.investments.clear();
	await db.teams.clear();
	await db.team_players.clear();
	await db.calendar_events.clear();
	await db.calendar_event_exceptions.clear();
	await db.payments.clear();
	await db.counters.put({
		key: "invoice",
		value: 0,
		updated_at: nowIso()
	});
	await resyncCounters();
}
/**
* Settings "danger zone" reset: wipes every local table — customers, bills,
* bookings, sales, expenses, tabs, rates/menu, branding/print settings,
* saved receipts, everything — and reseeds the invoice/booking counters back
* to zero. Irreversible; the confirming UI should warn the person to take a
* backup first.
*/
async function clearAllData() {
	const receiptPaths = isDesktop() ? await db.receipts.toCollection().primaryKeys() : [];
	await db.transaction("rw", [
		...DATA_TABLES.map((t) => table(t)),
		db.receipts,
		db.receipt_hashes,
		db.counters
	], async () => {
		for (const t of [...DATA_TABLES].reverse()) await table(t).clear();
		await db.receipts.clear();
		await db.receipt_hashes.clear();
		await db.counters.clear();
	});
	for (const path of receiptPaths) await removeAppDocument(path);
	clearBulkImportCursor();
	await Promise.all([writeBackupPassphrase(""), writeTelegramConfig(DEFAULT_TELEGRAM_CONFIG)]);
	if (typeof window !== "undefined") try {
		for (let i = window.localStorage.length - 1; i >= 0; i -= 1) {
			const key = window.localStorage.key(i);
			if (key?.startsWith("ks:")) window.localStorage.removeItem(key);
		}
		for (let i = window.sessionStorage.length - 1; i >= 0; i -= 1) {
			const key = window.sessionStorage.key(i);
			if (key?.startsWith("ks:")) window.sessionStorage.removeItem(key);
		}
	} catch {}
	if (typeof caches !== "undefined") await Promise.all((await caches.keys()).map((key) => caches.delete(key)));
	await resyncCounters();
}
/**
* Hand-built, deterministic dataset spanning three real months (July,
* August & September 2026) — the SAME data scripts/verify-math.ts audits
* the calculators against. September is the multi-court golden block
* (MC-1…MC-8, see EXPECTED_SEP below). It exercises every rule in
* docs/calculation-rules.md at once:
* merged bookings, cancelled bookings, paid/partial/unpaid bills, the
* UTC-slice month-boundary trap (bill VER-INV-0002 is 31 Jul 20:00 UTC =
* 1 Aug 01:30 IST and must bucket into August), and customer identity
* matching by phone vs. name. Every row is tagged with a "VER-"
* document-number prefix (and customer ids prefixed "ver-cust-") so
* `clearVerificationData()` can remove exactly these rows without touching
* real data.
*
* Seeding also turns on GST 18% + a 5% service charge, because the
* hand-computed expectations in verify-math.ts are computed under that tax
* setup. GST being ON applies to more than the bills here: none of this
* dataset's turf bookings/snack sales carry a frozen tax_amount (that's only
* set by ops.ts's freezeTax() at real creation time), so biz.ts's
* grossWithTax() taxes them live too, same as a legacy pre-snapshot bill
* would (calculation-rules.md §4).
*
* Expected headline figures (from scripts/verify-math.ts):
*   July    — revenue 4920, collected 3045, expenses 400, profit 3600,
*             dues 1875, tax 920
*   August  — revenue 7935, collected 4400, expenses 400, profit 6050,
*             dues 3535, tax 1485
*   Combined revenue 12855, collected 7445, dues 5410, tax 2405.
*
* Per-customer (lifetime over ALL seeded rows, tax-inclusive — same GST
* setup as above; includes the September multi-court block):
*   Ravi  — turf dues 6764, bill dues 1960, total owed 8724
*           (turf: TB-1 1076 + TB-5 1230 + MC-1 2952 + MC-7 1230 + MC-8 276)
*   Priya — turf dues 4064, bill dues 2337, total owed 6401
*           (turf: TB-2 184 + TB-6 345 + MC-2 3535; bills: INV-3 615 +
*           MC-BILL-6 1722 — MC-6's merged money sits on the bill)
*   (8724 + 6401 = 15125 = 1875 July + 3535 Aug + 9715 Sep period dues.)
*
* NOTE on "fully paid" bookings: TB-2 and TB-6 have advance_paid equal to the
* PRE-tax total_amount. Real bookings store the tax-inclusive gross in
* advance_paid, but these rows carry no frozen tax_amount, so the live GST
* fallback applies and ₹184 (TB-2) and ₹345 (TB-6) of tax is still owed.
* That is intentional — it exercises the live-tax fallback — and is already
* baked into the dues figures above.
*/
var VER_PREFIX = "VER-";
async function seedVerificationData() {
	const s = readAppSettings();
	writeAppSettings({
		...s,
		gstEnabled: true,
		gstRate: 18,
		customTaxes: [{
			id: "svc",
			label: "Service Charge",
			rate: 5,
			enabled: true
		}]
	});
	const customers = [{
		id: "ver-cust-ravi",
		name: "Ravi",
		phone: "9876543210",
		created_at: "2026-07-01T05:30:00.000Z"
	}, {
		id: "ver-cust-priya",
		name: "Priya",
		phone: "9000000001",
		created_at: "2026-07-01T05:31:00.000Z"
	}];
	const bill1Id = "ver-bill-0001";
	const billMc6Id = "ver-bill-mc-0006";
	const bills = [
		{
			id: bill1Id,
			invoice_no: `${VER_PREFIX}INV-0001`,
			customer_name: "Ravi",
			customer_phone: "9876543210",
			items: [{
				item: "Turf + snacks",
				rate: 1e3,
				qty: 1,
				total: 1e3,
				unit: "hr"
			}],
			subtotal: 1e3,
			discount: 0,
			total: 1e3,
			amount_paid: 0,
			status: "paid",
			payment_mode: "Cash",
			receipt_path: "Receipts/2026-07-05/ver-bill-0001.png",
			bill_date: "2026-07-05T06:30:00.000Z",
			created_at: "2026-07-05T06:30:00.000Z"
		},
		{
			id: "ver-bill-0002",
			invoice_no: `${VER_PREFIX}INV-0002`,
			customer_name: "Ravi",
			customer_phone: "9876543210",
			items: [{
				item: "Turf + snacks",
				rate: 2e3,
				qty: 1,
				total: 2e3,
				unit: "hr"
			}],
			subtotal: 2e3,
			discount: 0,
			total: 2e3,
			amount_paid: 500,
			status: "partial",
			payment_mode: "UPI",
			bill_date: "2026-07-31T20:00:00.000Z",
			created_at: "2026-07-31T20:00:00.000Z"
		},
		{
			id: "ver-bill-0003",
			invoice_no: `${VER_PREFIX}INV-0003`,
			customer_name: "Priya",
			customer_phone: "9000000001",
			items: [{
				item: "Turf + snacks",
				rate: 500,
				qty: 1,
				total: 500,
				unit: "hr"
			}],
			subtotal: 500,
			discount: 0,
			total: 500,
			amount_paid: 0,
			status: "unpaid",
			payment_mode: null,
			bill_date: "2026-07-10T05:00:00.000Z",
			created_at: "2026-07-10T05:00:00.000Z"
		},
		{
			id: "ver-bill-0004",
			invoice_no: `${VER_PREFIX}INV-0004`,
			customer_name: "Priya",
			customer_phone: "9000000001",
			items: [{
				item: "Turf + snacks",
				rate: 1500,
				qty: 1,
				total: 1500,
				unit: "hr"
			}],
			subtotal: 1500,
			discount: 0,
			total: 1500,
			amount_paid: 0,
			status: "paid",
			payment_mode: "Cash",
			bill_date: "2026-08-12T05:00:00.000Z",
			created_at: "2026-08-12T05:00:00.000Z"
		},
		{
			id: billMc6Id,
			invoice_no: `${VER_PREFIX}MC-BILL-6`,
			customer_name: "Priya",
			customer_phone: "9000000001",
			items: [{
				item: "Turf · Weekdays (VER-MC-6) · 2 courts",
				rate: 700,
				qty: 2,
				total: 1400,
				unit: "hr"
			}],
			subtotal: 1400,
			discount: 0,
			total: 1400,
			amount_paid: 0,
			status: "unpaid",
			payment_mode: null,
			bill_date: "2026-09-22T05:00:00.000Z",
			created_at: "2026-09-22T05:00:00.000Z"
		}
	];
	const bookings = [
		{
			id: "ver-book-0001",
			booking_no: `${VER_PREFIX}INV-0001`,
			booking_date: "2026-07-04",
			customer_name: "Ravi",
			phone: "9876543210",
			slot_name: "Weekdays",
			hours: 1,
			rate_per_hour: 1200,
			total_amount: 1200,
			advance_paid: 400,
			payment_mode: "Cash",
			status: "Confirmed",
			discount: 0,
			notes: "verification-seed",
			start_time: "06:00 AM",
			end_time: "07:00 AM",
			courts: 1,
			snacks: [],
			snacks_total: 0,
			turf_amount: 1200,
			created_at: "2026-07-04T06:00:00.000Z",
			merged_into_bill_id: null
		},
		{
			id: "ver-book-0002",
			booking_no: `${VER_PREFIX}INV-0002`,
			booking_date: "2026-07-18",
			customer_name: "Priya",
			phone: "9000000001",
			slot_name: "Weekends",
			hours: 1,
			rate_per_hour: 800,
			total_amount: 800,
			advance_paid: 800,
			payment_mode: "Cash",
			status: "Completed",
			discount: 0,
			notes: "verification-seed",
			start_time: "09:00 AM",
			end_time: "10:00 AM",
			courts: 1,
			snacks: [],
			snacks_total: 0,
			turf_amount: 800,
			created_at: "2026-07-18T09:00:00.000Z",
			merged_into_bill_id: null
		},
		{
			id: "ver-book-0003",
			booking_no: `${VER_PREFIX}INV-0003`,
			booking_date: "2026-07-20",
			customer_name: "Priya",
			phone: "9000000001",
			slot_name: "Weekdays",
			hours: 1,
			rate_per_hour: 600,
			total_amount: 600,
			advance_paid: 0,
			payment_mode: "Pending",
			status: "Cancelled",
			discount: 0,
			notes: "verification-seed",
			start_time: "05:00 PM",
			end_time: "06:00 PM",
			courts: 1,
			snacks: [],
			snacks_total: 0,
			turf_amount: 600,
			created_at: "2026-07-20T17:00:00.000Z",
			merged_into_bill_id: null
		},
		{
			id: "ver-book-0004",
			booking_no: `${VER_PREFIX}INV-0004`,
			booking_date: "2026-07-25",
			customer_name: "Ravi",
			phone: "9876543210",
			slot_name: "Weekdays",
			hours: 1,
			rate_per_hour: 900,
			total_amount: 900,
			advance_paid: 300,
			payment_mode: "Cash",
			status: "Confirmed",
			discount: 0,
			notes: "verification-seed",
			start_time: "07:00 PM",
			end_time: "08:00 PM",
			courts: 1,
			snacks: [],
			snacks_total: 0,
			turf_amount: 900,
			created_at: "2026-07-25T19:00:00.000Z",
			merged_into_bill_id: bill1Id
		},
		{
			id: "ver-book-0005",
			booking_no: `${VER_PREFIX}INV-0005`,
			booking_date: "2026-08-03",
			customer_name: "Ravi",
			phone: "9876543210",
			slot_name: "Weekends",
			hours: 1,
			rate_per_hour: 1e3,
			total_amount: 1e3,
			advance_paid: 0,
			payment_mode: "Cash",
			status: "Confirmed",
			discount: 0,
			notes: "verification-seed",
			start_time: "08:00 AM",
			end_time: "09:00 AM",
			courts: 1,
			snacks: [],
			snacks_total: 0,
			turf_amount: 1e3,
			created_at: "2026-08-03T08:00:00.000Z",
			merged_into_bill_id: null
		},
		{
			id: "ver-book-0006",
			booking_no: `${VER_PREFIX}INV-0006`,
			booking_date: "2026-08-22",
			customer_name: "Priya",
			phone: "9000000001",
			slot_name: "Weekends",
			hours: 1,
			rate_per_hour: 1500,
			total_amount: 1500,
			advance_paid: 1500,
			payment_mode: "UPI",
			status: "Completed",
			discount: 0,
			notes: "verification-seed",
			start_time: "02:00 PM",
			end_time: "03:00 PM",
			courts: 1,
			snacks: [],
			snacks_total: 0,
			turf_amount: 1500,
			created_at: "2026-08-22T14:00:00.000Z",
			merged_into_bill_id: null
		},
		{
			id: "ver-book-mc-0001",
			booking_no: `${VER_PREFIX}MC-1`,
			booking_date: "2026-09-03",
			customer_name: "Ravi",
			phone: "9876543210",
			slot_name: "Weekdays",
			hours: 1,
			rate_per_hour: 1200,
			total_amount: 2400,
			advance_paid: 0,
			payment_mode: "Pending",
			status: "Confirmed",
			discount: 0,
			notes: "verification-seed MC",
			start_time: "06:00 PM",
			end_time: "07:00 PM",
			courts: 2,
			court_ids: ["c1", "c2"],
			snacks: [],
			snacks_total: 0,
			turf_amount: 2400,
			created_at: "2026-09-03T12:30:00.000Z",
			merged_into_bill_id: null
		},
		{
			id: "ver-book-mc-0002",
			booking_no: `${VER_PREFIX}MC-2`,
			booking_date: "2026-09-07",
			customer_name: "Priya",
			phone: "9000000001",
			slot_name: "Weekdays",
			hours: 2,
			rate_per_hour: 800,
			total_amount: 4500,
			advance_paid: 2e3,
			payment_mode: "Cash",
			status: "Confirmed",
			discount: 300,
			notes: "verification-seed MC",
			start_time: "04:00 PM",
			end_time: "06:00 PM",
			courts: 3,
			court_ids: [
				"c1",
				"c2",
				"c3"
			],
			snacks: [],
			snacks_total: 0,
			turf_amount: 4800,
			created_at: "2026-09-07T10:30:00.000Z",
			merged_into_bill_id: null
		},
		{
			id: "ver-book-mc-0003",
			booking_no: `${VER_PREFIX}MC-3`,
			booking_date: "2026-09-11",
			customer_name: "Ravi",
			phone: "9876543210",
			slot_name: "Weekdays",
			hours: 1,
			rate_per_hour: 333,
			total_amount: 999,
			advance_paid: 1229,
			payment_mode: "UPI",
			status: "Completed",
			discount: 0,
			notes: "verification-seed MC",
			start_time: "07:00 PM",
			end_time: "08:00 PM",
			courts: 3,
			court_ids: [
				"c1",
				"c2",
				"c3"
			],
			snacks: [],
			snacks_total: 0,
			turf_amount: 999,
			created_at: "2026-09-11T13:30:00.000Z",
			merged_into_bill_id: null
		},
		{
			id: "ver-book-mc-0004",
			booking_no: `${VER_PREFIX}MC-4`,
			booking_date: "2026-09-15",
			customer_name: "Priya",
			phone: "9000000001",
			slot_name: "Weekdays",
			hours: 1,
			rate_per_hour: 1e3,
			total_amount: 2e3,
			advance_paid: 1e3,
			payment_mode: "Cash",
			status: "Cancelled",
			discount: 0,
			notes: "verification-seed MC",
			start_time: "05:00 PM",
			end_time: "06:00 PM",
			courts: 2,
			court_ids: ["c1", "c2"],
			snacks: [],
			snacks_total: 0,
			turf_amount: 2e3,
			created_at: "2026-09-15T11:30:00.000Z",
			merged_into_bill_id: null,
			is_refundable: false
		},
		{
			id: "ver-book-mc-0005",
			booking_no: `${VER_PREFIX}MC-5`,
			booking_date: "2026-09-18",
			customer_name: "Ravi",
			phone: "9876543210",
			slot_name: "Weekdays",
			hours: 1,
			rate_per_hour: 1e3,
			total_amount: 2e3,
			advance_paid: 1e3,
			payment_mode: "UPI",
			status: "Cancelled",
			discount: 0,
			notes: "verification-seed MC",
			start_time: "05:00 PM",
			end_time: "06:00 PM",
			courts: 2,
			court_ids: ["c1", "c2"],
			snacks: [],
			snacks_total: 0,
			turf_amount: 2e3,
			created_at: "2026-09-18T11:30:00.000Z",
			merged_into_bill_id: null,
			is_refundable: true
		},
		{
			id: "ver-book-mc-0006",
			booking_no: `${VER_PREFIX}MC-6`,
			booking_date: "2026-09-22",
			customer_name: "Priya",
			phone: "9000000001",
			slot_name: "Weekdays",
			hours: 1,
			rate_per_hour: 700,
			total_amount: 1400,
			advance_paid: 0,
			payment_mode: "Pending",
			status: "Confirmed",
			discount: 0,
			notes: "verification-seed MC",
			start_time: "06:00 PM",
			end_time: "07:00 PM",
			courts: 2,
			court_ids: ["c1", "c2"],
			snacks: [],
			snacks_total: 0,
			turf_amount: 1400,
			created_at: "2026-09-22T12:30:00.000Z",
			merged_into_bill_id: billMc6Id
		},
		{
			id: "ver-book-mc-0007",
			booking_no: `${VER_PREFIX}MC-7`,
			booking_date: "2026-09-24",
			customer_name: "Ravi",
			phone: "9876543210",
			slot_name: "Weekdays",
			hours: 1,
			rate_per_hour: 500,
			total_amount: 1e3,
			advance_paid: 0,
			payment_mode: "Pending",
			status: "Confirmed",
			discount: 0,
			notes: "verification-seed MC",
			start_time: "06:00 PM",
			end_time: "07:00 PM",
			courts: 2,
			court_ids: ["c1", "c2"],
			snacks: [],
			snacks_total: 0,
			turf_amount: 0,
			created_at: "2026-09-24T12:30:00.000Z",
			merged_into_bill_id: null
		},
		{
			id: "ver-book-mc-0008",
			booking_no: `${VER_PREFIX}MC-8`,
			booking_date: "2026-09-26",
			customer_name: "Ravi",
			phone: "9876543210",
			slot_name: "Weekdays",
			hours: 2,
			rate_per_hour: 600,
			total_amount: 1200,
			advance_paid: 1200,
			payment_mode: "UPI",
			status: "Completed",
			discount: 0,
			notes: "verification-seed MC",
			start_time: "11:00 PM",
			end_time: "01:00 AM",
			courts: 2,
			court_ids: ["c1", "c2"],
			snacks: [],
			snacks_total: 0,
			turf_amount: 1200,
			created_at: "2026-09-26T12:30:00.000Z",
			merged_into_bill_id: null
		}
	];
	const sales = [
		{
			id: "ver-sale-0001",
			bill_no: `${VER_PREFIX}SB-0001`,
			sale_date: "2026-07-06",
			customer_name: "Ravi",
			items: [{
				item_name: "Snacks",
				qty: 1,
				unit_price: 300,
				cost_price: 200,
				amount: 300
			}],
			total: 300,
			profit: 100,
			payment_mode: "Cash",
			notes: "verification-seed",
			booking_id: null,
			booking_no: null,
			created_at: "2026-07-06T10:00:00.000Z"
		},
		{
			id: "ver-sale-0002",
			bill_no: `${VER_PREFIX}SB-0002`,
			sale_date: "2026-07-19",
			customer_name: "Walk-in",
			items: [{
				item_name: "Snacks",
				qty: 1,
				unit_price: 200,
				cost_price: 120,
				amount: 200
			}],
			total: 200,
			profit: 80,
			payment_mode: "UPI",
			notes: "verification-seed",
			booking_id: null,
			booking_no: null,
			created_at: "2026-07-19T10:00:00.000Z"
		},
		{
			id: "ver-sale-0003",
			bill_no: `${VER_PREFIX}SB-0003`,
			sale_date: "2026-08-09",
			customer_name: "Priya",
			items: [{
				item_name: "Snacks",
				qty: 1,
				unit_price: 450,
				cost_price: 300,
				amount: 450
			}],
			total: 450,
			profit: 150,
			payment_mode: "Cash",
			notes: "verification-seed",
			booking_id: null,
			booking_no: null,
			created_at: "2026-08-09T10:00:00.000Z"
		}
	];
	const payments = [
		{
			id: "ver-pay-mc-0004-a",
			parent_type: "turf_booking",
			parent_id: "ver-book-mc-0004",
			amount: 600,
			mode: "Cash",
			received_at: "2026-09-15T11:30:00.000Z",
			created_at: "2026-09-15T11:30:00.000Z"
		},
		{
			id: "ver-pay-mc-0004-b",
			parent_type: "turf_booking",
			parent_id: "ver-book-mc-0004",
			amount: 400,
			mode: "UPI",
			received_at: "2026-09-15T11:31:00.000Z",
			created_at: "2026-09-15T11:31:00.000Z"
		},
		{
			id: "ver-pay-mc-0005",
			parent_type: "turf_booking",
			parent_id: "ver-book-mc-0005",
			amount: 1e3,
			mode: "UPI",
			received_at: "2026-09-18T11:30:00.000Z",
			created_at: "2026-09-18T11:30:00.000Z"
		}
	];
	const expenses = [
		{
			id: "ver-exp-0001",
			expense_no: `${VER_PREFIX}TX-0001`,
			business: "Snacks",
			category: "ingredients",
			description: "Verification seed",
			note: null,
			amount: 250,
			spent_at: "2026-07-07",
			receipt_path: "Receipts/2026-07-07/ver-exp-0001.png",
			created_at: "2026-07-07T11:00:00.000Z"
		},
		{
			id: "ver-exp-0002",
			expense_no: `${VER_PREFIX}TX-0002`,
			business: "Turf",
			category: "labour",
			description: "Verification seed",
			note: null,
			amount: 150,
			spent_at: "2026-07-28",
			receipt_path: "Receipts/2026-07-28/ver-exp-0002.jpg",
			created_at: "2026-07-28T11:00:00.000Z"
		},
		{
			id: "ver-exp-0003",
			expense_no: `${VER_PREFIX}TX-0003`,
			business: "Turf",
			category: "transport",
			description: "Verification seed",
			note: null,
			amount: 400,
			spent_at: "2026-08-14",
			receipt_path: "Receipts/2026-08-14/ver-exp-0003.webp",
			created_at: "2026-08-14T11:00:00.000Z"
		}
	];
	await db.customers.bulkAdd(customers);
	await db.bills.bulkAdd(bills);
	await db.turf_bookings.bulkAdd(bookings);
	await db.payments.bulkAdd(payments);
	await db.snack_sales.bulkAdd(sales);
	await db.expenses.bulkAdd(expenses);
	await db.investments.bulkPut([
		{
			id: "ver-invest-0001",
			amount: 800,
			investment_date: "2026-07-07",
			note: "Nets",
			payment_mode: "Cash",
			receipt_path: "Receipts/2026-07-07/ver-invest-0001.jpg",
			created_at: "2026-07-07T11:00:00.000Z",
			updated_at: "2026-07-07T11:00:00.000Z",
			deleted_at: null
		},
		{
			id: "ver-invest-0002",
			amount: 1e4,
			investment_date: "2026-08-08",
			note: "Floodlights",
			payment_mode: "UPI",
			receipt_path: "Receipts/2026-08-08/ver-invest-0002.png",
			created_at: "2026-08-08T11:00:00.000Z",
			updated_at: "2026-08-08T11:00:00.000Z",
			deleted_at: null
		},
		{
			id: "ver-invest-0003",
			amount: 1234,
			investment_date: "2026-09-09",
			note: "Deleted investment photo",
			payment_mode: "Card",
			receipt_path: "Receipts/2026-09-09/ver-invest-0003.webp",
			created_at: "2026-09-09T11:00:00.000Z",
			updated_at: "2026-09-10T11:00:00.000Z",
			deleted_at: "2026-09-10T12:00:00.000Z"
		}
	]);
	const decodeFixture = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
	for (const [path, encoded, mime] of [
		[
			"Receipts/2026-07-05/ver-bill-0001.png",
			"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGOor68HAAL+AX66JXAlAAAAAElFTkSuQmCC",
			"image/png"
		],
		[
			"Receipts/2026-07-07/ver-exp-0001.png",
			"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGOor68HAAL+AX66JXAlAAAAAElFTkSuQmCC",
			"image/png"
		],
		[
			"Receipts/2026-07-28/ver-exp-0002.jpg",
			"/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/9oADAMBAAIRAxEAPwBKKKKAP//Z",
			"image/jpeg"
		],
		[
			"Receipts/2026-08-14/ver-exp-0003.webp",
			"UklGRiQAAABXRUJQVlA4IBgAAABQAQCdASoBAAEAAUAmJaQABHQAAP4AAAA=",
			"image/webp"
		],
		[
			"Receipts/2026-08-08/ver-invest-0002.png",
			"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGOor68HAAL+AX66JXAlAAAAAElFTkSuQmCC",
			"image/png"
		],
		[
			"Receipts/2026-09-09/ver-invest-0003.webp",
			"UklGRiQAAABXRUJQVlA4IBgAAABQAQCdASoBAAEAAUAmJaQABHQAAP4AAAA=",
			"image/webp"
		],
		[
			"Receipts/2026-07-07/ver-invest-0001.jpg",
			"/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/9oADAMBAAIRAxEAPwBKKKKAP//Z",
			"image/jpeg"
		]
	]) {
		const bytes = decodeFixture(encoded);
		const created = path.includes("2026-09") ? "2026-09-09T11:00:00.000Z" : "2026-07-07T11:00:00.000Z";
		await db.receipts.put({
			path,
			blob: new Blob([bytes], { type: mime }),
			size: bytes.length,
			created_at: created
		});
		await db.receipt_hashes.put({
			path,
			sha256: await sha256Hex(bytes),
			created_at: created
		});
	}
	await db.teams.bulkPut([
		{
			id: "ver-team-0001",
			customer_id: customers[0].id,
			name: "Unicode टीम",
			notes: null,
			created_at: "2026-07-07T11:00:00.000Z",
			updated_at: "2026-07-07T11:00:00.000Z",
			deleted_at: null
		},
		{
			id: "ver-team-0002",
			customer_id: customers[0].id,
			name: "Tamil அணி",
			notes: null,
			created_at: "2026-07-07T11:00:00.000Z",
			updated_at: "2026-07-07T11:00:00.000Z",
			deleted_at: null
		},
		{
			id: "ver-team-0003",
			customer_id: customers[1].id,
			name: "Second Team",
			notes: null,
			created_at: "2026-07-07T11:00:00.000Z",
			updated_at: "2026-07-07T11:00:00.000Z",
			deleted_at: null
		}
	]);
	await db.team_players.bulkPut([
		{
			id: "ver-player-0001",
			team_id: "ver-team-0001",
			name: "José खिलाड़ी",
			phone: "9876543210",
			notes: null,
			created_at: "2026-07-07T11:00:00.000Z",
			updated_at: "2026-07-07T11:00:00.000Z"
		},
		{
			id: "ver-player-0002",
			team_id: "ver-team-0001",
			name: "Player 2",
			phone: "+91 98765 43211",
			notes: null,
			created_at: "2026-07-07T11:00:00.000Z",
			updated_at: "2026-07-07T11:00:00.000Z"
		},
		...Array.from({ length: 25 }, (_, i) => ({
			id: `ver-player-bulk-${i}`,
			team_id: "ver-team-0002",
			name: i === 0 ? "தமிழ் வீரர்" : `Player ${i + 3}`,
			phone: `98${String(765432100 + i).slice(-8)}`,
			notes: null,
			created_at: "2026-07-07T11:00:00.000Z",
			updated_at: "2026-07-07T11:00:00.000Z"
		}))
	]);
	await db.calendar_events.bulkPut([
		{
			id: "ver-event-0001",
			kind: "reminder",
			title: "Verification reminder",
			notes: null,
			start_at: "2026-08-15T10:00:00+05:30",
			end_at: null,
			all_day: false,
			remind_before_minutes: 15,
			repeat: "monthly",
			status: "pending",
			color: null,
			customer_id: customers[0].id,
			created_at: "2026-07-07T11:00:00.000Z",
			updated_at: "2026-07-07T11:00:00.000Z"
		},
		{
			id: "ver-event-0002",
			kind: "meeting",
			title: "Team meeting",
			notes: "தமிழ் சந்திப்பு",
			start_at: "2026-08-20T11:00:00+05:30",
			end_at: "2026-08-20T12:00:00+05:30",
			all_day: false,
			remind_before_minutes: 30,
			repeat: "none",
			status: "pending",
			color: null,
			customer_id: customers[0].id,
			created_at: "2026-07-07T11:00:00.000Z",
			updated_at: "2026-07-07T11:00:00.000Z"
		},
		{
			id: "ver-event-0003",
			kind: "event",
			title: "All day event",
			notes: null,
			start_at: "2026-08-25T00:00:00+05:30",
			end_at: "2026-08-26T00:00:00+05:30",
			all_day: true,
			remind_before_minutes: null,
			repeat: "none",
			status: "pending",
			color: null,
			customer_id: null,
			created_at: "2026-07-07T11:00:00.000Z",
			updated_at: "2026-07-07T11:00:00.000Z"
		}
	]);
	await resyncCounters();
	return {
		customers: customers.length,
		bills: bills.length,
		bookings: bookings.length,
		sales: sales.length,
		payments: payments.length,
		expenses: expenses.length
	};
}
/** Removes only the rows this module added (matched by the "VER-" tag on
* every document number, and the "ver-cust-" id prefix on customers) —
* safe to run without touching real data or unrelated load-test data. */
async function clearVerificationData() {
	const custIds = (await db.customers.toArray()).filter((c) => c.id.startsWith("ver-cust-")).map((c) => c.id);
	await db.customers.bulkDelete(custIds);
	const billIds = (await db.bills.toArray()).filter((b) => b.invoice_no.startsWith(VER_PREFIX)).map((b) => b.id);
	await db.bills.bulkDelete(billIds);
	const bookingIds = (await db.turf_bookings.toArray()).filter((b) => b.booking_no.startsWith(VER_PREFIX)).map((b) => b.id);
	await db.turf_bookings.bulkDelete(bookingIds);
	const paymentIds = (await db.payments.toArray()).filter((p) => p.id.startsWith("ver-pay-")).map((p) => p.id);
	await db.payments.bulkDelete(paymentIds);
	const saleIds = (await db.snack_sales.toArray()).filter((s) => s.bill_no.startsWith(VER_PREFIX)).map((s) => s.id);
	await db.snack_sales.bulkDelete(saleIds);
	const expenseIds = (await db.expenses.toArray()).filter((e) => (e.expense_no ?? "").startsWith(VER_PREFIX)).map((e) => e.id);
	await db.expenses.bulkDelete(expenseIds);
	await db.investments.bulkDelete((await db.investments.toArray()).filter((x) => x.id.startsWith("ver-invest-")).map((x) => x.id));
	const teamIds = (await db.teams.toArray()).filter((x) => x.id.startsWith("ver-team-")).map((x) => x.id);
	await db.team_players.bulkDelete((await db.team_players.toArray()).filter((x) => x.id.startsWith("ver-player-")).map((x) => x.id));
	await db.teams.bulkDelete(teamIds);
	const verEventIds = (await db.calendar_events.toArray()).filter((x) => x.id.startsWith("ver-event-")).map((x) => x.id);
	await db.calendar_event_exceptions.bulkDelete((await db.calendar_event_exceptions.toArray()).filter((x) => verEventIds.includes(x.event_id)).map((x) => x.id));
	await db.calendar_events.bulkDelete(verEventIds);
	await resyncCounters();
	return {
		customers: custIds.length,
		bills: billIds.length,
		bookings: bookingIds.length,
		sales: saleIds.length,
		payments: paymentIds.length,
		expenses: expenseIds.length
	};
}
/**
* Literal arithmetic for July & August 2026, transcribed line-for-line from
* `scripts/verify-math.ts`'s `expectedJul`/`expectedAug` — NOT re-derived
* here, so this file can never silently drift from the audited numbers.
* GST 18% + Service Charge 5% = 23% tax on every bill's pre-tax total.
*/
var TAX = .23;
var grossOf = (net) => net + net * TAX;
var EXPECTED_JUL = {
	billsRevenue: 1500,
	tax: 920,
	turfRevenue: 2e3,
	snacksRevenue: 500,
	netRevenue: 4e3,
	revenue: 4920,
	collected: grossOf(1e3) + 0 + 1200 + (grossOf(300) + grossOf(200)),
	expenses: 400,
	profit: 3600,
	dues: grossOf(500) - 0 + (grossOf(1200) - 400) + (grossOf(800) - 800),
	snackProfit: 180
};
var EXPECTED_AUG = {
	billsRevenue: 3500,
	tax: 1485,
	turfRevenue: 2500,
	snacksRevenue: 450,
	netRevenue: 6450,
	revenue: 7935,
	collected: 500 + grossOf(1500) + 1500 + 555,
	expenses: 400,
	profit: 6050,
	dues: grossOf(2e3) - 500 + (grossOf(1e3) - 0) + (grossOf(1500) - 1500),
	snackProfit: 150
};
var EXPECTED_SEP = {
	billsRevenue: 1400,
	tax: 2645,
	turfRevenue: 10099,
	snacksRevenue: 0,
	netRevenue: 12499,
	revenue: 15144,
	collected: 6429,
	expenses: 0,
	profit: 12499,
	dues: 9715,
	snackProfit: 0
};
var FIELD_LABELS = {
	billsRevenue: "Bills revenue (net of tax)",
	tax: "Tax collected (GST 18% + Service 5%)",
	turfRevenue: "Turf revenue (merged & cancelled excluded)",
	snacksRevenue: "Snacks revenue",
	netRevenue: "Net revenue (bills + turf + snacks)",
	revenue: "Revenue, gross (incl. tax)",
	collected: "Cash actually collected",
	expenses: "Expenses",
	profit: "Profit (net revenue − expenses)",
	dues: "Outstanding dues",
	snackProfit: "Snack profit"
};
/**
* Reads whatever "VER-" rows currently sit in the database (i.e. exactly
* what `seedVerificationData()` wrote), runs them through the SAME live
* `statsForMonth()` the Dashboard/Reports screens use, and compares every
* figure against the hand-computed literals above. This is the actual app
* code being checked against arithmetic done by hand — not two copies of
* the same formula agreeing with each other.
*/
async function runVerificationCheck() {
	const [billRows, bookingRows, saleRows, expenseRows, paymentRows] = await Promise.all([
		db.bills.toArray(),
		db.turf_bookings.toArray(),
		db.snack_sales.toArray(),
		db.expenses.toArray(),
		db.payments.toArray()
	]);
	const bills = billRows.filter((b) => b.invoice_no.startsWith(VER_PREFIX));
	const bookings = bookingRows.filter((b) => b.booking_no.startsWith(VER_PREFIX));
	const sales = saleRows.filter((s) => s.bill_no.startsWith(VER_PREFIX));
	const expenses = expenseRows.filter((e) => (e.expense_no ?? "").startsWith(VER_PREFIX));
	const payments = paymentRows.filter((p) => p.id.startsWith("ver-pay-"));
	const settings = {
		...readAppSettings(),
		gstEnabled: true,
		gstRate: 18,
		customTaxes: [{
			id: "svc",
			label: "Service Charge",
			rate: 5,
			enabled: true
		}]
	};
	const src = {
		bills,
		bookings,
		sales,
		expenses,
		payments,
		tabEntries: []
	};
	const jul = statsForMonth(src, "2026-07", settings);
	const aug = statsForMonth(src, "2026-08", settings);
	const rows = [];
	const addRows = (monthLabel, actual, expected) => {
		for (const key of Object.keys(expected)) {
			const a = Math.round(actual[key] * 100) / 100;
			const e = Math.round(expected[key] * 100) / 100;
			rows.push({
				label: `${monthLabel} — ${FIELD_LABELS[key]}`,
				expected: e,
				actual: a,
				pass: Math.abs(a - e) < .5
			});
		}
	};
	const sep = statsForMonth(src, "2026-09", settings);
	addRows("July 2026", jul, EXPECTED_JUL);
	addRows("August 2026", aug, EXPECTED_AUG);
	addRows("September 2026", sep, EXPECTED_SEP);
	rows.push({
		label: "September 2026 — refundable advance liability",
		expected: 1e3,
		actual: sep.refundableAdvance,
		pass: Math.abs(sep.refundableAdvance - 1e3) < .5
	});
	return {
		ranAt: nowIso(),
		recordsFound: bills.length + bookings.length + sales.length + expenses.length + payments.length,
		rows,
		allPassed: rows.every((r) => r.pass)
	};
}
var rs$2 = (n) => `Rs ${Math.round(n).toLocaleString("en-IN")}`;
/** Turns a finished check into a printable/downloadable PDF: every hand-
* computed figure next to what the app actually returned, with a per-row
* PASS/FAIL so a mismatch is easy to spot without re-doing any arithmetic. */
function verificationPdfDoc(result) {
	const table = {
		title: "Hand-computed expected vs. actual app result",
		columns: [
			"Check",
			"Expected (by hand)",
			"Actual (app)",
			"Result"
		],
		align: [
			"left",
			"right",
			"right",
			"left"
		],
		rows: result.rows.map((r) => ({
			cells: [
				r.label,
				rs$2(r.expected),
				rs$2(r.actual),
				r.pass ? "PASS" : "FAIL"
			],
			negative: !r.pass,
			strong: !r.pass
		}))
	};
	const passed = result.rows.filter((r) => r.pass).length;
	return {
		title: "Verification results — hand-computed audit",
		subtitle: `${result.recordsFound} VER- records loaded • ${passed}/${result.rows.length} checks passed • run ${new Date(result.ranAt).toLocaleString("en-IN")}`,
		tables: [table],
		fileName: "verification-results"
	};
}
/** Settings → year archive: status, manual archive, and a verification-data helper. */
function ArchiveCard() {
	const qc = useQueryClient();
	const [years, setYears] = (0, import_react.useState)([]);
	const [counts, setCounts] = (0, import_react.useState)({});
	const [pick, setPick] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [log, setLog] = (0, import_react.useState)([]);
	const [confirmClear, setConfirmClear] = (0, import_react.useState)(false);
	const [confirmArchive, setConfirmArchive] = (0, import_react.useState)(false);
	const [verBusy, setVerBusy] = (0, import_react.useState)(false);
	const refresh = async () => {
		const list = await distinctYears();
		setYears(list);
		const map = {};
		for (const y of list) map[y] = await yearRowCount(y);
		setCounts(map);
		setLog(readArchiveLog());
		if (!pick) {
			const archivable = list.find((y) => y !== currentYear());
			if (archivable) setPick(String(archivable));
		}
	};
	(0, import_react.useEffect)(() => {
		refresh();
	}, []);
	const runArchive = async () => {
		const year = Number(pick);
		if (!year) return;
		setConfirmArchive(false);
		setBusy(true);
		try {
			const res = await archiveYear(year);
			toast.success(`${res.year} archived`, { description: isDesktop() ? `${res.rows} records sent to Telegram and saved as “${res.fileName}”.` : `${res.rows} records sent to Telegram and downloaded as “${res.fileName}”.` });
			invalidateAllDataQueries(qc);
			await refresh();
		} catch (e) {
			toast.error("Archive failed — nothing was deleted", { description: e instanceof Error ? e.message : String(e) });
		} finally {
			setBusy(false);
		}
	};
	const runClear = async () => {
		setConfirmClear(false);
		setBusy(true);
		try {
			await clearTestData();
			toast.success("Bookings, snack sales and expenses cleared");
			invalidateAllDataQueries(qc);
			await refresh();
		} finally {
			setBusy(false);
		}
	};
	const runSeedVerification = async () => {
		setVerBusy(true);
		try {
			const res = await seedVerificationData();
			toast.success("Verification data loaded", { description: `${res.bills} bills, ${res.bookings} bookings, ${res.sales} sales, ${res.expenses} expenses across Jul & Aug 2026 (GST 18% + 5% service enabled). Expected: Jul revenue ₹4,345, Aug ₹7,255 — matches scripts/verify-math.ts.` });
			invalidateAllDataQueries(qc);
			await refresh();
		} finally {
			setVerBusy(false);
		}
	};
	const runClearVerification = async () => {
		setVerBusy(true);
		try {
			const res = await clearVerificationData();
			toast.success("Verification data cleared", { description: `${res.bills} bills, ${res.bookings} bookings, ${res.sales} sales, ${res.expenses} expenses removed.` });
			invalidateAllDataQueries(qc);
			await refresh();
		} finally {
			setVerBusy(false);
		}
	};
	const runVerificationPdf = async () => {
		setVerBusy(true);
		try {
			const result = await runVerificationCheck();
			if (result.recordsFound === 0) {
				toast.error("No verification data loaded", { description: "Click \"Load verification data (2 months)\" first, then try again." });
				return;
			}
			if (!await downloadReportPdf(verificationPdfDoc(result))) {
				toast.error("Could not save the verification PDF");
				return;
			}
			const passed = result.rows.filter((r) => r.pass).length;
			if (result.allPassed) toast.success(`All ${result.rows.length} checks passed`, { description: "Hand-computed figures match the app exactly. PDF downloaded." });
			else toast.error(`${result.rows.length - passed} of ${result.rows.length} checks FAILED`, { description: "See the downloaded PDF for exactly which figures don't match." });
		} finally {
			setVerBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "space-y-3",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "frost",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-4 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"The app keeps ",
								3,
								" years of data. When a",
								" ",
								4,
								"th year appears it asks to archive the oldest year: sent to your configured Telegram chat, then",
								isDesktop() ? " saved" : " downloaded",
								" as “Turf bookings and sales - YEAR.db”",
								isDesktop() ? " wherever you choose" : " for your Documents folder",
								", and removed only after both succeed. Telegram backup must be set up first (Settings → Telegram backup)."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-1.5 text-sm",
							children: years.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "No dated records yet."
							}) : years.map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "frost-soft lift flex justify-between rounded-xl border px-3 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "stat-value",
									children: y
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted-foreground",
									children: [(counts[y] ?? 0).toLocaleString("en-IN"), " records"]
								})]
							}, y))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: pick,
								onValueChange: setPick,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "w-36",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Year" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: years.filter((y) => y !== currentYear()).map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: String(y),
									children: y
								}, y)) })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => setConfirmArchive(true),
								disabled: busy || !pick,
								children: "Archive this year now"
							})]
						}),
						log.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "frost-well space-y-1 rounded-xl p-3 text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "micro-label text-foreground",
								children: "Archived"
							}), log.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								r.year,
								" · ",
								r.rows.toLocaleString("en-IN"),
								" records ·",
								" ",
								formatDMY(r.archived_at),
								" · ",
								r.file_name,
								r.telegram_session ? " · sent to Telegram" : ""
							] }, r.year))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-2 border-t pt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "sm",
								onClick: () => setConfirmClear(true),
								disabled: busy,
								children: "Clear bookings, sales & expenses"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 border-t pt-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => void runSeedVerification(),
									disabled: verBusy,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "mr-2 h-4 w-4" }), " Load verification data (2 months)"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => void runClearVerification(),
									disabled: verBusy,
									children: "Clear verification data"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => void runVerificationPdf(),
									disabled: verBusy,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "mr-2 h-4 w-4" }), " Verification results PDF"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Adds a small, hand-computed dataset across Jul–Aug 2026 (merged booking, cancelled booking, partial/unpaid bills, a month-boundary edge case, GST 18% + 5% service) so Dashboard and Reports totals can be checked by hand. \"Verification results PDF\" runs the app's real calculators against this data and downloads a PASS/FAIL table next to every hand-computed figure, so a mismatch is easy to spot without redoing any arithmetic. Tagged with a \"VER-\" prefix, so \"Clear verification data\" only removes these rows — nothing else."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
					open: confirmArchive,
					onOpenChange: setConfirmArchive,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
						"Archive ",
						pick || "this",
						" now?"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
						"This sends ",
						pick || "the selected year",
						"'s bookings, sales and expenses to your configured Telegram chat, downloads them as a separate local file, and only then permanently deletes that year's records from this device. This can't be undone from here — make sure Telegram is set up first, and that both the upload and download succeed before relying on it."
					] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
						disabled: busy,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
						onClick: (e) => {
							e.preventDefault();
							runArchive();
						},
						disabled: busy,
						children: "Archive now"
					})] })] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
					open: confirmClear,
					onOpenChange: setConfirmClear,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Clear bookings, sales & expenses?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "This permanently deletes all turf bookings, snack sales and expenses from this device — real records included, not just test data. This can't be undone. Make sure you have a backup first if you need to keep anything." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
						disabled: busy,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
						onClick: (e) => {
							e.preventDefault();
							runClear();
						},
						disabled: busy,
						children: "Delete everything"
					})] })] })
				})
			]
		})
	});
}
/** Settings → danger zone: a single irreversible "start over" button, gated
* behind a warning dialog so it can never fire from one accidental tap. */
function ClearAllDataCard() {
	const qc = useQueryClient();
	const [confirmOpen, setConfirmOpen] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const runClear = async () => {
		setBusy(true);
		try {
			await clearAllData();
			await invalidateAllDataQueries(qc);
			toast.success("All data cleared — starting fresh");
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setBusy(false);
			setConfirmOpen(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "frost border-destructive/40",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "space-y-3 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Permanently erases every customer, bill, booking, snack sale, expense, tab, saved receipt and setting on this device — a full reset back to a blank install. This cannot be undone from inside the app."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "destructive",
					className: "w-full sm:w-auto",
					disabled: busy,
					onClick: () => setConfirmOpen(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mr-2 h-4 w-4" }), " Clear all data"]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
			open: confirmOpen,
			onOpenChange: (open) => !busy && setConfirmOpen(open),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Erase everything on this device?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
				"This permanently deletes every customer, bill, turf booking, snack sale, expense, customer tab, receipt and saved setting — not just test data. There is no undo. If you need to keep anything, cancel and take a backup first from ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Backup & restore" }),
				" ",
				"above."
			] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
				disabled: busy,
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
				disabled: busy,
				onClick: (e) => {
					e.preventDefault();
					runClear();
				},
				children: busy ? "Clearing…" : "Yes, delete everything"
			})] })] })
		})]
	});
}
var W = 360;
var H = 240;
var crcTable = (() => {
	const t = /* @__PURE__ */ new Uint32Array(256);
	for (let n = 0; n < 256; n++) {
		let c = n;
		for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
		t[n] = c >>> 0;
	}
	return t;
})();
var crc32 = (bytes) => {
	let c = 4294967295;
	for (const b of bytes) c = crcTable[(c ^ b) & 255] ^ c >>> 8;
	return (c ^ 4294967295) >>> 0;
};
var adler32 = (bytes) => {
	let a = 1, b = 0;
	for (const x of bytes) {
		a = (a + x) % 65521;
		b = (b + a) % 65521;
	}
	return (b << 16 | a) >>> 0;
};
var u32 = (n) => new Uint8Array([
	n >>> 24 & 255,
	n >>> 16 & 255,
	n >>> 8 & 255,
	n & 255
]);
var chunk = (type, data) => {
	const t = new TextEncoder().encode(type);
	const all = new Uint8Array(t.length + data.length);
	all.set(t);
	all.set(data, t.length);
	return new Uint8Array([
		...u32(data.length),
		...t,
		...data,
		...u32(crc32(all))
	]);
};
var FONT = {
	" ": [
		0,
		0,
		0,
		0,
		0,
		0,
		0
	],
	A: [
		14,
		17,
		17,
		31,
		17,
		17,
		17
	],
	B: [
		30,
		17,
		17,
		30,
		17,
		17,
		30
	],
	C: [
		14,
		17,
		16,
		16,
		16,
		17,
		14
	],
	D: [
		30,
		17,
		17,
		17,
		17,
		17,
		30
	],
	E: [
		31,
		16,
		16,
		30,
		16,
		16,
		31
	],
	F: [
		31,
		16,
		16,
		30,
		16,
		16,
		16
	],
	G: [
		14,
		17,
		16,
		23,
		17,
		17,
		15
	],
	H: [
		17,
		17,
		17,
		31,
		17,
		17,
		17
	],
	I: [
		14,
		4,
		4,
		4,
		4,
		4,
		14
	],
	J: [
		7,
		2,
		2,
		2,
		2,
		18,
		12
	],
	K: [
		17,
		18,
		20,
		24,
		20,
		18,
		17
	],
	L: [
		16,
		16,
		16,
		16,
		16,
		16,
		31
	],
	M: [
		17,
		27,
		21,
		21,
		17,
		17,
		17
	],
	N: [
		17,
		25,
		21,
		19,
		17,
		17,
		17
	],
	O: [
		14,
		17,
		17,
		17,
		17,
		17,
		14
	],
	P: [
		30,
		17,
		17,
		30,
		16,
		16,
		16
	],
	Q: [
		14,
		17,
		17,
		17,
		21,
		18,
		13
	],
	R: [
		30,
		17,
		17,
		30,
		20,
		18,
		17
	],
	S: [
		15,
		16,
		16,
		14,
		1,
		1,
		30
	],
	T: [
		31,
		4,
		4,
		4,
		4,
		4,
		4
	],
	U: [
		17,
		17,
		17,
		17,
		17,
		17,
		14
	],
	V: [
		17,
		17,
		17,
		17,
		17,
		10,
		4
	],
	W: [
		17,
		17,
		17,
		21,
		21,
		27,
		17
	],
	X: [
		17,
		17,
		10,
		4,
		10,
		17,
		17
	],
	Y: [
		17,
		17,
		10,
		4,
		4,
		4,
		4
	],
	Z: [
		31,
		1,
		2,
		4,
		8,
		16,
		31
	],
	"0": [
		14,
		17,
		19,
		21,
		25,
		17,
		14
	],
	"1": [
		4,
		12,
		4,
		4,
		4,
		4,
		14
	],
	"2": [
		14,
		17,
		1,
		2,
		4,
		8,
		31
	],
	"3": [
		31,
		2,
		4,
		2,
		1,
		17,
		14
	],
	"4": [
		2,
		6,
		10,
		18,
		31,
		2,
		2
	],
	"5": [
		31,
		16,
		30,
		1,
		1,
		17,
		14
	],
	"6": [
		6,
		8,
		16,
		30,
		17,
		17,
		14
	],
	"7": [
		31,
		1,
		2,
		4,
		8,
		8,
		8
	],
	"8": [
		14,
		17,
		17,
		14,
		17,
		17,
		14
	],
	"9": [
		14,
		17,
		17,
		15,
		1,
		2,
		12
	],
	"-": [
		0,
		0,
		0,
		31,
		0,
		0,
		0
	],
	".": [
		0,
		0,
		0,
		0,
		0,
		12,
		12
	],
	":": [
		0,
		12,
		12,
		0,
		12,
		12,
		0
	],
	"/": [
		2,
		2,
		4,
		8,
		16,
		16,
		0
	],
	"(": [
		2,
		4,
		8,
		8,
		8,
		4,
		2
	],
	")": [
		8,
		4,
		2,
		2,
		2,
		4,
		8
	],
	"&": [
		12,
		18,
		20,
		8,
		21,
		18,
		13
	]
};
var makeCanvas = () => new Uint8Array(H * (W / 8));
var setPx = (img, x, y) => {
	if (x < 0 || x >= W || y < 0 || y >= H) return;
	const i = y * (W / 8) + (x >> 3);
	img[i] = img[i] | 1 << 7 - (x & 7);
};
var textW = (s) => s.length * 6 - 1;
var drawText = (img, x, y, s) => {
	let cx = x;
	for (const raw of s.toUpperCase()) {
		const g = FONT[raw] ?? FONT[" "];
		for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) if (g[r] >> 4 - c & 1) setPx(img, cx + c, y + r);
		cx += 6;
	}
};
var drawCentered = (img, y, s) => drawText(img, Math.max(0, Math.floor((W - textW(s)) / 2)), y, s);
var drawRule = (img, y) => {
	for (let x = 12; x < 348; x += 4) {
		setPx(img, x, y);
		setPx(img, x, y + 1);
	}
};
function pngBytes(img) {
	const raw = /* @__PURE__ */ new Uint8Array(11040);
	for (let y = 0; y < H; y++) {
		raw[y * 46] = 0;
		raw.set(img.subarray(y * (W / 8), (y + 1) * (W / 8)), y * 46 + 1);
	}
	const blocks = [];
	let off = 0;
	while (off < raw.length) {
		const len = Math.min(65535, raw.length - off);
		blocks.push(off + len === raw.length ? 1 : 0, len & 255, len >>> 8 & 255, ~len & 255, ~len >>> 8 & 255);
		for (let i = 0; i < len; i++) blocks.push(raw[off + i]);
		off += len;
	}
	const z = new Uint8Array([
		120,
		1,
		...blocks,
		...u32(adler32(raw))
	]);
	const ihdr = /* @__PURE__ */ new Uint8Array(13);
	new DataView(ihdr.buffer).setUint32(0, W);
	new DataView(ihdr.buffer).setUint32(4, H);
	ihdr[8] = 1;
	ihdr[9] = 0;
	return new Uint8Array([
		137,
		80,
		78,
		71,
		13,
		10,
		26,
		10,
		...chunk("IHDR", ihdr),
		...chunk("IDAT", z),
		...chunk("IEND", /* @__PURE__ */ new Uint8Array())
	]);
}
function renderReceiptPhoto(input) {
	const img = makeCanvas();
	drawCentered(img, 12, "TRUFF SNACKS");
	drawCentered(img, 22, "RECEIPT");
	drawRule(img, 36);
	drawText(img, 16, 50, `DATE ${(input.date ?? "").slice(0, 10)}`);
	drawText(img, 16, 68, `AMOUNT RS ${input.amount ?? 0}`);
	drawText(img, 16, 86, `MODE ${(input.mode ?? "CASH").toUpperCase()}`);
	drawRule(img, 102);
	const desc = (input.description ?? "RECEIPT").toUpperCase();
	let y = 118;
	for (let i = 0; i < desc.length && y < 210; i += 30) {
		drawText(img, 16, y, desc.slice(i, i + 30));
		y += 18;
	}
	drawCentered(img, 218, "THANK YOU");
	return pngBytes(img);
}
async function makeReceiptRows(expense) {
	const bytes = renderReceiptPhoto({
		description: expense.description,
		date: expense.spent_at,
		mode: expense.payment_mode,
		amount: expense.amount
	});
	const path = `Receipts/${expense.spent_at}/lt-${expense.id}.png`;
	return {
		path,
		blob: new Blob([bytes], { type: "image/png" }),
		hash: {
			path,
			sha256: await sha256Hex(bytes),
			created_at: expense.created_at
		},
		bytes
	};
}
var BOOKING_SCENARIOS = [
	{
		id: "B14",
		weight: .03
	},
	{
		id: "B9",
		weight: .025
	},
	{
		id: "B10",
		weight: .01
	},
	{
		id: "B11",
		weight: .015
	},
	{
		id: "B12",
		weight: .02
	},
	{
		id: "B8",
		weight: .07
	},
	{
		id: "B7",
		weight: .12
	},
	{
		id: "B6",
		weight: .04
	},
	{
		id: "B5",
		weight: .04
	},
	{
		id: "B4",
		weight: .08
	},
	{
		id: "B3",
		weight: .1
	},
	{
		id: "B2",
		weight: .16
	},
	{
		id: "B1",
		weight: .29
	}
];
function pickBookingScenario(rand) {
	let x = rand();
	for (const s of BOOKING_SCENARIOS) {
		x -= s.weight;
		if (x < 0) return s.id;
	}
	return "B1";
}
function primaryMode(entries) {
	if (!entries.length) return "Pending";
	let best = entries[0];
	for (const e of entries.slice(1)) if (e.amount > best.amount) best = e;
	return best.mode;
}
function bookingPaymentRows(parentId, paymentSeq, receivedAt, entries) {
	return entries.map((e, i) => ({
		id: `lt-pay-${String(paymentSeq * 10 + i).padStart(7, "0")}`,
		parent_type: "turf_booking",
		parent_id: parentId,
		amount: rupees(e.amount),
		mode: e.mode,
		received_at: receivedAt,
		created_at: new Date(Date.parse(receivedAt) + i).toISOString()
	}));
}
function splitCollection(amount, rand, online = rand() < .5 ? "UPI" : "Card") {
	const total = Math.max(0, rupees(amount));
	if (!total) return [];
	const cash = rupees(total * (.25 + rand() * .35));
	const onlineAmount = total - cash;
	return cash > 0 && onlineAmount > 0 ? [{
		amount: cash,
		mode: "Cash"
	}, {
		amount: onlineAmount,
		mode: online
	}] : [{
		amount: total,
		mode: online
	}];
}
function singleCollection(amount, rand) {
	if (amount <= 0) return [];
	const modes = [
		"Cash",
		"UPI",
		"Card"
	];
	return [{
		amount: rupees(amount),
		mode: modes[Math.floor(rand() * modes.length)]
	}];
}
/** Payment modes a single-tender load-test bill may carry (index picked by billRand). */
var SINGLE_BILL_MODES = [
	"Cash",
	"UPI",
	"Card"
];
var LT_SLOT_DURATIONS_BACKUP_KEY = "loadtest:slot_durations_backup";
/** Deterministic placements that guarantee multi-court/multi-hour coverage.
* Each shape appears twice per seeded year; scenario/status/discount variation
* is fixed too so rare random branches cannot erase coverage. */
var FORCED_COVERAGE = [
	{
		courts: 2,
		hours: 1,
		scenario: "B1",
		discount: 0
	},
	{
		courts: 3,
		hours: 1,
		scenario: "B2",
		discount: 100
	},
	{
		courts: 2,
		hours: 2,
		scenario: "B9",
		discount: 0
	},
	{
		courts: 3,
		hours: 2,
		scenario: "B10",
		discount: 10
	},
	{
		courts: 2,
		hours: 1,
		scenario: "B11",
		discount: 0
	},
	{
		courts: 3,
		hours: 1,
		scenario: "B1",
		discount: 100
	},
	{
		courts: 2,
		hours: 2,
		scenario: "B2",
		discount: 10
	},
	{
		courts: 3,
		hours: 2,
		scenario: "B11",
		discount: 0
	}
];
/** The seven bookable hourly slots, in the same "h:mm AM/PM" label format
* `minuteLabel()` (TimeSlotPicker) writes onto real bookings. */
var LOAD_TEST_SLOTS = [
	{
		start: "11:30 AM",
		end: "12:30 PM"
	},
	{
		start: "12:30 PM",
		end: "1:30 PM"
	},
	{
		start: "1:30 PM",
		end: "2:30 PM"
	},
	{
		start: "2:30 PM",
		end: "3:30 PM"
	},
	{
		start: "3:30 PM",
		end: "4:30 PM"
	},
	{
		start: "4:30 PM",
		end: "5:30 PM"
	},
	{
		start: "5:30 PM",
		end: "6:30 PM"
	}
];
var LOAD_TEST_MIXES = {
	light: {
		label: "Light",
		occupancy: .35,
		sales: 4,
		bills: 1,
		expenses: .3
	},
	medium: {
		label: "Medium",
		occupancy: .62,
		sales: 9,
		bills: 2,
		expenses: .6
	}
};
/** Rough row estimate for the Settings card copy. */
function estimatedRows(mix, months = 12) {
	const m = LOAD_TEST_MIXES[mix];
	const days = Math.max(1, Math.round(months * 30.4375));
	const bookings = Math.round(days * LOAD_TEST_SLOTS.length * 3 * m.occupancy);
	const sales = Math.round(days * m.sales);
	return {
		customers: 100,
		snackItems: 50,
		bookings,
		sales,
		bills: Math.round(days * m.bills),
		expenses: Math.round(days * m.expenses),
		total: 150 + bookings + sales + Math.round(days * m.bills) + Math.round(days * m.expenses)
	};
}
/** The single calendar year the generator covers. */
var loadTestYear = () => currentYear();
function mulberry32$1(seed) {
	let a = seed >>> 0;
	return () => {
		a = a + 1831565813 >>> 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
var pad$1 = (n, width = 5) => String(n).padStart(width, "0");
var FIRST_NAMES = [
	"Arjun",
	"Vikram",
	"Rahul",
	"Sneha",
	"Priya",
	"Karthik",
	"Divya",
	"Sanjay",
	"Meera",
	"Aditya",
	"Nikhil",
	"Pooja",
	"Ramesh",
	"Anita",
	"Suresh",
	"Deepak",
	"Kavya",
	"Manoj",
	"Lakshmi",
	"Harish",
	"Ganesh",
	"Ritu",
	"Naveen",
	"Swathi",
	"Vishal",
	"Anjali",
	"Prakash",
	"Neha",
	"Kiran",
	"Gopal"
];
var SURNAMES = [
	"Sharma",
	"Reddy",
	"Nair",
	"Iyer",
	"Patel",
	"Kumar",
	"Menon",
	"Rao",
	"Verma",
	"Pillai",
	"Chopra",
	"Joshi",
	"Desai",
	"Bose",
	"Gupta",
	"Shetty",
	"Naidu",
	"Mehta",
	"Kulkarni",
	"Banerjee"
];
var SNACK_CATALOGUE = [
	{
		name: "Tea",
		category: "Beverages",
		price: 15,
		cost: 7
	},
	{
		name: "Coffee",
		category: "Beverages",
		price: 25,
		cost: 12
	},
	{
		name: "Cold Coffee",
		category: "Beverages",
		price: 60,
		cost: 28
	},
	{
		name: "Lemon Soda",
		category: "Beverages",
		price: 40,
		cost: 16
	},
	{
		name: "Buttermilk",
		category: "Beverages",
		price: 25,
		cost: 10
	},
	{
		name: "Lassi",
		category: "Beverages",
		price: 50,
		cost: 22
	},
	{
		name: "Mineral Water 1L",
		category: "Beverages",
		price: 20,
		cost: 12
	},
	{
		name: "Energy Drink",
		category: "Beverages",
		price: 90,
		cost: 60
	},
	{
		name: "Cola 500ml",
		category: "Beverages",
		price: 45,
		cost: 30
	},
	{
		name: "Orange Juice",
		category: "Beverages",
		price: 60,
		cost: 30
	},
	{
		name: "Sugarcane Juice",
		category: "Beverages",
		price: 40,
		cost: 15
	},
	{
		name: "Iced Tea",
		category: "Beverages",
		price: 50,
		cost: 20
	},
	{
		name: "Masala Milk",
		category: "Beverages",
		price: 45,
		cost: 20
	},
	{
		name: "Protein Shake",
		category: "Beverages",
		price: 120,
		cost: 70
	},
	{
		name: "Electrolyte Bottle",
		category: "Beverages",
		price: 35,
		cost: 20
	},
	{
		name: "Samosa",
		category: "Snacks",
		price: 20,
		cost: 8
	},
	{
		name: "Veg Puff",
		category: "Snacks",
		price: 25,
		cost: 11
	},
	{
		name: "Egg Puff",
		category: "Snacks",
		price: 30,
		cost: 14
	},
	{
		name: "Masala Vada",
		category: "Snacks",
		price: 20,
		cost: 8
	},
	{
		name: "Onion Pakoda",
		category: "Snacks",
		price: 40,
		cost: 16
	},
	{
		name: "French Fries",
		category: "Snacks",
		price: 70,
		cost: 30
	},
	{
		name: "Peri Peri Fries",
		category: "Snacks",
		price: 85,
		cost: 36
	},
	{
		name: "Chicken Nuggets",
		category: "Snacks",
		price: 110,
		cost: 60
	},
	{
		name: "Paneer Popcorn",
		category: "Snacks",
		price: 120,
		cost: 62
	},
	{
		name: "Veg Sandwich",
		category: "Snacks",
		price: 60,
		cost: 26
	},
	{
		name: "Grilled Cheese Sandwich",
		category: "Snacks",
		price: 80,
		cost: 38
	},
	{
		name: "Chicken Sandwich",
		category: "Snacks",
		price: 100,
		cost: 52
	},
	{
		name: "Veg Roll",
		category: "Snacks",
		price: 70,
		cost: 30
	},
	{
		name: "Chicken Roll",
		category: "Snacks",
		price: 95,
		cost: 48
	},
	{
		name: "Maggi Masala",
		category: "Snacks",
		price: 50,
		cost: 20
	},
	{
		name: "Cheese Maggi",
		category: "Snacks",
		price: 70,
		cost: 30
	},
	{
		name: "Bread Omelette",
		category: "Snacks",
		price: 55,
		cost: 24
	},
	{
		name: "Boiled Corn Cup",
		category: "Snacks",
		price: 45,
		cost: 18
	},
	{
		name: "Peanut Chaat",
		category: "Snacks",
		price: 35,
		cost: 14
	},
	{
		name: "Pav Bhaji",
		category: "Snacks",
		price: 90,
		cost: 40
	},
	{
		name: "Chips Packet",
		category: "Packaged",
		price: 20,
		cost: 14
	},
	{
		name: "Nachos Packet",
		category: "Packaged",
		price: 40,
		cost: 26
	},
	{
		name: "Biscuit Pack",
		category: "Packaged",
		price: 10,
		cost: 6
	},
	{
		name: "Chocolate Bar",
		category: "Packaged",
		price: 50,
		cost: 35
	},
	{
		name: "Protein Bar",
		category: "Packaged",
		price: 90,
		cost: 60
	},
	{
		name: "Dry Fruit Mix",
		category: "Packaged",
		price: 70,
		cost: 45
	},
	{
		name: "Ice Cream Cup",
		category: "Desserts",
		price: 40,
		cost: 18
	},
	{
		name: "Choco Brownie",
		category: "Desserts",
		price: 65,
		cost: 28
	},
	{
		name: "Gulab Jamun (2 pc)",
		category: "Desserts",
		price: 45,
		cost: 18
	},
	{
		name: "Fruit Bowl",
		category: "Desserts",
		price: 60,
		cost: 30
	},
	{
		name: "Match Combo (Tea + Samosa)",
		category: "Combos",
		price: 30,
		cost: 14
	},
	{
		name: "Team Combo (6 Water + Fries)",
		category: "Combos",
		price: 180,
		cost: 100
	},
	{
		name: "Evening Combo (Coffee + Puff)",
		category: "Combos",
		price: 45,
		cost: 21
	},
	{
		name: "Kids Combo (Juice + Chips)",
		category: "Combos",
		price: 70,
		cost: 40
	},
	{
		name: "Post-Match Combo (Shake + Roll)",
		category: "Combos",
		price: 200,
		cost: 112
	}
];
function buildCustomers(rand) {
	const created = `${loadTestYear() - 1}-12-01T04:00:00.000Z`;
	const list = [];
	const seen = /* @__PURE__ */ new Set();
	for (let i = 0; i < 100; i++) {
		const first = FIRST_NAMES[i % FIRST_NAMES.length];
		const last = SURNAMES[(i * 7 + Math.floor(i / SURNAMES.length)) % SURNAMES.length];
		let name = `${first} ${last}`;
		while (seen.has(name)) name = `${first} ${last} ${seen.size}`;
		seen.add(name);
		const phone = `${[
			9,
			8,
			7
		][i % 3]}${pad$1(1e8 + i * 1237, 9)}`.slice(0, 10);
		const weight = 1 / Math.pow(i + 1, .85);
		list.push({
			id: `lt-cust-${pad$1(i, 3)}`,
			name,
			phone,
			weight
		});
	}
	const totalWeight = list.reduce((s, c) => s + c.weight, 0);
	const pick = () => {
		let r = rand() * totalWeight;
		for (const c of list) {
			r -= c.weight;
			if (r <= 0) return c;
		}
		return list[0];
	};
	return {
		rows: list.map((c) => ({
			id: c.id,
			name: c.name,
			phone: c.phone,
			created_at: created
		})),
		pick
	};
}
function buildSnackItems() {
	const created = `${loadTestYear() - 1}-12-01T04:00:00.000Z`;
	return SNACK_CATALOGUE.slice(0, 50).map((s, i) => ({
		id: `lt-item-${pad$1(i, 3)}`,
		item_name: s.name,
		category: s.category,
		unit_price: s.price,
		cost_price: s.cost,
		is_active: true,
		stock_quantity: 100,
		low_stock_threshold: 15,
		created_at: created,
		stock_updated_at: created
	}));
}
var IST_OFFSET_MS = 198e5;
var isoAt = (date, hour, minute = 0) => {
	const [y, m, d] = date.split("-").map(Number);
	return (/* @__PURE__ */ new Date(Date.UTC(y, m - 1, d, hour, minute, 0) - IST_OFFSET_MS)).toISOString();
};
var dateStr = (y, m, d) => `${y}-${pad$1(m, 2)}-${pad$1(d, 2)}`;
/** Seeds exactly one calendar year, month by month (one transaction per
* month) so the UI stays responsive and can report progress. */
function monthChunksBetween(start, end) {
	const out = [];
	const d = new Date(Date.parse(start));
	d.setUTCDate(1);
	const stop = new Date(Date.parse(end));
	stop.setUTCDate(1);
	while (d <= stop) {
		const y = d.getUTCFullYear();
		const m = d.getUTCMonth() + 1;
		out.push({
			year: y,
			month: m,
			days: new Date(Date.UTC(y, m, 0)).getUTCDate()
		});
		d.setUTCMonth(d.getUTCMonth() + 1);
	}
	return out;
}
/** Count rows that are NOT load-test rows — i.e. real business data. */
async function countLiveBusinessRows() {
	return await db.customers.filter((c) => !c.id.startsWith("lt-")).count() + await db.bills.filter((b) => !b.id.startsWith("lt-")).count() + await db.turf_bookings.filter((b) => !b.id.startsWith("lt-")).count() + await db.investments.filter((r) => !r.id.startsWith("lt-")).count() + await db.teams.filter((r) => !r.id.startsWith("lt-")).count() + await db.team_players.filter((r) => !r.id.startsWith("lt-")).count() + await db.calendar_events.filter((r) => !r.id.startsWith("lt-")).count();
}
async function seedLoadTestData(mix = "light", onProgress, opts = {}) {
	const cfg = LOAD_TEST_MIXES[mix];
	const rand = mulberry32$1(20260905);
	const bookingRand = mulberry32$1(20260904);
	const salesRand = mulberry32$1(20260905);
	const billRand = mulberry32$1(20260906);
	const customerRand = mulberry32$1(20260910);
	const year = loadTestYear();
	const taxSettings = {
		...readAppSettings(),
		gstEnabled: true,
		gstRate: 18,
		customTaxes: [{
			id: "svc",
			label: "Service Charge",
			rate: 5,
			enabled: true
		}]
	};
	const liveRows = await countLiveBusinessRows();
	if (liveRows > 0 && !opts.force) throw new Error("This database has real business records. Load-test seeding is only safe on an empty (or load-test-only) database.");
	if (liveRows === 0) writeAppSettings(taxSettings);
	const previousSlotSetting = await db.app_settings.get("slot_durations");
	if (!await db.app_settings.get(LT_SLOT_DURATIONS_BACKUP_KEY)) await db.app_settings.put({
		key: LT_SLOT_DURATIONS_BACKUP_KEY,
		value: previousSlotSetting ? {
			present: true,
			value: previousSlotSetting.value
		} : { present: false },
		updated_at: nowIso()
	});
	const previousValue = previousSlotSetting?.value ?? {};
	await db.app_settings.put({
		key: "slot_durations",
		value: {
			allow_30: previousValue["allow_30"] !== false,
			allow_60: previousValue["allow_60"] !== false,
			total_courts: 3,
			court_names: Array.from({ length: 3 }, (_, i) => `Court ${i + 1}`)
		},
		updated_at: nowIso()
	});
	const { rows: customerRows, pick: pickCustomer } = buildCustomers(customerRand);
	const items = buildSnackItems();
	const stock = new Map(items.map((i) => [i.id, 100]));
	const itemWeights = items.map((_, i) => 1 / Math.pow(i + 1, .55));
	const itemWeightTotal = itemWeights.reduce((a, b) => a + b, 0);
	const pickItem = () => {
		let r = rand() * itemWeightTotal;
		for (let i = 0; i < items.length; i++) {
			r -= itemWeights[i];
			if (r <= 0) return items[i];
		}
		return items[0];
	};
	await db.transaction("rw", db.customers, db.snack_items, async () => {
		await db.customers.bulkPut(customerRows);
		await db.snack_items.bulkPut(items);
	});
	let seq = 0;
	let rowCount = customerRows.length + items.length;
	const counts = {
		bookings: 0,
		payments: 0,
		sales: 0,
		bills: 0,
		expenses: 0,
		stockHistory: 0,
		tabEntries: 0,
		receipts: 0,
		receiptHashes: 0
	};
	const bookingDayCounters = /* @__PURE__ */ new Map();
	const saleDayCounters = /* @__PURE__ */ new Map();
	const billDayCounters = /* @__PURE__ */ new Map();
	const bookingTabCharges = [];
	const anchorDate = opts.anchor ?? localDateStr();
	const monthsRequested = opts.months ?? 12;
	const startWindowDate = new Date(Date.parse(anchorDate) - Math.round(monthsRequested * 30.4375 * 864e5)).toISOString().slice(0, 10);
	const endWindowDate = new Date(Date.parse(anchorDate) + 6048e5).toISOString().slice(0, 10);
	const monthChunks = monthChunksBetween(startWindowDate, endWindowDate);
	let lastDayBills = [];
	let lastDayBookings = [];
	let lastDayCustomers = /* @__PURE__ */ new Map();
	for (let chunkIndex = 0; chunkIndex < monthChunks.length; chunkIndex++) {
		const chunk = monthChunks[chunkIndex];
		const month = chunk.month;
		const chunkYear = chunk.year;
		const daysInMonth = chunk.days;
		const bookings = [];
		const payments = [];
		const sales = [];
		const bills = [];
		const expenses = [];
		const history = [];
		const monthBillOwner = /* @__PURE__ */ new Map();
		const monthBookingOwner = /* @__PURE__ */ new Map();
		for (let day = 1; day <= daysInMonth; day++) {
			const date = dateStr(chunkYear, month, day);
			if (date < startWindowDate || date > endWindowDate) continue;
			const dow = (/* @__PURE__ */ new Date(`${date}T00:00:00Z`)).getUTCDay();
			const weekend = dow === 0 || dow === 6;
			const dayOrdinal = Math.floor((Date.parse(date) - Date.parse(startWindowDate)) / 864e5);
			const forcedCoverage = dayOrdinal >= 0 && dayOrdinal < FORCED_COVERAGE.length ? FORCED_COVERAGE[dayOrdinal] : dayOrdinal >= 180 && dayOrdinal < 180 + FORCED_COVERAGE.length ? FORCED_COVERAGE[dayOrdinal - 180] : null;
			const busy = (weekend ? 1.25 : .9) * (.75 + bookingRand() * .6);
			const consumedCells = /* @__PURE__ */ new Set();
			for (let s = 0; s < LOAD_TEST_SLOTS.length; s++) {
				const slot = LOAD_TEST_SLOTS[s];
				const slotPull = .6 + s / (LOAD_TEST_SLOTS.length - 1) * .8;
				for (let court = 1; court <= 3; court++) {
					const cellKey = `${s}:${court}`;
					if (consumedCells.has(cellKey)) continue;
					const chance = forcedCoverage && s === 0 && court === 1 ? 1 : cfg.occupancy * busy * slotPull * (court === 1 ? 1 : .7);
					if (bookingRand() > chance) continue;
					const cust = pickCustomer();
					const rate = weekend ? 1400 : 1200;
					let courtsUsed = forcedCoverage && s === 0 && court === 1 ? forcedCoverage.courts : 1;
					while (courtsUsed < 3 - court + 1 && !consumedCells.has(`${s}:${court + courtsUsed}`) && bookingRand() < .12) courtsUsed++;
					let hours = forcedCoverage && s === 0 && court === 1 ? forcedCoverage.hours : 1;
					if (!forcedCoverage && s + 1 < LOAD_TEST_SLOTS.length && bookingRand() < (weekend ? .12 : .06)) {
						let nextFree = true;
						for (let c = court; c < court + courtsUsed; c++) if (consumedCells.has(`${s + 1}:${c}`)) nextFree = false;
						if (nextFree) hours = 2;
					}
					for (let c = court; c < court + courtsUsed; c++) {
						consumedCells.add(`${s}:${c}`);
						if (hours === 2) consumedCells.add(`${s + 1}:${c}`);
					}
					const rateRow = {
						id: `loadtest-${slot.start}`,
						slot_name: slot.start,
						is_active: true,
						rate_per_hour: rate,
						rate_30: null,
						rate_60: rate
					};
					const pricePerCourt = priceForDuration(rateRow, hours * 60);
					const turfAmount = turfPrice(pricePerCourt, courtsUsed);
					const roll = bookingRand();
					const discount = forcedCoverage && s === 0 && court === 1 ? rupees(forcedCoverage.discount === 10 ? turfAmount * .1 : forcedCoverage.discount) : roll < .6 ? 0 : roll < .85 ? rupees(turfAmount * (.05 + bookingRand() * .15)) : 100;
					const total = Math.max(0, rupees(turfAmount - discount));
					const scenario = forcedCoverage && s === 0 && court === 1 ? forcedCoverage.scenario : pickBookingScenario(bookingRand);
					const legacy = scenario === "B14";
					const gross = total + (legacy ? 0 : freezeTax(total, taxSettings).taxAmount);
					const advanceFraction = [
						0,
						.3,
						.5,
						.7,
						1
					][Math.floor(bookingRand() * 5)];
					const createdDays = Math.min(7, 1 + Math.floor(bookingRand() * 7));
					const createdDate = (/* @__PURE__ */ new Date(Date.parse(date) - createdDays * 864e5)).toISOString().slice(0, 10);
					const createdAt = isoAt(createdDate, 9, (s * 7 + court) % 60);
					let entries = [];
					let collections = [];
					let tabDue = 0;
					let status;
					let isRefundable;
					let notes = "load-test";
					if (legacy) {
						const rawAdvance = rupees(total * advanceFraction);
						entries = [];
						status = rawAdvance >= total && total > 0 ? "Completed" : rawAdvance > 0 ? "Confirmed" : "Confirmed";
					} else if (scenario === "B9") {
						entries = singleCollection(rupees(gross * (bookingRand() < .34 ? .3 : bookingRand() < .5 ? .5 : 1)), bookingRand);
						collections = entries.length ? [{
							receivedAt: createdAt,
							entries
						}] : [];
						status = "Cancelled";
					} else if (scenario === "B10") {
						entries = singleCollection(rupees(gross * (bookingRand() < .5 ? .3 : .5)), bookingRand);
						collections = entries.length ? [{
							receivedAt: createdAt,
							entries
						}] : [];
						status = "Cancelled";
						isRefundable = true;
					} else if (scenario === "B11") {
						entries = bookingRand() < .5 ? [] : singleCollection(rupees(gross * .5), bookingRand);
						collections = entries.length ? [{
							receivedAt: createdAt,
							entries
						}] : [];
						status = "No-show";
					} else if (scenario === "B8") {
						const adv = rupees(gross * advanceFraction);
						entries = adv > 0 ? bookingRand() < .5 ? singleCollection(adv, bookingRand) : splitCollection(adv, bookingRand) : [];
						collections = entries.length ? [{
							receivedAt: createdAt,
							entries
						}] : [];
						tabDue = Math.max(0, gross - adv);
						status = "Completed";
						notes += ` · ₹${tabDue} moved to tab`;
					} else if (scenario === "B7") {
						const adv = rupees(gross * (bookingRand() < .5 ? .3 : .5));
						entries = adv > 0 ? singleCollection(adv, bookingRand) : [];
						collections = entries.length ? [{
							receivedAt: createdAt,
							entries: [...entries]
						}] : [];
						if (bookingRand() < .55) {
							const later = new Date(Date.parse(date) + Math.min(45, 7 + Math.floor(bookingRand() * 38)) * 864e5).toISOString().slice(0, 10);
							if (later <= endWindowDate) {
								const laterEntries = singleCollection(Math.min(gross - adv, rupees((gross - adv) * .5)), bookingRand);
								entries.push(...laterEntries);
								if (laterEntries.length) collections.push({
									receivedAt: isoAt(later, 12, 0),
									entries: laterEntries
								});
							}
						}
						status = "Confirmed";
					} else if (scenario === "B6") {
						entries = splitCollection(gross, bookingRand);
						collections = entries.length ? [{
							receivedAt: createdAt,
							entries
						}] : [];
						status = "Completed";
					} else if (scenario === "B5") {
						const adv = rupees(gross * .5);
						const a = splitCollection(adv, bookingRand);
						const b = splitCollection(gross - adv, bookingRand);
						entries = [...a, ...b];
						collections = [];
						if (a.length) collections.push({
							receivedAt: createdAt,
							entries: a
						});
						if (b.length) collections.push({
							receivedAt: isoAt(date, 18, 0),
							entries: b
						});
						status = "Completed";
					} else if (scenario === "B4") {
						const adv = rupees(gross * .5);
						const a = singleCollection(adv, bookingRand);
						const b = splitCollection(gross - adv, bookingRand);
						entries = [...a, ...b];
						collections = [];
						if (a.length) collections.push({
							receivedAt: createdAt,
							entries: a
						});
						if (b.length) collections.push({
							receivedAt: isoAt(date, 18, 0),
							entries: b
						});
						status = "Completed";
					} else if (scenario === "B3") {
						const adv = rupees(gross * .5);
						const a = splitCollection(adv, bookingRand);
						const b = singleCollection(gross - adv, bookingRand);
						entries = [...a, ...b];
						collections = [];
						if (a.length) collections.push({
							receivedAt: createdAt,
							entries: a
						});
						if (b.length) collections.push({
							receivedAt: isoAt(date, 18, 0),
							entries: b
						});
						status = "Completed";
					} else if (scenario === "B2") {
						const adv = rupees(gross * .5);
						const a = singleCollection(adv, bookingRand);
						const b = singleCollection(gross - adv, bookingRand);
						entries = [...a, ...b];
						collections = [];
						if (a.length) collections.push({
							receivedAt: createdAt,
							entries: a
						});
						if (b.length) collections.push({
							receivedAt: isoAt(date, 18, 0),
							entries: b
						});
						status = "Completed";
					} else {
						entries = singleCollection(gross, bookingRand);
						collections = entries.length ? [{
							receivedAt: isoAt(date, 18, 0),
							entries
						}] : [];
						status = "Completed";
					}
					if (collections.length > 1 && [
						"B2",
						"B3",
						"B4",
						"B5"
					].includes(scenario) && bookingRand() < .05) {
						const previous = createdDate;
						const next = new Date(Date.parse(date) + 1728e6).toISOString().slice(0, 10);
						if (previous.slice(0, 7) !== date.slice(0, 7) && previous >= startWindowDate && previous <= anchorDate) collections[0].receivedAt = isoAt(previous, 12, 0);
						else if (next.slice(0, 7) !== date.slice(0, 7) && next <= anchorDate && next <= endWindowDate) collections[collections.length - 1].receivedAt = isoAt(next, 18, 0);
					}
					if (date > anchorDate) {
						entries = [];
						collections = [];
						tabDue = 0;
						status = "Confirmed";
					}
					if (scenario === "B9" || scenario === "B10" || scenario === "B11") tabDue = 0;
					const collected = entries.reduce((n, e) => n + e.amount, 0);
					const advancePaid = scenario === "B8" ? gross : legacy ? rupees(total * advanceFraction) : collected;
					if (status !== "Cancelled" && status !== "No-show" && scenario !== "B8" && !legacy) status = collected >= gross ? "Completed" : "Confirmed";
					const tax = legacy ? null : freezeTax(total, taxSettings);
					seq++;
					const id = `lt-bk-${pad$1(seq)}`;
					const dayCounter = (bookingDayCounters.get(date) ?? 0) + 1;
					bookingDayCounters.set(date, dayCounter);
					const row = {
						id,
						booking_no: `LT-INV-${date}-${pad$1(dayCounter, 4)}`,
						booking_date: date,
						customer_name: cust.name,
						phone: cust.phone,
						slot_name: weekend ? "Weekends" : "Weekdays",
						hours,
						rate_per_hour: rate,
						total_amount: total,
						...tax ? {
							tax_amount: tax.taxAmount,
							tax_lines: tax.taxLines
						} : {},
						advance_paid: advancePaid,
						payment_mode: legacy ? bookingRand() < .25 ? "Pending" : [
							"Cash",
							"UPI",
							"Card"
						][Math.floor(bookingRand() * 3)] : collections.length ? primaryMode(collections[collections.length - 1].entries) : "Pending",
						status,
						...isRefundable !== void 0 ? { is_refundable: isRefundable } : {},
						discount,
						notes,
						start_time: slot.start,
						end_time: hours === 2 ? LOAD_TEST_SLOTS[s + 1].end : slot.end,
						courts: courtsUsed,
						court_ids: Array.from({ length: courtsUsed }, (_, i) => `c${court + i}`),
						snacks: [],
						snacks_total: 0,
						turf_amount: turfAmount,
						created_at: createdAt,
						merged_into_bill_id: null
					};
					bookings.push(row);
					monthBookingOwner.set(id, cust);
					if (collections.length && !legacy) for (let ci = 0; ci < collections.length; ci++) {
						const c = collections[ci];
						payments.push(...bookingPaymentRows(id, seq * 100 + ci, c.receivedAt, c.entries));
					}
					if (tabDue > 0) bookingTabCharges.push({
						row,
						cust,
						due: tabDue
					});
				}
			}
			const saleCount = Math.max(0, Math.round(cfg.sales * (weekend ? 1.4 : 1) * (.6 + salesRand())));
			for (let n = 0; n < saleCount; n++) {
				const cust = salesRand() < .1 ? null : pickCustomer();
				const lineCount = 1 + Math.floor(salesRand() * 3);
				const lines = [];
				let total = 0, profit = 0;
				for (let l = 0; l < lineCount; l++) {
					const item = pickItem();
					const have = stock.get(item.id) ?? 0;
					if (have <= 0) continue;
					const qty = Math.min(have, 1 + Math.floor(salesRand() * 3));
					const amount = rupees(item.unit_price * qty);
					lines.push({
						item_name: item.item_name,
						qty,
						unit_price: item.unit_price,
						cost_price: item.cost_price,
						amount
					});
					total += amount;
					profit += rupees((item.unit_price - item.cost_price) * qty);
					const next = have - qty;
					stock.set(item.id, next);
					history.push({
						id: `lt-sh-${pad$1(++seq)}`,
						item_id: item.id,
						item_name: item.item_name,
						delta: -qty,
						previous_quantity: have,
						new_quantity: next,
						created_at: isoAt(date, 13, (n * 3 + l) % 60),
						reason: "sale"
					});
				}
				if (!lines.length) continue;
				const scenarioRoll = salesRand();
				const scenario = scenarioRoll < .5 ? "cash" : scenarioRoll < .75 ? "upi" : scenarioRoll < .87 ? "split" : scenarioRoll < .94 ? "tab" : scenarioRoll < .97 ? "void" : scenarioRoll < .98 ? "corrected" : "merged";
				const isCancelled = scenario === "void";
				if (isCancelled) for (const line of lines) {
					const item = items.find((i) => i.item_name === line.item_name);
					const have = stock.get(item.id) ?? 0;
					const next = have + line.qty;
					stock.set(item.id, next);
					history.push({
						id: `lt-sh-${pad$1(++seq)}`,
						item_id: item.id,
						item_name: item.item_name,
						delta: line.qty,
						previous_quantity: have,
						new_quantity: next,
						created_at: isoAt(date, 14, n * 3 % 60),
						reason: "sale_reversal"
					});
				}
				const tax = freezeTax(total, taxSettings);
				seq++;
				const id = `lt-sale-${pad$1(seq)}`;
				const dayNo = (saleDayCounters.get(date) ?? 0) + 1;
				saleDayCounters.set(date, dayNo);
				let mode = "Cash";
				let paymentEntries = [];
				if (scenario === "cash") {
					mode = "Cash";
					paymentEntries = [{
						amount: rupees(total + tax.taxAmount),
						mode: "Cash"
					}];
				} else if (scenario === "upi") {
					mode = "UPI";
					paymentEntries = [{
						amount: rupees(total + tax.taxAmount),
						mode: "UPI"
					}];
				} else if (scenario === "split" || scenario === "corrected") {
					mode = "UPI";
					const gross = rupees(total + tax.taxAmount);
					const cash = rupees(gross * (.25 + salesRand() * .25));
					paymentEntries = [{
						amount: cash,
						mode: "Cash"
					}, {
						amount: gross - cash,
						mode: "UPI"
					}];
				} else if (scenario === "tab" && cust) mode = "On tab";
				else if (scenario === "void") mode = "Cash";
				else {
					mode = "Cash";
					paymentEntries = [{
						amount: rupees(total + tax.taxAmount),
						mode: "Cash"
					}];
				}
				const row = {
					id,
					bill_no: `LT-SB-${date}-${pad$1(dayNo, 4)}`,
					sale_date: date,
					customer_name: cust ? cust.name : "Walk-in",
					items: lines,
					total: rupees(total),
					tax_amount: tax.taxAmount,
					tax_lines: tax.taxLines,
					profit: rupees(profit),
					payment_mode: mode,
					notes: "load-test",
					booking_id: null,
					booking_no: null,
					created_at: isoAt(date, 13, n % 60),
					merged_into_bill_id: null,
					...isCancelled ? { cancelled: true } : {}
				};
				sales.push(row);
				if (paymentEntries.length && !isCancelled && mode !== "On tab") payments.push(...paymentEntries.map((e, i) => ({
					id: `lt-pay-${pad$1(++seq, 7)}`,
					parent_type: "snack_sale",
					parent_id: id,
					amount: e.amount,
					mode: e.mode,
					received_at: date,
					created_at: isoAt(date, 13, (n + i) % 60)
				})));
				if (scenario === "tab" && cust) {}
			}
			const billCount = Math.round(cfg.bills * (billRand() < .5 ? 1 : 2));
			for (let n = 0; n < billCount; n++) {
				const cust = pickCustomer();
				const base = 400 + Math.floor(billRand() * 18) * 100;
				const discount = billRand() < .7 ? 0 : rupees(base * (.05 + billRand() * .15));
				const total = Math.max(0, rupees(base - discount));
				const gross = rupees(total + freezeTax(total, taxSettings).taxAmount);
				const r = billRand();
				const scenario = r < .26 ? "single" : r < .38 ? "split" : r < .52 ? "later" : r < .66 ? "partial" : r < .88 ? "unpaid" : r < .91 ? "cancelled" : r < .95 ? "merged" : "legacy";
				const tax = scenario === "legacy" ? void 0 : freezeTax(total, taxSettings);
				const id = `lt-bill-${++seq}`;
				const dayNo = (billDayCounters.get(date) ?? 0) + 1;
				billDayCounters.set(date, dayNo);
				let entries = [];
				if (scenario === "single") entries = [{
					amount: gross,
					mode: SINGLE_BILL_MODES[Math.floor(billRand() * 3)] ?? "Cash"
				}];
				else if (scenario === "split") {
					const cash = rupees(gross * (.25 + billRand() * .3));
					entries = [{
						amount: cash,
						mode: "Cash"
					}, {
						amount: gross - cash,
						mode: billRand() < .5 ? "UPI" : "Card"
					}];
				} else if (scenario === "later") entries = [{
					amount: rupees(gross * (.3 + billRand() * .3)),
					mode: "Cash"
				}];
				else if (scenario === "partial") entries = [{
					amount: rupees(gross * (.25 + billRand() * .25)),
					mode: "UPI"
				}];
				else if (scenario === "legacy") entries = [];
				else entries = [];
				const paid = entries.reduce((a, e) => a + e.amount, 0);
				const status = scenario === "cancelled" ? "cancelled" : scenario === "legacy" ? "paid" : paid >= gross ? "paid" : paid > 0 ? "partial" : "unpaid";
				const row = {
					id,
					invoice_no: `LT-INV-${date}-${pad$1(dayNo, 4)}`,
					customer_name: cust.name,
					customer_phone: cust.phone,
					items: [{
						item: "Turf + snacks",
						rate: base,
						qty: 1,
						total: base,
						unit: "hr"
					}],
					subtotal: base,
					discount,
					total,
					...tax ? {
						tax_amount: tax.taxAmount,
						tax_lines: tax.taxLines
					} : {},
					amount_paid: paid,
					status,
					payment_mode: paid ? primaryMode(entries) : null,
					bill_date: isoAt(date, 19, n % 60),
					created_at: isoAt(date, 19, n % 60)
				};
				bills.push(row);
				monthBillOwner.set(id, cust);
				if (entries.length) {
					payments.push(...entries.map((e, i) => ({
						id: `lt-pay-${pad$1(++seq, 7)}`,
						parent_type: "bill",
						parent_id: id,
						amount: e.amount,
						mode: e.mode,
						received_at: isoAt(date, 19, i),
						created_at: isoAt(date, 19, i)
					})));
					if (scenario === "later") payments.push({
						id: `lt-pay-${pad$1(++seq, 7)}`,
						parent_type: "bill",
						parent_id: id,
						amount: gross - paid,
						mode: "UPI",
						received_at: isoAt(dateStr(chunkYear, month, Math.min(daysInMonth, day + 1)), 20, 0),
						created_at: isoAt(dateStr(chunkYear, month, Math.min(daysInMonth, day + 1)), 20, 0)
					});
				}
			}
			if (rand() < cfg.expenses) {
				const turfCategories = [
					"Maintenance",
					"Electricity",
					"Rent",
					"Staff Wages",
					"Equipment",
					"Transport",
					"Other"
				];
				const snackCategories = [
					"Raw Material",
					"Staff Wages",
					"Electricity",
					"Transport",
					"Other"
				];
				const business = rand() < .5 ? "Turf" : "Snacks";
				const categories = business === "Turf" ? turfCategories : snackCategories;
				seq++;
				const expenseAmount = rupees(200 + rand() * 3e3);
				const expenseMode = rand() < .55 ? "Cash" : rand() < .7 ? "UPI" : "Card";
				const expenseCash = expenseMode === "Cash" ? null : rand() < .25 ? rupees(expenseAmount * (.1 + rand() * .4)) : 0;
				expenses.push({
					id: `lt-exp-${pad$1(seq)}`,
					expense_no: `LT-TX-${pad$1(seq)}`,
					business,
					category: categories[Math.floor(rand() * categories.length)],
					description: "Load test expense",
					note: null,
					amount: expenseAmount,
					spent_at: date,
					receipt_path: null,
					created_at: isoAt(date, 11, 0),
					payment_mode: expenseMode,
					cash_part: expenseCash
				});
			}
		}
		const restockDate = dateStr(chunkYear, month, daysInMonth);
		if (restockDate >= startWindowDate && restockDate <= endWindowDate) for (const item of items) {
			const have = stock.get(item.id) ?? 0;
			if (have > item.low_stock_threshold) continue;
			const next = 100;
			stock.set(item.id, next);
			history.push({
				id: `lt-sh-${pad$1(++seq)}`,
				item_id: item.id,
				item_name: item.item_name,
				delta: next - have,
				previous_quantity: have,
				new_quantity: next,
				created_at: isoAt(restockDate, 20, 0),
				reason: "purchase"
			});
		}
		const quarterMonths = [
			1,
			4,
			7,
			10
		];
		const batchNoBase = Math.floor(monthChunks.findIndex((m) => m.year === year && m.month === month) / 3);
		if (quarterMonths.includes(month)) {
			const takeDate = dateStr(chunkYear, month, Math.min(15, daysInMonth));
			if (takeDate >= startWindowDate && takeDate <= endWindowDate) {
				const batchId = `lt-batch-${String(batchNoBase + 1).padStart(3, "0")}`;
				for (const item of items) {
					const have = stock.get(item.id) ?? 0;
					const jitter = (item.id.charCodeAt(item.id.length - 1) + month + chunkYear) % 7 - 3;
					const next = Math.max(0, have + jitter);
					stock.set(item.id, next);
					history.push({
						id: `lt-sh-${pad$1(++seq)}`,
						item_id: item.id,
						item_name: item.item_name,
						delta: next - have,
						previous_quantity: have,
						new_quantity: next,
						created_at: isoAt(takeDate, 18, 0),
						reason: "stock_take",
						batch_id: batchId
					});
				}
			}
		}
		await db.transaction("rw", [
			db.turf_bookings,
			db.snack_sales,
			db.bills,
			db.payments,
			db.expenses,
			db.snack_stock_history
		], async () => {
			if (bookings.length) await db.turf_bookings.bulkPut(bookings);
			if (sales.length) await db.snack_sales.bulkPut(sales);
			if (bills.length) await db.bills.bulkPut(bills);
			if (payments.length) await db.payments.bulkPut(payments);
			if (expenses.length) await db.expenses.bulkPut(expenses);
			if (history.length) await db.snack_stock_history.bulkPut(history);
		});
		counts.bookings += bookings.length;
		counts.payments += payments.length;
		counts.sales += sales.length;
		counts.bills += bills.length;
		counts.expenses += expenses.length;
		counts.stockHistory += history.length;
		rowCount += bookings.length + payments.length + sales.length + bills.length + expenses.length + history.length;
		if (chunkIndex === monthChunks.length - 1) {
			lastDayBills = bills;
			lastDayBookings = bookings;
			lastDayCustomers = new Map([...monthBillOwner, ...monthBookingOwner]);
		}
		onProgress?.({
			month: chunkIndex + 1,
			months: monthChunks.length,
			rows: rowCount
		});
		await new Promise((r) => setTimeout(r, 0));
	}
	{
		const monthKeys = monthChunks.map((m) => `${m.year}-${pad$1(m.month, 2)}`);
		const recurring = [
			{
				id: `lt-rec-rent`,
				title: "Rent",
				business: "Turf",
				category: "Rent",
				amount: 5e3,
				day_of_month: 1,
				is_active: true,
				last_posted_month: null,
				created_at: isoAt(startWindowDate, 6, 0)
			},
			{
				id: `lt-rec-electricity`,
				title: "Electricity",
				business: "Turf",
				category: "Electricity",
				amount: 1800,
				day_of_month: 5,
				is_active: true,
				last_posted_month: null,
				created_at: isoAt(startWindowDate, 6, 1)
			},
			{
				id: `lt-rec-wages`,
				title: "Staff Wages",
				business: "Turf",
				category: "Staff Wages",
				amount: 7e3,
				day_of_month: 28,
				is_active: true,
				last_posted_month: null,
				created_at: isoAt(startWindowDate, 6, 2)
			}
		];
		const budgets = monthKeys.map((month, i) => ({
			id: `lt-budget-${month}`,
			month,
			amount: rupees(18e3 + i % 4 * 1e3),
			created_at: isoAt(`${month}-01`, 6, 10)
		}));
		const recExpenses = [];
		for (const month of monthKeys) {
			const [yy, mm] = month.split("-").map(Number);
			const lastDay = new Date(Date.UTC(yy, mm, 0)).getUTCDate();
			for (let i = 0; i < recurring.length; i++) {
				const r = recurring[i];
				const date = dateStr(yy, mm, Math.min(r.day_of_month, lastDay));
				if (date < startWindowDate || date > anchorDate) continue;
				recExpenses.push({
					id: `lt-exp-rec-${month}-${i + 1}`,
					expense_no: `LT-TX-${date}-${String(900 + i + 1).padStart(4, "0")}`,
					business: r.business,
					category: r.category,
					description: r.title,
					note: "Auto-added recurring expense",
					amount: r.amount,
					spent_at: date,
					receipt_path: null,
					created_at: isoAt(date, 7, i),
					payment_mode: "Cash",
					cash_part: null
				});
				r.last_posted_month = month;
			}
		}
		const expenses = await db.expenses.where("id").startsWith("lt-").toArray();
		expenses.push(...recExpenses);
		const receipts = [];
		const hashes = [];
		for (const e of expenses) {
			const rr = await makeReceiptRows(e);
			e.receipt_path = rr.path;
			receipts.push({
				path: rr.path,
				blob: rr.blob,
				created_at: e.created_at
			});
			hashes.push(rr.hash);
		}
		const rates = [{
			id: `lt-rate-weekdays`,
			slot_name: "Weekdays",
			rate_per_hour: 1200,
			rate_30: null,
			rate_60: 1200,
			allow_30: false,
			allow_60: true,
			is_active: true,
			created_at: isoAt(startWindowDate, 6, 20)
		}, {
			id: `lt-rate-weekends`,
			slot_name: "Weekends",
			rate_per_hour: 1400,
			rate_30: null,
			rate_60: 1400,
			allow_30: false,
			allow_60: true,
			is_active: true,
			created_at: isoAt(startWindowDate, 6, 21)
		}];
		await db.transaction("rw", [
			db.expenses,
			db.receipts,
			db.receipt_hashes,
			db.recurring_expenses,
			db.expense_budgets,
			db.turf_rates
		], async () => {
			await db.expenses.bulkPut(expenses);
			await db.receipts.bulkPut(receipts);
			await db.receipt_hashes.bulkPut(hashes);
			await db.recurring_expenses.bulkPut(recurring);
			await db.expense_budgets.bulkPut(budgets);
			await db.turf_rates.bulkPut(rates);
		});
		counts.expenses += recExpenses.length;
		counts.receipts += receipts.length;
		counts.receiptHashes += hashes.length;
		rowCount += recExpenses.length + receipts.length + hashes.length + recurring.length + budgets.length + rates.length;
	}
	{
		const allBookings = await db.turf_bookings.where("id").startsWith("lt-").toArray();
		const allSales = await db.snack_sales.where("id").startsWith("lt-").toArray();
		const eligibleBookings = allBookings.filter((b) => !b.merged_into_bill_id && b.status !== "Cancelled" && b.status !== "No-show");
		const eligibleSales = allSales.filter((s) => !s.merged_into_bill_id && !s.cancelled);
		const usedB = /* @__PURE__ */ new Set();
		const usedS = /* @__PURE__ */ new Set();
		const billRows = [];
		const copiedPayments = [];
		const pairs = Math.max(1, Math.floor(eligibleSales.length * .02));
		for (let i = 0; i < eligibleSales.length && billRows.length < pairs; i++) {
			const sale = eligibleSales[i];
			const booking = eligibleBookings.find((b) => !usedB.has(b.id) && b.customer_name === sale.customer_name && b.booking_date === sale.sale_date);
			if (!booking || usedS.has(sale.id)) continue;
			usedB.add(booking.id);
			usedS.add(sale.id);
			const taxable = rupees(booking.total_amount + sale.total);
			const tax = freezeTax(taxable, taxSettings);
			const gross = rupees(taxable + tax.taxAmount);
			const sourcePayments = await db.payments.filter((p) => p.parent_type === "turf_booking" && p.parent_id === booking.id || p.parent_type === "snack_sale" && p.parent_id === sale.id).toArray();
			const collected = sourcePayments.reduce((a, p) => a + p.amount, 0);
			const id = `lt-bill-merge-${String(billRows.length + 1).padStart(5, "0")}`;
			const date = sale.sale_date;
			const dayNo = (billDayCounters.get(date) ?? 0) + 1;
			billDayCounters.set(date, dayNo);
			const bill = {
				id,
				invoice_no: `LT-INV-${date}-${pad$1(dayNo, 4)}`,
				customer_name: sale.customer_name ?? booking.customer_name,
				customer_phone: booking.phone ?? null,
				items: [{
					item: "Merged turf + snacks",
					booking_id: booking.id,
					sale_id: sale.id
				}],
				subtotal: taxable,
				discount: 0,
				total: taxable,
				tax_amount: tax.taxAmount,
				tax_lines: tax.taxLines,
				amount_paid: Math.min(collected, gross),
				status: collected >= gross ? "paid" : collected > 0 ? "partial" : "unpaid",
				payment_mode: null,
				bill_date: isoAt(date, 19, 0),
				created_at: isoAt(date, 19, 0)
			};
			billRows.push(bill);
			let copiedTotal = 0;
			for (let j = 0; j < sourcePayments.length && copiedTotal < gross; j++) {
				const p = sourcePayments[j];
				const amount = Math.min(p.amount, gross - copiedTotal);
				if (amount <= 0) continue;
				copiedTotal += amount;
				copiedPayments.push({
					...p,
					id: `lt-pay-merge-${String(copiedPayments.length + 1).padStart(7, "0")}`,
					parent_type: "bill",
					parent_id: id,
					amount,
					created_at: new Date(Date.parse(p.created_at) + 1).toISOString()
				});
			}
			booking.merged_into_bill_id = id;
			sale.merged_into_bill_id = id;
		}
		if (billRows.length) {
			await db.transaction("rw", db.turf_bookings, db.snack_sales, db.bills, db.payments, async () => {
				await db.turf_bookings.bulkPut(eligibleBookings.filter((b) => usedB.has(b.id)));
				await db.snack_sales.bulkPut(eligibleSales.filter((s) => usedS.has(s.id)));
				await db.bills.bulkPut(billRows);
				if (copiedPayments.length) await db.payments.bulkPut(copiedPayments);
			});
			counts.bills += billRows.length;
			counts.payments += copiedPayments.length;
			rowCount += billRows.length + copiedPayments.length;
		}
	}
	{
		const bs = await db.turf_bookings.where("id").startsWith("lt-").toArray();
		const ss = await db.snack_sales.where("id").startsWith("lt-").toArray();
		const used = /* @__PURE__ */ new Set();
		const links = [];
		for (const sale of ss.filter((x) => x.customer_name && !x.cancelled && !x.merged_into_bill_id)) {
			const target = bs.find((b) => !used.has(b.id) && !b.merged_into_bill_id && b.customer_name === sale.customer_name && b.booking_date === sale.sale_date);
			if (target && (parseInt(sale.id.replace(/\D/g, ""), 10) || 0) % 12 < 1) {
				sale.booking_id = target.id;
				sale.booking_no = target.booking_no;
				used.add(target.id);
				links.push(sale);
			}
		}
		if (links.length) await db.snack_sales.bulkPut(links);
	}
	{
		const [anchorYear, anchorMonth, anchorDay] = anchorDate.split("-").map(Number);
		const taggedPayments = await db.payments.where("id").startsWith("lt-").toArray();
		const taggedExpenses = await db.expenses.where("id").startsWith("lt-").toArray();
		const closes = [];
		const histories = [];
		for (let offset = 60; offset >= 1; offset--) {
			const d = new Date(Date.UTC(anchorYear, anchorMonth - 1, anchorDay - offset));
			const day = `${d.getUTCFullYear()}-${pad$1(d.getUTCMonth() + 1, 2)}-${pad$1(d.getUTCDate(), 2)}`;
			const cashIn = taggedPayments.filter((p) => String(p.received_at).slice(0, 10) === day && p.mode === "Cash").reduce((a, p) => a + p.amount, 0);
			const cashOut = taggedExpenses.filter((e) => e.spent_at === day).reduce((a, e) => a + (e.payment_mode === "Cash" ? e.amount : e.cash_part ?? 0), 0);
			const expected = rupees(cashIn - cashOut);
			const variance = offset % 5 === 0 ? offset * 17 % 101 - 50 : 0;
			const counted = expected + variance;
			const id = `lt-day-close-${day}`;
			closes.push({
				id,
				day,
				expected_in_drawer: expected,
				counted_cash: counted,
				variance,
				note: variance ? "Load test count amendment" : null,
				closed_at: isoAt(day, 21, 0),
				created_at: isoAt(day, 21, 0)
			});
			if (offset % 12 === 0) histories.push({
				id: `lt-day-close-history-${day}`,
				day,
				previous_expected_in_drawer: expected,
				previous_counted_cash: expected,
				previous_variance: 0,
				previous_note: null,
				previous_closed_at: isoAt(day, 21, 0),
				amended_at: isoAt(day, 21, 5)
			});
		}
		await db.transaction("rw", db.day_closes, db.day_close_history, async () => {
			if (closes.length) await db.day_closes.bulkPut(closes);
			if (histories.length) await db.day_close_history.bulkPut(histories);
		});
	}
	await db.transaction("rw", db.snack_items, async () => {
		for (const item of items) await db.snack_items.update(item.id, {
			stock_quantity: stock.get(item.id) ?? 0,
			stock_updated_at: isoAt(endWindowDate, 20, 0)
		});
	});
	const lastDate = endWindowDate;
	const tabs = /* @__PURE__ */ new Map();
	const entries = [];
	let tabSeq = 0;
	const chargeFor = (cust, amount, business, refType, refId) => {
		const value = rupees(amount);
		if (value <= 0) return;
		const key = tabKey(cust.name, cust.phone);
		let tab = tabs.get(key);
		if (!tab) {
			tab = {
				id: `lt-tab-${pad$1(tabs.size, 3)}`,
				customer_key: key,
				customer_name: cust.name,
				phone: cust.phone,
				status: "open",
				opened_at: isoAt(lastDate, 21, 0),
				closed_at: null,
				created_at: isoAt(lastDate, 21, 0)
			};
			tabs.set(key, tab);
		}
		entries.push({
			id: `lt-tabentry-${pad$1(++tabSeq, 3)}`,
			tab_id: tab.id,
			customer_key: key,
			kind: "charge",
			business,
			amount: value,
			note: "Load test — moved to dues",
			ref_type: refType,
			ref_id: refId,
			source_ref_type: null,
			source_ref_id: null,
			payment_mode: null,
			entry_date: lastDate,
			created_at: isoAt(lastDate, 21, 0)
		});
	};
	const taggedSalesForTabs = await db.snack_sales.where("id").startsWith("lt-").toArray();
	for (const sale of taggedSalesForTabs.filter((s) => s.payment_mode === "On tab" && !s.cancelled && !s.merged_into_bill_id)) {
		const cust = customerRows.find((c) => c.name === sale.customer_name);
		if (cust) chargeFor(cust, sale.total + (sale.tax_amount ?? 0), "Snacks", "snack_sale", sale.id);
	}
	for (const c of bookingTabCharges) chargeFor(c.cust, c.due, "Turf", TAB_REF_TURF_BOOKING, c.row.id);
	for (let i = 0; i < bookingTabCharges.length; i += 2) {
		const c = bookingTabCharges[i];
		const key = tabKey(c.cust.name, c.cust.phone);
		const tab = tabs.get(key);
		if (!tab) continue;
		const settleDate = new Date(Date.parse(c.row.booking_date) + 12096e5).toISOString().slice(0, 10);
		if (settleDate > anchorDate) continue;
		const cash = rupees(c.due * .4);
		const online = c.due - cash;
		const parts = [...cash > 0 ? [{
			amount: cash,
			mode: "Cash"
		}] : [], ...online > 0 ? [{
			amount: online,
			mode: "UPI"
		}] : []];
		for (let pi = 0; pi < parts.length; pi++) {
			const part = parts[pi];
			entries.push({
				id: `lt-tabentry-${pad$1(++tabSeq, 3)}`,
				tab_id: tab.id,
				customer_key: key,
				kind: "payment",
				business: "Shared",
				amount: part.amount,
				note: pi === parts.length - 1 ? "Final settlement" : null,
				ref_type: null,
				ref_id: null,
				source_ref_type: null,
				source_ref_id: null,
				payment_mode: part.mode,
				entry_date: settleDate,
				created_at: new Date(Date.parse(isoAt(settleDate, 12, 0)) + pi).toISOString()
			});
		}
	}
	const dayFirst = (rows, onDay) => [...rows.filter(onDay), ...rows.filter((r) => !onDay(r))];
	const billCandidates = dayFirst(lastDayBills, (b) => b.created_at.slice(0, 10) === lastDate).filter((b) => b.status !== "paid" && b.status !== "cancelled" && b.total - b.amount_paid > 0);
	const bookingCandidates = dayFirst(lastDayBookings, (b) => b.booking_date === lastDate).filter((b) => b.status !== "Cancelled" && b.total_amount - b.advance_paid > 0);
	const billsToTab = billCandidates.slice(0, Math.ceil(6 / 2));
	const bookingsToTab = bookingCandidates.slice(0, 6 - billsToTab.length);
	for (const b of billsToTab) {
		const cust = lastDayCustomers.get(b.id);
		if (cust) chargeFor(cust, b.total - b.amount_paid, "Snacks", TAB_REF_BILL, b.id);
	}
	for (const b of bookingsToTab) {
		const cust = lastDayCustomers.get(b.id);
		if (cust) chargeFor(cust, b.total_amount - b.advance_paid, "Turf", TAB_REF_TURF_BOOKING, b.id);
	}
	const manualEntry = (cust, kind, amount, business, date, note) => {
		const value = rupees(amount);
		if (value <= 0) return;
		const key = tabKey(cust.name, cust.phone);
		let tab = tabs.get(key);
		if (!tab) {
			tab = {
				id: `lt-tab-${pad$1(tabs.size, 3)}`,
				customer_key: key,
				customer_name: cust.name,
				phone: cust.phone,
				status: "open",
				opened_at: isoAt(date, 12, 0),
				closed_at: null,
				created_at: isoAt(date, 12, 0)
			};
			tabs.set(key, tab);
		}
		entries.push({
			id: `lt-tabentry-${pad$1(++tabSeq, 3)}`,
			tab_id: tab.id,
			customer_key: key,
			kind,
			business,
			amount: value,
			note,
			ref_type: null,
			ref_id: null,
			source_ref_type: null,
			source_ref_id: null,
			payment_mode: kind === "payment" ? "Cash" : null,
			entry_date: date,
			created_at: isoAt(date, 12, 0)
		});
	};
	const regular1 = customerRows[0];
	const regular2 = customerRows[1];
	manualEntry(regular1, "charge", 800, "Turf", dateStr(year, 6, 10), "Load test — manual due");
	manualEntry(regular1, "payment", 800, "Shared", dateStr(year, 6, 17), "Load test — settled");
	const closedTab = tabs.get(tabKey(regular1.name, regular1.phone));
	if (closedTab) {
		closedTab.status = "closed";
		closedTab.closed_at = isoAt(dateStr(year, 6, 17), 12, 0);
	}
	manualEntry(regular2, "charge", 1200, "Snacks", dateStr(year, 3, 5), "Load test — manual due");
	manualEntry(regular2, "payment", 500, "Shared", dateStr(year, 3, 20), "Load test — part payment");
	if (entries.length) await db.transaction("rw", db.customer_tabs, db.tab_entries, async () => {
		await db.customer_tabs.bulkPut([...tabs.values()]);
		await db.tab_entries.bulkPut(entries);
	});
	counts.tabEntries = entries.length;
	rowCount += entries.length + tabs.size;
	{
		const tabCash = /* @__PURE__ */ new Map();
		for (const e of entries) if (e.kind === "payment" && !e.ref_type && (e.payment_mode ?? "Cash") === "Cash") tabCash.set(e.entry_date, (tabCash.get(e.entry_date) ?? 0) + rupees(e.amount));
		const closesNow = (await db.day_closes.where("id").startsWith("lt-").toArray()).filter((c) => tabCash.has(c.day));
		const historyNow = (await db.day_close_history.where("id").startsWith("lt-").toArray()).filter((h) => tabCash.has(h.day));
		for (const c of closesNow) {
			c.expected_in_drawer += tabCash.get(c.day);
			c.counted_cash = c.expected_in_drawer + c.variance;
		}
		for (const h of historyNow) {
			h.previous_expected_in_drawer += tabCash.get(h.day);
			h.previous_counted_cash += tabCash.get(h.day);
		}
		if (closesNow.length) await db.day_closes.bulkPut(closesNow);
		if (historyNow.length) await db.day_close_history.bulkPut(historyNow);
	}
	const teamRows = customerRows.slice(0, Math.min(2e3, customerRows.length)).map((c, i) => ({
		id: `lt-team-${i}`,
		customer_id: c.id,
		name: i % 3 === 0 ? `Unicode टीम ${i}` : `Load Team ${i}`,
		notes: null,
		created_at: anchorDate + "T08:00:00.000Z",
		updated_at: anchorDate + "T08:00:00.000Z",
		deleted_at: null
	}));
	await db.teams.bulkPut(teamRows);
	const playerRows = teamRows.flatMap((t, i) => Array.from({ length: i < 3 ? 26 : 10 }, (_, j) => ({
		id: `lt-player-${i}-${j}`,
		team_id: t.id,
		name: j === 0 ? `José खिलाड़ी ${i}` : `Player ${i}-${j}`,
		phone: `9${String((i * 37 + j) % 1e9).padStart(9, "0")}`,
		notes: null,
		created_at: anchorDate + "T08:00:00.000Z",
		updated_at: anchorDate + "T08:00:00.000Z"
	})));
	await db.team_players.bulkPut(playerRows);
	const investmentCategories = [
		"Equipment",
		"Furniture",
		"Infrastructure",
		"Technology",
		"Supplies",
		"Other"
	];
	const investmentPaymentModes = [
		"Cash",
		"UPI",
		"Card"
	];
	const investmentNotes = [
		"Floodlights",
		"Nets",
		"Goal posts",
		"Benches",
		"Scoreboard",
		"Cones & bibs"
	];
	const investmentPerDay = /* @__PURE__ */ new Map();
	const investmentCount = Math.min(5e3, customerRows.length * 3);
	const investmentRows = Array.from({ length: investmentCount }, (_, i) => {
		const day = (/* @__PURE__ */ new Date(Date.parse(anchorDate) - i % 90 * 864e5)).toISOString().slice(0, 10);
		const n = (investmentPerDay.get(day) ?? 0) + 1;
		investmentPerDay.set(day, n);
		return {
			id: `lt-investment-${i}`,
			amount: i % 2 ? 1e4 : 800,
			investment_date: day,
			note: investmentNotes[i % investmentNotes.length],
			payment_mode: investmentPaymentModes[i % investmentPaymentModes.length],
			receipt_path: null,
			bill_no: `INVES-${day.replace(/-/g, "")}-${String(n).padStart(3, "0")}`,
			category: investmentCategories[i % investmentCategories.length],
			created_at: `${day}T08:00:00.000Z`,
			updated_at: `${day}T08:00:00.000Z`,
			deleted_at: null
		};
	});
	await db.investments.bulkPut(investmentRows);
	await db.calendar_events.bulkPut(Array.from({ length: Math.min(5e3, customerRows.length * 3) }, (_, i) => ({
		id: `lt-event-${i}`,
		kind: i % 3 === 0 ? "reminder" : i % 3 === 1 ? "meeting" : "event",
		title: `Load event ${i}`,
		notes: null,
		start_at: `${anchorDate}T10:00:00.000Z`,
		end_at: null,
		all_day: false,
		remind_before_minutes: 15,
		repeat: i % 5 === 0 ? "weekly" : "none",
		status: "pending",
		color: null,
		customer_id: customerRows[i]?.id ?? null,
		created_at: anchorDate + "T08:00:00.000Z",
		updated_at: anchorDate + "T08:00:00.000Z"
	})));
	await resyncCounters();
	return {
		year: Number(anchorDate.slice(0, 4)),
		customers: customerRows.length,
		snackItems: items.length,
		...counts,
		total: rowCount
	};
}
var ltIds = (rows) => rows.filter((r) => r.id.startsWith("lt-")).map((r) => r.id);
async function countLoadTestRows() {
	const [customers, items, bookings, payments, sales, bills, expenses, history, entries, tabs, receipts, hashes, rates, budgets, recurring, dayCloses, dayCloseHistory] = await Promise.all([
		db.customers.toArray(),
		db.snack_items.toArray(),
		db.turf_bookings.toArray(),
		db.payments.toArray(),
		db.snack_sales.toArray(),
		db.bills.toArray(),
		db.expenses.toArray(),
		db.snack_stock_history.toArray(),
		db.tab_entries.toArray(),
		db.customer_tabs.toArray(),
		db.receipts.toCollection().primaryKeys(),
		db.receipt_hashes.toArray(),
		db.turf_rates.toArray(),
		db.expense_budgets.toArray(),
		db.recurring_expenses.toArray(),
		db.day_closes.toArray(),
		db.day_close_history.toArray()
	]);
	const out = {
		customers: ltIds(customers).length,
		snackItems: ltIds(items).length,
		bookings: ltIds(bookings).length,
		payments: ltIds(payments).length,
		receipts: receipts.filter((r) => r.includes("/lt-")).length,
		receiptHashes: hashes.filter((r) => r.path.includes("/lt-")).length,
		sales: ltIds(sales).length,
		bills: ltIds(bills).length,
		expenses: ltIds(expenses).length,
		stockHistory: ltIds(history).length,
		tabEntries: ltIds(entries).length,
		tabs: ltIds(tabs).length,
		dayCloses: ltIds(dayCloses).length,
		dayCloseHistory: ltIds(dayCloseHistory).length,
		total: 0
	};
	out.total = out.customers + out.snackItems + out.bookings + out.payments + out.receipts + out.receiptHashes + out.sales + out.bills + out.expenses + out.stockHistory + out.tabEntries + out.tabs + out.dayCloses + out.dayCloseHistory;
	return out;
}
/** Removes every row this module wrote — including the seeded customers,
* snack items, stock history, tab entries and tabs — and nothing else.
*
* Every affected table's primary key is `id`, and every lt-seeded id starts
* with the fixed `LT_ID` prefix, so the ids to remove always form one
* contiguous range in primary-key order. `.where("id").startsWith(LT_ID).delete()`
* lets Dexie/IndexedDB delete that whole range in a single request instead of
* one delete-by-key request per row (the previous read-all -> filter ->
* bulkDelete(ids) shape). On real IndexedDB this is a minor win; on the
* fake-indexeddb harness the scripts/tests run under it's the difference
* between one linear index scan total and one per deleted row, which is what
* made clearing a full seeded year (tens of thousands of rows) take minutes
* instead of milliseconds. */
async function clearLoadTestData() {
	const before = await countLoadTestRows();
	const wipe = (table) => table.where("id").startsWith("lt-").delete();
	await wipe(db.turf_bookings);
	await wipe(db.payments);
	await wipe(db.snack_sales);
	await wipe(db.bills);
	await wipe(db.expenses);
	await wipe(db.snack_stock_history);
	await wipe(db.snack_items);
	await wipe(db.customers);
	await wipe(db.tab_entries);
	await wipe(db.customer_tabs);
	await wipe(db.turf_rates);
	await wipe(db.expense_budgets);
	await wipe(db.recurring_expenses);
	await wipe(db.investments);
	await wipe(db.teams);
	await wipe(db.team_players);
	await wipe(db.calendar_event_exceptions);
	await wipe(db.calendar_events);
	const receiptPaths = (await db.receipts.toCollection().primaryKeys()).filter((path) => path.includes("/lt-"));
	if (receiptPaths.length) await db.receipts.bulkDelete(receiptPaths);
	const hashPaths = (await db.receipt_hashes.toArray()).filter((r) => r.path.includes("/lt-")).map((r) => r.path);
	if (hashPaths.length) await db.receipt_hashes.bulkDelete(hashPaths);
	await wipe(db.day_closes);
	await wipe(db.day_close_history);
	const backup = await db.app_settings.get(LT_SLOT_DURATIONS_BACKUP_KEY);
	if (backup) {
		const value = backup.value;
		if (value.present) await db.app_settings.put({
			key: "slot_durations",
			value: value.value ?? {},
			updated_at: nowIso()
		});
		else await db.app_settings.delete("slot_durations");
		await db.app_settings.delete(LT_SLOT_DURATIONS_BACKUP_KEY);
	}
	await resyncCounters();
	return before;
}
var ms = () => typeof performance_default !== "undefined" ? performance_default.now() : Date.now();
/**
* Times the three things that get slow on a big dataset: reading the year
* out of IndexedDB, running the dashboard/report analytics over it, and
* building a report PDF from the result. One year in, one row of results out.
*/
async function runLoadTestBenchmark(opts = {}) {
	const anchor = opts.anchor ?? localDateStr();
	const months = opts.months ?? 12;
	const year = Number(anchor.slice(0, 4));
	const started = ms();
	const t0 = ms();
	const [bills, bookings, sales, expenses, tabEntries, payments, receipts, receiptHashes] = await Promise.all([
		db.bills.toArray(),
		db.turf_bookings.toArray(),
		db.snack_sales.toArray(),
		db.expenses.toArray(),
		db.tab_entries.toArray(),
		db.payments.toArray(),
		db.receipts.toCollection().primaryKeys(),
		db.receipt_hashes.toArray()
	]);
	const readMs = ms() - t0;
	const startDate = new Date(Date.parse(`${anchor}T00:00:00Z`));
	startDate.setUTCMonth(startDate.getUTCMonth() - months);
	const start = localDateStr(startDate);
	const inWindow = (value) => {
		const d = String(value).slice(0, 10);
		return d >= start && d <= anchor;
	};
	const src = {
		bills: bills.filter((r) => inWindow(r.bill_date)),
		bookings: bookings.filter((r) => inWindow(r.booking_date)),
		sales: sales.filter((r) => inWindow(r.sale_date)),
		expenses: expenses.filter((r) => inWindow(r.spent_at)),
		tabEntries: tabEntries.filter((r) => inWindow(r.entry_date))
	};
	const t1 = ms();
	const stats = periodStats(src, inWindow);
	const analyticsMs = ms() - t1;
	const ltPayments = payments.filter((r) => String(r.id).startsWith("lt-"));
	const ltReceiptPaths = receipts.filter((path) => path.includes("/lt-"));
	const ltReceipts = [];
	for (const path of ltReceiptPaths) {
		const row = await db.receipts.get(path);
		if (row) ltReceipts.push(row);
	}
	const ltHashes = receiptHashes.filter((r) => r.path.includes("/lt-"));
	const canonical = JSON.stringify({
		bills: src.bills,
		bookings: src.bookings,
		sales: src.sales,
		expenses: src.expenses,
		tabEntries: src.tabEntries,
		payments: ltPayments,
		receipts: ltReceipts.map((r) => ({
			path: r.path,
			size: r.size ?? r.blob?.size ?? 0,
			type: r.blob?.type ?? "image/jpeg"
		})),
		receiptHashes: ltHashes
	});
	const datasetHash = await sha256Hex(new TextEncoder().encode(canonical));
	const receiptBytes = ltReceipts.reduce((sum, r) => sum + (r.size ?? r.blob?.size ?? 0), 0);
	const t2 = ms();
	buildReportPdf(benchmarkDoc(year, stats, 0, 0, 0));
	const pdfMs = ms() - t2;
	return {
		ranAt: nowIso(),
		year,
		anchor,
		months,
		rows: src.bills.length + src.bookings.length + src.sales.length + src.expenses.length + (src.tabEntries?.length ?? 0) + ltPayments.length,
		payments: ltPayments.length,
		receipts: ltReceipts.length,
		receiptHashes: ltHashes.length,
		receiptBytes,
		readMs: Math.round(readMs),
		analyticsMs: Math.round(analyticsMs),
		pdfMs: Math.round(pdfMs),
		totalMs: Math.round(ms() - started),
		datasetHash
	};
}
var rs$1 = (n) => `Rs ${Math.round(n).toLocaleString("en-IN")}`;
function benchmarkDoc(year, stats, readMs, analyticsMs, pdfMs) {
	const timings = {
		title: "Timings",
		columns: ["Step", "Time"],
		align: ["left", "right"],
		rows: [
			{ cells: ["Read year from database", `${Math.round(readMs)} ms`] },
			{ cells: ["Analytics over the year", `${Math.round(analyticsMs)} ms`] },
			{ cells: ["Build report PDF", `${Math.round(pdfMs)} ms`] }
		]
	};
	const totals = {
		title: `${year} totals`,
		columns: ["Figure", "Amount"],
		align: ["left", "right"],
		rows: [
			{ cells: ["Revenue (gross)", rs$1(stats.revenue)] },
			{ cells: ["Collected", rs$1(stats.collected)] },
			{ cells: ["Expenses", rs$1(stats.expenses)] },
			{ cells: ["Profit", rs$1(stats.profit)] },
			{
				cells: ["Outstanding dues", rs$1(stats.dues)],
				strong: true
			}
		]
	};
	return {
		title: `Load test results — ${year}`,
		subtitle: `One year of generated data`,
		tables: [timings, totals],
		fileName: `load-test-${year}`
	};
}
/** Printable results for the Settings card's "Results PDF" button. */
function benchmarkPdfDoc(result) {
	const timings = {
		title: `Window: ${result.months} months ending ${result.anchor}`,
		columns: ["Step", "Value"],
		align: ["left", "right"],
		rows: [
			{ cells: ["Read database", `${result.readMs} ms`] },
			{ cells: ["Analytics", `${result.analyticsMs} ms`] },
			{ cells: ["Build PDF", `${result.pdfMs} ms`] },
			{
				cells: ["Total", `${result.totalMs} ms`],
				strong: true
			}
		]
	};
	const dataset = {
		title: "Dataset",
		columns: ["Metric", "Value"],
		align: ["left", "right"],
		rows: [
			{ cells: ["Tagged records", result.rows.toLocaleString("en-IN")] },
			{ cells: ["Payment rows", result.payments.toLocaleString("en-IN")] },
			{ cells: ["Receipt photos", result.receipts.toLocaleString("en-IN")] },
			{ cells: ["Receipt bytes", result.receiptBytes.toLocaleString("en-IN")] },
			{ cells: ["SHA-256", result.datasetHash] }
		]
	};
	return {
		title: "Load test results",
		subtitle: `${result.months} months ending ${result.anchor} • run ${new Date(result.ranAt).toLocaleString("en-IN")}`,
		tables: [timings, dataset],
		fileName: `load-test-${result.months}m-${result.anchor}`
	};
}
/**
* R1: realistic receipt-photo generator for the 30k scale test.
*
* Produces JPEGs in the real 100-150 KB band whose payload is CSPRNG noise
* (so deflate cannot shrink them - unlike the 360x240 1-bit PNG in
* seed-photo.ts), wrapped in a minimal JPEG header so `isLikelyImageFile`'s
* 0xFFD8FF sniff passes.
*/
/** Deterministic PRNG (mulberry32) so scale tests are reproducible. */
function mulberry32(seed) {
	let a = seed >>> 0;
	return () => {
		a |= 0;
		a = a + 1831565813 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
var JPEG_HEAD = new Uint8Array([
	255,
	216,
	255,
	224,
	0,
	16,
	74,
	70,
	73,
	70,
	0,
	1,
	1,
	0,
	0,
	1,
	0,
	1,
	0,
	0
]);
/**
* One ~100-150 KB "receipt photo". The body is crypto-random noise filled
* 64 KB at a time (the only large allocation is the payload itself), so
* compressed containers (.db zip, full-backup zip) cannot cheat the scale
* test by deflating identical pixels.
*/
function realisticReceiptJpeg(rng, index) {
	const total = (100 + Math.floor(rng() * 51)) * 1024;
	const bytes = new Uint8Array(total);
	bytes.set(JPEG_HEAD);
	bytes[total - 2] = 255;
	bytes[total - 1] = 217;
	let state = Math.floor(rng() * 4294967295);
	const nextByte = () => {
		state ^= state << 13;
		state >>>= 0;
		state ^= state >>> 17;
		state ^= state << 5;
		state >>>= 0;
		return state & 255;
	};
	for (let off = JPEG_HEAD.length; off < total - 2; off++) bytes[off] = nextByte();
	return {
		bytes,
		name: `scale-receipt-${index}.jpg`
	};
}
/**
* R1/R7: receipt scale harness. Seeds N realistic expenses+photos, then
* times seeding, .db backup, full backup, and restore, sampling peak JS
* heap between phases.
*
* Streams everywhere - no `toArray()` over receipts, no `Promise.all` over
* photos (rule 2): one photo's bytes are live at a time.
*/
var defaultHeapProbe = () => {
	try {
		const m = globalThis.process?.memoryUsage?.();
		if (m) return m.heapUsed + m.arrayBuffers;
	} catch {}
	return (typeof performance_default !== "undefined" ? performance_default.memory : void 0)?.usedJSHeapSize ?? 0;
};
async function runReceiptScaleTest(n, probe = defaultHeapProbe, onProgress) {
	const phases = [];
	let peak = 0;
	const timed = async (phase, fn) => {
		const t0 = performance_default.now();
		peak = Math.max(peak, probe());
		const out = await fn();
		peak = Math.max(peak, probe());
		phases.push({
			phase,
			ms: Math.round(performance_default.now() - t0),
			peakBytes: peak
		});
		return out;
	};
	await timed("seed", async () => {
		const rng = mulberry32(42);
		const base = Date.UTC(2026, 8, 1);
		for (let i = 0; i < n; i++) {
			const { bytes } = realisticReceiptJpeg(rng, i);
			const spent = (/* @__PURE__ */ new Date(base - Math.floor(rng() * 730) * 864e5)).toISOString().slice(0, 10);
			const path = `Receipts/${spent}/scale-${i}.jpg`;
			const sha256 = await sha256Hex(bytes);
			const created = nowIso();
			await db.receipt_hashes.put({
				path,
				sha256,
				created_at: created
			});
			if (isDesktop()) {
				await saveToAppDocuments(path, bytes);
				await db.receipts.put({
					path,
					size: bytes.length,
					created_at: created
				});
			} else await db.receipts.put({
				path,
				blob: new Blob([bytes.buffer], { type: "image/jpeg" }),
				created_at: created
			});
			await db.expenses.add({
				id: newId(),
				expense_no: `SC-${i}`,
				business: "ScaleTest",
				category: "Other",
				description: `Scale receipt ${i}`,
				note: null,
				amount: 100,
				spent_at: spent,
				receipt_path: path,
				created_at: created
			});
			if (i % 100 === 0) {
				onProgress?.(i, n);
				peak = Math.max(peak, probe());
				await new Promise((r) => setTimeout(r, 0));
			}
		}
		onProgress?.(n, n);
	});
	await timed("migrate", () => migrateReceiptBlobsToDisk());
	let container = /* @__PURE__ */ new Uint8Array();
	await timed("db-backup", async () => {
		const backup = await buildBackup();
		container = await serializeBackupBytes(backup);
	});
	const wipe = async () => {
		await db.receipts.clear();
		await db.receipt_hashes.clear();
		await db.expenses.clear();
	};
	await wipe();
	await timed("db-restore", async () => {
		const restored = await decodeBackupBytes(container);
		await restoreBackup(JSON.parse(restored), "replace");
	});
	const scaleShardPrefix = `LoadTests/receipt-scale-${Date.now()}`;
	const persistedShards = [];
	const full = await timed("full-backup", () => buildShardedFullBackup("ScaleTest", {
		collectShards: false,
		onShardBuilt: async (bytes, index) => {
			if (isDesktop()) await saveToAppDocuments(`${scaleShardPrefix}-${index}.bin`, bytes);
			else persistedShards[index - 1] = bytes;
		},
		...onProgress ? { onShard: (done, total) => onProgress(done, total) } : {}
	}));
	await wipe();
	await timed("full-restore", () => restoreFullBackupSharded({ fetch: async (index) => {
		if (index >= full.top.shardCount) return null;
		try {
			return isDesktop() ? await readAppDocument(`${scaleShardPrefix}-${index + 1}.bin`) : persistedShards[index] ?? null;
		} catch {
			return null;
		}
	} }, "replace", full.top));
	if (isDesktop()) for (let i = 1; i <= full.top.shardCount; i++) await removeAppDocument(`${scaleShardPrefix}-${i}.bin`);
	return {
		n,
		phases
	};
}
/** Wipes what the scale test created (paths contain "/scale-", expenses "SC-"). */
async function clearReceiptScaleData() {
	let removed = 0;
	const paths = [];
	await db.receipts.each((r) => {
		if (r.path.includes("/scale-")) paths.push(r.path);
	});
	if (paths.length) {
		await db.receipts.bulkDelete(paths);
		await db.receipt_hashes.bulkDelete(paths);
		removed += paths.length;
	}
	const ids = [];
	await db.expenses.each((e) => {
		if ((e.expense_no ?? "").startsWith("SC-")) ids.push(e.id);
	});
	if (ids.length) await db.expenses.bulkDelete(ids);
	removed += ids.length;
	return removed;
}
var fmt$1 = (n) => n.toLocaleString("en-IN");
var today = () => localDateStr();
function CountLine({ counts }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-1 text-sm text-muted-foreground sm:grid-cols-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Rows: ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: fmt$1(counts.total) }),
				" · ",
				fmt$1(counts.customers),
				" ",
				"customers · ",
				fmt$1(counts.bookings),
				" bookings · ",
				fmt$1(counts.sales),
				" sales · ",
				fmt$1(counts.bills),
				" bills"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				fmt$1(counts.payments),
				" payments · ",
				fmt$1(counts.expenses),
				" expenses ·",
				" ",
				fmt$1(counts.receipts),
				" photos · ",
				fmt$1(counts.receiptHashes ?? 0),
				" hashes"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				fmt$1(counts.stockHistory),
				" stock changes · ",
				fmt$1(counts.tabEntries),
				" tab entries · ",
				fmt$1(counts.tabs),
				" tabs"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				fmt$1(counts.dayCloses),
				" day closes · ",
				fmt$1(counts.dayCloseHistory),
				" ",
				"amendments"
			] })
		]
	});
}
function LoadTestCard() {
	const qc = useQueryClient();
	loadTestYear();
	const [mix, setMix] = (0, import_react.useState)("light");
	const [months, setMonths] = (0, import_react.useState)(12);
	const [anchor, setAnchor] = (0, import_react.useState)(today());
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [progress, setProgress] = (0, import_react.useState)(null);
	const [counts, setCounts] = (0, import_react.useState)(null);
	const [result, setResult] = (0, import_react.useState)(null);
	const [confirmRemove, setConfirmRemove] = (0, import_react.useState)(false);
	const [confirmSeed, setConfirmSeed] = (0, import_react.useState)(false);
	const [liveCount, setLiveCount] = (0, import_react.useState)(0);
	const [scaleN, setScaleN] = (0, import_react.useState)(1e3);
	const [scaleResult, setScaleResult] = (0, import_react.useState)(null);
	const refreshCounts = () => countLoadTestRows().then(setCounts).catch(() => {});
	(0, import_react.useEffect)(() => {
		refreshCounts();
	}, []);
	const seeded = (counts?.total ?? 0) > 0;
	const est = estimatedRows(mix, months);
	const runSeed = async (force = false) => {
		setBusy("seed");
		setProgress({
			month: 0,
			months,
			rows: 0
		});
		try {
			const r = await seedLoadTestData(mix, setProgress, {
				anchor,
				months,
				force
			});
			await invalidateAllDataQueries(qc);
			await refreshCounts();
			setResult(null);
			setConfirmSeed(false);
			toast.success(`Seeded ${fmt$1(r.total)} rows through ${anchor}`);
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setBusy(null);
			setProgress(null);
		}
	};
	const prepareSeed = async () => {
		const live = await countLiveBusinessRows();
		if (live === 0) {
			runSeed(false);
			return;
		}
		setLiveCount(live);
		setConfirmSeed(true);
	};
	const runBench = async () => {
		setBusy("bench");
		try {
			const r = await runLoadTestBenchmark({
				anchor,
				months
			});
			setResult(r);
			toast.success(`Benchmark done in ${fmt$1(r.totalMs)} ms`);
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setBusy(null);
		}
	};
	const runPdf = async () => {
		if (!result) return;
		setBusy("pdf");
		try {
			await downloadReportPdf(benchmarkPdfDoc(result));
			toast.success("Results PDF created");
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setBusy(null);
		}
	};
	const runRemove = async () => {
		setBusy("remove");
		try {
			const removed = await clearLoadTestData();
			await invalidateAllDataQueries(qc);
			await refreshCounts();
			setResult(null);
			toast.success(`Removed ${fmt$1(removed.total)} load-test rows`);
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setBusy(null);
			setConfirmRemove(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "frost",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-4 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: "Load-test laboratory"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Deterministic seeded data with a selectable 12/14-month window, anchor date, benchmark and printable audit summary. Future bookings are allowed only in the configured seven-day horizon."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "micro-label",
										children: "Data mix"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: mix,
										onValueChange: (v) => setMix(v),
										disabled: !!busy,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: Object.keys(LOAD_TEST_MIXES).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
											value: k,
											children: [
												LOAD_TEST_MIXES[k].label,
												" — ~",
												fmt$1(estimatedRows(k, months).total),
												" rows"
											]
										}, k)) })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "micro-label",
										children: "Window"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: String(months),
										onValueChange: (v) => setMonths(Number(v)),
										disabled: !!busy,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "12",
											children: "12 months"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "14",
											children: "14 months"
										})] })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "micro-label",
										children: "Anchor date"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										value: anchor,
										onChange: (e) => setAnchor(e.target.value),
										disabled: !!busy,
										className: "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								"Estimated: ",
								fmt$1(est.bookings),
								" bookings · ",
								fmt$1(est.sales),
								" sales ·",
								" ",
								fmt$1(est.bills),
								" bills · ",
								fmt$1(est.expenses),
								" expenses."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: () => void prepareSeed(),
									disabled: !!busy,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "mr-2 h-4 w-4" }), busy === "seed" ? `Seeding month ${progress?.month ?? 1} of ${progress?.months ?? months}…` : seeded ? "Re-seed selected window" : "Seed selected window"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									onClick: () => void runBench(),
									disabled: !!busy || !seeded,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "mr-2 h-4 w-4" }), busy === "bench" ? "Benchmarking…" : "Run benchmark"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									onClick: () => void runPdf(),
									disabled: !!busy || !result,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "mr-2 h-4 w-4" }), busy === "pdf" ? "Saving…" : "Results PDF"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "destructive",
									onClick: () => setConfirmRemove(true),
									disabled: !!busy || !seeded,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "mr-2 h-4 w-4" }), "Remove load-test data"]
								})
							]
						}),
						busy === "seed" && progress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2 overflow-hidden rounded-full bg-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-primary transition-all",
									style: { width: `${Math.round(progress.month / progress.months * 100)}%` }
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "micro-label text-muted-foreground",
								children: [
									"Writing month ",
									progress.month,
									" of ",
									progress.months,
									" —",
									" ",
									fmt$1(progress.rows),
									" rows so far"
								]
							})]
						}),
						counts && seeded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountLine, { counts }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 border-t pt-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: "Receipt scale test"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: String(scaleN),
											onValueChange: (v) => setScaleN(Number(v)),
											disabled: !!busy,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
												className: "w-32",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "1000",
													children: "1,000 photos"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "3000",
													children: "3,000 photos"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "10000",
													children: "10,000 photos"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "30000",
													children: "30,000 photos"
												})
											] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											size: "sm",
											disabled: !!busy,
											onClick: async () => {
												setBusy("scale");
												try {
													const r = await runReceiptScaleTest(scaleN, defaultHeapProbe, (done, total) => setProgress({
														month: 0,
														months: 1,
														rows: done
													}));
													setScaleResult(r);
													const worst = Math.max(...r.phases.map((p) => p.peakBytes));
													toast.success(`Scale test: ${fmt$1(r.n)} photos · worst phase peak ${worst ? `${(worst / 1048576).toFixed(0)} MB` : "n/a"}`);
												} catch (e) {
													toast.error(errorMessage(e));
												} finally {
													setBusy(null);
													setProgress(null);
												}
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "mr-1 h-4 w-4" }), busy === "scale" ? "Running…" : "Run"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "ghost",
											size: "sm",
											disabled: !!busy,
											onClick: async () => {
												const removed = await clearReceiptScaleData();
												await invalidateAllDataQueries(qc);
												toast.success(`Cleared ${fmt$1(removed)} scale-test rows`);
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "mr-1 h-4 w-4" }), " Clear"]
										})
									]
								}),
								scaleResult && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-muted-foreground",
									children: scaleResult.phases.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										p.phase,
										": ",
										fmt$1(p.ms),
										" ms · peak",
										" ",
										p.peakBytes ? `${(p.peakBytes / 1048576).toFixed(0)} MB` : "n/a"
									] }, p.phase))
								})
							]
						}),
						result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "frost-soft space-y-1 rounded-xl border p-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-medium",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "mr-1 inline h-4 w-4" }),
										"Last run: ",
										fmt$1(result.rows),
										" records · ",
										fmt$1(result.totalMs),
										" ms"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted-foreground",
									children: [
										result.months,
										" months ending ",
										result.anchor,
										" ·",
										" ",
										fmt$1(result.payments),
										" payments · ",
										fmt$1(result.receipts),
										" photos (",
										fmt$1(result.receiptBytes),
										" bytes)"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "break-all font-mono text-xs text-muted-foreground",
									children: ["SHA-256: ", result.datasetHash]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted-foreground",
									children: [
										"Read ",
										fmt$1(result.readMs),
										" ms · analytics",
										" ",
										fmt$1(result.analyticsMs),
										" ms · PDF ",
										fmt$1(result.pdfMs),
										" ms"
									]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: confirmSeed,
				onOpenChange: (open) => !busy && setConfirmSeed(open),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Seed load-test data into a live database?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
					"This database already has ",
					fmt$1(liveCount),
					" real record(s). Load-test rows are tagged and removable, but until you clear them they will appear in reports and exports. Your tax settings are not changed (F-14). Prefer a separate profile or clear data first."
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
					disabled: !!busy,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					disabled: !!busy,
					onClick: (e) => {
						e.preventDefault();
						runSeed(true);
					},
					children: "Seed anyway"
				})] })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: confirmRemove,
				onOpenChange: (open) => !busy && setConfirmRemove(open),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Remove the load-test data?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
					"This deletes the generated customers, bookings, payments, sales, bills, expenses, photos, stock history, tabs and day-close rows tagged ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "LT-" }),
					". Your own records are not touched."
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
					disabled: !!busy,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					disabled: !!busy,
					onClick: (e) => {
						e.preventDefault();
						runRemove();
					},
					children: busy === "remove" ? "Removing…" : "Yes, remove it"
				})] })] })
			})
		]
	});
}
var fmt = (n) => n.toLocaleString("en-IN");
function ReceiptBulkImportCard() {
	const input = (0, import_react.useRef)(null);
	const [date, setDate] = (0, import_react.useState)(localDateStr());
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [progress, setProgress] = (0, import_react.useState)(null);
	const run = async (files) => {
		if (!files?.length) return;
		setBusy(true);
		try {
			const result = await bulkImportPhotos(Array.from(files), {
				expenseDate: date,
				onProgress: setProgress,
				onWarning: (w) => w && toast.warning(w)
			});
			setProgress(result);
			toast.success(`Imported ${fmt(result.imported)} receipt photos`, { description: `${fmt(result.duplicates)} duplicates · ${fmt(result.skipped.length)} skipped` });
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "frost",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-3 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: "Bulk receipt import"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Import an existing folder of receipt photos with bounded concurrency, deduplication and resumable progress."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "micro-label",
							children: "Expense date for imported photos"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							value: date,
							onChange: (e) => setDate(e.target.value),
							disabled: busy,
							className: "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: input,
								type: "file",
								accept: "image/*",
								multiple: true,
								className: "hidden",
								onChange: (e) => {
									run(e.target.files);
									e.currentTarget.value = "";
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								disabled: busy,
								onClick: () => input.current?.click(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "mr-2 h-4 w-4" }), busy ? "Importing…" : "Choose photos"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								disabled: busy,
								onClick: () => {
									clearBulkImportCursor();
									setProgress(null);
									toast.success("Import resume history cleared");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "mr-1 h-4 w-4" }), "Reset"]
							})
						]
					})]
				}),
				progress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						fmt(progress.done),
						" / ",
						fmt(progress.total),
						" processed ·",
						" ",
						fmt(progress.imported),
						" imported · ",
						fmt(progress.duplicates),
						" ",
						"duplicates · ",
						fmt(progress.skipped.length),
						" skipped"
					]
				})
			]
		})
	});
}
var Slider = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider$1, {
	ref,
	className: cn("relative flex w-full touch-none select-none items-center", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
		className: "relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full bg-primary" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, { className: "block h-4 w-4 rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" })]
}));
Slider.displayName = Slider$1.displayName;
/**
* The colour each optional slot falls back to when the owner has not picked
* one — mirrors what themeToCssVars derives, so the wheel opens on the shade
* that is actually on screen.
*/
function autoSlotHex(slot, pair, mode) {
	const dark = mode === "dark";
	const bgL = lightnessOf(pair.background);
	if (slot === "highlight") return oklchToHex(dark ? .7 : .6, .13, 165);
	if (slot === "surface") return withLightness(pair.background, dark ? bgL + .05 : Math.min(.995, bgL + .02));
	return withLightness(pair.background, dark ? bgL + .09 : bgL - .04);
}
/** A single "swatch button -> popover color wheel" control. */
function ColorSwatchPicker({ label, hex, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			className: "truncate text-sm",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex shrink-0 items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": `Pick ${label.toLowerCase()}`,
					className: "h-8 w-8 shrink-0 rounded-md border shadow-xs",
					style: { backgroundColor: hex }
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
				className: "w-auto space-y-2 p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Z, {
					color: hex,
					onChange
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: "#"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ue, {
						color: hex,
						onChange: (v) => {
							if (/^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v.trim())) onChange(v);
						},
						className: "h-8 w-24 rounded-md border bg-transparent px-2 text-xs uppercase",
						prefixed: false
					})]
				})]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-20 font-mono text-xs text-muted-foreground",
				children: hex.toUpperCase()
			})]
		})]
	});
}
/** Two-tone pill showing a theme's colours for the mode being edited. */
function ThemePill({ name, theme, mode, active, onPick }) {
	const pair = pairFor(theme, mode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onPick,
		"aria-pressed": active,
		className: `flex items-center gap-2 rounded-2xl border px-3 py-1.5 text-xs font-medium transition-[box-shadow,transform] duration-200 hover:-translate-y-px hover:shadow-sm ${active ? "shadow-sm ring-2 ring-ring" : "shadow-xs"}`,
		style: {
			backgroundColor: pair.background,
			color: pair.primary
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "h-3.5 w-3.5 shrink-0 rounded-full border border-black/10",
				style: { backgroundColor: pair.primary }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate",
				children: name
			}),
			active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 shrink-0" })
		]
	});
}
/**
* Small mock of the real app rendered in the mode being edited, using the
* resolved tokens so it shows exactly what the app will look like.
*/
function ThemeMiniPreview({ theme, mode }) {
	const vars = themeToCssVars(theme, mode);
	const v = (name) => vars[name] ?? "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 rounded-lg border p-3",
		style: {
			background: v("--background"),
			color: v("--foreground"),
			borderColor: v("--border")
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-md border p-3",
				style: {
					background: v("--card"),
					borderColor: v("--border")
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[0.625rem] uppercase tracking-wider",
					style: { color: v("--muted-foreground") },
					children: "Collected today"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "stat-hero",
					children: "₹12,450"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-md px-3 py-1.5 text-xs font-medium",
					style: {
						background: v("--primary"),
						color: v("--primary-foreground")
					},
					children: "Collect now"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full px-2.5 py-1 text-xs",
					style: {
						background: v("--muted"),
						color: v("--muted-foreground")
					},
					children: "3 pending"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between rounded-md border px-3 py-2 text-xs",
				style: { borderColor: v("--border") },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Slot 7–8 pm · Arun" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono",
					children: "₹800"
				})]
			})
		]
	});
}
/** Compact saved-theme row: two-tone swatch, name, one overflow menu. */
function ProfileRow({ profile, mode, active, onApply, onRename, onUpdate, onDelete }) {
	const pair = pairFor(profile.theme, mode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2 rounded-full border bg-background/40 px-2.5 py-1.5 shadow-xs transition-shadow duration-200 hover:shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: onApply,
			className: "flex min-w-0 flex-1 items-center gap-2.5 text-left",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "h-6 w-6 shrink-0 overflow-hidden rounded-full border",
					style: { backgroundColor: pair.background },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block h-full w-1/2 rounded-l-full",
						style: { backgroundColor: pair.primary }
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate text-sm",
					children: profile.name
				}),
				active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 shrink-0 text-primary" })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				size: "icon",
				className: "h-7 w-7",
				"aria-label": `Options for ${profile.name}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "h-4 w-4" })
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
			align: "end",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
					onClick: onRename,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "mr-2 h-4 w-4" }), " Rename"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
					onClick: onUpdate,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-2 h-4 w-4" }), " Update to current"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
					onClick: onDelete,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "mr-2 h-4 w-4" }), " Delete"]
				})
			]
		})] })]
	});
}
function sameTheme(a, b) {
	const same = (x, y) => (x ?? "").toLowerCase() === (y ?? "").toLowerCase();
	for (const { key } of EXTRA_SLOTS) {
		if (!same(a[key], b[key])) return false;
		const darkKey = `${key}Dark`;
		if (!same(a[darkKey], b[darkKey])) return false;
	}
	return same(a.primary, b.primary) && same(a.background, b.background) && same(a.primaryDark, b.primaryDark) && same(a.backgroundDark, b.backgroundDark);
}
function ThemeCustomizerCard() {
	/** Light or dark — this is both the app mode and the pair being edited. */
	const { theme: mode, setTheme: setMode } = useTheme();
	/** Colours currently saved on this device. */
	const [saved, setSaved] = (0, import_react.useState)(DEFAULT_THEME);
	/** Colours being edited (previewed live, not yet committed). */
	const [draft, setDraft] = (0, import_react.useState)(DEFAULT_THEME);
	const [confirmOpen, setConfirmOpen] = (0, import_react.useState)(false);
	const [fineTune, setFineTune] = (0, import_react.useState)(false);
	const [profiles, setProfiles] = (0, import_react.useState)([]);
	const [activeId, setActiveId] = (0, import_react.useState)(null);
	const [nameDialog, setNameDialog] = (0, import_react.useState)(null);
	const [nameValue, setNameValue] = (0, import_react.useState)("");
	const [deleteTarget, setDeleteTarget] = (0, import_react.useState)(null);
	const refreshProfiles = (0, import_react.useCallback)(() => {
		setProfiles(listProfiles());
		setActiveId(activeProfileId());
	}, []);
	(0, import_react.useEffect)(() => {
		const current = loadTheme();
		setSaved(current);
		setDraft(current);
		refreshProfiles();
	}, [refreshProfiles]);
	const pair = pairFor(draft, mode);
	/** Patch the pair for the mode currently being edited. */
	const update = (patch) => {
		const next = withPair(draft, mode, patch);
		setDraft(next);
		applyThemePreview(next, mode);
	};
	const setWholeTheme = (next) => {
		setDraft(next);
		applyThemePreview(next, mode);
	};
	const dirty = !sameTheme(draft, saved);
	const commit = () => {
		saveTheme(draft, mode);
		setSaved(draft);
		setConfirmOpen(false);
		if (activeId) {
			updateProfileTheme(activeId, draft);
			refreshProfiles();
		}
		toast.success("Colours saved", { description: "They stay applied after a reload." });
	};
	const discard = () => {
		setDraft(saved);
		applyTheme(saved, mode);
	};
	const handleReset = () => {
		resetTheme();
		setSaved(DEFAULT_THEME);
		setDraft(DEFAULT_THEME);
		setActiveProfile(null);
		setActiveId(null);
		applyTheme(DEFAULT_THEME, mode);
		toast.success("Default colours restored");
	};
	const isDefault = sameTheme(saved, DEFAULT_THEME);
	/** Copy the current mode's colours over to the other mode, auto-adjusted. */
	const matchOtherMode = () => {
		const otherMode = mode === "light" ? "dark" : "light";
		const otherPair = mode === "light" ? deriveDarkPair(pair) : deriveLightPair(pair);
		setWholeTheme(withPair(draft, otherMode, otherPair));
		toast.success(mode === "light" ? "Dark colours generated" : "Light colours generated");
	};
	const openCreate = () => {
		setNameValue("");
		setNameDialog({ mode: "create" });
	};
	const openRename = (p) => {
		setNameValue(p.name);
		setNameDialog({
			mode: "rename",
			id: p.id
		});
	};
	const submitName = () => {
		if (!nameDialog) return;
		if (nameDialog.mode === "create") {
			const created = createProfile(nameValue, draft);
			setActiveProfile(created.id);
			saveTheme(draft, mode);
			setSaved(draft);
			refreshProfiles();
			toast.success(`Saved as "${created.name}"`);
		} else if (nameDialog.id) {
			renameProfile(nameDialog.id, nameValue);
			refreshProfiles();
			toast.success("Theme renamed");
		}
		setNameDialog(null);
	};
	const applyProfile = (p) => {
		setDraft(p.theme);
		setSaved(p.theme);
		saveTheme(p.theme, mode);
		setActiveProfile(p.id);
		setActiveId(p.id);
		toast.success(`"${p.name}" applied`);
	};
	const confirmDelete = () => {
		if (!deleteTarget) return;
		deleteProfile(deleteTarget.id);
		refreshProfiles();
		toast.success(`"${deleteTarget.name}" deleted`);
		setDeleteTarget(null);
	};
	const bgLight = Math.round(lightnessOf(pair.background) * 100);
	const accentPunch = Math.round(chromaOf(pair.primary) / .32 * 100);
	const activeName = profiles.find((p) => p.id === activeId)?.name ?? (dirty ? "Unsaved" : "Custom colours");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "frost overflow-hidden rounded-3xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
			className: "gap-3 pb-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
						className: "flex items-center gap-2 text-base",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paintbrush, { className: "h-4 w-4" }), " Colours"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-0.5 truncate text-xs text-muted-foreground",
						children: [activeName, dirty ? " · unsaved changes" : ""]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "inline-flex shrink-0 rounded-full border bg-background/40 p-1",
					children: ["light", "dark"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMode(m);
							if (dirty) applyThemePreview(draft, m);
						},
						"aria-pressed": mode === m,
						className: `flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${mode === m ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:bg-accent"}`,
						children: [m === "light" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-3.5 w-3.5" }), m]
					}, m))
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "stat-label text-muted-foreground",
							children: "Presets"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: THEME_PRESETS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemePill, {
								name: p.name,
								theme: p.theme,
								mode,
								active: sameTheme(draft, p.theme),
								onPick: () => {
									setWholeTheme(p.theme);
									setActiveProfile(null);
									setActiveId(null);
								}
							}, p.name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Each preset carries its own light and dark colours, so both modes stay right."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Collapsible, {
					open: fineTune,
					onOpenChange: setFineTune,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapsibleTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex w-full items-center justify-between gap-3 rounded-2xl border bg-background/40 px-4 py-3 text-left text-sm font-medium transition-[box-shadow,background-color] duration-200 hover:bg-accent hover:shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "h-4 w-4 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex flex-col items-start gap-0.5",
									children: ["Fine tune", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "stat-label text-muted-foreground",
										children: "sliders & slots"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${fineTune ? "rotate-180" : ""}` })]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CollapsibleContent, {
						className: "space-y-4 pt-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSwatchPicker, {
								label: "Accent colour",
								hex: pair.primary,
								onChange: (hex) => update({ primary: hex })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-xs",
										children: "Accent intensity"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-xs text-muted-foreground",
										children: [accentPunch, "%"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
									value: [accentPunch],
									min: 0,
									max: 110,
									step: 1,
									"aria-label": "Accent intensity",
									onValueChange: ([v = accentPunch]) => update({ primary: withChroma(pair.primary, v / 100 * .32) })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSwatchPicker, {
								label: "Background colour",
								hex: pair.background,
								onChange: (hex) => update({ background: hex })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-xs",
											children: "Background brightness"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-xs text-muted-foreground",
											children: [bgLight, "%"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
										value: [bgLight],
										min: mode === "dark" ? 8 : 88,
										max: mode === "dark" ? 34 : 99,
										step: 1,
										"aria-label": "Background brightness",
										onValueChange: ([v = bgLight]) => update({ background: withLightness(pair.background, v / 100) })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											"Kept inside a readable range for ",
											mode,
											" mode, so text and cards always stay legible."
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-4 border-t pt-4",
								children: EXTRA_SLOTS.map(({ key, label, hint }) => {
									const set = pair[key];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "min-w-0 flex-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSwatchPicker, {
													label,
													hex: set ?? autoSlotHex(key, pair, mode),
													onChange: (hex) => update({ [key]: hex })
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "sm",
												className: "h-8 shrink-0 px-2 text-xs",
												disabled: !set,
												onClick: () => update({ [key]: null }),
												children: "Auto"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground",
											children: [hint, set ? "" : " · following the background automatically"]
										})]
									}, key);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: matchOtherMode,
								children: [
									"Generate matching ",
									mode === "light" ? "dark" : "light",
									" colours"
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "stat-label text-muted-foreground",
						children: [
							"Preview · ",
							mode,
							" mode"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl border bg-background/40 p-3 shadow-[inset_0_2px_10px_rgb(0_0_0/0.08)] sm:p-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeMiniPreview, {
							theme: draft,
							mode
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "stat-label text-muted-foreground",
							children: "My themes"
						}), dirty && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							className: "rounded-full",
							onClick: openCreate,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), " Save current as…"]
						})]
					}), profiles.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "No saved themes yet. Tweak the colours, then save them under a name."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-1.5",
						children: profiles.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileRow, {
							profile: p,
							mode,
							active: p.id === activeId,
							onApply: () => applyProfile(p),
							onRename: () => openRename(p),
							onUpdate: () => {
								updateProfileTheme(p.id, draft);
								saveTheme(draft, mode);
								setSaved(draft);
								refreshProfiles();
								toast.success(`"${p.name}" updated`);
							},
							onDelete: () => setDeleteTarget(p)
						}, p.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 border-t pt-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "lg",
							disabled: !dirty,
							onClick: () => setConfirmOpen(true),
							className: "rounded-full px-6 shadow-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-2 h-4 w-4" }), " Save colours"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							disabled: !dirty,
							onClick: discard,
							className: "text-muted-foreground",
							children: "Discard changes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: handleReset,
							disabled: isDefault && !dirty,
							className: "text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "mr-2 h-4 w-4" }), " Reset"]
						})
					]
				}),
				dirty && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "Previewing unsaved colours — save them to keep them after a reload."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
					open: nameDialog !== null,
					onOpenChange: (o) => !o && setNameDialog(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						className: "sm:max-w-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: nameDialog?.mode === "rename" ? "Rename theme" : "Name this theme" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: nameDialog?.mode === "rename" ? "Give this saved theme a different name." : "Save the current light + dark colours as your own named theme." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								autoFocus: true,
								value: nameValue,
								maxLength: 40,
								placeholder: "e.g. Evening counter",
								onChange: (e) => setNameValue(e.target.value),
								onKeyDown: (e) => {
									if (e.key === "Enter") submitName();
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								onClick: () => setNameDialog(null),
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: submitName,
								disabled: !nameValue.trim(),
								children: nameDialog?.mode === "rename" ? "Rename" : "Save theme"
							})] })
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
					open: deleteTarget !== null,
					onOpenChange: (o) => !o && setDeleteTarget(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
						"Delete \"",
						deleteTarget?.name,
						"\"?"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "This only removes the saved theme. Your current colours stay as they are." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
						onClick: confirmDelete,
						children: "Delete"
					})] })] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
					open: confirmOpen,
					onOpenChange: setConfirmOpen,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Apply these colours?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "The light and dark colours below will be used across the whole app on this device and kept after a reload. You can reset to the default theme any time." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2 rounded-md border p-3 text-xs",
							children: ["light", "dark"].map((m) => {
								const p = pairFor(draft, m);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-12 capitalize text-muted-foreground",
											children: m
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "h-6 w-6 rounded-md border",
												style: { backgroundColor: p.primary }
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono",
												children: p.primary.toUpperCase()
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "h-6 w-6 rounded-md border",
												style: { backgroundColor: p.background }
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono",
												children: p.background.toUpperCase()
											})]
										})
									]
								}, m);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
							onClick: commit,
							children: "Save colours"
						})] })
					] })
				})
			]
		})]
	});
}
function BillingSettingsCard() {
	const { settings, save } = useAppSettings();
	const set = (k, v) => save({
		...settings,
		[k]: v
	});
	const [gstRateDraft, setGstRateDraft] = (0, import_react.useState)(String(settings.gstRate));
	const [billStartDraft, setBillStartDraft] = (0, import_react.useState)(String(settings.billStartNo));
	const [billPrefixDraft, setBillPrefixDraft] = (0, import_react.useState)(settings.billPrefix);
	const [taxRateDrafts, setTaxRateDrafts] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => setGstRateDraft(String(settings.gstRate)), [settings.gstRate]);
	(0, import_react.useEffect)(() => setBillStartDraft(String(settings.billStartNo)), [settings.billStartNo]);
	(0, import_react.useEffect)(() => setBillPrefixDraft(settings.billPrefix), [settings.billPrefix]);
	(0, import_react.useEffect)(() => {
		setTaxRateDrafts((current) => {
			const next = {};
			for (const tax of settings.customTaxes) next[tax.id] = current[tax.id] ?? String(tax.rate);
			return next;
		});
	}, [settings.customTaxes]);
	const boundedNumber = (value, fallback, min = 0, max = 100) => {
		const parsed = Number(value);
		return Number.isFinite(parsed) ? Math.max(min, Math.min(max, parsed)) : fallback;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "BILLING",
			title: "Billing & GST",
			icon: Receipt
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "frost",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "space-y-4 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSwitchRow, {
						label: "GST on bills",
						hint: "Adds GST to bills, turf bookings and snacks receipts alike. Already-issued receipts keep the rate they were made with.",
						checked: settings.gstEnabled,
						onCheckedChange: (v) => set("gstEnabled", v)
					}),
					settings.gstEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "micro-label",
								children: "GST rate %"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									5,
									12,
									18,
									28
								].map((rate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "sm",
									variant: settings.gstRate === rate ? "default" : "outline",
									onClick: () => set("gstRate", rate),
									children: [rate, "%"]
								}, rate))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								inputMode: "decimal",
								value: gstRateDraft,
								onChange: (e) => setGstRateDraft(e.target.value),
								onBlur: () => set("gstRate", boundedNumber(gstRateDraft, 0)),
								placeholder: "Custom rate, e.g. 1 for composition scheme"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 border-t pt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "micro-label",
								children: "Business registration"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSwitchRow, {
								label: "Show GSTIN on bills",
								hint: "Prints your GSTIN in the bill header.",
								checked: settings.gstinEnabled,
								onCheckedChange: (v) => set("gstinEnabled", v)
							}),
							settings.gstinEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "GSTIN"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: settings.gstin,
									onChange: (e) => set("gstin", e.target.value.trim().toUpperCase()),
									placeholder: "22AAAAA0000A1Z5",
									maxLength: 15
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSwitchRow, {
								label: "Show FSSAI license on bills",
								hint: "Prints your FSSAI license number in the bill header.",
								checked: settings.fssaiEnabled,
								onCheckedChange: (v) => set("fssaiEnabled", v)
							}),
							settings.fssaiEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "FSSAI license number"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: settings.fssaiNumber,
									onChange: (e) => set("fssaiNumber", e.target.value.replace(/\s/g, "")),
									placeholder: "14 digit FSSAI no.",
									maxLength: 14,
									inputMode: "numeric"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 border-t pt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "micro-label",
									children: "Additional taxes / charges"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: "Any number of extra taxes, each with its own on/off switch and rate — e.g. Service Charge, Cess. Shown as its own line whenever it's on."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "sm",
									variant: "outline",
									className: "shrink-0",
									onClick: () => {
										const next = {
											id: newCustomTaxId(),
											label: "",
											rate: 0,
											enabled: true
										};
										set("customTaxes", [...settings.customTaxes, next]);
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1 h-3.5 w-3.5" }), " Add tax"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Quick add"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2",
									children: [
										{
											label: "Cess",
											rate: 1
										},
										{
											label: "Service Charge",
											rate: 5
										},
										{
											label: "Service Charge",
											rate: 10
										}
									].map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										size: "sm",
										variant: "secondary",
										onClick: () => {
											const existing = settings.customTaxes.find((t) => t.label === preset.label && t.rate === preset.rate);
											if (existing) {
												if (existing.enabled) {
													toast.info(`${preset.label} @${preset.rate}% is already on`);
													return;
												}
												set("customTaxes", settings.customTaxes.map((t) => t.id === existing.id ? {
													...t,
													enabled: true
												} : t));
												return;
											}
											set("customTaxes", [...settings.customTaxes, {
												id: newCustomTaxId(),
												label: preset.label,
												rate: preset.rate,
												enabled: true
											}]);
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1 h-3.5 w-3.5" }),
											preset.label,
											" ",
											preset.rate,
											"%"
										]
									}, `${preset.label}-${preset.rate}`))
								})]
							}),
							settings.customTaxes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: settings.customTaxes.map((tax) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "frost-soft flex flex-wrap items-center gap-2 rounded-xl border p-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: tax.label,
											onChange: (e) => set("customTaxes", settings.customTaxes.map((t) => t.id === tax.id ? {
												...t,
												label: e.target.value
											} : t)),
											placeholder: "Tax name (e.g. Service Charge)",
											className: "w-full min-w-0 sm:w-auto sm:flex-1"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											inputMode: "decimal",
											value: taxRateDrafts[tax.id] ?? String(tax.rate),
											onChange: (e) => setTaxRateDrafts((current) => ({
												...current,
												[tax.id]: e.target.value
											})),
											onBlur: () => set("customTaxes", settings.customTaxes.map((t) => t.id === tax.id ? {
												...t,
												rate: boundedNumber(taxRateDrafts[tax.id] ?? "", 0)
											} : t)),
											placeholder: "%",
											className: "w-20 shrink-0"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
											className: "ml-auto sm:ml-0",
											checked: tax.enabled,
											onCheckedChange: (v) => set("customTaxes", settings.customTaxes.map((t) => t.id === tax.id ? {
												...t,
												enabled: v
											} : t)),
											"aria-label": `Toggle ${tax.label || "tax"}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											size: "sm",
											variant: "ghost",
											onClick: () => set("customTaxes", settings.customTaxes.filter((t) => t.id !== tax.id)),
											"aria-label": `Remove ${tax.label || "tax"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
										})
									]
								}, tax.id))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 border-t pt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "micro-label",
								children: "Bill numbering"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 md:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-xs",
										children: "Invoice prefix"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: billPrefixDraft,
										onChange: (e) => setBillPrefixDraft(e.target.value.replace(/\s/g, "").slice(0, 10)),
										onBlur: () => {
											const prefix = billPrefixDraft.trim();
											if (!prefix) {
												setBillPrefixDraft(settings.billPrefix);
												toast.error("Prefix cannot be empty");
												return;
											}
											set("billPrefix", prefix);
										},
										placeholder: "INV-"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-xs",
										children: "Starting number"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										inputMode: "numeric",
										value: billStartDraft,
										onChange: (e) => setBillStartDraft(e.target.value),
										onBlur: () => set("billStartNo", Math.floor(boundedNumber(billStartDraft, 1, 1, 9999999))),
										placeholder: "1"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "frost-well rounded-xl p-3 text-xs text-muted-foreground",
								children: [
									"Next bill:\xA0",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "stat-value font-mono text-sm text-foreground",
										children: formatInvoiceNo(settings.billPrefix, settings.billStartNo)
									}),
									"\xA0— applies to new bills only; existing invoice numbers are unchanged."
								]
							})
						]
					})
				]
			})
		})]
	});
}
/**
* "Recent bills" for the owner WhatsApp card: a merged list of turf bookings,
* snack sales and invoices from the last three days, with a day filter, a sort
* mode, and one short plain-text message per bill.
*
* Performance rules (the card sits in Settings, so it must stay cheap):
*  - everything here is pure and is only called while the dropdown is open;
*  - rows are filtered by day FIRST (a string compare per row, no money maths),
*    then amounts are computed and the small remaining set is sorted;
*  - message text is built only when a row's Send button is tapped.
*/
var DAY_FILTERS = [
	{
		value: "all",
		label: "All 3"
	},
	{
		value: "0",
		label: "Today"
	},
	{
		value: "1",
		label: "Yesterday"
	},
	{
		value: "2",
		label: "2 days ago"
	}
];
var SORT_MODES = [
	{
		value: "newest",
		label: "Newest first"
	},
	{
		value: "oldest",
		label: "Oldest first"
	},
	{
		value: "high",
		label: "Amount: high to low"
	},
	{
		value: "low",
		label: "Amount: low to high"
	}
];
var isDayFilter = (v) => v === "all" || v === "0" || v === "1" || v === "2";
var isSortMode = (v) => v === "newest" || v === "oldest" || v === "high" || v === "low";
var pad = (n) => String(n).padStart(2, "0");
function shiftDay(key, delta) {
	const [y = 1970, m = 1, d = 1] = key.split("-").map(Number);
	const t = new Date(Date.UTC(y, m - 1, d + delta));
	return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
}
/** [today, yesterday, two days ago] as plain IST calendar-day keys. */
function lastThreeDays(now = /* @__PURE__ */ new Date()) {
	const today = dayKey(now);
	return [
		today,
		shiftDay(today, -1),
		shiftDay(today, -2)
	];
}
var KIND_RANK = {
	turf: 0,
	snack: 1,
	invoice: 2
};
var newestFirst = (a, b) => a.day < b.day ? 1 : a.day > b.day ? -1 : a.seq - b.seq || KIND_RANK[a.kind] - KIND_RANK[b.kind];
var SORTERS = {
	newest: newestFirst,
	oldest: (a, b) => newestFirst(b, a),
	high: (a, b) => b.amount - a.amount || newestFirst(a, b),
	low: (a, b) => a.amount - b.amount || newestFirst(a, b)
};
/**
* Bills from the last three days, filtered then sorted. Cancelled / no-show
* bookings, voided snack sales and cancelled invoices are left out, as are
* bookings and sales that were rolled into a merged invoice (that invoice is
* listed instead) — the same rules the rest of the app uses for "real" bills.
*/
function buildRecentBillRows(src, opts) {
	const days = lastThreeDays(opts.now);
	const want = new Set(opts.day === "all" ? days : [days[Number(opts.day)]]);
	const rows = [];
	src.bookings.forEach((b, seq) => {
		const day = dayKey(b.booking_date);
		if (!want.has(day) || !isFinancialBooking(b)) return;
		rows.push({
			key: `turf:${b.id}`,
			kind: "turf",
			id: b.id,
			no: b.booking_no,
			name: b.customer_name,
			amount: bookingGrossTotal(b),
			day,
			seq
		});
	});
	src.sales.forEach((s, seq) => {
		const day = dayKey(s.sale_date);
		if (!want.has(day) || !isFinancialSale(s)) return;
		rows.push({
			key: `snack:${s.id}`,
			kind: "snack",
			id: s.id,
			no: s.bill_no,
			name: s.customer_name || "Walk-in",
			amount: snackSaleGrossTotal(s),
			day,
			seq
		});
	});
	src.bills.forEach((b, seq) => {
		const day = dayKey(b.bill_date);
		if (!want.has(day) || isCancelled(b)) return;
		rows.push({
			key: `invoice:${b.id}`,
			kind: "invoice",
			id: b.id,
			no: b.invoice_no,
			name: b.customer_name,
			amount: billGrossTotal(b),
			day,
			seq
		});
	});
	return rows.sort(SORTERS[opts.sort]);
}
var rs = (n) => `Rs ${Math.round(Number(n) || 0).toLocaleString("en-IN")}`;
var MODE_ORDER = [
	"Cash",
	"UPI",
	"Card"
];
function addMode(map, mode, amount) {
	if (!(amount > 0)) return;
	const key = mode === "UPI" || mode === "Card" ? mode : "Cash";
	map.set(key, (map.get(key) ?? 0) + amount);
}
/** "(Cash 422 + UPI 122)", "(UPI)" for one mode, "" when nothing was taken. */
function splitText(map) {
	const parts = MODE_ORDER.filter((m) => (map.get(m) ?? 0) > 0);
	if (parts.length === 0) return "";
	if (parts.length === 1) return `(${parts[0]})`;
	return `(${parts.map((m) => `${m} ${Math.round(map.get(m)).toLocaleString("en-IN")}`).join(" + ")})`;
}
/** "Cash 766 | UPI 1,362" — only the modes that actually took money. */
function flowText(map) {
	return MODE_ORDER.filter((m) => (map.get(m) ?? 0) > 0).map((m) => `${m} ${Math.round(map.get(m)).toLocaleString("en-IN")}`).join(" | ");
}
var sumMap = (map) => {
	let t = 0;
	for (const v of map.values()) t += v;
	return t;
};
var durationText = (hours) => {
	const mins = Math.round((Number(hours) || 0) * 60);
	const h = Math.floor(mins / 60);
	const m = mins % 60;
	if (h > 0 && m > 0) return `${h} hr ${m} min`;
	if (h > 0) return `${h} hr`;
	return `${m} min`;
};
var clean = (s) => String(s ?? "").replace(/[\u00b7\u2022]/g, "|").replace(/[\u2013\u2014\u2212]/g, "-").replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, "\"").replace(/\u20b9\s*/g, "Rs ").replace(/[\r\t]/g, " ").trim();
function modeMapFromRows(rows, parentType, parentId, fallbackMode, fallbackAmount) {
	const map = /* @__PURE__ */ new Map();
	for (const r of rows) if (r.parent_type === parentType && r.parent_id === parentId) addMode(map, r.mode, Number(r.amount));
	if (map.size === 0 && fallbackAmount > 0) addMode(map, String(fallbackMode ?? "Cash"), fallbackAmount);
	return map;
}
function turfText(b, ctx) {
	const own = ctx.payments.filter((r) => r.parent_type === "turf_booking" && r.parent_id === b.id);
	const bd = bookingPaymentBreakdown(b, own, ctx.tabEntries);
	const turfTotal = bookingGrossTotal(b);
	const advance = /* @__PURE__ */ new Map();
	const balance = /* @__PURE__ */ new Map();
	for (const l of bd.lines) addMode(l.stage === "Advance" ? advance : balance, l.mode, l.amount);
	const snackSales = ctx.sales.filter((s) => s.booking_id === b.id && isFinancialSale(s));
	let snackTotal = 0;
	const snackFlow = /* @__PURE__ */ new Map();
	const snackLines = [];
	for (const s of snackSales) {
		const amt = snackSaleGrossTotal(s);
		snackTotal += amt;
		const modes = modeMapFromRows(ctx.payments, "snack_sale", s.id, s.payment_mode, amt);
		for (const [m, v] of modes) addMode(snackFlow, m, v);
		snackLines.push(`Snacks: ${rs(amt)} ${splitText(modes) || `(${clean(s.payment_mode)})`}`.trim());
	}
	const slot = b.start_time && b.end_time ? `${clean(b.start_time)}-${clean(b.end_time)}` : clean(b.slot_name);
	const courts = b.courts ?? 1;
	const courtNames = savedCourtText(b);
	const courtPart = [courts > 1 ? `, ${courts} courts` : "", courtNames ? ` (${courtNames})` : ""].join("");
	const lines = [
		`${formatDMY(b.booking_date)} | ${slot} | ${durationText(b.hours)}${courtPart}`,
		`${clean(b.customer_name)} | ${clean(b.phone) || "-"}`,
		"",
		`Turf: ${rs(turfTotal)}`
	];
	if (sumMap(advance) > 0) lines.push(`Advance: ${rs(sumMap(advance))} ${splitText(advance)}`.trim());
	if (sumMap(balance) > 0) lines.push(`Remaining: ${rs(sumMap(balance))} ${splitText(balance)}`.trim());
	else if (bd.due > 0) lines.push(`Remaining: ${rs(bd.due)} (pending)`);
	if (snackLines.length) lines.push("", ...snackLines);
	const withAdv = /* @__PURE__ */ new Map();
	const withoutAdv = /* @__PURE__ */ new Map();
	for (const [m, v] of advance) addMode(withAdv, m, v);
	for (const [m, v] of balance) {
		addMode(withAdv, m, v);
		addMode(withoutAdv, m, v);
	}
	for (const [m, v] of snackFlow) {
		addMode(withAdv, m, v);
		addMode(withoutAdv, m, v);
	}
	const flowLine = (label, map) => {
		const total = sumMap(map);
		const flow = flowText(map);
		return `${label}: ${rs(total)}${flow ? ` | ${flow}` : ""}`;
	};
	lines.push("", "Summary", snackSales.length ? `Turf ${rs(turfTotal)} + Snacks ${rs(snackTotal)} = ${rs(turfTotal + snackTotal)}` : `Turf ${rs(turfTotal)}`, flowLine("With advance", withAdv), flowLine("Without advance", withoutAdv));
	if (bd.due > 0) lines.push(`Pending: ${rs(bd.due)}`);
	return lines.join("\n");
}
function snackText(s, ctx) {
	const total = snackSaleGrossTotal(s);
	const modes = modeMapFromRows(ctx.payments, "snack_sale", s.id, s.payment_mode, total);
	return [
		`${formatDMY(s.sale_date)} | ${clean(s.customer_name) || "Walk-in"}`,
		`Snacks bill ${clean(s.bill_no)}`,
		"",
		...(s.items ?? []).map((i) => `${clean(i.item_name)} x ${i.qty} = ${rs(i.amount)}`),
		"",
		`Total: ${rs(total)} ${splitText(modes) || `(${clean(s.payment_mode)})`}`.trim()
	].join("\n");
}
var modesOf = (list) => {
	const m = /* @__PURE__ */ new Map();
	for (const x of list ?? []) addMode(m, x.mode, Number(x.amount));
	return m;
};
/** One bill line as "Name x qty = Rs total" (plain ASCII). */
var itemLine = (i) => `${clean(i.item)} x ${Number(i.qty) || 0} = ${rs(i.total)}`;
function invoiceText(b, ctx) {
	const total = billGrossTotal(b);
	const paid = Math.min(Number(b.amount_paid) || 0, total);
	const modes = modeMapFromRows(ctx.payments, "bill", b.id, b.payment_mode, paid);
	const due = Math.max(0, Math.round(total - (Number(b.amount_paid) || 0)));
	const items = b.items ?? [];
	const view = mergedBillBreakdown({
		breakdown: b.merged_breakdown,
		paid: billPaidAmount(b),
		grandTotal: total,
		itemCount: items.length
	});
	const hasRows = ctx.payments.some((r) => r.parent_type === "bill" && r.parent_id === b.id);
	if (view && !hasRows && b.merged_breakdown) {
		const bd = b.merged_breakdown;
		const sum = /* @__PURE__ */ new Map();
		const turf = [...bd.turf_first_modes ?? bd.turf_modes ?? [], ...bd.turf_balance_modes ?? []];
		for (const x of turf) addMode(sum, x.mode, Number(x.amount));
		for (const sn of bd.snacks) for (const x of sn.modes ?? []) addMode(sum, x.mode, Number(x.amount));
		if (sumMap(sum) > 0) {
			modes.clear();
			for (const [m, v] of sum) modes.set(m, v);
		}
	}
	const body = [];
	if (view) for (const g of view.groups) {
		const part = items.slice(g.start, g.end);
		if (part.length === 0) continue;
		if (body.length) body.push("");
		body.push(g.kind === "turf" ? "Turf" : `Snacks ${clean(g.bill_no)}`.trim(), ...part.map(itemLine));
		const bd = b.merged_breakdown;
		if (!bd) continue;
		if (g.kind === "turf") {
			const first = modesOf(bd.turf_first_modes ?? bd.turf_modes);
			if (view.advancePaid > 0) body.push(`Advance paid: ${rs(view.advancePaid)} ${splitText(first)}`.trim());
			if (view.turfBalancePaid > 0) body.push(`Balance paid: ${rs(view.turfBalancePaid)} ${splitText(modesOf(bd.turf_balance_modes))}`.trim());
		} else {
			const sn = bd.snacks.find((x) => x.bill_no === g.bill_no);
			const sp = Number(sn?.paid) || 0;
			body.push(sp > 0 ? `Snacks paid: ${rs(sp)} ${splitText(modesOf(sn?.modes))}`.trim() : "Snacks: on tab (not paid)");
		}
	}
	else body.push(...items.map(itemLine));
	const lines = [
		`${formatDMY(b.bill_date)} | ${clean(b.invoice_no)} | ${clean(b.customer_name)}`,
		"",
		...body.length ? [...body, ""] : [],
		`Total: ${rs(total)}`,
		`Paid: ${rs(paid)} ${splitText(modes)}`.trim()
	];
	if (due > 0) lines.push(`Due: ${rs(due)}`);
	return lines.join("\n");
}
/**
* "Turf play today" block for the daily summary: for bookings played today,
* the total WITH the advance (everything collected on them, snacks included),
* the advance on its own (it came in before the customer arrived), and the
* total WITHOUT the advance (what actually came in at the counter: balance +
* snacks). Same rules as the per-booking message. Display only - nothing here
* feeds a calculation. Returns [] when no booking was played today.
*/
function buildTurfDayFlowLines(ctx, today) {
	const advance = /* @__PURE__ */ new Map();
	const without = /* @__PURE__ */ new Map();
	let count = 0;
	let pending = 0;
	for (const b of ctx.bookings) {
		if (dayKey(b.booking_date) !== today || !isFinancialBooking(b)) continue;
		if (b.merged_into_bill_id) continue;
		count++;
		const own = ctx.payments.filter((r) => r.parent_type === "turf_booking" && r.parent_id === b.id);
		const bd = bookingPaymentBreakdown(b, own, ctx.tabEntries);
		for (const l of bd.lines) addMode(l.stage === "Advance" ? advance : without, l.mode, l.amount);
		pending += bd.due;
		for (const sl of ctx.sales) {
			if (sl.booking_id !== b.id || !isFinancialSale(sl)) continue;
			const modes = modeMapFromRows(ctx.payments, "snack_sale", sl.id, sl.payment_mode, snackSaleGrossTotal(sl));
			for (const [m, v] of modes) addMode(without, m, v);
		}
	}
	for (const b of ctx.bills) {
		const bd = b.merged_breakdown;
		if (!bd || isCancelled(b) || dayKey(b.bill_date) !== today) continue;
		const view = mergedBillBreakdown({
			breakdown: bd,
			paid: billPaidAmount(b),
			grandTotal: billGrossTotal(b),
			itemCount: (b.items ?? []).length
		});
		if (!view) continue;
		count++;
		for (const x of bd.turf_first_modes ?? bd.turf_modes ?? []) addMode(advance, x.mode, Number(x.amount));
		for (const x of bd.turf_balance_modes ?? []) addMode(without, x.mode, Number(x.amount));
		for (const sn of bd.snacks) for (const x of sn.modes ?? []) addMode(without, x.mode, Number(x.amount));
		pending += view.balanceDue;
	}
	if (count === 0) return [];
	const withAdv = /* @__PURE__ */ new Map();
	for (const [m, v] of advance) addMode(withAdv, m, v);
	for (const [m, v] of without) addMode(withAdv, m, v);
	const line = (label, map) => {
		const flow = flowText(map);
		return `${label}: ${rs(sumMap(map))}${flow ? ` | ${flow}` : ""}`;
	};
	const out = [
		`Turf play today (${count} booking${count === 1 ? "" : "s"})`,
		line("With advance", withAdv),
		line("Advance (taken earlier)", advance),
		line("Without advance (collected today)", without)
	];
	if (pending > 0) out.push(`Pending on these: ${rs(pending)}`);
	return out;
}
/** Owner message for one listed bill, or "" if the record is no longer there. */
function buildOwnerBillText(row, ctx) {
	if (row.kind === "turf") {
		const b = ctx.bookings.find((x) => x.id === row.id);
		return b ? turfText(b, ctx) : "";
	}
	if (row.kind === "snack") {
		const s = ctx.sales.find((x) => x.id === row.id);
		return s ? snackText(s, ctx) : "";
	}
	const b = ctx.bills.find((x) => x.id === row.id);
	return b ? invoiceText(b, ctx) : "";
}
/**
* Daily Summary picture: pick a day, set the old cash, then send the PNG of the
* ledger table to the owner, save it, or share it. The Dashboard tile runs the
* same flow for today with one tap.
*/
function DailyTableSummaryPanel() {
	const [date, setDate] = (0, import_react.useState)(todayKey);
	const [oldCashText, setOldCashText] = (0, import_react.useState)(null);
	const { settings, save } = useAppSettings();
	const { table } = useDailyTable(date, oldCashText === null ? null : parseOldCash(oldCashText));
	const { run, phase, busy } = useDailyTableActions();
	(0, import_react.useEffect)(() => setOldCashText(null), [date]);
	const oldCashHint = table.cash.steps.find((x) => x.key === "oldCash")?.hint;
	const hasOwner = Boolean(whatsappNumber(settings.whatsappOwner));
	const go = (a) => void run(a, table);
	const label = (a, text) => busy && a !== "copy" && phase === "rendering" ? "Making picture…" : text;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 rounded-lg border p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 text-sm font-medium",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "h-4 w-4" }), " Daily table picture"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "A picture of the day's ledger table (bookings, cash, expenses and final total) that you can send to the owner or save. WhatsApp links cannot attach pictures, so you pick the owner's chat and press send yourself."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "text-xs",
						htmlFor: "daily-table-date",
						children: "Day"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "daily-table-date",
						type: "date",
						value: date,
						max: todayKey(),
						onChange: (e) => setDate(e.target.value || todayKey())
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs",
							htmlFor: "daily-table-old-cash",
							children: "Old cash (Rs)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "daily-table-old-cash",
							inputMode: "numeric",
							value: oldCashText ?? String(table.cash.oldCash),
							onChange: (e) => setOldCashText(e.target.value),
							"aria-describedby": "daily-table-old-cash-hint"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							id: "daily-table-old-cash-hint",
							className: "text-[11px] text-muted-foreground",
							children: oldCashHint
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				"aria-label": "Headline figures",
				className: "grid grid-cols-3 gap-2 text-center",
				children: headlineFigures(table).map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: `min-w-0 rounded-md border px-1 py-2 ${h.key === "finalTotal" ? "border-2 border-indigo-900/80 bg-amber-200/80 dark:bg-amber-500/30" : "bg-card"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[10px] font-bold text-muted-foreground",
						children: h.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `break-all font-mono text-base font-bold tabular-nums ${h.negative ? "text-red-700 dark:text-red-400" : "text-indigo-900 dark:text-indigo-100"}`,
						children: h.value
					})]
				}, h.key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-baseline justify-between gap-x-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-bold",
					children: TABLE_TITLE
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: countsText(table.counts)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto rounded-md border-2 border-indigo-900/80 bg-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[520px] border-collapse text-xs tabular-nums",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
						className: "bg-indigo-100/70 text-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200",
						children: COLUMN_HEADERS.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: `border border-border px-2 py-1.5 font-bold ${i === 0 || i === 6 ? "text-left" : "text-right"}`,
							children: h
						}, h))
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [
						table.rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							colSpan: 7,
							className: "border border-border px-2 py-2 text-muted-foreground",
							children: "No bookings or sales on this day"
						}) }),
						table.rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: rowCells(r).map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: `border border-border px-2 py-1.5 ${i === 0 ? "font-mono text-indigo-900 dark:text-indigo-200" : i === 6 ? "text-muted-foreground" : "text-right font-mono text-indigo-900 dark:text-indigo-200"}`,
							children: [c, i === 0 && r.customer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-sans text-[11px] text-muted-foreground",
								children: [r.customer, r.phone ? ` · ${r.phone}` : ""]
							})]
						}, i)) }, r.key)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
							className: "bg-amber-200/80 font-bold text-foreground dark:bg-amber-500/30",
							children: totalCells(table.totals).map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: `border border-border px-2 py-1.5 ${i === 0 ? "" : "text-right font-mono"}`,
								children: c
							}, i))
						})
					] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto rounded-md border-2 border-indigo-900/80 bg-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[420px] border-collapse text-xs tabular-nums",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
							className: "p-1.5 text-left text-sm font-bold",
							children: "EXPENSES"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
							className: "bg-indigo-100/70 text-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200",
							children: EXPENSE_HEADERS.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: `border border-border px-2 py-1.5 font-bold ${i === 2 ? "text-right" : "text-left"}`,
								children: h
							}, h))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [
							table.expenseList.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 3,
								className: "border border-border px-2 py-2 text-muted-foreground",
								children: "No expenses on this day"
							}) }),
							table.expenseList.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "border border-border px-2 py-1.5",
									children: [
										e.description,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded border px-1 text-[10px] font-bold text-muted-foreground",
											children: e.tag
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-border px-2 py-1.5 text-muted-foreground",
									children: e.notes
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-border px-2 py-1.5 text-right font-mono",
									children: formatCell(e.amount)
								})
							] }, e.key)),
							table.expenseList.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-amber-200/80 font-bold dark:bg-amber-500/30",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-border px-2 py-1.5",
									colSpan: 2,
									children: EXPENSE_LABELS.total
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-border px-2 py-1.5 text-right font-mono",
									children: formatCell(table.expenseTotal)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-border px-2 py-1.5",
								colSpan: 2,
								children: EXPENSE_LABELS.cash
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "border border-border px-2 py-1.5 text-right font-mono",
								children: formatCell(table.cash.cashExpenses)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-border px-2 py-1.5",
									colSpan: 2,
									children: EXPENSE_LABELS.online
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border border-border px-2 py-1.5 text-right font-mono",
									children: formatCell(table.cash.onlineExpenses)
								})]
							})
						] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CashFlowList, { table }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "daily-table-logo",
					className: "text-sm",
					children: "Include business logo on the image"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					id: "daily-table-logo",
					checked: settings.summaryImageLogo,
					onCheckedChange: (v) => save({
						...settings,
						summaryImageLogo: v
					})
				})]
			}),
			!hasOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-amber-700 dark:text-amber-400",
				role: "status",
				children: "Add the owner number in Settings (the field above) to open WhatsApp straight to the owner. You can still download or share."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						onClick: () => go("send"),
						disabled: busy,
						children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-1 h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "mr-1 h-4 w-4" }), label("send", "Send to owner")]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => go("download"),
						disabled: busy,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1 h-4 w-4" }), " Download image"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => go("share"),
						disabled: busy,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "mr-1 h-4 w-4" }), " Share…"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => {
							const el = document.getElementById("whatsapp-owner-number");
							el?.scrollIntoView({ block: "center" });
							el?.focus();
						},
						children: "Owner no."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "ghost",
						size: "sm",
						onClick: () => go("copy"),
						disabled: busy,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "mr-1 h-3.5 w-3.5" }), " Copy text"]
					})
				]
			})
		]
	});
}
var PAGE = 5;
var KIND_LABEL = {
	turf: "TURF",
	snack: "SNACK",
	invoice: "INV"
};
/** Day chips + sort. Memoised: typing in the owner-number box must not re-render it. */
var RecentSortBar = (0, import_react.memo)(function RecentSortBar({ open, day, sort, onToggle, onDay, onSort }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: onToggle,
			"aria-expanded": open,
			className: "flex w-full items-center justify-between rounded-md border px-3 py-2 text-sm font-medium",
			children: ["Recent bills", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-4 w-4 transition-transform ${open ? "rotate-180" : ""}` })]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-1.5",
			children: [DAY_FILTERS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				size: "sm",
				variant: day === d.value ? "default" : "outline",
				className: "h-7 px-2 text-xs",
				onClick: () => onDay(d.value),
				children: d.label
			}, d.value)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
				"aria-label": "Sort recent bills",
				value: sort,
				onChange: (e) => onSort(e.target.value),
				className: "ml-auto h-7 rounded-md border bg-background px-2 text-xs",
				children: SORT_MODES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: m.value,
					children: m.label
				}, m.value))
			})]
		})]
	});
});
var BillRow = (0, import_react.memo)(function BillRow({ row, onSend }) {
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex items-center gap-2 py-2 text-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-14 shrink-0 rounded bg-muted px-1.5 py-0.5 text-center text-[10px] font-semibold",
				children: KIND_LABEL[row.kind]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block truncate font-medium",
					children: row.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "block truncate text-xs text-muted-foreground",
					children: [
						row.no,
						" · ",
						formatDMY(row.day)
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "shrink-0 tabular-nums",
				children: money(row.amount)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "button",
				size: "sm",
				variant: "outline",
				disabled: busy,
				onClick: async () => {
					setBusy(true);
					try {
						await onSend(row);
					} finally {
						setBusy(false);
					}
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "mr-1 h-3.5 w-3.5" }), " Send"]
			})
		]
	});
});
/** Mounted only while the dropdown is open, so nothing here runs when it is closed. */
function OpenBillList({ day, sort, visible, onMore, onLess, getOwner, focusOwner }) {
	const { data: bookings = [] } = useTurfBookings();
	const { data: sales = [] } = useSnackSales();
	const { data: bills = [] } = useBills();
	const { data: payments = [] } = usePayments();
	const { data: tabEntries = [] } = useTabEntries();
	const rows = (0, import_react.useMemo)(() => buildRecentBillRows({
		bookings,
		sales,
		bills
	}, {
		day,
		sort
	}), [
		bookings,
		sales,
		bills,
		day,
		sort
	]);
	const send = (0, import_react.useCallback)(async (row) => {
		const owner = getOwner();
		if (!owner.trim()) {
			toast.error("Enter the owner's WhatsApp number first");
			focusOwner();
			return;
		}
		const text = buildOwnerBillText(row, {
			bookings,
			sales,
			bills,
			payments,
			tabEntries
		});
		if (!text) {
			toast.error("Couldn't find that bill");
			return;
		}
		if (await openExternal(whatsappUrl(text, owner))) toast.success("Opening WhatsApp", { description: "Review and tap send." });
		else toast.error("Couldn't open WhatsApp automatically", { description: "Your device didn't allow the app to open the link." });
	}, [
		getOwner,
		focusOwner,
		bookings,
		sales,
		bills,
		payments,
		tabEntries
	]);
	if (rows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-3 text-sm text-muted-foreground",
		children: "No bills in this range"
	});
	const shown = rows.slice(0, visible);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "divide-y",
		children: shown.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillRow, {
			row: r,
			onSend: send
		}, r.key))
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex gap-2 pt-2",
		children: [rows.length > visible && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			type: "button",
			size: "sm",
			variant: "ghost",
			onClick: onMore,
			children: [
				"Show ",
				Math.min(PAGE, rows.length - visible),
				" more"
			]
		}), visible > PAGE && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "button",
			size: "sm",
			variant: "ghost",
			onClick: onLess,
			children: "Show less"
		})]
	})] });
}
var RecentBillsList = (0, import_react.memo)(function RecentBillsList(props) {
	const { open, ...rest } = props;
	return open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpenBillList, { ...rest }) : null;
});
function WhatsAppSummaryCard() {
	const { settings, save } = useAppSettings();
	const { settings: printSettings } = usePrintSettings();
	const { data: bills = [] } = useBills();
	const { data: bookings = [] } = useTurfBookings();
	const { data: sales = [] } = useSnackSales();
	const { data: expenses = [] } = useExpensesV2();
	const { data: tabEntries = [] } = useTabEntries();
	const { data: payments = [] } = usePayments();
	const ownerRef = (0, import_react.useRef)(settings.whatsappOwner);
	ownerRef.current = settings.whatsappOwner;
	const getOwner = (0, import_react.useCallback)(() => ownerRef.current ?? "", []);
	const ownerInput = (0, import_react.useRef)(null);
	const focusOwner = (0, import_react.useCallback)(() => ownerInput.current?.focus(), []);
	const [open, setOpen] = usePersistedState("whatsapp-recent-bills-open", false);
	const [day, setDay] = usePersistedState("whatsapp-recent-day", "all", isDayFilter);
	const [sort, setSort] = usePersistedState("whatsapp-recent-sort", "newest", isSortMode);
	const [visible, setVisible] = (0, import_react.useState)(PAGE);
	const onToggle = (0, import_react.useCallback)(() => setOpen((v) => !v), [setOpen]);
	const onDay = (0, import_react.useCallback)((d) => {
		setDay(d);
		setVisible(PAGE);
	}, [setDay]);
	const onSort = (0, import_react.useCallback)((m) => {
		setSort(m);
		setVisible(PAGE);
	}, [setSort]);
	const onMore = (0, import_react.useCallback)(() => setVisible((v) => v + PAGE), []);
	const onLess = (0, import_react.useCallback)(() => setVisible(PAGE), []);
	const send = async () => {
		const today = dayKey(/* @__PURE__ */ new Date());
		const src = {
			bills,
			bookings,
			sales,
			expenses,
			tabEntries
		};
		const s = statsForDay(src, today);
		const modeText = paymentSplit(src, (iso) => dayKey(iso) === today).filter((m) => m.value > 0).map((m) => `${m.name} ${money(m.value)}`).join(" · ");
		const dateText = formatDMY(today);
		const turfFlow = buildTurfDayFlowLines({
			bookings,
			sales,
			bills,
			payments,
			tabEntries
		}, today);
		const text = [
			`*${printSettings.shopName || "Chennai Soccer & Sports School"} — Daily summary (${dateText})*`,
			`Collected: ${money(s.collected)}${modeText ? `\n${modeText}` : ""}`,
			...turfFlow.length ? [
				"",
				...turfFlow,
				""
			] : [],
			`Revenue (incl. tax): ${money(s.revenue)} (Tax: ${money(s.tax)}) · Expenses: ${money(s.expenses)} · Profit: ${money(s.profit)}`,
			`Turf bookings: ${bookings.filter((b) => b.booking_date === today && isLive(b)).length} · Snack bills: ${sales.filter((x) => x.sale_date === today && isFinancialSale(x)).length}`,
			`Pending dues: ${money(pendingMoneyIndex({
				bills,
				bookings,
				tabEntries
			}).total)}`
		].join("\n");
		const url = whatsappUrl(text, settings.whatsappOwner);
		if (await openExternal(url)) toast.success("Opening WhatsApp", { description: "Review and tap send." });
		else toast.error("Couldn't open WhatsApp automatically", { description: "Your device didn't allow the app to open the link." });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
		className: "flex items-center gap-2 text-base",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), " Daily summary on WhatsApp"]
	}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
		sectionId: "settings.whatsapp",
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutPart, {
				id: "settings.whatsapp.owner-number",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-sm text-muted-foreground",
					children: "Builds today's collection, profit and dues summary and opens WhatsApp with the message pre-filled — one tap to send it to the owner."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "text-xs",
						children: "Owner's WhatsApp number (with country code)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "whatsapp-owner-number",
						ref: ownerInput,
						inputMode: "tel",
						value: settings.whatsappOwner,
						onChange: (e) => save({
							...settings,
							whatsappOwner: e.target.value
						}),
						placeholder: "91 98765 43210"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "settings.whatsapp.daily-summary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: send,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "mr-1 h-4 w-4" }), " Send today's summary"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "settings.whatsapp.table-summary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DailyTableSummaryPanel, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "settings.whatsapp.recent-sort",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecentSortBar, {
					open,
					day,
					sort,
					onToggle,
					onDay,
					onSort
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "settings.whatsapp.recent-bills",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecentBillsList, {
					open,
					day,
					sort,
					visible,
					onMore,
					onLess,
					getOwner,
					focusOwner
				})
			})
		]
	}) })] });
}
/** Trash-icon button that confirms before deleting — same settings-config items are
* otherwise removed with a single tap and no way back. */
function ConfirmDeleteButton({ title, description, onConfirm }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		size: "sm",
		variant: "outline",
		"aria-label": "Delete",
		title: "Delete",
		onClick: () => setOpen(true),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: description })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
			onClick: (e) => {
				e.preventDefault();
				setOpen(false);
				onConfirm();
			},
			children: "Remove"
		})] })] })
	})] });
}
function TurfRateRow({ rate }) {
	const [name, setName] = (0, import_react.useState)(rate.slot_name);
	const [amount, setAmount] = (0, import_react.useState)(String(rate.rate_per_hour));
	const [r30, setR30] = (0, import_react.useState)(rate.rate_30 != null ? String(rate.rate_30) : "");
	const [r60, setR60] = (0, import_react.useState)(rate.rate_60 != null ? String(rate.rate_60) : "");
	const save = useSaveTurfRate();
	const del = useDeleteTurfRate();
	const payload = () => ({
		...rate,
		slot_name: name.trim(),
		rate_per_hour: Number(amount) || 0,
		rate_30: r30 === "" ? null : Number(r30) || 0,
		rate_60: r60 === "" ? null : Number(r60) || 0
	});
	const auto = (frac) => Math.round((Number(amount) || 0) * frac / 4);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "frost-soft lift space-y-2 rounded-xl border p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2 md:grid-cols-[1fr_140px_auto_auto] md:items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: name,
						onChange: (e) => setName(e.target.value),
						placeholder: "Slot name"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "decimal",
						value: amount,
						onChange: (e) => setAmount(e.target.value),
						placeholder: "Rate / hr"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: rate.is_active,
							onCheckedChange: (v) => save.mutate({
								...payload(),
								is_active: v
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: rate.is_active ? "Active" : "Off"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							"aria-label": "Save rate",
							title: "Save rate",
							onClick: () => {
								if (!name.trim()) {
									toast.error("Slot name required");
									return;
								}
								save.mutate(payload(), { onSuccess: () => toast.success("Rate saved") });
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteButton, {
							title: `Remove "${rate.slot_name}" slot?`,
							description: "This removes the rate from the list used when creating new bookings. Existing bookings already made at this rate keep their own stored price and are not affected.",
							onConfirm: () => del.mutate(rate.id, { onSuccess: () => toast.success("Slot removed") })
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2",
				children: [[
					"30 min",
					r30,
					setR30,
					auto(2)
				], [
					"1 hr",
					r60,
					setR60,
					auto(4)
				]].map(([label, val, setVal, placeholder]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
						className: "micro-label",
						children: [label, " price"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "decimal",
						value: val,
						onChange: (e) => setVal(e.target.value),
						placeholder: `auto ${placeholder}`
					})]
				}, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "micro-label text-muted-foreground",
				children: "Leave a duration empty to auto-calculate it from the hourly rate."
			})
		]
	});
}
/** Global on/off switches for which slot durations can be picked on new turf
* bookings — one set of toggles that applies to every rate/slot. */
function SlotDurationsCard() {
	const { data: durations = DEFAULT_SLOT_DURATIONS } = useSlotDurations();
	const save = useSaveSlotDurations();
	const toggle = (key, v) => {
		if (!v) {
			if (!["allow_30", "allow_60"].filter((k) => k !== key).some((k) => durations[k])) {
				toast.error("Keep at least one slot duration on");
				return;
			}
		}
		save.mutate({
			...durations,
			[key]: v
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "frost",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
			className: "p-4 pb-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-sm",
				children: "Slot durations for new bookings"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-3 p-4 pt-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [["30 min", "allow_30"], ["1 hr", "allow_60"]].map(([label, key]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "frost-soft flex items-center justify-between gap-2 rounded-xl border p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-sm",
							children: label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: durations[key],
							"aria-label": `${label} slots available`,
							onCheckedChange: (v) => toggle(key, v)
						})]
					}, key))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "micro-label text-muted-foreground",
					children: "Switch a duration off to hide it from the New Turf Booking form for every slot."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "frost-soft flex items-center justify-between gap-3 rounded-xl border p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "text-sm",
						children: "Courts available"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "micro-label text-muted-foreground",
						children: "Bookings are given a free court automatically."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourtCountField, {
						value: durations.total_courts ?? 1,
						disabled: save.isPending,
						onCommit: (n) => save.mutate({
							...durations,
							total_courts: n,
							court_names: keepCourtNames(n, durations.court_names)
						}, { onError: (e) => toast.error(e.message) })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2 md:grid-cols-4",
					children: courtNamesFor(durations.total_courts ?? 1, durations.court_names).map((name, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourtNameField, {
						index: i,
						value: name,
						onCommit: (v) => {
							const names = keepCourtNames(durations.total_courts ?? 1, durations.court_names);
							names[i] = v || `Court ${i + 1}`;
							save.mutate({
								...durations,
								court_names: names
							});
						}
					}, i))
				})
			]
		})]
	});
}
/** Court count box — lets you clear and retype freely; clamps and saves on
* blur / Enter so typing "2" after deleting "1" doesn't become "12" → 10. */
function CourtCountField({ value, disabled, onCommit }) {
	const [v, setV] = (0, import_react.useState)(String(value));
	(0, import_react.useEffect)(() => setV(String(value)), [value]);
	const commit = () => {
		const typed = Math.round(Number(v));
		const n = typed >= 1 ? clampCourts(typed) : value;
		setV(String(value));
		if (n !== value) onCommit(n);
	};
	const step = (by) => {
		const n = clampCourts(value + by);
		if (n !== value) onCommit(n);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "outline",
				size: "icon",
				"aria-label": "Fewer courts",
				disabled: disabled || value <= 1,
				onClick: () => step(-1),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-4 w-4" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				type: "number",
				inputMode: "numeric",
				min: 1,
				max: 100,
				className: "w-16 text-center",
				"aria-label": "Courts available",
				value: v,
				onFocus: (e) => e.currentTarget.select(),
				onChange: (e) => setV(e.target.value),
				onBlur: commit,
				onKeyDown: (e) => {
					if (e.key === "Enter") e.currentTarget.blur();
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "outline",
				size: "icon",
				"aria-label": "More courts",
				disabled: disabled || value >= 100,
				onClick: () => step(1),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
			})
		]
	});
}
/** Court name box — commits on blur so each keystroke isn't a save. */
function CourtNameField({ index, value, onCommit }) {
	const [v, setV] = (0, import_react.useState)(value);
	(0, import_react.useEffect)(() => setV(value), [value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
		"aria-label": `Name of court ${index + 1}`,
		maxLength: 24,
		value: v,
		placeholder: `Court ${index + 1}`,
		onChange: (e) => setV(e.target.value),
		onBlur: () => {
			if (v.trim() !== value) onCommit(v.trim());
		}
	});
}
function SnackItemRow({ item }) {
	const [f, setF] = (0, import_react.useState)({
		item_name: item.item_name,
		category: item.category,
		unit_price: String(item.unit_price),
		cost_price: String(item.cost_price)
	});
	const save = useSaveSnackItem();
	const del = useDeleteSnackItem();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "frost-soft lift grid grid-cols-2 gap-2 rounded-xl border p-3 md:grid-cols-[1.4fr_1fr_110px_110px_auto_auto] md:items-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: f.item_name,
				onChange: (e) => setF({
					...f,
					item_name: e.target.value
				}),
				placeholder: "Item"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: f.category,
				onChange: (e) => setF({
					...f,
					category: e.target.value
				}),
				placeholder: "Category"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				inputMode: "decimal",
				value: f.unit_price,
				onChange: (e) => setF({
					...f,
					unit_price: e.target.value
				}),
				placeholder: "Sell ₹"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				inputMode: "decimal",
				value: f.cost_price,
				onChange: (e) => setF({
					...f,
					cost_price: e.target.value
				}),
				placeholder: "Cost ₹"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					checked: item.is_active,
					onCheckedChange: (v) => save.mutate({
						...item,
						...f,
						unit_price: Number(f.unit_price) || 0,
						cost_price: Number(f.cost_price) || 0,
						is_active: v
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted-foreground",
					children: item.is_active ? "Active" : "Off"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					"aria-label": "Save item",
					title: "Save item",
					onClick: () => {
						if (!f.item_name.trim()) {
							toast.error("Item name required");
							return;
						}
						save.mutate({
							...item,
							...f,
							item_name: f.item_name.trim(),
							unit_price: Number(f.unit_price) || 0,
							cost_price: Number(f.cost_price) || 0
						}, { onSuccess: () => toast.success("Item saved") });
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteButton, {
					title: `Remove "${item.item_name}" from the menu?`,
					description: "This removes the item from the snack menu used for new sales. Past sales that included this item keep their own recorded name, price and cost, and are not affected.",
					onConfirm: () => del.mutate(item.id, { onSuccess: () => toast.success("Item removed") })
				})]
			})
		]
	});
}
/** Editable list of {item_name, qty} lines used by both the combo row and the "new combo" form. */
function ComboItemsEditor({ items, onChange, snackItems }) {
	const [pick, setPick] = (0, import_react.useState)("");
	const [qty, setQty] = (0, import_react.useState)("1");
	const addItem = () => {
		if (!pick) {
			toast.error("Pick an item to add");
			return;
		}
		const q = Number(qty) || 1;
		if (items.find((i) => i.item_name === pick)) onChange(items.map((i) => i.item_name === pick ? {
			...i,
			qty: i.qty + q
		} : i));
		else onChange([...items, {
			item_name: pick,
			qty: q
		}]);
		setPick("");
		setQty("1");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [items.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "frost-soft flex items-center gap-1 rounded-full border px-2 py-1 text-xs",
				children: [
					i.item_name,
					" × ",
					i.qty,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-muted-foreground hover:text-foreground",
						onClick: () => onChange(items.filter((x) => x.item_name !== i.item_name)),
						"aria-label": `Remove ${i.item_name}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" })
					})
				]
			}, i.item_name))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-[160px] flex-1 space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "micro-label",
						children: "Add item"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: pick,
						onValueChange: setPick,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select item" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: snackItems.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: s.item_name,
							children: s.item_name
						}, s.id)) })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-20 space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "micro-label",
						children: "Qty"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "numeric",
						value: qty,
						onChange: (e) => setQty(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "outline",
					"aria-label": "Add item to combo",
					onClick: addItem,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
				})
			]
		})]
	});
}
function ComboRow({ combo, snackItems }) {
	const [name, setName] = (0, import_react.useState)(combo.name);
	const [price, setPrice] = (0, import_react.useState)(String(combo.price));
	const [items, setItems] = (0, import_react.useState)(combo.items);
	const save = useSaveSnackCombo();
	const del = useDeleteSnackCombo();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "frost-soft lift space-y-3 rounded-xl border p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-2 md:grid-cols-[1.4fr_140px_auto_auto] md:items-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: name,
					onChange: (e) => setName(e.target.value),
					placeholder: "Combo name"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					inputMode: "decimal",
					value: price,
					onChange: (e) => setPrice(e.target.value),
					placeholder: "Combo price ₹"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						checked: combo.is_active,
						onCheckedChange: (v) => save.mutate({
							...combo,
							is_active: v
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: combo.is_active ? "Active" : "Off"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						onClick: () => {
							if (!name.trim()) {
								toast.error("Combo name required");
								return;
							}
							if (items.length === 0) {
								toast.error("Add at least one item");
								return;
							}
							save.mutate({
								...combo,
								name: name.trim(),
								price: Number(price) || 0,
								items
							}, { onSuccess: () => toast.success("Combo saved") });
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteButton, {
						title: `Remove "${combo.name}" combo?`,
						description: "This removes the combo from the list used for new sales. Past sales made with this combo keep their own recorded line items and are not affected.",
						onConfirm: () => del.mutate(combo.id, { onSuccess: () => toast.success("Combo removed") })
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboItemsEditor, {
			items,
			onChange: setItems,
			snackItems
		})]
	});
}
var TURF_RATE_SORT_OPTIONS = [
	{
		value: "name",
		label: "Name (A–Z)",
		defaultDir: "asc"
	},
	{
		value: "rate",
		label: "Rate / hr",
		defaultDir: "desc"
	},
	{
		value: "active",
		label: "Active first",
		defaultDir: "desc"
	}
];
var SNACK_ITEM_SORT_OPTIONS = [
	{
		value: "name",
		label: "Name (A–Z)",
		defaultDir: "asc"
	},
	{
		value: "category",
		label: "Category",
		defaultDir: "asc"
	},
	{
		value: "sell",
		label: "Sell price",
		defaultDir: "desc"
	},
	{
		value: "cost",
		label: "Cost price",
		defaultDir: "desc"
	},
	{
		value: "active",
		label: "Active first",
		defaultDir: "desc"
	},
	{
		value: "updated",
		label: "Recently updated",
		defaultDir: "desc"
	}
];
var SNACK_COMBO_SORT_OPTIONS = [
	{
		value: "name",
		label: "Name (A–Z)",
		defaultDir: "asc"
	},
	{
		value: "price",
		label: "Price",
		defaultDir: "desc"
	},
	{
		value: "active",
		label: "Active first",
		defaultDir: "desc"
	}
];
/** true/false compared as 1/0 so "Active first" reads naturally in either direction. */
function compareActiveFirst(a, b, dir) {
	return compareBy(a ? 1 : 0, b ? 1 : 0, dir);
}
/** Search text each settings card matches against, beyond its visible title. */
var SETTINGS_SEARCH_INDEX = [
	{
		id: "settings.billing",
		text: "billing tax gst business name invoice numbering"
	},
	{
		id: "settings.whatsapp",
		text: "whatsapp summary phone sharing"
	},
	{
		id: "settings.turf-rates",
		text: "turf rates courts slot durations pricing hourly"
	},
	{
		id: "settings.snack-items",
		text: "snack items menu stock price cost"
	},
	{
		id: "settings.snack-combos",
		text: "snack combos menu bundle"
	},
	{
		id: "settings.bills-printing",
		text: "bills printing printer receipt format invoice branding logo letterhead paper thermal a4 expense voucher investment statement pdf share"
	},
	{
		id: "settings.telegram",
		text: "telegram cloud backup data safety"
	},
	{
		id: "settings.backup",
		text: "backup restore export data safety"
	},
	{
		id: "settings.archive",
		text: "year archive data lifecycle"
	},
	{
		id: "settings.theme",
		text: "theme appearance look feel colors"
	},
	{
		id: "settings.layout",
		text: "layout arrangement reorder hide tabs blocks density"
	},
	{
		id: "settings.monthly-report",
		text: "monthly report reminders"
	},
	{
		id: "settings.loadtest",
		text: "load test diagnostics demo data benchmark"
	},
	{
		id: "settings.receipt-storage",
		text: "receipt storage photos health integrity repair"
	},
	{
		id: "settings.danger-zone",
		text: "clear all data danger delete reset"
	}
];
/** True when a card should render — always, unless a search is active and
* this card didn't match it. */
function sectionMatches(id, matchedIds) {
	return !matchedIds || matchedIds.has(id);
}
var BUSINESS_SETUP_IDS = [
	"settings.billing",
	"settings.bills-printing",
	"settings.whatsapp"
];
var DAILY_OPERATIONS_IDS = [
	"settings.turf-rates",
	"settings.snack-items",
	"settings.snack-combos"
];
var DATA_SAFETY_IDS = [
	"settings.telegram",
	"settings.backup",
	"settings.archive"
];
var APPEARANCE_IDS = ["settings.theme", "settings.layout"];
var ADVANCED_IDS = [
	"settings.monthly-report",
	"settings.loadtest",
	"settings.danger-zone"
];
/** One named group of settings cards (Business setup, Daily operations, ...).
* Hidden entirely while searching if none of its cards matched. Still uses a
* regular `<LayoutSections>` per group, so drag-reorder and show/hide inside
* "Layout & arrangement" keep working exactly as before — grouping only
* changes the default on-screen order and adds the label above it. */
function SettingsGroup({ label, ids, matchedIds, children }) {
	if (matchedIds && !ids.some((id) => matchedIds.has(id))) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 px-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-px flex-1 bg-border",
				"aria-hidden": true
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSections, {
			tabId: "settings",
			className: "space-y-3",
			children
		})]
	});
}
function SettingsTab() {
	const { data: rates = [] } = useTurfRates();
	const { data: items = [] } = useSnackItems();
	const { data: combos = [] } = useSnackCombos();
	const saveRate = useSaveTurfRate();
	const saveItem = useSaveSnackItem();
	const saveCombo = useSaveSnackCombo();
	const rateSort = useSortState("settings-turf-rates", TURF_RATE_SORT_OPTIONS, {
		field: "name",
		dir: "asc"
	});
	const sortedRates = (0, import_react.useMemo)(() => [...rates].sort((a, b) => {
		switch (rateSort.field) {
			case "rate": return compareBy(a.rate_per_hour, b.rate_per_hour, rateSort.dir);
			case "active": return compareActiveFirst(a.is_active, b.is_active, rateSort.dir);
			default: return compareBy(a.slot_name.toLowerCase(), b.slot_name.toLowerCase(), rateSort.dir);
		}
	}), [
		rates,
		rateSort.field,
		rateSort.dir
	]);
	const itemSort = useSortState("settings-snack-items", SNACK_ITEM_SORT_OPTIONS, {
		field: "name",
		dir: "asc"
	});
	const sortedItems = (0, import_react.useMemo)(() => [...items].sort((a, b) => {
		switch (itemSort.field) {
			case "category": return compareBy(a.category.toLowerCase(), b.category.toLowerCase(), itemSort.dir);
			case "sell": return compareBy(a.unit_price, b.unit_price, itemSort.dir);
			case "cost": return compareBy(a.cost_price, b.cost_price, itemSort.dir);
			case "active": return compareActiveFirst(a.is_active, b.is_active, itemSort.dir);
			case "updated": return compareBy(a.stock_updated_at ? new Date(a.stock_updated_at).getTime() : 0, b.stock_updated_at ? new Date(b.stock_updated_at).getTime() : 0, itemSort.dir);
			default: return compareBy(a.item_name.toLowerCase(), b.item_name.toLowerCase(), itemSort.dir);
		}
	}), [
		items,
		itemSort.field,
		itemSort.dir
	]);
	const comboSort = useSortState("settings-snack-combos", SNACK_COMBO_SORT_OPTIONS, {
		field: "name",
		dir: "asc"
	});
	const sortedCombos = (0, import_react.useMemo)(() => [...combos].sort((a, b) => {
		switch (comboSort.field) {
			case "price": return compareBy(a.price, b.price, comboSort.dir);
			case "active": return compareActiveFirst(a.is_active, b.is_active, comboSort.dir);
			default: return compareBy(a.name.toLowerCase(), b.name.toLowerCase(), comboSort.dir);
		}
	}), [
		combos,
		comboSort.field,
		comboSort.dir
	]);
	const [newRate, setNewRate] = (0, import_react.useState)({
		slot_name: "",
		rate_per_hour: ""
	});
	const [newItem, setNewItem] = (0, import_react.useState)({
		item_name: "",
		category: "General",
		unit_price: "",
		cost_price: ""
	});
	const [newCombo, setNewCombo] = (0, import_react.useState)({
		name: "",
		price: "",
		items: []
	});
	const [openSections, setOpenSections] = usePersistedState("settings-open-sections", []);
	const [search, setSearch] = (0, import_react.useState)("");
	const matchedIds = (0, import_react.useMemo)(() => {
		const words = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
		if (words.length === 0) return null;
		const set = /* @__PURE__ */ new Set();
		for (const entry of SETTINGS_SEARCH_INDEX) {
			const haystack = entry.text.toLowerCase();
			if (words.every((w) => haystack.includes(w))) set.add(entry.id);
		}
		return set;
	}, [search]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "OWNER DESK",
				title: "Settings",
				hint: "Pricing, menu, branding, printing and backups — all in one place",
				icon: SlidersHorizontal
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FirstRunChecklistCard, { onOpenSection: (sectionValue) => {
				setOpenSections((sections) => sections.includes(sectionValue) ? sections : [...sections, sectionValue]);
				requestAnimationFrame(() => {
					document.getElementById(`settings-section-${sectionValue}`)?.scrollIntoView({
						behavior: "smooth",
						block: "start"
					});
				});
			} }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
						className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
						"aria-hidden": true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: search,
						onChange: (e) => setSearch(e.target.value),
						placeholder: "Search settings — e.g. tax, printer, backup",
						className: "pl-9 pr-9"
					}),
					search && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Clear search",
						onClick: () => setSearch(""),
						className: "absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
				type: "multiple",
				value: matchedIds ? Array.from(/* @__PURE__ */ new Set([...openSections, ...matchedIds])) : openSections,
				onValueChange: setOpenSections,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup, {
							label: "Business setup",
							ids: BUSINESS_SETUP_IDS,
							matchedIds,
							children: [
								sectionMatches("settings.billing", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
									id: "settings.billing",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSection, {
										value: "billing",
										eyebrow: "BILLING",
										title: "Billing & tax",
										icon: Receipt,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillingSettingsCard, {})
									})
								}),
								sectionMatches("settings.bills-printing", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
									id: "settings.bills-printing",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSection, {
										value: "bills-printing",
										eyebrow: "BILLS & PRINTING",
										title: "Bills & printing",
										icon: Printer,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillsPrintingCard, {})
									})
								}),
								sectionMatches("settings.whatsapp", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
									id: "settings.whatsapp",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSection, {
										value: "whatsapp",
										eyebrow: "SHARING",
										title: "WhatsApp summary",
										icon: MessageCircle,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppSummaryCard, {})
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup, {
							label: "Daily operations",
							ids: DAILY_OPERATIONS_IDS,
							matchedIds,
							children: [
								sectionMatches("settings.turf-rates", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
									id: "settings.turf-rates",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsSection, {
										value: "turf-rates",
										eyebrow: "PRICING",
										title: "Turf rates",
										icon: Trophy,
										action: rates.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
											options: TURF_RATE_SORT_OPTIONS,
											field: rateSort.field,
											dir: rateSort.dir,
											onFieldChange: rateSort.setField,
											onToggleDir: rateSort.toggleDir
										}) : void 0,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotDurationsCard, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
											className: "frost",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
												className: "space-y-3 p-4",
												children: [
													sortedRates.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TurfRateRow, { rate: r }, r.id)),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "frost-well grid grid-cols-2 gap-2 rounded-xl border border-dashed p-3 md:grid-cols-[1fr_140px_auto] md:items-center",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "space-y-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																	className: "micro-label",
																	children: "New slot"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																	value: newRate.slot_name,
																	onChange: (e) => setNewRate({
																		...newRate,
																		slot_name: e.target.value
																	}),
																	placeholder: "e.g. Weekend Night"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "space-y-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																	className: "micro-label",
																	children: "Rate / hr"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																	inputMode: "decimal",
																	value: newRate.rate_per_hour,
																	onChange: (e) => setNewRate({
																		...newRate,
																		rate_per_hour: e.target.value
																	}),
																	placeholder: "1200"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
																className: "col-span-2 md:col-span-1 md:mt-5",
																onClick: () => {
																	if (!newRate.slot_name.trim()) {
																		toast.error("Slot name required");
																		return;
																	}
																	saveRate.mutate({
																		slot_name: newRate.slot_name.trim(),
																		rate_per_hour: Number(newRate.rate_per_hour) || 0,
																		is_active: true
																	}, { onSuccess: () => {
																		setNewRate({
																			slot_name: "",
																			rate_per_hour: ""
																		});
																		toast.success("Slot added");
																	} });
																},
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1 h-4 w-4" }), " Add slot"]
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs text-muted-foreground",
														children: [
															"Defaults: Weekdays ",
															money(1200),
															"/hr · Weekends",
															" ",
															money(1400),
															"/hr — edit anytime."
														]
													})
												]
											})
										})]
									})
								}),
								sectionMatches("settings.snack-items", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
									id: "settings.snack-items",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSection, {
										value: "snack-items",
										eyebrow: "MENU",
										title: "Snack items",
										icon: Cookie,
										action: items.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
											options: SNACK_ITEM_SORT_OPTIONS,
											field: itemSort.field,
											dir: itemSort.dir,
											onFieldChange: itemSort.setField,
											onToggleDir: itemSort.toggleDir
										}) : void 0,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
											className: "frost",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
												className: "space-y-3 p-4",
												children: [sortedItems.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SnackItemRow, { item: i }, i.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "frost-well grid grid-cols-2 gap-2 rounded-xl border border-dashed p-3 md:grid-cols-[1.4fr_1fr_110px_110px_auto] md:items-end",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																className: "micro-label",
																children: "Item"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																value: newItem.item_name,
																onChange: (e) => setNewItem({
																	...newItem,
																	item_name: e.target.value
																}),
																placeholder: "e.g. Tea"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																className: "micro-label",
																children: "Category"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																value: newItem.category,
																onChange: (e) => setNewItem({
																	...newItem,
																	category: e.target.value
																})
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																className: "micro-label",
																children: "Sell ₹"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																inputMode: "decimal",
																value: newItem.unit_price,
																onChange: (e) => setNewItem({
																	...newItem,
																	unit_price: e.target.value
																})
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																className: "micro-label",
																children: "Cost ₹"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																inputMode: "decimal",
																value: newItem.cost_price,
																onChange: (e) => setNewItem({
																	...newItem,
																	cost_price: e.target.value
																})
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
															className: "col-span-2 md:col-span-1",
															onClick: () => {
																if (!newItem.item_name.trim()) {
																	toast.error("Item name required");
																	return;
																}
																saveItem.mutate({
																	item_name: newItem.item_name.trim(),
																	category: newItem.category || "General",
																	unit_price: Number(newItem.unit_price) || 0,
																	cost_price: Number(newItem.cost_price) || 0,
																	is_active: true
																}, { onSuccess: () => {
																	setNewItem({
																		item_name: "",
																		category: "General",
																		unit_price: "",
																		cost_price: ""
																	});
																	toast.success("Item added");
																} });
															},
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1 h-4 w-4" }), " Add item"]
														})
													]
												})]
											})
										})
									})
								}),
								sectionMatches("settings.snack-combos", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
									id: "settings.snack-combos",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSection, {
										value: "snack-combos",
										eyebrow: "MENU",
										title: "Snack combos",
										icon: Layers,
										action: combos.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
											options: SNACK_COMBO_SORT_OPTIONS,
											field: comboSort.field,
											dir: comboSort.dir,
											onFieldChange: comboSort.setField,
											onToggleDir: comboSort.toggleDir
										}) : void 0,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
											className: "frost",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
												className: "space-y-3 p-4",
												children: [sortedCombos.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboRow, {
													combo: c,
													snackItems: items
												}, c.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "frost-well space-y-3 rounded-xl border border-dashed p-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "grid grid-cols-2 gap-2 md:grid-cols-[1.4fr_140px_auto] md:items-end",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "space-y-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																	className: "micro-label",
																	children: "New combo name"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																	value: newCombo.name,
																	onChange: (e) => setNewCombo({
																		...newCombo,
																		name: e.target.value
																	}),
																	placeholder: "e.g. Tea + Bun"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "space-y-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
																	className: "micro-label",
																	children: "Combo price ₹"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																	inputMode: "decimal",
																	value: newCombo.price,
																	onChange: (e) => setNewCombo({
																		...newCombo,
																		price: e.target.value
																	})
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
																className: "col-span-2 md:col-span-1",
																onClick: () => {
																	if (!newCombo.name.trim()) {
																		toast.error("Combo name required");
																		return;
																	}
																	if (newCombo.items.length === 0) {
																		toast.error("Add at least one item");
																		return;
																	}
																	saveCombo.mutate({
																		name: newCombo.name.trim(),
																		price: Number(newCombo.price) || 0,
																		items: newCombo.items,
																		is_active: true
																	}, { onSuccess: () => {
																		setNewCombo({
																			name: "",
																			price: "",
																			items: []
																		});
																		toast.success("Combo added");
																	} });
																},
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1 h-4 w-4" }), " Add combo"]
															})
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboItemsEditor, {
														items: newCombo.items,
														onChange: (its) => setNewCombo({
															...newCombo,
															items: its
														}),
														snackItems: items
													})]
												})]
											})
										})
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup, {
							label: "Data safety",
							ids: DATA_SAFETY_IDS,
							matchedIds,
							children: [
								sectionMatches("settings.telegram", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
									id: "settings.telegram",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSection, {
										value: "telegram",
										eyebrow: "DATA SAFETY",
										title: "Cloud backup (Telegram)",
										icon: Send,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TelegramBackupCard, {})
									})
								}),
								sectionMatches("settings.backup", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
									id: "settings.backup",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSection, {
										value: "backup",
										eyebrow: "DATA SAFETY",
										title: "Backup & restore",
										icon: Download,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
											sectionId: "settings.backup",
											className: "space-y-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
												id: "settings.backup.status",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackupStatusCard, {})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
												id: "settings.backup.export",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackupCard, {})
											})]
										})
									})
								}),
								sectionMatches("settings.archive", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
									id: "settings.archive",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSection, {
										value: "archive",
										eyebrow: "DATA LIFECYCLE",
										title: "Year archive",
										icon: Archive,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchiveCard, {})
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup, {
							label: "Appearance",
							ids: APPEARANCE_IDS,
							matchedIds,
							children: [sectionMatches("settings.theme", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
								id: "settings.theme",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSection, {
									value: "theme",
									eyebrow: "LOOK & FEEL",
									title: "Appearance & theme",
									icon: Palette,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeCustomizerCard, {})
								})
							}), sectionMatches("settings.layout", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
								id: "settings.layout",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSection, {
									value: "layout",
									eyebrow: "ARRANGEMENT",
									title: "Layout & arrangement",
									hint: "Hide, reorder and save arrangements of tabs and blocks",
									icon: LayoutDashboard,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSettingsCard, {})
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup, {
							label: "Advanced",
							ids: ADVANCED_IDS,
							matchedIds,
							children: [
								sectionMatches("settings.monthly-report", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
									id: "settings.monthly-report",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSection, {
										value: "monthly-report",
										eyebrow: "REMINDERS",
										title: "Monthly report",
										icon: CalendarClock,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthlyReportCard, {})
									})
								}),
								sectionMatches("settings.loadtest", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
									id: "settings.loadtest",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSection, {
										value: "loadtest",
										eyebrow: "TESTING",
										title: "Load test",
										hint: "Seed one realistic year of demo data, benchmark the app on it, remove it again",
										icon: FlaskConical,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadTestCard, {})
									})
								}),
								sectionMatches("settings.receipt-storage", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
									id: "settings.receipt-storage",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsSection, {
										value: "receipt-storage",
										eyebrow: "STORAGE",
										title: "Receipt storage",
										hint: "Photo usage, integrity checks and repair",
										icon: HardDrive,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptStorageCard, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptBulkImportCard, {})]
									})
								}),
								sectionMatches("settings.danger-zone", matchedIds) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
									id: "settings.danger-zone",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSection, {
										value: "danger-zone",
										eyebrow: "DANGER ZONE",
										title: "Clear all data",
										icon: TriangleAlert,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClearAllDataCard, {})
									})
								})
							]
						}),
						matchedIds && matchedIds.size === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "frost-well rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground",
							children: [
								"No settings match “",
								search.trim(),
								"”. Try a different word, or",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "underline underline-offset-2 hover:text-foreground",
									onClick: () => setSearch(""),
									children: "clear the search"
								}),
								"."
							]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { SettingsTab };
