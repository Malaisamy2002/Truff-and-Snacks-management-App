import { o as __toESM } from "../_runtime.mjs";
import { d as isDesktop, u as isAndroid } from "./desktop-dn9qHbF3.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { n as Ellipsis, o as Archive, r as CloudUpload, t as LayoutDashboard } from "../_libs/lucide-react2.mjs";
import { t as BookOpen } from "../_libs/lucide-react9.mjs";
import { i as ChartColumn, n as WifiOff, r as Keyboard, t as Wifi } from "../_libs/lucide-react14.mjs";
import { a as ChevronUp, o as ChevronDown } from "../_libs/lucide-react16.mjs";
import { n as Cookie } from "../_libs/lucide-react23.mjs";
import { t as FileText } from "../_libs/lucide-react30.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react36.mjs";
import { t as PiggyBank } from "../_libs/lucide-react40.mjs";
import { t as Settings } from "../_libs/lucide-react50.mjs";
import { t as Trophy } from "../_libs/lucide-react58.mjs";
import { t as Users } from "../_libs/lucide-react60.mjs";
import { t as Wallet } from "../_libs/lucide-react61.mjs";
import { d as cn } from "./receipt-storage-Cfwc252O.mjs";
import { b as usePrintSettings } from "./print-DrmKwY7M.mjs";
import { i as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { D as backupAgeLabel, Er as setReceiptPayments, Jr as useAppSettings, Lt as errorCodeFor, O as backupReminderDue, Vn as readAppSettings, Yr as useAvailableYears, Zn as redact, hi as useLayoutPrefs, j as beginOp, ji as useSelectedYear, ra as visibleTabIds, yi as usePayments, zi as useTabEntries } from "./biz-PA5RPPvM.mjs";
import { n as Button, o as useArrangeMode } from "./arrange-mode-ga5NNdxy.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, d as DialogContent, f as DialogDescription, h as DialogTitle, i as AlertDialogContent, m as DialogHeader, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog, u as Dialog } from "./alert-dialog-BJZccZIv.mjs";
import { n as LayoutParts, t as LayoutPart } from "./LayoutSection-D1ObV2E3.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-M3trfhPx.mjs";
import { n as setReceiptTabEntries } from "./receipt-tab-CgDWyR3i.mjs";
import { t as usePersistedState } from "./ui-prefs-QlVgAG00.mjs";
import { t as goToTab } from "./nav-oMoZb3p1.mjs";
import { T as uploadShardedFullBackup, v as readTelegramConfig } from "./telegram-backup-qzTLs4Ob.mjs";
import { C as yearRowCount, S as yearDueForArchive, a as SheetDescription, b as skipArchiveForNow, c as archiveYear, d as isArchiveSkipped, g as readOperationProgress, h as readInlineBars, i as SheetContent, n as OperationProgressBar, o as SheetHeader, p as progressPercent, r as Sheet, s as SheetTitle, t as BackupLogSheet, u as invalidateAllDataQueries, x as subscribeOperationProgress } from "./archive-CaGSsxlS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-y-bBP50w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Watches for a year beyond the retention window and asks before archiving it.
* Nothing is exported or deleted until the user confirms.
*
* Registered in Layout & arrangement as `surface.archive-year`.
*/
function ArchiveYearDialog() {
	const qc = useQueryClient();
	const [year, setYear] = (0, import_react.useState)(null);
	const [rows, setRows] = (0, import_react.useState)(0);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let alive = true;
		(async () => {
			const due = await yearDueForArchive();
			if (!alive || due == null || isArchiveSkipped(due)) return;
			setYear(due);
			setRows(await yearRowCount(due));
		})().catch(() => void 0);
		return () => {
			alive = false;
		};
	}, []);
	const close = () => {
		if (year != null) skipArchiveForNow(year);
		setYear(null);
	};
	const run = async () => {
		if (year == null) return;
		setBusy(true);
		try {
			const res = await archiveYear(year);
			toast.success(`${res.year} archived`, { description: `${res.rows} records sent to Telegram and downloaded as “${res.fileName}”. Save the local copy in Documents → Turf bookings and sales.` });
			invalidateAllDataQueries(qc);
			setYear(null);
		} catch (e) {
			toast.error("Archive failed — nothing was deleted", { description: e instanceof Error ? e.message : String(e) });
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
		open: year != null,
		onOpenChange: (o) => o ? void 0 : close(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, {
			className: "flex items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Archive, { className: "h-4 w-4" }),
				" Archive ",
				year,
				" data?"
			]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
			surfaceId: "surface.archive-year",
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "surface.archive-year.explainer",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
					"The app keeps ",
					3,
					" years of data. ",
					year,
					" has",
					" ",
					rows.toLocaleString("en-IN"),
					" records. On confirm they are sent to your configured Telegram chat and downloaded as “Turf bookings and sales - ",
					year,
					".db” for your Documents folder, and only then removed from the app. If Telegram isn't set up yet, or either step fails, nothing is deleted."
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
				id: "surface.archive-year.actions",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
					disabled: busy,
					children: "Not now"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: (e) => {
						e.preventDefault();
						run();
					},
					disabled: busy,
					children: busy ? "Archiving…" : "Archive & remove"
				})] })
			})]
		})] })
	});
}
var SEEN_KEY = "ks:desktop-first-run-seen";
/**
* First-run hint for the Windows desktop build.
*
* A person moving from the browser/PWA version has all their data in that
* browser's IndexedDB — the desktop app has its own separate WebView2 data
* store and starts empty. There is no automatic migration (see DESKTOP.md
* → "Moving data from the web/PWA version"); the supported path is
* Export .db file in the web app, then Import .db file here. This shows
* that once, on the first desktop launch only, and never in the browser.
*/
function DesktopFirstRunNotice() {
	(0, import_react.useEffect)(() => {
		if (!isDesktop() || isAndroid()) return;
		let seen = false;
		try {
			seen = localStorage.getItem(SEEN_KEY) === "1";
		} catch {
			return;
		}
		if (seen) return;
		const t = window.setTimeout(() => {
			toast.info("Already used this app in a browser?", {
				description: "Your existing data stays in that browser. Export a .db file there (Settings → Backup & restore → Export), then use Import .db file here to bring it across.",
				duration: 15e3
			});
			try {
				localStorage.setItem(SEEN_KEY, "1");
			} catch {}
		}, 2e3);
		return () => window.clearTimeout(t);
	}, []);
	return null;
}
/**
* Chooses which year the screens show. Defaults to the calendar year, so a new
* year becomes active automatically on 1 January.
*/
function YearSwitcher() {
	const [year, setYear] = useSelectedYear();
	const years = useAvailableYears();
	const options = years.includes(year) ? years : [year, ...years].sort((a, b) => b - a);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
		value: String(year),
		onValueChange: (v) => setYear(Number(v)),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
			"aria-label": "Year",
			className: "h-8 w-[92px] border-white/25 bg-white/10 text-primary-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: options.map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
			value: String(y),
			children: y
		}, y)) })]
	});
}
/**
* The always-visible status strip the app shell was missing (see
* PROGRESS-NOTES.md — backup state previously lived only inside the
* Settings tab's cards plus a one-time "Time for a backup" toast that's
* easy to miss or dismiss). Two live facts, always on screen instead of
* tucked away: whether the device is online right now, and how stale the
* last backup is. Clicking the backup side jumps straight to Settings.
*
* Deliberately NOT a warning banner that only appears when something's
* wrong — it's a quiet, permanent strip so "when did I last back up" is
* always answerable at a glance, the same way a phone's status bar shows
* signal/battery whether or not either is low.
*/
function AppStatusStrip() {
	const { settings } = useAppSettings();
	const [online, setOnline] = (0, import_react.useState)(typeof navigator === "undefined" ? true : navigator.onLine);
	(0, import_react.useEffect)(() => {
		const goOnline = () => setOnline(true);
		const goOffline = () => setOnline(false);
		window.addEventListener("online", goOnline);
		window.addEventListener("offline", goOffline);
		return () => {
			window.removeEventListener("online", goOnline);
			window.removeEventListener("offline", goOffline);
		};
	}, []);
	const backupDue = backupReminderDue(settings);
	const op = (0, import_react.useSyncExternalStore)(subscribeOperationProgress, readOperationProgress, () => null);
	const [logOpen, setLogOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const open = () => setLogOpen(true);
		window.addEventListener("truff-open-backup-log", open);
		return () => window.removeEventListener("truff-open-backup-log", open);
	}, []);
	const inlineBars = (0, import_react.useSyncExternalStore)(subscribeOperationProgress, readInlineBars, () => 0);
	const running = Boolean(op && (!op.status || op.status === "running"));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "sticky top-[var(--app-header-h,calc(4.25rem+env(safe-area-inset-top)))] z-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-7 items-center justify-between gap-3 border-b bg-[color-mix(in_oklab,var(--muted)_40%,var(--background))] px-4 py-0.5 text-[11px] text-muted-foreground md:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1.5",
					children: [online ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "h-3 w-3 text-success" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "h-3 w-3 text-destructive" }), op ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3 w-3 animate-spin" }) : null,
						" ",
						running && op.total != null && op.done != null ? `Backing up ${op.done}/${op.total}` : op.summary ?? op.label,
						running && op.total != null && op.done != null ? ` · ${Math.round(progressPercent(op))}%` : ""
					] }) : online ? "Online" : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sm:hidden",
						children: "Offline — saving locally"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden sm:inline",
						children: "Offline — everything still saves locally"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => goToTab("settings"),
					className: cn("relative flex items-center gap-1.5 rounded-md px-1.5 py-0.5 transition-colors after:absolute after:inset-x-0 after:-inset-y-3 hover:bg-muted", backupDue && "font-medium text-destructive"),
					title: "Open Settings → Backup & restore",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "h-3 w-3" }), backupAgeLabel(settings.lastBackupAt)]
				})]
			}),
			op && inlineBars === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OperationProgressBar, { compact: true }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackupLogSheet, {
				open: logOpen,
				onOpenChange: setLogOpen
			})
		]
	});
}
/**
* Publishes the sticky header's real rendered height (safe-area padding and
* border included) as `--app-header-h` on <html>, so anything that sticks
* directly beneath it (AppStatusStrip) can't drift from a hard-coded offset —
* a few pixels of mismatch left a slit where scrolled content showed through.
*/
function useHeaderHeightVar() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		const publish = () => document.documentElement.style.setProperty("--app-header-h", `${el.offsetHeight}px`);
		publish();
		const ro = new ResizeObserver(publish);
		ro.observe(el);
		return () => {
			ro.disconnect();
			document.documentElement.style.removeProperty("--app-header-h");
		};
	}, []);
	return ref;
}
/** Keeps the receipts' payment lookup in step with the payments on screen.
* Mount once, high in the app.
*
* The index is refreshed DURING render, not in an effect: receipts are built
* in the render of the screens below this hook (for example bookingReceipt in
* TurfTab), and an effect runs only after that render, so the first receipt
* built right after a payment used the previous index and printed only the
* advance (its mode split and note) next to the new paid total. Setting it is
* a cheap, idempotent map rebuild, safe to repeat. */
function useReceiptPaymentIndex() {
	const { data } = usePayments();
	setReceiptPayments(data);
	const { data: tabEntries, isFetched } = useTabEntries();
	setReceiptTabEntries(isFetched ? tabEntries : void 0);
}
var NEAR_EDGE_PX = 24;
/**
* One floating round button, bottom-right on every tab: a down arrow that
* jumps to the bottom of the page, which turns into an up arrow once you're
* there so the same button brings you straight back to the top. Hidden
* entirely on pages short enough that there's nothing to scroll.
*/
function ScrollEdgeButton() {
	const { on: arranging } = useArrangeMode();
	const [visible, setVisible] = (0, import_react.useState)(false);
	const [atBottom, setAtBottom] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const update = () => {
			const scrollHeight = document.documentElement.scrollHeight;
			const viewport = window.innerHeight;
			const scrollTop = window.scrollY;
			const scrollable = scrollHeight - viewport > 48;
			setVisible(scrollable);
			setAtBottom(scrollTop + viewport >= scrollHeight - NEAR_EDGE_PX);
		};
		update();
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		const ro = new ResizeObserver(update);
		ro.observe(document.body);
		const interval = window.setInterval(update, 1e3);
		return () => {
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
			ro.disconnect();
			window.clearInterval(interval);
		};
	}, []);
	if (!visible || arranging) return null;
	const goToEdge = () => {
		window.scrollTo({
			top: atBottom ? 0 : document.documentElement.scrollHeight,
			behavior: "smooth"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: goToEdge,
		"aria-label": atBottom ? "Scroll to top" : "Scroll to bottom",
		title: atBottom ? "Scroll to top" : "Scroll to bottom",
		className: cn("frost fixed right-4 z-30 grid size-12 place-items-center rounded-full border shadow-lg transition-all active:scale-95", "bottom-[calc(6rem+env(safe-area-inset-bottom))] md:bottom-6", "[[data-cart-bar]_&]:bottom-[calc(9.5rem+env(safe-area-inset-bottom))] md:[[data-cart-bar]_&]:bottom-24"),
		children: atBottom ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-5" })
	});
}
/**
* Most forms here are written as `<Label>Date</Label><Input … />` with no
* `htmlFor`/`id` pair, so the field has no accessible name (screen readers
* announce "edit text") and clicking the label doesn't focus it. Rather than
* threading an id through ~100 call sites, this links each unassociated
* label to the control that follows it:
*
*  - the next sibling, if it is a control (input, textarea, select, Radix
*    select trigger, switch, checkbox), or the only control inside it;
*  - otherwise, for switches/checkboxes/radios written control-first
*    (`<Switch/><Label>…</Label>`), the previous sibling.
*
* Labels that already have `for`, that wrap their control, or whose control
* is already claimed by another label are left alone.
*/
var CONTROL = "input:not([type=\"hidden\"]):not([aria-hidden=\"true\"]),textarea,select:not([aria-hidden=\"true\"]),button[role=\"combobox\"],[role=\"switch\"],[role=\"checkbox\"]";
var TOGGLE = "[role=\"switch\"],[role=\"checkbox\"],input[type=\"checkbox\"],input[type=\"radio\"]";
var seq = 0;
function claimed(root, id) {
	return root.querySelector(`label[for="${id}"]`) !== null;
}
function associateLabels(root = document) {
	for (const label of root.querySelectorAll("label:not([for])")) {
		if (label.querySelector(CONTROL)) continue;
		let target = null;
		const next = label.nextElementSibling;
		if (next) if (next.matches(CONTROL)) target = next;
		else {
			const inside = next.querySelectorAll(CONTROL);
			if (inside.length === 1) target = inside[0];
		}
		if (!target) {
			const prev = label.previousElementSibling;
			if (prev?.matches(TOGGLE)) target = prev;
		}
		if (!target) continue;
		if (target.id && claimed(root, target.id)) continue;
		if (!target.id) target.id = `auto-field-${++seq}`;
		label.htmlFor = target.id;
	}
}
/** Keeps labels linked as tabs/dialogs mount without observing the whole document. */
function useAutoLabelAssociation() {
	(0, import_react.useEffect)(() => {
		let raf = 0;
		let stopped = false;
		const run = () => {
			raf = 0;
			if (!stopped) associateLabels();
		};
		const schedule = () => {
			if (!raf) raf = window.requestAnimationFrame(run);
		};
		schedule();
		const roots = [];
		const mainEl = document.querySelector("main");
		if (mainEl) roots.push(mainEl);
		const dialogParent = document.querySelector("[role=dialog]")?.parentElement;
		if (dialogParent) roots.push(dialogParent);
		const observers = roots.map((root) => {
			const mo = new MutationObserver(schedule);
			mo.observe(root, {
				childList: true,
				subtree: true
			});
			return mo;
		});
		return () => {
			stopped = true;
			observers.forEach((mo) => mo.disconnect());
			if (raf) window.cancelAnimationFrame(raf);
		};
	}, []);
}
/**
* `document.querySelector`, but skipping matches inside a hidden tab.
*
* Visited tabs stay mounted (wrapped in a `hidden` element) so their state
* survives a tab switch. A plain querySelector would therefore find the
* first `data-shortcut` control in DOM order — which can belong to a tab
* the person isn't looking at (Ctrl+Enter would "click" a hidden Save
* button; "/" would focus a hidden search box).
*/
function queryVisible(selector) {
	for (const el of document.querySelectorAll(selector)) if (!el.closest("[hidden]")) return el;
	return null;
}
var MOD = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform ?? "") ? "⌘" : "Ctrl";
var SHORTCUT_GROUPS = [
	{
		section: "Everywhere",
		items: [
			{
				keys: `${MOD} + K`,
				label: "Open the command palette (search, quick actions, jump to a tab)"
			},
			{
				keys: `${MOD} + Enter`,
				label: "Save / submit the current form"
			},
			{
				keys: "Alt + 1 … 8",
				label: "Jump straight to a tab (Home, Bookings, Sell, …)"
			},
			{
				keys: "/",
				label: "Jump to the search box on this page"
			},
			{
				keys: "Esc",
				label: "Close the open dialog"
			},
			{
				keys: "?",
				label: "Show this shortcuts list"
			}
		]
	},
	{
		section: "Turf",
		items: [{
			keys: `${MOD} + Enter`,
			label: "Save the booking"
		}]
	},
	{
		section: "Snacks",
		items: [{
			keys: "Enter (in Qty)",
			label: "Add the picked item to the cart, ready for the next"
		}, {
			keys: `${MOD} + Enter`,
			label: "Generate the bill"
		}]
	},
	{
		section: "Bills",
		items: [{
			keys: "/",
			label: "Jump to Search customer or invoice no."
		}]
	},
	{
		section: "Money (Expenses)",
		items: [{
			keys: `${MOD} + Enter`,
			label: "Add the expense"
		}]
	},
	{
		section: "Outstanding",
		items: [{
			keys: "/",
			label: "Jump to Search name or phone"
		}]
	},
	{
		section: "Settings → Customer directory",
		items: [{
			keys: "/",
			label: "Jump to Search name or phone (section must be open)"
		}]
	}
];
function isTypingTarget(target) {
	if (!(target instanceof HTMLElement)) return false;
	const tag = target.tagName;
	return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}
