import { o as __toESM } from "../_runtime.mjs";
import { d as isDesktop } from "./desktop-dn9qHbF3.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { i as EyeOff, n as Lock, r as Eye, s as Check } from "../_libs/lucide-react16.mjs";
import { t as Copy } from "../_libs/lucide-react24.mjs";
import { t as Download } from "../_libs/lucide-react25.mjs";
import { t as Hand } from "../_libs/lucide-react32.mjs";
import { t as RotateCcw } from "../_libs/lucide-react46.mjs";
import { n as Save, t as Upload } from "../_libs/lucide-react48.mjs";
import { d as cn, v as migrateReceiptBlobsToDisk } from "./receipt-storage-Cfwc252O.mjs";
import { r as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { u as keepPreviousData } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core2.mjs";
import { r as toast, t as Toaster } from "../_libs/sonner.mjs";
import { Cr as setDensity, Dt as deletePreset, Nn as presetNameTaken, Pt as duplicatePreset, Rr as tabLabel, S as applyPreset, Wr as updatePreset, Xn as recoverPendingNativeRestoreSessions, bi as usePresets, c as LOCKED_TAB_ID, er as renamePreset, hi as useLayoutPrefs, kr as setTabVisible, nr as resetLayoutToDefault, qt as importLayoutJson, vr as savePreset, zt as exportLayoutJson } from "./biz-DhCD0ju1.mjs";
import { o as dayKey } from "./analytics-DO3DYQ98.mjs";
import { n as Button, o as useArrangeMode, t as ArrangeModeProvider } from "./arrange-mode-DuiNpMo2.mjs";
import { t as Input } from "./input-DyzPKzE4.mjs";
import { d as DialogContent, f as DialogDescription, h as DialogTitle, m as DialogHeader, p as DialogFooter, u as Dialog } from "./alert-dialog-CoIYVYhN.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-M3trfhPx.mjs";
import { t as ConfirmDeleteButton } from "./ConfirmDeleteButton-C_-fmVIM.mjs";
import { n as ToggleGroupItem, t as ToggleGroup } from "./toggle-group-CM3dbYdq.mjs";
import { y as recoverPendingTelegramRestoreSessions } from "./telegram-backup-CiY4DEpg.mjs";
import { p as initTheme, r as THEME_INIT_SCRIPT } from "./theme-Bbi4Szb8.mjs";
import { a as useRouter, n as Outlet } from "../_libs/@tanstack/react-router~router-CiynTM68~server-TqWP-HpU+[...].mjs";
import { a as createFileRoute, i as lazyRouteComponent, n as HeadContent, o as createRootRouteWithContext, r as createRouter, s as Link, t as Scripts } from "../_libs/@tanstack/react-router~router-CiynTM68+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CiynTM68.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** The app's light/dark mode is the `dark` class on <html> (set by the theme
* code), not the OS setting, so Sonner's own `richColors` palette has to
* follow that class or success/error toasts stay light in dark mode. Starts
* as "light" and syncs after mount so server and client markup match. */
function useRootTheme() {
	const [theme, setTheme] = (0, import_react.useState)("light");
	(0, import_react.useEffect)(() => {
		const el = document.documentElement;
		const sync = () => setTheme(el.classList.contains("dark") ? "dark" : "light");
		sync();
		const observer = new MutationObserver(sync);
		observer.observe(el, {
			attributes: true,
			attributeFilter: ["class"]
		});
		return () => observer.disconnect();
	}, []);
	return theme;
}
/** Errors carry the message the user most needs to read (what failed and
* what to try next), so they stay on screen longer than other alerts. Callers
* that pass their own `duration` keep it. Applied once, even across HMR. */
var ERROR_TOAST_MS = 1e4;
if (!toast.error.__longError) {
	const original = toast.error.bind(toast);
	const wrapped = ((message, data) => original(message, {
		duration: ERROR_TOAST_MS,
		...data
	}));
	wrapped.__longError = true;
	toast.error = wrapped;
}
var Toaster$1 = ({ ...props }) => {
	const theme = useRootTheme();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		theme,
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var styles_default = "/assets/styles-DAmhKsYw.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
/**
* Guarded service-worker registration.
*
* Offline caching must never activate in dev, inside an iframe, or on Lovable
* preview hosts — a stale cached shell there would keep serving deleted chunks.
* `?sw=off` acts as a kill switch that unregisters an already-installed worker.
*/
var SW_URL = "/sw.js";
function isLovablePreviewHost(hostname) {
	return [
		"lovableproject.com",
		"lovableproject-dev.com",
		"beta.lovable.dev"
	].some((h) => hostname === h || hostname.endsWith(`.${h}`));
}
function shouldRegister() {
	if (typeof window === "undefined") return false;
	if (isDesktop()) return false;
	if (window.self !== window.top) return false;
	const { hostname, search } = window.location;
	if (hostname.startsWith("id-preview--") || hostname.startsWith("preview--")) return false;
	if (isLovablePreviewHost(hostname)) return false;
	if (new URLSearchParams(search).has("sw") && new URLSearchParams(search).get("sw") === "off") return false;
	return true;
}
async function unregisterAppWorkers() {
	if (!("serviceWorker" in navigator)) return;
	const regs = await navigator.serviceWorker.getRegistrations();
	await Promise.allSettled(regs.filter((r) => (r.active?.scriptURL ?? r.installing?.scriptURL ?? "").endsWith(SW_URL)).map((r) => r.unregister()));
}
function registerServiceWorker() {
	if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
	if (!shouldRegister()) {
		unregisterAppWorkers();
		return;
	}
	navigator.serviceWorker.register(SW_URL, { scope: "/" }).catch(() => {});
}
/**
* The slim bar that stays at the bottom while arrange mode is on.
*
* Holds everything that isn't attached to a single block: Done, tab
* visibility, density, presets, reset and import/export. These controls moved
* here verbatim from the old grey-box customizer dialog.
*/
function ArrangeToolbar() {
	const { on, setOn, interactive, setInteractive } = useArrangeMode();
	const { layout, update } = useLayoutPrefs();
	const { presets, appliedId } = usePresets();
	const [saveOpen, setSaveOpen] = (0, import_react.useState)(false);
	const [renameOpen, setRenameOpen] = (0, import_react.useState)(false);
	const [nameInput, setNameInput] = (0, import_react.useState)("");
	const [nameError, setNameError] = (0, import_react.useState)(null);
	const fileRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!on) return;
		const prev = document.body.style.paddingBottom;
		document.body.style.paddingBottom = "16rem";
		return () => {
			document.body.style.paddingBottom = prev;
		};
	}, [on]);
	if (!on) return null;
	const tabs = layout.tabs.slice().sort((a, b) => a.order - b.order);
	const applied = presets.find((p) => p.id === appliedId) ?? null;
	const confirmSave = () => {
		const name = nameInput.trim();
		if (!name) return setNameError("Give this arrangement a name.");
		if (presetNameTaken(name)) return setNameError("You already have a preset with that name.");
		savePreset(name, layout);
		setSaveOpen(false);
		toast.success(`Saved "${name}"`);
	};
	const confirmRename = () => {
		if (!applied) return;
		const name = nameInput.trim();
		if (!name) return setNameError("Give this arrangement a name.");
		if (presetNameTaken(name, applied.id)) return setNameError("You already have a preset with that name.");
		renamePreset(applied.id, name);
		setRenameOpen(false);
		toast.success("Preset renamed");
	};
	const doExport = () => {
		const blob = new Blob([exportLayoutJson()], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `layout-presets-${dayKey(/* @__PURE__ */ new Date())}.json`;
		a.click();
		URL.revokeObjectURL(url);
	};
	const doImport = async (file) => {
		const text = await file.text();
		if (importLayoutJson(text)) toast.success("Layout imported");
		else toast.error("That file isn't a layout backup — nothing was changed.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-50 border-t bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80 md:bottom-0 md:pb-[env(safe-area-inset-bottom)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-3xl space-y-2 px-3 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								onClick: () => setOn(false),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), " Done"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: interactive ? "default" : "outline",
								onClick: () => setInteractive(!interactive),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hand, { className: "h-3.5 w-3.5" }),
									" ",
									interactive ? "Taps on" : "Taps off"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ToggleGroup, {
								type: "single",
								value: layout.density,
								onValueChange: (v) => v && update((prev) => setDensity(prev, v)),
								variant: "outline",
								size: "sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroupItem, {
									value: "comfortable",
									children: "Comfortable"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroupItem, {
									value: "compact",
									children: "Compact"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto pb-0.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground",
							children: "Tabs"
						}), tabs.map((t) => {
							const locked = t.tabId === LOCKED_TAB_ID;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium", !t.visible && "border-dashed opacity-55"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tabLabel(t.tabId) }), locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
									className: "h-3 w-3 text-muted-foreground",
									"aria-label": "Always on"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": t.visible ? `Hide ${tabLabel(t.tabId)} tab` : `Show ${tabLabel(t.tabId)} tab`,
									onClick: () => update((prev) => setTabVisible(prev, t.tabId, !t.visible)),
									className: "text-muted-foreground",
									children: t.visible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3 w-3" })
								})]
							}, t.tabId);
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: appliedId ?? "__custom",
								onValueChange: (v) => v !== "__custom" && applyPreset(v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "h-8 w-[10.5rem]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Custom" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "__custom",
									children: "Custom (unsaved)"
								}), presets.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: p.id,
									children: p.name
								}, p.id))] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => {
									setNameInput("");
									setNameError(null);
									setSaveOpen(true);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-3.5 w-3.5" }), " Save as new"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								disabled: !applied,
								onClick: () => {
									if (!applied) return;
									updatePreset(applied.id, layout);
									toast.success(`Updated "${applied.name}"`);
								},
								children: "Update current"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								disabled: !applied,
								onClick: () => {
									if (!applied) return;
									setNameInput(applied.name);
									setNameError(null);
									setRenameOpen(true);
								},
								children: "Rename"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								disabled: !applied,
								onClick: () => applied && duplicatePreset(applied.id),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), " Duplicate"]
							}),
							applied && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteButton, {
								size: "sm",
								ariaLabel: `Delete preset ${applied.name}`,
								title: `Delete "${applied.name}"?`,
								description: "Your current arrangement stays exactly as it is — only the saved preset is removed.",
								onConfirm: () => {
									deletePreset(applied.id);
									toast.success("Preset deleted");
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => {
									resetLayoutToDefault();
									toast.success("Layout reset to default");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), " Reset"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: doExport,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), " Export"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => fileRef.current?.click(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5" }), " Import"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileRef,
								type: "file",
								accept: "application/json,.json",
								className: "hidden",
								onChange: (e) => {
									const f = e.target.files?.[0];
									if (f) doImport(f);
									e.target.value = "";
								}
							})
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: saveOpen,
			onOpenChange: setSaveOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Save this arrangement" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Saves the current tabs, sections and density under a name you can switch back to." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs",
							children: "Preset name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: nameInput,
							onChange: (e) => {
								setNameInput(e.target.value);
								setNameError(null);
							},
							placeholder: "My morning view",
							autoFocus: true
						}),
						nameError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-destructive",
							children: nameError
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => setSaveOpen(false),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: confirmSave,
					children: "Save preset"
				})] })
			] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: renameOpen,
			onOpenChange: setRenameOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Rename preset" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Choose a new name for this saved arrangement." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs",
							children: "Preset name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: nameInput,
							onChange: (e) => {
								setNameInput(e.target.value);
								setNameError(null);
							},
							autoFocus: true
						}),
						nameError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-destructive",
							children: nameError
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => setRenameOpen(false),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: confirmRename,
					children: "Rename"
				})] })
			] })
		})
	] });
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-dvh items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-dvh items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$1 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content"
			},
			{ title: "Turf Bookings & Sales — Booking, Billing & Reports" },
			{
				name: "description",
				content: "Calculate orders, generate numbered invoices with PDF receipts, track expenses and profit, and share bills on WhatsApp."
			},
			{
				name: "author",
				content: "Lovable"
			},
			{
				property: "og:title",
				content: "Turf Bookings & Sales — Booking, Billing & Reports"
			},
			{
				property: "og:description",
				content: "Calculate orders, generate numbered invoices with PDF receipts, track expenses and profit, and share bills on WhatsApp."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "theme-color",
				content: "#eaf1fb"
			},
			{
				name: "apple-mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-title",
				content: "Turf Ledger"
			},
			{
				name: "twitter:site",
				content: "@Lovable"
			},
			{
				name: "twitter:title",
				content: "Turf Bookings & Sales — Booking, Billing & Reports"
			},
			{
				name: "twitter:description",
				content: "Calculate orders, generate numbered invoices with PDF receipts, track expenses and profit, and share bills on WhatsApp."
			},
			{
				property: "og:image",
				content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/540049b6a8209cd9c1a66ed9b1052d96/id-preview-aa845ce5--0d24f33e-ff35-4103-8ead-9b0ab5416fd7.lovable.app-1787066503441.png"
			},
			{
				name: "twitter:image",
				content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/540049b6a8209cd9c1a66ed9b1052d96/id-preview-aa845ce5--0d24f33e-ff35-4103-8ead-9b0ab5416fd7.lovable.app-1787066503441.png"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			},
			{
				rel: "apple-touch-icon",
				href: "/icons/apple-touch-icon.png"
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			}
		],
		scripts: [{ children: THEME_INIT_SCRIPT }]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$1.useRouteContext();
	(0, import_react.useEffect)(() => {
		initTheme();
		registerServiceWorker();
		recoverPendingNativeRestoreSessions().catch((error) => console.error("Failed to recover an interrupted native restore", error));
		recoverPendingTelegramRestoreSessions().catch((error) => console.error("Failed to recover an interrupted Telegram restore", error));
		if (typeof window !== "undefined" && !/Android/i.test(navigator.userAgent)) migrateReceiptBlobsToDisk().catch((error) => console.error("Failed to migrate legacy receipt blobs to disk", error));
		if (typeof window !== "undefined" && /Android/i.test(navigator.userAgent)) import("../_libs/tauri-apps__api.mjs").then((n) => n.r).then(({ invoke }) => invoke("plugin:android-save|cleanup_pending_exports").catch(() => {}));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ArrangeModeProvider, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrangeToolbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
				position: "bottom-center",
				richColors: true,
				duration: 7e3,
				closeButton: true,
				swipeDirections: [
					"bottom",
					"left",
					"right",
					"top"
				],
				mobileOffset: { bottom: "calc(5rem + env(safe-area-inset-bottom))" }
			})
		] })
	});
}
var $$splitComponentImporter = () => import("./routes-0hReh1P7.mjs");
var TITLE = "Turf Bookings & Sales — Booking, Billing & Reports";
var DESC = "Calculate turf bookings, generate numbered invoices with PDF receipts, track expenses and profit, and share bills on WhatsApp.";
var rootRouteChildren = { IndexRoute: createFileRoute("/")({
	head: () => ({ meta: [
		{ title: TITLE },
		{
			name: "description",
			content: DESC
		},
		{
			property: "og:title",
			content: TITLE
		},
		{
			property: "og:description",
			content: DESC
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
}).update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$1
}) };
var routeTree = Route$1._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient({ defaultOptions: { queries: {
		staleTime: 6e4,
		gcTime: 18e5,
		refetchOnMount: true,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
		retry: 0,
		placeholderData: keepPreviousData
	} } });
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
