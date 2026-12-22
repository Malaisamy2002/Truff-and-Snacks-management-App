import { o as __toESM } from "../_runtime.mjs";
import { d as isDesktop, u as isAndroid, y as saveExportFile } from "./desktop-dn9qHbF3.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { a as CircleX, i as Clipboard } from "../_libs/lucide-react2.mjs";
import { t as X } from "../_libs/lucide-react16.mjs";
import { t as CircleCheck } from "../_libs/lucide-react19.mjs";
import { t as History } from "../_libs/lucide-react23.mjs";
import { t as Download } from "../_libs/lucide-react25.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react36.mjs";
import { t as RotateCw } from "../_libs/lucide-react47.mjs";
import { t as Trash2 } from "../_libs/lucide-react55.mjs";
import { t as TriangleAlert } from "../_libs/lucide-react57.mjs";
import { I as resyncCounters, R as sha256Hex, d as cn, f as db } from "./receipt-storage-Cfwc252O.mjs";
import { a as encryptFullBackupBytes } from "./backup-crypto-B3vkNlrP.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { Bt as exportLogText, Fr as subscribe, Ot as deleteYear, Sr as serializeBackupBytes, Un as readLog, Wn as readStoredReceiptBytes, at as clearLog, cr as rowsForYear, da as yearDeletionFingerprintFromSnapshot, fa as yearOf, gt as currentYear, jt as distinctYears, sa as withMigrationLock, sr as rowsForArchiveYear, v as YEAR_TABLES } from "./biz-DhCD0ju1.mjs";
import { t as cva } from "../_libs/class-variance-authority.mjs";
import { n as Button } from "./arrange-mode-DuiNpMo2.mjs";
import { d as DialogClose, f as DialogContent, g as DialogTitle, h as DialogPortal, m as DialogOverlay, p as DialogDescription, u as Dialog } from "../_libs/@radix-ui/react-alert-dialog~BillsTab-ej99WNMk~CustomersTab-D9DeeGOv~ExpensesTab-QGiG~nz8bf42o+[...].mjs";
import { c as AlertDialogTitle, i as AlertDialogContent, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-CoIYVYhN.mjs";
import { t as Badge } from "./badge-UKYNBZM-.mjs";
import { t as Progress } from "./progress-C3vKYFcx.mjs";
import { E as uploadYearArchive, m as isTelegramConfigured, v as readTelegramConfig } from "./telegram-backup-CiY4DEpg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/archive-Ld7M3oZg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Canonical query roots for data that can change through restore/clear/load-test operations. */
var DATA_QUERY_KEYS = [
	"customers",
	"bills",
	"payments",
	"turf_bookings",
	"snack_sales",
	"expenses_v2",
	"expenses",
	"customer_tabs",
	"tab_entries",
	"teams",
	"team_players",
	"team_players_count",
	"calendar_events",
	"investments",
	"slot_durations",
	"turf_rates",
	"snack_items",
	"snack_stock_history",
	"snack_combos",
	"expense_budgets",
	"recurring_expenses",
	"day_closes",
	"day_close_history",
	"history"
];
async function invalidateAllDataQueries(qc) {
	await Promise.all(DATA_QUERY_KEYS.map((key) => qc.invalidateQueries({ queryKey: [key] })));
}
var current = null;
var listeners = /* @__PURE__ */ new Set();
var timer = null;
var pending = null;
var phaseWeights = {
	preparing: 5,
	reading: 10,
	compressing: 10,
	encrypting: 15,
	uploading: 75,
	downloading: 75,
	verifying: 5,
	writing: 10,
	"restoring-records": 65,
	"restoring-photos": 20,
	finalizing: 5
};
var phaseOrder = {
	"local-export": [
		"preparing",
		"reading",
		"compressing",
		"encrypting",
		"writing",
		"finalizing"
	],
	"local-restore": [
		"reading",
		"verifying",
		"restoring-records",
		"restoring-photos",
		"finalizing"
	],
	"telegram-upload": [
		"preparing",
		"encrypting",
		"uploading",
		"verifying",
		"finalizing"
	],
	"telegram-year-archive": [
		"preparing",
		"encrypting",
		"uploading",
		"verifying",
		"finalizing"
	],
	"telegram-restore": [
		"preparing",
		"downloading",
		"verifying",
		"restoring-records",
		"restoring-photos",
		"finalizing"
	],
	"auto-backup": [
		"preparing",
		"encrypting",
		"uploading",
		"verifying",
		"finalizing"
	],
	"telegram-config": [
		"preparing",
		"verifying",
		"finalizing"
	],
	preview: [
		"reading",
		"verifying",
		"finalizing"
	]
};
function emit() {
	listeners.forEach((c) => {
		try {
			c();
		} catch {}
	});
}
function flush() {
	timer = null;
	if (pending) {
		current = pending;
		pending = null;
		emit();
	}
}
var wakeLock = null;
var guardCleanup = null;
var isAndroidUa = () => typeof navigator !== "undefined" && /android/i.test(navigator.userAgent);
/**
* While an operation runs: keep the screen awake, warn before the window
* closes (desktop) and swallow the Android back gesture instead of silently
* abandoning a restore. Everything is released in removeLifecycleGuard().
*/
function installLifecycleGuard() {
	if (typeof window === "undefined" || guardCleanup) return;
	let active = true;
	const android = isAndroidUa();
	let pushed = false;
	const beforeUnload = (event) => {
		event.preventDefault();
		event.returnValue = "";
	};
	if (!android) window.addEventListener("beforeunload", beforeUnload);
	const onPopState = () => {
		if (!active || !isOperationRunning()) return;
		try {
			window.history.pushState({
				...window.history.state ?? {},
				__truffOp: true
			}, "");
		} catch {}
		import("../_libs/sonner.mjs").then((n) => n.n).then(({ toast }) => toast.message("A backup or restore is still running. Wait for it to finish, or cancel it first.")).catch(() => {});
	};
	if (android) try {
		window.history.pushState({
			...window.history.state ?? {},
			__truffOp: true
		}, "");
		pushed = true;
		window.addEventListener("popstate", onPopState);
	} catch {}
	const acquire = async () => {
		try {
			const wake = navigator.wakeLock;
			if (!wake || wakeLock || !active || document.visibilityState !== "visible") return;
			const lock = await wake.request("screen");
			if (!active) {
				lock.release().catch(() => {});
				return;
			}
			wakeLock = lock;
			lock.addEventListener?.("release", () => {
				if (wakeLock === lock) wakeLock = null;
			});
		} catch {}
	};
	const onVisible = () => {
		if (document.visibilityState === "visible" && current && isOperationRunning()) acquire();
	};
	document.addEventListener("visibilitychange", onVisible);
	acquire();
	guardCleanup = () => {
		active = false;
		window.removeEventListener("beforeunload", beforeUnload);
		window.removeEventListener("popstate", onPopState);
		if (pushed) try {
			if (window.history.state?.__truffOp) window.history.back();
		} catch {}
		document.removeEventListener("visibilitychange", onVisible);
		if (wakeLock) {
			wakeLock.release().catch(() => {});
			wakeLock = null;
		}
		guardCleanup = null;
	};
}
function removeLifecycleGuard() {
	guardCleanup?.();
}
function setOperationProgress(p) {
	if (!p) {
		if (timer) {
			clearTimeout(timer);
			timer = null;
		}
		pending = null;
		current = null;
		removeLifecycleGuard();
		emit();
		return;
	}
	if (current?.opId === p.opId && current.status && current.status !== "running") return;
	installLifecycleGuard();
	pending = p;
	if (!timer) timer = setTimeout(flush, 100);
}
function readOperationProgress() {
	return current;
}
function subscribeOperationProgress(cb) {
	listeners.add(cb);
	return () => listeners.delete(cb);
}
function progressPercent(p) {
	const phases = phaseOrder[p.kind] ?? [p.phase];
	const idx = Math.max(0, phases.indexOf(p.phase));
	const weights = phases.map((phase) => phaseWeights[phase]);
	const total = weights.reduce((sum, value) => sum + value, 0) || 1;
	const base = weights.slice(0, idx).reduce((sum, value) => sum + value, 0);
	const current = weights[idx] ?? 0;
	const fraction = p.total != null && p.done != null && p.total > 0 ? Math.min(1, Math.max(0, p.done / p.total)) : 0;
	return Math.max(0, Math.min(100, (base + current * fraction) / total * 100));
}
function beginProgress(kind, opId, phase, label, cancellable = false, cancel) {
	setOperationProgress({
		opId,
		kind,
		phase,
		label,
		cancellable,
		cancel
	});
}
/** Result banners that need a decision (warning/error) stay until dismissed; the rest fade. */
var AUTO_DISMISS_MS = {
	success: 6e3,
	cancelled: 4e3
};
function setOperationResult(status, summary) {
	if (!current && pending) {
		current = pending;
		pending = null;
	}
	if (!current) return;
	const resultOpId = current.opId;
	current = {
		...current,
		status,
		summary,
		cancellable: false,
		cancel: void 0,
		retry: void 0
	};
	if (timer) {
		clearTimeout(timer);
		timer = null;
	}
	pending = null;
	removeLifecycleGuard();
	emit();
	const after = AUTO_DISMISS_MS[status];
	if (after == null) return;
	setTimeout(() => {
		if (current?.opId === resultOpId && current.status === status) {
			current = null;
			pending = null;
			emit();
		}
	}, after);
}
/** Dismisses a finished result banner; never touches a running operation. */
function dismissOperationResult() {
	if (current && current.status && current.status !== "running") {
		current = null;
		pending = null;
		emit();
	}
}
/** Shows a live "waiting N s, retrying" countdown on the running operation without disturbing its progress numbers. */
function setOperationRetry(retry) {
	const base = pending ?? current;
	if (!base || base.status && base.status !== "running") return;
	setOperationProgress({
		...base,
		retry: {
			attempt: retry.attempt,
			max: retry.max,
			until: Date.now() + retry.retryAfterMs
		}
	});
}
function isOperationRunning() {
	return current !== null && (current.status == null || current.status === "running");
}
var inlineBars = 0;
function registerInlineBar() {
	inlineBars += 1;
	emit();
	return () => {
		inlineBars = Math.max(0, inlineBars - 1);
		emit();
	};
}
function readInlineBars() {
	return inlineBars;
}
var phaseText = {
	preparing: "Preparing",
	reading: "Reading",
	compressing: "Compressing",
	encrypting: "Encrypting",
	uploading: "Uploading",
	downloading: "Downloading",
	verifying: "Verifying",
	writing: "Writing",
	"restoring-records": "Restoring records",
	"restoring-photos": "Restoring receipt photos",
	finalizing: "Finalizing"
};
var statusText = {
	running: "Running",
	success: "Done",
	warning: "Finished with warnings",
	error: "Failed",
	cancelled: "Cancelled"
};
var retryKindFor = (kind) => kind === "telegram-upload" || kind === "auto-backup" ? "telegram" : kind === "local-export" ? "local" : null;
/** Seconds left on a Telegram rate-limit wait, ticking once a second. */
function useCountdown(until) {
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		if (!until) return;
		setNow(Date.now());
		const id = setInterval(() => setNow(Date.now()), 500);
		return () => clearInterval(id);
	}, [until]);
	return until ? Math.max(0, Math.ceil((until - now) / 1e3)) : 0;
}
function OperationProgressBar({ compact = false }) {
	const op = (0, import_react.useSyncExternalStore)(subscribeOperationProgress, readOperationProgress, () => null);
	const waitSeconds = useCountdown(op?.retry?.until);
	(0, import_react.useEffect)(() => compact ? void 0 : registerInlineBar(), [compact]);
	if (!op) return null;
	const percent = progressPercent(op);
	const terminal = Boolean(op.status && op.status !== "running");
	const headline = !terminal && op.retry && waitSeconds > 0 ? `Telegram asked us to wait ${waitSeconds} s, retrying (attempt ${op.retry.attempt} of ${op.retry.max})` : op.summary ?? op.label;
	const retryKind = op.status === "error" || op.status === "warning" ? retryKindFor(op.kind) : null;
	const tone = op.status === "success" ? "border-green-600/60" : op.status === "warning" ? "border-amber-500/70" : op.status === "error" ? "border-destructive/70" : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "group",
		"aria-label": "Backup progress",
		className: `${compact ? "border-b bg-background px-3 py-1.5" : "rounded-xl border bg-background p-3"} ${tone}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 text-xs font-medium",
				"aria-live": "polite",
				children: [
					op.status === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-green-600" }) : op.status === "warning" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5 text-amber-600" }) : op.status === "error" || op.status === "cancelled" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5 text-destructive" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "min-w-0 flex-1 truncate",
						children: headline
					}),
					terminal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusText[op.status] }) : op.total != null && op.done != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [Math.round(percent), "%"] })
				]
			}),
			!terminal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1 flex flex-wrap items-center gap-x-2 text-[11px] text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: phaseText[op.phase] ?? op.phase }),
					op.total != null && op.done != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"· ",
						op.done,
						"/",
						op.total
					] }),
					op.bytesTotal != null && op.bytesDone != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"· ",
						(op.bytesDone / 1048576).toFixed(1),
						" /",
						" ",
						(op.bytesTotal / 1048576).toFixed(1),
						" MB"
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
				className: "mt-2",
				value: terminal ? 100 : op.total != null ? percent : void 0,
				"aria-valuenow": terminal || op.total != null ? Math.round(terminal ? 100 : percent) : void 0,
				"aria-label": op.label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex flex-wrap gap-2",
				children: [
					!terminal && op.cancellable && op.cancel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "outline",
						onClick: op.cancel,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mr-1 h-3.5 w-3.5" }), "Cancel"]
					}),
					terminal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "outline",
						onClick: () => window.dispatchEvent(new CustomEvent("truff-open-backup-log")),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "mr-1 h-3.5 w-3.5" }), "View log"]
					}),
					retryKind && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "outline",
						onClick: () => {
							dismissOperationResult();
							window.dispatchEvent(new CustomEvent("truff-backup-retry", { detail: { kind: retryKind } }));
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "mr-1 h-3.5 w-3.5" }), "Retry"]
					}),
					terminal && (op.status === "error" || op.status === "warning") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "ghost",
						onClick: dismissOperationResult,
						children: "Dismiss"
					})
				]
			})
		]
	});
}
var Sheet = Dialog;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t pb-[calc(1.5rem+env(safe-area-inset-bottom))] data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription.displayName;
var icon = (s) => s === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }) : s === "warning" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4" }) : s === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" });
var kindLabel = (k) => ({
	"local-export": "Local export",
	"local-restore": "Local restore",
	"telegram-upload": "Telegram upload",
	"telegram-year-archive": "Telegram year archive",
	"telegram-restore": "Telegram restore",
	"auto-backup": "Automatic backup",
	"telegram-config": "Telegram setup",
	preview: "Restore preview"
})[k] ?? k;
function BackupLogSheet({ open, onOpenChange }) {
	const entries = (0, import_react.useSyncExternalStore)(subscribe, readLog, readLog);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [kind, setKind] = (0, import_react.useState)("all");
	const [confirm, setConfirm] = (0, import_react.useState)(false);
	const [expanded, setExpanded] = (0, import_react.useState)(null);
	const [limit, setLimit] = (0, import_react.useState)(100);
	const kinds = (0, import_react.useMemo)(() => Array.from(new Set(entries.map((e) => e.kind))), [entries]);
	const visible = (0, import_react.useMemo)(() => entries.filter((e) => (filter === "all" || (filter === "warnings" ? e.status === "warning" : filter === e.status)) && (kind === "all" || e.kind === kind)), [
		entries,
		filter,
		kind
	]);
	const shown = visible.slice(0, limit);
	const copy = async () => {
		try {
			await navigator.clipboard.writeText(exportLogText());
			toast.success("Backup log copied");
		} catch {
			toast.error("Couldn't copy the log");
		}
	};
	const exportTxt = async () => {
		try {
			const text = exportLogText();
			const bytes = new TextEncoder().encode(text);
			if (isAndroid()) {
				const result = await saveExportFile(bytes, "backup-log.txt", "text/plain");
				if (!result.saved) throw new Error(result.error ?? "save failed");
				toast.success("Log exported to Downloads");
				return;
			}
			if (isDesktop()) {
				const { save } = await import("../_libs/tauri-apps__plugin-dialog.mjs").then((n) => n.t);
				const { writeTextFile } = await import("../_libs/tauri-apps__plugin-fs.mjs").then((n) => n.t);
				const path = await save({
					defaultPath: "backup-log.txt",
					filters: [{
						name: "Text",
						extensions: ["txt"]
					}]
				});
				if (!path) return;
				await writeTextFile(path, text);
				toast.success("Log exported");
				return;
			}
			const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
			const url = URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = "backup-log.txt";
			a.click();
			URL.revokeObjectURL(url);
			toast.success("Log exported");
		} catch {
			toast.error("Couldn't export the log");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			side: "bottom",
			className: "max-h-[85vh] overflow-hidden rounded-t-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetTitle, {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-5 w-5" }), " Backup activity"]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [
						[
							{
								id: "all",
								label: "All"
							},
							{
								id: "success",
								label: "Success"
							},
							{
								id: "warnings",
								label: "Warnings"
							},
							{
								id: "error",
								label: "Errors"
							}
						].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: filter === f.id ? "default" : "outline",
							"aria-pressed": filter === f.id,
							onClick: () => {
								setFilter(f.id);
								setLimit(100);
							},
							children: f.label
						}, f.id)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							"aria-label": "Filter by backup kind",
							className: "h-9 rounded-md border bg-background px-2 text-xs",
							value: kind,
							onChange: (e) => {
								setKind(e.target.value);
								setLimit(100);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "All kinds"
							}), kinds.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: k,
								children: kindLabel(k)
							}, k))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: copy,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clipboard, { className: "mr-1 h-3.5 w-3.5" }), "Copy"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: exportTxt,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1 h-3.5 w-3.5" }), "Export .txt"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => setConfirm(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "mr-1 h-3.5 w-3.5" }), "Clear"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 max-h-[62vh] space-y-2 overflow-y-auto pr-1",
					children: [shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-10 text-center text-sm text-muted-foreground",
						children: "No backup activity yet."
					}) : shown.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-expanded": expanded === e.id,
						className: "w-full rounded-xl border p-3 text-left",
						onClick: () => setExpanded(expanded === e.id ? null : e.id),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": true,
									children: icon(e.status)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm font-medium",
										children: e.summary
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground",
										children: [
											kindLabel(e.kind),
											" ·",
											" ",
											new Date(e.startedAt).toLocaleString(),
											" ",
											e.durationMs != null ? `· ${Math.round(e.durationMs / 100) / 10}s` : ""
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "outline",
									children: e.status
								})
							]
						}), expanded === e.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 space-y-1 border-t pt-2 text-xs text-muted-foreground",
							children: [
								e.device && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Device: ", e.device] }),
								e.detail?.bytes != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Bytes: ", e.detail.bytes.toLocaleString()] }),
								e.detail?.records != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Records: ", e.detail.records.toLocaleString()] }),
								e.detail?.parts && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									"Parts: ",
									e.detail.parts.done,
									"/",
									e.detail.parts.total
								] }),
								e.detail?.photos && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									"Photos: ",
									e.detail.photos.saved,
									" saved,",
									" ",
									e.detail.photos.missing,
									" missing"
								] }),
								e.detail?.session && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Session: ", e.detail.session] }),
								e.detail?.encrypted != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Encrypted: ", e.detail.encrypted ? "yes" : "no"] }),
								e.detail?.retries != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									"Retries: ",
									e.detail.retries,
									e.detail.retryAfterMs != null ? ` (Telegram asked to wait ${Math.ceil(e.detail.retryAfterMs / 1e3)} s)` : ""
								] }),
								e.detail?.errorCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Error: ", e.detail.errorCode] }),
								e.detail?.errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: e.detail.errorMessage })
							]
						})]
					}, e.id)), visible.length > shown.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "w-full",
						variant: "outline",
						onClick: () => setLimit((v) => v + 100),
						children: "Load more"
					})]
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
		open: confirm,
		onOpenChange: setConfirm,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Clear backup activity?" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
			onClick: () => {
				clearLog();
				setConfirm(false);
			},
			children: "Clear log"
		})] })] })
	})] });
}
var LOG_KEY = "ks:archive-log";
var SKIP_KEY = "ks:archive-skipped";
var archiveDeletionFingerprints = /* @__PURE__ */ new WeakMap();
function readArchiveLog() {
	if (typeof window === "undefined") return [];
	try {
		return JSON.parse(window.localStorage.getItem(LOG_KEY) ?? "[]");
	} catch {
		return [];
	}
}
function writeArchiveLog(rows) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(LOG_KEY, JSON.stringify(rows));
}
/** "Remind me later" for the current session only. */
function skipArchiveForNow(year) {
	if (typeof window === "undefined") return;
	window.sessionStorage.setItem(SKIP_KEY, String(year));
}
function isArchiveSkipped(year) {
	if (typeof window === "undefined") return false;
	return window.sessionStorage.getItem(SKIP_KEY) === String(year);
}
/** Oldest year that must leave the app, or null when within the retention window. */
async function yearDueForArchive() {
	const years = await distinctYears();
	if (years.length <= 3) return null;
	return years[0] ?? null;
}
async function yearRowCount(year) {
	let total = 0;
	for (const name of Object.keys(YEAR_TABLES)) total += (await rowsForArchiveYear(name, year)).length;
	const expenses = await rowsForYear("expenses", year);
	const investments = await rowsForYear("investments", year);
	const bills = await rowsForYear("bills", year);
	const paths = /* @__PURE__ */ new Set([
		...expenses.map((e) => e.receipt_path).filter((p) => !!p),
		...investments.map((e) => e.receipt_path).filter((p) => !!p),
		...bills.map((e) => e.receipt_path).filter((p) => !!p)
	]);
	for (const path of paths) {
		if (await db.receipts.get(path)) total += 1;
		if (await db.receipt_hashes.get(path)) total += 1;
	}
	return total;
}
/** Builds a self-contained snapshot of every row that will actually be removed. */
async function buildYearArchive(year) {
	const snapshot = await db.transaction("r", [
		...Object.keys(YEAR_TABLES).map((t) => db[t]),
		db.customers,
		db.customer_tabs,
		db.receipts,
		db.receipt_hashes
	], async () => {
		const tables = {};
		for (const name of Object.keys(YEAR_TABLES)) tables[name] = await rowsForArchiveYear(name, year);
		tables["customers"] = await db.customers.toArray();
		const archivedTabEntries = tables["tab_entries"] ?? [];
		const tabIds = new Set(archivedTabEntries.map((r) => String(r["tab_id"])).filter(Boolean));
		tables["customer_tabs"] = tabIds.size ? (await db.customer_tabs.toArray()).filter((t) => tabIds.has(String(t.id))) : [];
		return {
			tables,
			expenses: await db.expenses.toArray(),
			investments: await db.investments.toArray(),
			bills: await db.bills.toArray(),
			receipts: await db.receipts.toArray(),
			receiptHashes: await db.receipt_hashes.toArray()
		};
	});
	const tables = snapshot.tables;
	const expenses = tables["expenses"];
	const investments = tables["investments"];
	const bills = tables["bills"];
	const receiptPaths = new Set([
		...expenses.map((e) => e["receipt_path"]),
		...investments.map((e) => e["receipt_path"]),
		...bills.map((e) => e["receipt_path"])
	].filter((p) => typeof p === "string" && p.length > 0));
	for (const path of receiptPaths) {
		const sharedExpense = snapshot.expenses.some((e) => e.receipt_path === path && yearOf(e.spent_at) !== year);
		const sharedInvestment = snapshot.investments.some((e) => e.receipt_path === path && yearOf(e.investment_date) !== year);
		const sharedBill = snapshot.bills.some((e) => e.receipt_path === path && yearOf(e.bill_date) !== year);
		if (sharedExpense || sharedInvestment || sharedBill) throw new Error(`Can't archive ${year}: receipt ${path} is referenced by another year's expense, investment, or bill.`);
	}
	const photoManifest = [];
	const receiptHashes = [];
	const fingerprintReceipts = {};
	const receiptRowsByPath = new Map(snapshot.receipts.map((r) => [r.path, r]));
	const hashRowsByPath = new Map(snapshot.receiptHashes.map((r) => [r.path, r]));
	for (const path of receiptPaths) {
		const photo = receiptRowsByPath.get(path);
		const hash = hashRowsByPath.get(path);
		if (!photo) throw new Error(`Can't archive ${year}: receipt ${path} is referenced by an expense, investment, or bill but the photo is missing.`);
		if (hash) {
			if (!/^[0-9a-f]{64}$/i.test(String(hash.sha256))) throw new Error(`Can't archive ${year}: receipt hash for ${path} is invalid.`);
			receiptHashes.push(hash);
		}
		const bytes = await readStoredReceiptBytes(path);
		const actual = await sha256Hex(bytes);
		if (hash && actual.toLowerCase() !== String(hash.sha256).toLowerCase()) throw new Error(`Can't archive ${year}: receipt ${path} failed its capture-time checksum.`);
		fingerprintReceipts[path] = {
			size: bytes.length,
			sha256: actual,
			created_at: photo.created_at ?? null
		};
		photoManifest.push({
			path: photo.path,
			sha256: actual,
			size: bytes.length,
			created_at: photo.created_at
		});
	}
	const archive = {
		format: "turf-snack-ledger",
		version: 3,
		exported_at: (/* @__PURE__ */ new Date()).toISOString(),
		year,
		archived_at: (/* @__PURE__ */ new Date()).toISOString(),
		tables,
		photo_manifest: photoManifest,
		receipt_hashes: receiptHashes
	};
	archiveDeletionFingerprints.set(archive, await yearDeletionFingerprintFromSnapshot(tables, fingerprintReceipts));
	return archive;
}
var archiveFileName = (year) => `Turf bookings and sales - ${year}.db`;
/**
* Saves the archive's ENCRYPTED bytes (see `encryptFullBackupBytes` in
* `archiveYear` below) — never the plaintext snapshot. This file lands in
* the same public Documents/Downloads location the Telegram copy is meant
* to have a backup for, so it needs the same protection: anything written
* to a shared location "can end up copied/shared like any other file" (see
* `telegram-backup.ts`'s `encryptFullBackupBytes` doc comment), and a whole
* year of bookings/sales sitting in cleartext in Downloads was exactly that
* risk. Browser/PWA: Blob download, same as before. Desktop: native Save
* dialog + `tauri-plugin-fs`'s binary `writeFile` (not `writeTextFile` —
* the bytes are an encrypted container, not text), matching backup.ts's
* `downloadBackup`. Returns `false` if a desktop Save dialog was cancelled,
* so `archiveYear` below can stop before deleting anything — the archive
* must not be considered "downloaded" if the user backed out of the dialog.
*
* Android is matched before the generic desktop branch and skips that Save
* dialog entirely: on Android, `save()` hands back a `content://` URI that
* `tauri-plugin-fs` cannot actually write to — it fails silently rather than
* throwing, so this used to return `true` (a real path, from the dialog)
* while leaving a 0-byte file on disk. That's the worst possible failure
* mode for this specific function: `archiveYear` deletes the local rows
* right after `saveArchiveBytes` reports success, so a silent 0-byte write
* here meant permanently losing a year of bookings/sales with no usable
* backup of them anywhere. Routing Android through `saveExportFile` (the
* same MediaStore-backed plugin used for backups/exports) makes the write
* actually succeed-or-fail honestly, so that guarantee holds again.
*/
async function saveArchiveBytes(bytes, name) {
	if (isAndroid()) {
		const result = await saveExportFile(bytes, name, "application/octet-stream");
		if (!result.saved) throw new Error(`Couldn't save the archive file: ${result.error ?? "unknown reason"}`);
		return true;
	}
	if (isDesktop()) {
		const { save } = await import("../_libs/tauri-apps__plugin-dialog.mjs").then((n) => n.t);
		const { writeFile, readFile } = await import("../_libs/tauri-apps__plugin-fs.mjs").then((n) => n.t);
		const path = await save({
			defaultPath: name,
			filters: [{
				name: "Ledger archive",
				extensions: ["db"]
			}]
		});
		if (!path) return false;
		await writeFile(path, bytes);
		const written = new Uint8Array(await readFile(path));
		if (written.length !== bytes.length || (await sha256Hex(written)).toLowerCase() !== (await sha256Hex(bytes)).toLowerCase()) throw new Error("The archive file failed its write-back checksum; nothing was deleted.");
		return true;
	}
	const blob = new Blob([bytes.slice().buffer], { type: "application/octet-stream" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = name;
	a.click();
	setTimeout(() => URL.revokeObjectURL(url), 2e3);
	return true;
}
/**
* Archives one year: Telegram upload → local download → delete rows. Any
* failure before the delete leaves the data completely untouched —
* including the user cancelling the desktop Save dialog (see
* `saveArchiveBytes` above), a missing/invalid Telegram setup, a missing backup
* passphrase, or the Telegram upload itself failing partway through.
*
* Telegram is checked (and the archive encrypted) before the local Save
* dialog even opens, so a person isn't asked to pick a save location only
* to be told afterwards that nothing could be deleted anyway. The order
* after that is: local file saved first (cheap, already-tested path), then
* the network upload, then — only if both landed — the delete.
*/
async function archiveYear(year) {
	if (year === currentYear()) throw new Error(`${year} is the current year and still in use — it can't be archived.`);
	const snapshot = await buildYearArchive(year);
	const deletionFingerprint = archiveDeletionFingerprints.get(snapshot);
	if (!deletionFingerprint) throw new Error(`Archive ${year} could not establish a deletion fingerprint.`);
	const rows = await yearRowCount(year);
	if (rows === 0) throw new Error(`No ${year} records found to archive.`);
	const cfg = await readTelegramConfig();
	if (!isTelegramConfigured(cfg)) throw new Error("Set up Telegram backup (Settings → Telegram backup) before archiving a year — the archived year is sent there, which is what makes it safe to remove locally.");
	const bytes = await serializeBackupBytes(snapshot);
	const encrypted = await encryptFullBackupBytes(bytes);
	const fileName = archiveFileName(year);
	if (!await saveArchiveBytes(encrypted, fileName)) throw new Error(`Archive cancelled — nothing was deleted.`);
	let telegramSession;
	let telegramParts;
	try {
		const uploaded = await uploadYearArchive(cfg, year, encrypted, { deviceLabel: cfg.deviceLabel });
		telegramSession = uploaded.session;
		telegramParts = uploaded.parts;
	} catch (e) {
		throw new Error(`Saved locally as "${fileName}", but the Telegram upload failed, so nothing was deleted: ${e instanceof Error ? e.message : String(e)}`);
	}
	await withMigrationLock(async () => {
		await deleteYear(year, deletionFingerprint);
		await resyncCounters();
	});
	writeArchiveLog([{
		year,
		archived_at: (/* @__PURE__ */ new Date()).toISOString(),
		rows,
		file_name: fileName,
		telegram_session: telegramSession
	}, ...readArchiveLog().filter((r) => r.year !== year)]);
	return {
		year,
		rows,
		fileName,
		telegramSession,
		telegramParts
	};
}
//#endregion
export { yearRowCount as C, yearDueForArchive as S, setOperationProgress as _, SheetDescription as a, skipArchiveForNow as b, archiveYear as c, isArchiveSkipped as d, isOperationRunning as f, readOperationProgress as g, readInlineBars as h, SheetContent as i, beginProgress as l, readArchiveLog as m, OperationProgressBar as n, SheetHeader as o, progressPercent as p, Sheet as r, SheetTitle as s, BackupLogSheet as t, invalidateAllDataQueries as u, setOperationResult as v, subscribeOperationProgress as x, setOperationRetry as y };