/**
* Wires up app-wide data-entry shortcuts and renders the "?" help dialog
* that documents them. Mount once near the root.
*
* - Ctrl/Cmd+Enter clicks whichever button on the current tab is marked
*   `data-shortcut="save"` — each entry-heavy tab (Turf, Snacks, Expenses)
*   tags its own primary Save/Add button with that attribute, so this stays
*   correct without this component needing to know about any specific tab.
* - "/" focuses whichever input on the current tab is marked
*   `data-shortcut="search"` (Bills, Dues, Customers).
* - Alt+1..Alt+9 jump directly to a tab, matching the header's tab order.
* - "?" (outside of a text field) toggles a small reference dialog.
*/
function DataEntryShortcuts({ tabIds, onGoToTab, helpOpen, onHelpOpenChange }) {
	(0, import_react.useEffect)(() => {
		function onKeyDown(e) {
			if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
				const btn = queryVisible("[data-shortcut=\"save\"]:not(:disabled)");
				if (btn) {
					e.preventDefault();
					btn.click();
				}
				return;
			}
			if (e.altKey && /^[1-9]$/.test(e.key)) {
				const target = tabIds[Number(e.key) - 1];
				if (target) {
					e.preventDefault();
					onGoToTab(target);
				}
				return;
			}
			if (e.key === "/" && !isTypingTarget(e.target)) {
				const input = queryVisible("[data-shortcut=\"search\"]");
				if (input) {
					e.preventDefault();
					input.focus();
					input.select();
				}
				return;
			}
			if (e.key === "?" && !isTypingTarget(e.target)) {
				e.preventDefault();
				onHelpOpenChange(!helpOpen);
			}
		}
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		tabIds,
		onGoToTab,
		helpOpen,
		onHelpOpenChange
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: helpOpen,
		onOpenChange: onHelpOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85dvh] overflow-y-auto sm:max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Keyboard, { className: "size-4" }), " Keyboard shortcuts"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Speed up data entry without reaching for the mouse." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: SHORTCUT_GROUPS.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "micro-label",
						children: g.section
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-1.5",
						children: g.items.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: s.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
								className: "whitespace-nowrap rounded-md border bg-muted px-2 py-1 font-mono text-xs",
								children: s.keys
							})]
						}, g.section + s.keys + s.label))
					})]
				}, g.section))
			})]
		})
	});
}
/** Small persistent button (bottom-right gutter, stacked directly above the
* scroll button — it used to sit bottom-left, where it covered the last
* sidebar item at the minimum window size) that opens the same shortcuts dialog on tap — the
* discoverable path for anyone who wouldn't think to press "?". */
function ShortcutsHintButton({ onClick }) {
	const { on: arranging } = useArrangeMode();
	if (arranging) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		type: "button",
		variant: "outline",
		size: "icon",
		onClick,
		title: "Keyboard shortcuts (?)",
		"aria-label": "Keyboard shortcuts",
		className: "frost fixed right-4 bottom-[calc(9.75rem+env(safe-area-inset-bottom))] [@media(pointer:coarse)]:hidden z-30 size-12 rounded-full shadow-lg md:bottom-[5.25rem] [[data-cart-bar]_&]:bottom-[calc(13.25rem+env(safe-area-inset-bottom))] md:[[data-cart-bar]_&]:bottom-[9.75rem]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Keyboard, { className: "size-5" })
	});
}
var running = false;
/**
* Runs an opted-in backup when the configured reminder interval is due. The
* caller schedules this during idle time so startup interactions stay responsive.
* A failed upload leaves lastBackupAt unchanged so the next launch retries.
*/
async function runAutomaticBackupIfDue() {
	if (running) return false;
	const settings = readAppSettings();
	if (!settings.automaticBackup) return false;
	if (!backupReminderDue(settings)) return false;
	const cfg = await readTelegramConfig();
	if (!cfg.botToken || !cfg.chatId) return false;
	running = true;
	const op = beginOp("auto-backup", "Automatic Telegram backup");
	try {
		await uploadShardedFullBackup(cfg, cfg.deviceLabel, void 0, { log: false });
		op.finish("success", "Automatic backup completed");
		return true;
	} catch (e) {
		const message = e instanceof Error ? e.message : String(e);
		op.finish("error", "Automatic backup failed", {
			errorCode: errorCodeFor(e),
			errorMessage: redact(message)
		});
		throw e;
	} finally {
		running = false;
	}
}
var TAB_LOADERS = {
	home: () => import("./DashboardTab-De45xKv1.mjs").then(({ DashboardTab }) => ({ default: DashboardTab })),
	turf: () => import("./TurfTab-COOdWVCD.mjs").then(({ TurfTab }) => ({ default: TurfTab })),
	snacks: () => import("./SnacksTab-D1C8YCBB.mjs").then(({ SnacksTab }) => ({ default: SnacksTab })),
	bills: () => import("./BillsTab-DM-vnrK0.mjs").then(({ BillsTab }) => ({ default: BillsTab })),
	money: () => import("./ExpensesTab-Cux4RBga.mjs").then(({ ExpensesTab }) => ({ default: ExpensesTab })),
	dues: () => import("./OutstandingTab-B_s6ZvVS.mjs").then(({ OutstandingTab }) => ({ default: OutstandingTab })),
	customers: () => import("./CustomersTab-vdIPA3Yd.mjs").then(({ CustomersTab }) => ({ default: CustomersTab })),
	investments: () => import("./InvestmentsTab-DGHyzoEd.mjs").then(({ InvestmentsTab }) => ({ default: InvestmentsTab })),
	reports: () => import("./ReportsTab-BqfBBEYf.mjs").then(({ ReportsTab }) => ({ default: ReportsTab })),
	settings: () => import("./SettingsTab-Cx5g2SD2.mjs").then(({ SettingsTab }) => ({ default: SettingsTab }))
};
var TAB_COMPONENTS = {
	home: (0, import_react.lazy)(TAB_LOADERS.home),
	turf: (0, import_react.lazy)(TAB_LOADERS.turf),
	snacks: (0, import_react.lazy)(TAB_LOADERS.snacks),
	bills: (0, import_react.lazy)(TAB_LOADERS.bills),
	money: (0, import_react.lazy)(TAB_LOADERS.money),
	dues: (0, import_react.lazy)(TAB_LOADERS.dues),
	customers: (0, import_react.lazy)(TAB_LOADERS.customers),
	investments: (0, import_react.lazy)(TAB_LOADERS.investments),
	reports: (0, import_react.lazy)(TAB_LOADERS.reports),
	settings: (0, import_react.lazy)(TAB_LOADERS.settings)
};
var prefetched = /* @__PURE__ */ new Set();
/** Warms a tab's chunk without rendering it, so the tap has nothing to wait for. */
function prefetchTab(id) {
	if (prefetched.has(id)) return;
	prefetched.add(id);
	TAB_LOADERS[id]().catch(() => prefetched.delete(id));
}
var TABS = [
	{
		id: "home",
		label: "Home",
		icon: LayoutDashboard
	},
	{
		id: "turf",
		label: "Bookings",
		icon: Trophy
	},
	{
		id: "snacks",
		label: "Sell",
		icon: Cookie
	},
	{
		id: "bills",
		label: "Invoices",
		icon: FileText
	},
	{
		id: "dues",
		label: "Outstanding",
		icon: BookOpen
	},
	{
		id: "customers",
		label: "Customers",
		icon: Users
	},
	{
		id: "investments",
		label: "Investments",
		icon: PiggyBank
	},
	{
		id: "money",
		label: "Expenses",
		icon: Wallet
	},
	{
		id: "reports",
		label: "Reports",
		icon: ChartColumn
	},
	{
		id: "settings",
		label: "Settings",
		icon: Settings
	}
];
var TAB_IDS = TABS.map((t) => t.id);
function Index() {
	const [tab, setTab] = usePersistedState("active-tab", "home", (v) => TAB_IDS.includes(v));
	const [shortcutsOpen, setShortcutsOpen] = (0, import_react.useState)(false);
	useAutoLabelAssociation();
	const [moreOpen, setMoreOpen] = (0, import_react.useState)(false);
	const { on: arranging, setOn: setArranging } = useArrangeMode();
	(0, import_react.useEffect)(() => {
		const onStart = () => setTab("home");
		window.addEventListener("arrange:start", onStart);
		return () => window.removeEventListener("arrange:start", onStart);
	}, [setTab]);
	const [prefillCustomer, setPrefillCustomer] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const onGoto = (e) => {
			const detail = e.detail;
			const id = detail?.tab;
			if (id && TAB_IDS.includes(id)) {
				setTab(id);
				setPrefillCustomer(detail?.customerName ? {
					tab: id,
					name: detail.customerName,
					phone: detail.customerPhone ?? null
				} : null);
			}
		};
		window.addEventListener("nav:goto", onGoto);
		return () => window.removeEventListener("nav:goto", onGoto);
	}, [setTab]);
	const { settings: printSettings } = usePrintSettings();
	const shopTitle = printSettings.shopName.trim() || "Chennai Soccer & Sports School";
	const { layout } = useLayoutPrefs();
	const visibleTabs = visibleTabIds(layout).map((id) => TABS.find((t) => t.id === id)).filter((t) => Boolean(t));
	const shownTabs = visibleTabs.length ? visibleTabs : TABS.slice();
	const activeTab = shownTabs.some((t) => t.id === tab) ? tab : shownTabs[0]?.id ?? "settings";
	const navTabIds = shownTabs.map((t) => t.id);
	const primaryMobileTabs = shownTabs.slice(0, 4);
	const moreMobileTabs = shownTabs.slice(4);
	const navColumns = primaryMobileTabs.length + (moreMobileTabs.length > 0 ? 1 : 0);
	const homeTabId = shownTabs.some((t) => t.id === "home") ? "home" : shownTabs[0]?.id ?? "home";
	const moreActive = moreMobileTabs.some((tab) => tab.id === activeTab);
	const headerRef = useHeaderHeightVar();
	useReceiptPaymentIndex();
	const [mountedTabs, setMountedTabs] = (0, import_react.useState)([activeTab]);
	(0, import_react.useEffect)(() => {
		setMountedTabs((prev) => {
			if (prev.includes(activeTab)) return prev;
			const next = [...prev, activeTab];
			if (next.length <= 6) return next;
			const candidates = next.filter((id) => id !== activeTab);
			const drop = candidates.find((id) => id === "reports") ?? candidates[0];
			return next.filter((id) => id !== drop);
		});
	}, [activeTab]);
	const scrollPositions = (0, import_react.useRef)({});
	const shownTabRef = (0, import_react.useRef)(activeTab);
	(0, import_react.useEffect)(() => {
		const onScroll = () => {
			scrollPositions.current[shownTabRef.current] = window.scrollY;
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useLayoutEffect)(() => {
		shownTabRef.current = activeTab;
		window.scrollTo({
			top: scrollPositions.current[activeTab] ?? 0,
			behavior: "instant"
		});
	}, [activeTab]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		const ids = TAB_IDS.filter((id) => id !== activeTab).slice(0, 1);
		const warm = (index) => {
			if (cancelled || index >= ids.length) return;
			const id = ids[index];
			if (id) prefetchTab(id);
			const next = () => warm(index + 1);
			if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(next);
			else window.setTimeout(next, 200);
		};
		const start = () => warm(0);
		if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(start);
		else window.setTimeout(start, 500);
		return () => {
			cancelled = true;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isAndroid()) return;
		let unlisten;
		import("../_libs/tauri-apps__api2.mjs").then((n) => n.t).then(({ onBackButtonPress }) => onBackButtonPress(() => {
			if (document.querySelector("[role=\"dialog\"][data-state=\"open\"]")) {
				document.dispatchEvent(new KeyboardEvent("keydown", {
					key: "Escape",
					bubbles: true
				}));
				return;
			}
			if (moreOpen) {
				setMoreOpen(false);
				return;
			}
			if (shortcutsOpen) {
				setShortcutsOpen(false);
				return;
			}
			if (arranging) {
				setArranging(false);
				return;
			}
			if (activeTab !== homeTabId) setTab(homeTabId);
		})).then((listener) => {
			unlisten = () => {
				listener.unregister();
			};
		}).catch(() => {});
		return () => unlisten?.();
	}, [
		activeTab,
		arranging,
		homeTabId,
		moreOpen,
		setArranging,
		setTab,
		shortcutsOpen
	]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		const run = () => {
			if (cancelled) return;
			runAutomaticBackupIfDue().catch((e) => {
				toast.error(`Automatic backup failed: ${e instanceof Error ? e.message : String(e)}`, { duration: 12e3 });
			});
		};
		if ("requestIdleCallback" in window) {
			const idle = window.requestIdleCallback(run, { timeout: 3e4 });
			return () => {
				cancelled = true;
				window.cancelIdleCallback(idle);
			};
		}
		const timer = globalThis.setTimeout(run, 3e4);
		return () => {
			cancelled = true;
			globalThis.clearTimeout(timer);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const s = readAppSettings();
		if (s.automaticBackup && !s.lastBackupError || !backupReminderDue(s)) return;
		const t = window.setTimeout(() => {
			toast.info("Time for a backup", {
				description: `Your ${s.backupReminder} backup is due. Open Settings → Backup & restore to export.`,
				duration: 1e4
			});
		}, 4e3);
		return () => window.clearTimeout(t);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-[100dvh] min-w-0 overflow-x-clip bg-background pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-8",
		"data-density": layout.density,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchiveYearDialog, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DesktopFirstRunNotice, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollEdgeButton, {}),
			!isAndroid() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShortcutsHintButton, { onClick: () => setShortcutsOpen(true) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataEntryShortcuts, {
				tabIds: navTabIds,
				onGoToTab: (id) => setTab(id),
				helpOpen: shortcutsOpen,
				onHelpOpenChange: setShortcutsOpen
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				ref: headerRef,
				className: "sticky top-0 z-20 border-b border-white/15 brand-gradient pt-[env(safe-area-inset-top)] text-primary-foreground shadow-[0_10px_30px_-20px_oklch(0.4_0.1_250)] backdrop-blur-xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 md:flex md:justify-between md:gap-6 md:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-10 shrink-0 place-items-center rounded-2xl border border-white/25 bg-white/15 backdrop-blur-md",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "size-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "line-clamp-2 break-words text-base font-bold leading-tight tracking-tight md:text-lg",
									children: shopTitle
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "hidden truncate text-[11px] uppercase tracking-[0.08em] opacity-75 sm:block",
									children: "Booking, billing & business manager"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(YearSwitcher, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "hidden items-center gap-1 rounded-full border border-white/20 bg-white/10 p-1 backdrop-blur-md md:flex",
							children: shownTabs.map((t) => {
								const Icon = t.icon;
								const active = activeTab === t.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onPointerEnter: () => prefetchTab(t.id),
									onFocus: () => prefetchTab(t.id),
									onClick: () => setTab(t.id),
									className: cn("flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-all", active ? "bg-background text-primary shadow-sm" : "text-primary-foreground/85 hover:bg-white/15"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" }), t.label]
								}, t.id);
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppStatusStrip, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "mx-auto min-w-0 max-w-2xl px-3 py-4 sm:p-4 md:max-w-6xl md:py-8 md:pl-8 md:pr-[4.5rem] min-[1300px]:pr-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
					fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid min-h-48 place-items-center text-sm text-muted-foreground",
						children: "Loading section…"
					}),
					children: mountedTabs.map((id) => {
						const active = id === activeTab;
						let content;
						if (id === "turf") content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TAB_COMPONENTS.turf, {
							prefillCustomer: prefillCustomer?.tab === "turf" ? {
								name: prefillCustomer.name,
								phone: prefillCustomer.phone
							} : null,
							onConsumePrefillCustomer: () => setPrefillCustomer(null)
						});
						else if (id === "snacks") content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TAB_COMPONENTS.snacks, {
							active,
							prefillCustomer: prefillCustomer?.tab === "snacks" ? {
								name: prefillCustomer.name,
								phone: prefillCustomer.phone
							} : null,
							onConsumePrefillCustomer: () => setPrefillCustomer(null)
						});
						else {
							const TabComponent = TAB_COMPONENTS[id];
							content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabComponent, {});
						}
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Activity, {
							mode: active ? "visible" : "hidden",
							children: content
						}, id);
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				"aria-label": "Primary",
				style: { gridTemplateColumns: `repeat(${navColumns}, minmax(0, 1fr))` },
				className: "chrome-solid fixed inset-x-0 bottom-0 z-20 grid min-h-16 border-t pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_-12px_oklch(0.4_0.05_250/30%)] md:hidden",
				children: [primaryMobileTabs.map((t) => {
					const Icon = t.icon;
					const active = activeTab === t.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-current": active ? "page" : void 0,
						onPointerDown: () => prefetchTab(t.id),
						onClick: () => setTab(t.id),
						className: cn("relative flex min-h-16 min-w-0 flex-col items-center justify-center gap-0.5 whitespace-nowrap py-1.5 text-[11px] font-medium transition-colors", active ? "text-primary" : "text-muted-foreground"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("grid size-7 place-items-center rounded-full transition-all", active ? "bg-primary/12 shadow-[0_6px_16px_-10px_var(--primary)]" : ""),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-[18px] w-[18px]" })
						}), t.label]
					}, t.id);
				}), moreMobileTabs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setMoreOpen(true),
					"aria-label": "Open more sections",
					className: cn("relative flex min-h-16 min-w-0 flex-col items-center justify-center gap-0.5 whitespace-nowrap py-1.5 text-[11px] font-medium transition-colors", moreActive ? "text-primary" : "text-muted-foreground"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("grid size-7 place-items-center rounded-full transition-all", moreActive ? "bg-primary/12 shadow-[0_6px_16px_-10px_var(--primary)]" : ""),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "h-[18px] w-[18px]" })
					}), "More"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: moreOpen,
				onOpenChange: setMoreOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
					side: "bottom",
					className: "max-h-[75dvh] overflow-y-auto pb-[calc(1.5rem+env(safe-area-inset-bottom))] md:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "More sections" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: "Choose another part of your business ledger." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 grid grid-cols-2 gap-3",
						children: moreMobileTabs.map((t) => {
							const Icon = t.icon;
							const active = activeTab === t.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onPointerDown: () => prefetchTab(t.id),
								onClick: () => {
									setTab(t.id);
									setMoreOpen(false);
								},
								className: cn("flex min-h-24 flex-col items-center justify-center gap-2 rounded-xl border text-sm font-medium", active ? "border-primary bg-primary/10 text-primary" : "bg-muted/35"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-6" }), t.label]
							}, t.id);
						})
					})]
				})
			})
		]
	});
}
//#endregion
export { Index as component };
