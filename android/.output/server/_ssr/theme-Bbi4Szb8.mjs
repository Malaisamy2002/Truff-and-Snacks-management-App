import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/theme-Bbi4Szb8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/**
* Custom theme engine — lets the owner pick ANY accent / background colour and
* applies it live through the design-system CSS custom properties in
* src/styles.css.
*
* IMPORTANT: this design system stores colours as `oklch(...)` values, so the
* engine writes oklch strings (an older version wrote bare HSL triples, which
* the browser simply ignored — that is why picking a colour changed nothing).
*
* Storage: one localStorage key holding plain hex colours, re-applied before
* first paint by THEME_INIT_SCRIPT so a saved theme survives a reload.
*/
var STORAGE_KEY = "app-custom-theme";
/** The optional slots, in card order, with their labels. */
var EXTRA_SLOTS = [
	{
		key: "secondary",
		label: "Secondary accent",
		hint: "Chips, secondary buttons, hover tints"
	},
	{
		key: "surface",
		label: "Card surface",
		hint: "Cards, popovers and the sidebar"
	},
	{
		key: "highlight",
		label: "Positive / success",
		hint: "Money in, paid badges, up arrows"
	}
];
var DEFAULT_THEME = {
	primary: "#3f6fd0",
	background: "#eef4fa",
	primaryDark: "#7aa5f5",
	backgroundDark: "#141b28"
};
/** Key of an extra slot for a given mode. */
function slotKey(slot, mode) {
	return mode === "dark" ? `${slot}Dark` : slot;
}
/** Read the pair that should be on screen for a given mode. */
function pairFor(theme, mode) {
	const out = mode === "dark" ? {
		primary: theme.primaryDark,
		background: theme.backgroundDark
	} : {
		primary: theme.primary,
		background: theme.background
	};
	for (const { key } of EXTRA_SLOTS) {
		const v = theme[slotKey(key, mode)];
		if (typeof v === "string" && v) out[key] = v;
	}
	return out;
}
/** Write a patch back into the mode it belongs to. */
function withPair(theme, mode, patch) {
	const next = { ...theme };
	if (patch.primary) if (mode === "dark") next.primaryDark = patch.primary;
	else next.primary = patch.primary;
	if (patch.background) if (mode === "dark") next.backgroundDark = patch.background;
	else next.background = patch.background;
	for (const { key } of EXTRA_SLOTS) {
		if (!(key in patch)) continue;
		const value = patch[key];
		const k = slotKey(key, mode);
		if (value === null || value === void 0) delete next[k];
		else next[k] = value;
	}
	return next;
}
/** Build a sensible dark pair from a light one (brighter accent, deep tinted bg). */
function deriveDarkPair(light) {
	const { c, h } = hexToOklch(light.primary);
	const out = {
		primary: oklchToHex(.76, Math.min(.16, Math.max(.06, c)), h),
		background: oklchToHex(.19, Math.min(.03, hexToOklch(light.background).c + .01), hexToOklch(light.background).h)
	};
	if (light.secondary) out.secondary = withLightness(light.secondary, .42);
	if (light.surface) out.surface = withLightness(light.surface, .25);
	if (light.highlight) out.highlight = withLightness(light.highlight, .72);
	return out;
}
/** Build a sensible light pair from a dark one. */
function deriveLightPair(dark) {
	const { c, h } = hexToOklch(dark.primary);
	const out = {
		primary: oklchToHex(.55, Math.min(.19, Math.max(.08, c)), h),
		background: oklchToHex(.97, Math.min(.02, hexToOklch(dark.background).c + .008), hexToOklch(dark.background).h)
	};
	if (dark.secondary) out.secondary = withLightness(dark.secondary, .92);
	if (dark.surface) out.surface = withLightness(dark.surface, .98);
	if (dark.highlight) out.highlight = withLightness(dark.highlight, .6);
	return out;
}
var preset = (name, primary, background, primaryDark, backgroundDark) => ({
	name,
	theme: {
		primary,
		background,
		primaryDark,
		backgroundDark
	}
});
/** One-tap themes — each carries its own light AND dark colours. */
var THEME_PRESETS = [
	{
		name: "Ice Blue",
		theme: DEFAULT_THEME
	},
	preset("Turf Green", "#1f9d63", "#eef7f0", "#4ade80", "#111d17"),
	preset("Sunset", "#e2683a", "#fdf2ec", "#fb923c", "#1f1613"),
	preset("Plum", "#8b5cf6", "#f5f1fd", "#c4a6ff", "#1a1526"),
	preset("Graphite", "#4b5563", "#f4f5f7", "#a9b3c1", "#16181c"),
	preset("Rose", "#d6336c", "#fdf1f5", "#f9789f", "#231318"),
	preset("Teal", "#0f8f8f", "#eaf6f6", "#4ecfcf", "#0f1d1e"),
	preset("Amber", "#b8860b", "#fdf6e6", "#f0c34a", "#1e1a10")
];
function normalizeHex(hex) {
	let clean = hex.replace("#", "").trim();
	if (clean.length === 3) clean = clean.split("").map((c) => c + c).join("");
	if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "000000";
	return clean.toLowerCase();
}
function hexToRgb(hex) {
	const clean = normalizeHex(hex);
	return [
		0,
		2,
		4
	].map((i) => parseInt(clean.slice(i, i + 2), 16) / 255);
}
var srgbToLinear = (c) => c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4);
var linearToSrgb = (c) => c <= .0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - .055;
/** hex -> { l (0-1), c, h (deg) } in OKLCh */
function hexToOklch(hex) {
	const [r, g, b] = hexToRgb(hex).map(srgbToLinear);
	const lp = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b);
	const mp = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b);
	const sp = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
	const L = .2104542553 * lp + .793617785 * mp - .0040720468 * sp;
	const a = 1.9779984951 * lp - 2.428592205 * mp + .4505937099 * sp;
	const bb = .0259040371 * lp + .7827717662 * mp - .808675766 * sp;
	const c = Math.sqrt(a * a + bb * bb);
	let h = Math.atan2(bb, a) * 180 / Math.PI;
	if (h < 0) h += 360;
	return {
		l: L,
		c,
		h
	};
}
/** { l, c, h } -> #rrggbb (clamped into sRGB) */
function oklchToHex(l, c, h) {
	const hRad = h * Math.PI / 180;
	const a = c * Math.cos(hRad);
	const b = c * Math.sin(hRad);
	const lp = (l + .3963377774 * a + .2158037573 * b) ** 3;
	const mp = (l - .1055613458 * a - .0638541728 * b) ** 3;
	const sp = (l - .0894841775 * a - 1.291485548 * b) ** 3;
	const rl = 4.0767416621 * lp - 3.3077115913 * mp + .2309699292 * sp;
	const gl = -1.2684380046 * lp + 2.6097574011 * mp - .3413193965 * sp;
	const bl = -.0041960863 * lp - .7034186147 * mp + 1.707614701 * sp;
	const toHex = (v) => Math.round(Math.min(1, Math.max(0, linearToSrgb(v))) * 255).toString(16).padStart(2, "0");
	return `#${toHex(rl)}${toHex(gl)}${toHex(bl)}`;
}
/** hex -> the `oklch(l c h)` string the design-system variables expect. */
function hexToOklchString(hex) {
	const { l, c, h } = hexToOklch(hex);
	return `oklch(${l.toFixed(4)} ${c.toFixed(4)} ${h.toFixed(2)})`;
}
/** Shift a colour's lightness / chroma while keeping its hue — used for the
* derived surface tokens (cards, muted, borders) so a custom background stays
* coherent instead of clashing with the stock ice-blue surfaces. */
function shade(hex, lightness, chromaScale = 1) {
	const { c, h } = hexToOklch(hex);
	return `oklch(${lightness.toFixed(4)} ${(c * chromaScale).toFixed(4)} ${h.toFixed(2)})`;
}
/** Lightness of a hex colour, 0-1. */
function lightnessOf(hex) {
	return hexToOklch(hex).l;
}
/** Chroma (colour intensity) of a hex colour. */
function chromaOf(hex) {
	return hexToOklch(hex).c;
}
/** Same hue + chroma, new lightness. */
function withLightness(hex, l) {
	const { c, h } = hexToOklch(hex);
	return oklchToHex(Math.min(.99, Math.max(.05, l)), c, h);
}
/** Same hue + lightness, new chroma (0 = grey, ~0.32 = vivid). */
function withChroma(hex, c) {
	const { l, h } = hexToOklch(hex);
	return oklchToHex(l, Math.min(.37, Math.max(0, c)), h);
}
/** WCAG relative luminance of a hex colour. */
function luminance(hex) {
	const [r, g, b] = hexToRgb(hex).map(srgbToLinear);
	return .2126 * r + .7152 * g + .0722 * b;
}
/** WCAG contrast ratio between two hex colours (1 = identical, 21 = max). */
function contrastRatio(a, b) {
	const la = luminance(a);
	const lb = luminance(b);
	return (Math.max(la, lb) + .05) / (Math.min(la, lb) + .05);
}
var NEAR_BLACK = "#16202e";
var NEAR_WHITE = "#fbfcfe";
/**
* Given any hex colour, return the readable foreground (as an oklch string)
* out of near-black / near-white — whichever actually contrasts more. This is
* a real contrast comparison rather than a lightness threshold, so pale
* yellows and mid greens no longer end up with unreadable white text.
*/
function readableForeground(hex) {
	return hexToOklchString(contrastRatio(hex, NEAR_BLACK) >= contrastRatio(hex, NEAR_WHITE) ? NEAR_BLACK : NEAR_WHITE);
}
/**
* Nudge an accent's lightness until it clears a readable contrast against its
* own auto-picked foreground. Keeps hue and chroma, so the colour the owner
* picked is still recognisably theirs.
*/
function contrastSafeAccent(hex) {
	const fgDark = contrastRatio(hex, NEAR_BLACK) >= contrastRatio(hex, NEAR_WHITE);
	const fg = fgDark ? NEAR_BLACK : NEAR_WHITE;
	let out = hex;
	for (let i = 0; i < 14 && contrastRatio(out, fg) < 3.4; i++) out = withLightness(out, lightnessOf(out) + (fgDark ? .03 : -.03));
	return out;
}
/** localStorage key holding the resolved CSS variables, so the pre-paint init
* script can restore them without re-running the colour math. */
var CSS_KEY = "app-custom-theme-css";
var THEMED_VARS = [
	"--primary",
	"--primary-foreground",
	"--ring",
	"--sidebar-primary",
	"--sidebar-ring",
	"--sidebar-accent",
	"--sidebar-accent-foreground",
	"--sidebar-border",
	"--background",
	"--foreground",
	"--sidebar",
	"--sidebar-foreground",
	"--card",
	"--card-foreground",
	"--popover",
	"--popover-foreground",
	"--muted",
	"--muted-foreground",
	"--secondary",
	"--secondary-foreground",
	"--accent",
	"--accent-foreground",
	"--border",
	"--input",
	"--chart-1",
	"--chart-2",
	"--chart-3",
	"--chart-4",
	"--chart-5",
	"--success",
	"--success-foreground",
	"--turf"
];
/**
* Resolve a theme into the CSS custom properties the design system uses, for
* one specific mode. Dark mode is not a dimmed copy of light: it uses the
* theme's own dark pair and its own surface/contrast ramp.
*/
function themeToCssVars(theme, mode = "light") {
	const dark = mode === "dark";
	const pair = pairFor(theme, mode);
	const accent = contrastSafeAccent(pair.primary);
	const primary = hexToOklchString(accent);
	const bg = hexToOklchString(pair.background);
	const rawL = hexToOklch(pair.background).l;
	const bgL = dark ? Math.min(rawL, .34) : Math.max(rawL, .9);
	const base = withLightness(pair.background, bgL);
	const fg = readableForeground(base);
	const { c: aC, h: aH } = hexToOklch(accent);
	/** Chart series: same lightness/chroma feel as the accent, hues spread around it. */
	const chart = (offset) => `oklch(${(dark ? .74 : .56).toFixed(2)} ${Math.max(.09, Math.min(.17, aC)).toFixed(4)} ${((aH + offset) % 360 + 360) % 360})`;
	const vars = {
		"--primary": primary,
		"--primary-foreground": readableForeground(accent),
		"--ring": primary,
		"--sidebar-primary": primary,
		"--sidebar-ring": primary,
		"--background": dark ? hexToOklchString(base) : bg,
		"--foreground": fg,
		"--sidebar": shade(base, dark ? bgL + .03 : bgL * .99, .9),
		"--sidebar-foreground": fg,
		"--card": shade(base, dark ? bgL + .05 : Math.min(.995, bgL + .02), .35),
		"--card-foreground": fg,
		"--popover": shade(base, dark ? bgL + .07 : Math.min(.995, bgL + .025), .25),
		"--popover-foreground": fg,
		"--muted": shade(base, dark ? bgL + .07 : bgL - .03, .8),
		"--muted-foreground": shade(base, dark ? .76 : .48, .35),
		"--secondary": shade(base, dark ? bgL + .09 : bgL - .04, .9),
		"--secondary-foreground": fg,
		"--accent": shade(base, dark ? bgL + .11 : bgL - .05, .9),
		"--accent-foreground": fg,
		"--sidebar-accent": shade(base, dark ? bgL + .11 : bgL - .05, .9),
		"--sidebar-accent-foreground": fg,
		"--border": shade(base, dark ? bgL + .16 : bgL - .1, .7),
		"--sidebar-border": shade(base, dark ? bgL + .16 : bgL - .1, .7),
		"--input": shade(base, dark ? bgL + .2 : bgL - .12, .7),
		"--chart-1": chart(0),
		"--chart-2": chart(150),
		"--chart-3": chart(60),
		"--chart-4": chart(280),
		"--chart-5": chart(205)
	};
	if (pair.secondary) {
		const sec = withLightness(pair.secondary, dark ? Math.min(Math.max(lightnessOf(pair.secondary), .22), .45) : Math.min(Math.max(lightnessOf(pair.secondary), .78), .96));
		const secFg = readableForeground(sec);
		vars["--secondary"] = hexToOklchString(sec);
		vars["--secondary-foreground"] = secFg;
		vars["--accent"] = hexToOklchString(sec);
		vars["--accent-foreground"] = secFg;
		vars["--sidebar-accent"] = hexToOklchString(sec);
		vars["--sidebar-accent-foreground"] = secFg;
	}
	if (pair.surface) {
		const surf = withLightness(pair.surface, dark ? Math.min(Math.max(lightnessOf(pair.surface), .15), .38) : Math.min(Math.max(lightnessOf(pair.surface), .85), .995));
		const surfFg = readableForeground(surf);
		const { c: sC, h: sH } = hexToOklch(surf);
		const sL = lightnessOf(surf);
		const pop = `oklch(${(dark ? Math.min(.44, sL + .03) : Math.max(.8, sL - .015)).toFixed(4)} ${sC.toFixed(4)} ${sH.toFixed(2)})`;
		vars["--card"] = hexToOklchString(surf);
		vars["--card-foreground"] = surfFg;
		vars["--popover"] = pop;
		vars["--popover-foreground"] = surfFg;
		vars["--sidebar"] = hexToOklchString(surf);
		vars["--sidebar-foreground"] = surfFg;
	}
	if (pair.highlight) {
		const hi = contrastSafeAccent(pair.highlight);
		vars["--success"] = hexToOklchString(hi);
		vars["--success-foreground"] = readableForeground(hi);
		vars["--turf"] = hexToOklchString(hi);
	}
	return vars;
}
/** Push the theme's CSS variables onto :root so every component picks it up. */
function applyTheme(theme, mode = loadThemeMode()) {
	const light = themeToCssVars(theme, "light");
	const dark = themeToCssVars(theme, "dark");
	const vars = mode === "dark" ? dark : light;
	const root = document.documentElement;
	for (const [name, value] of Object.entries(vars)) root.style.setProperty(name, value);
	root.classList.toggle("dark", mode === "dark");
	try {
		localStorage.setItem(CSS_KEY, JSON.stringify({
			light,
			dark
		}));
	} catch {}
}
/** Cached, already-resolved CSS for both modes (written by applyTheme). */
function readCachedCss() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(CSS_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (parsed && (parsed["light"] || parsed["dark"])) return parsed;
		return null;
	} catch {
		return null;
	}
}
/**
* Apply a mode from the cached CSS instead of recomputing the colour maths.
* The pre-paint script reads the same cache, so light -> dark -> light returns
* byte-identical values (recomputing drifted by a few thousandths because of
* clamping). Returns false when nothing is cached for that mode.
*/
function applyCachedMode(mode) {
	const vars = readCachedCss()?.[mode];
	if (!vars) return false;
	const root = document.documentElement;
	for (const [name, value] of Object.entries(vars)) if (typeof value === "string") root.style.setProperty(name, value);
	root.classList.toggle("dark", mode === "dark");
	return true;
}
/**
* Live-preview apply, coalesced to one paint per frame. Dragging a colour
* wheel fires dozens of updates per second; without this the colour maths and
* ~30 custom-property writes run on every one of them and the drag stutters.
*/
var pendingFrame = null;
var pendingTheme = null;
var pendingMode = "light";
function applyThemePreview(theme, mode = loadThemeMode()) {
	pendingTheme = theme;
	pendingMode = mode;
	if (pendingFrame != null) return;
	pendingFrame = requestAnimationFrame(() => {
		pendingFrame = null;
		if (pendingTheme) applyTheme(pendingTheme, pendingMode);
	});
}
/** Accepts the current hex shape and migrates the legacy HSL-triple shape. */
function parseTheme(raw) {
	if (!raw) return DEFAULT_THEME;
	try {
		const parsed = JSON.parse(raw);
		const pick = (hexKey, legacyKey, fallback) => {
			const hex = parsed[hexKey];
			if (typeof hex === "string" && /^#?[0-9a-fA-F]{3,6}$/.test(hex.trim())) return `#${normalizeHex(hex)}`;
			const legacy = parsed[legacyKey];
			if (typeof legacy === "string") {
				const [h = 0, s = 0, l = 0] = legacy.replace(/%/g, "").split(" ").map((v) => parseFloat(v));
				const sN = s / 100;
				const lN = l / 100;
				const k = (n) => (n + h / 30) % 12;
				const f = (n) => lN - sN * Math.min(lN, 1 - lN) * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
				const toHex = (v) => Math.round(v * 255).toString(16).padStart(2, "0");
				return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
			}
			return fallback;
		};
		/** Optional slot: kept only when the save actually holds a valid hex. */
		const optional = (key) => {
			const v = parsed[key];
			if (typeof v === "string" && /^#?[0-9a-fA-F]{3,6}$/.test(v.trim())) return `#${normalizeHex(v)}`;
		};
		/** Collect the extra slots for one mode into a patch-shaped object. */
		const extras = (suffix) => {
			const out = {};
			for (const { key } of EXTRA_SLOTS) {
				const v = optional(`${key}${suffix}`);
				if (v) out[`${key}${suffix}`] = v;
			}
			return out;
		};
		const light = {
			primary: pick("primary", "primaryHsl", DEFAULT_THEME.primary),
			background: pick("background", "backgroundHsl", DEFAULT_THEME.background),
			...extras("")
		};
		if (typeof parsed["primaryDark"] === "string") return {
			...light,
			primaryDark: pick("primaryDark", "__", DEFAULT_THEME.primaryDark),
			backgroundDark: pick("backgroundDark", "__", DEFAULT_THEME.backgroundDark),
			...extras("Dark")
		};
		if (lightnessOf(light.background) < .5) {
			const derived = deriveLightPair(light);
			const darkExtras = {};
			for (const { key } of EXTRA_SLOTS) {
				const v = light[key];
				if (v) darkExtras[`${key}Dark`] = v;
			}
			return {
				...derived,
				primaryDark: light.primary,
				backgroundDark: light.background,
				...darkExtras
			};
		}
		const derived = deriveDarkPair(light);
		const darkExtras = {};
		for (const { key } of EXTRA_SLOTS) {
			const v = derived[key];
			if (v) darkExtras[`${key}Dark`] = v;
		}
		return {
			...light,
			primaryDark: derived.primary,
			backgroundDark: derived.background,
			...darkExtras
		};
	} catch {
		return DEFAULT_THEME;
	}
}
function loadTheme() {
	if (typeof window === "undefined") return DEFAULT_THEME;
	try {
		return parseTheme(window.localStorage.getItem(STORAGE_KEY));
	} catch {
		return DEFAULT_THEME;
	}
}
function saveTheme(theme, mode = loadThemeMode()) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
	applyTheme(theme, mode);
}
/** Clear any custom colours and fall back to the stylesheet's own tokens. */
function resetTheme() {
	localStorage.removeItem(STORAGE_KEY);
	localStorage.removeItem(CSS_KEY);
	localStorage.removeItem(ACTIVE_PROFILE_KEY);
	const root = document.documentElement;
	for (const name of THEMED_VARS) root.style.removeProperty(name);
	applyThemeMode(loadThemeMode());
}
var PROFILES_KEY = "app-theme-profiles";
var ACTIVE_PROFILE_KEY = "app-theme-active-profile";
function readProfiles() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(PROFILES_KEY);
		const parsed = raw ? JSON.parse(raw) : [];
		return Array.isArray(parsed) ? parsed.filter((p) => p && p.id && p.theme) : [];
	} catch {
		return [];
	}
}
function writeProfiles(profiles) {
	localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
}
function listProfiles() {
	return readProfiles().sort((a, b) => a.createdAt - b.createdAt);
}
function activeProfileId() {
	if (typeof window === "undefined") return null;
	try {
		return window.localStorage.getItem(ACTIVE_PROFILE_KEY);
	} catch {
		return null;
	}
}
function setActiveProfile(id) {
	if (id) localStorage.setItem(ACTIVE_PROFILE_KEY, id);
	else localStorage.removeItem(ACTIVE_PROFILE_KEY);
}
/** Create a named profile from a theme (name is trimmed and de-duplicated). */
function createProfile(name, theme) {
	const profiles = readProfiles();
	const clean = name.trim() || "My theme";
	let unique = clean;
	let n = 2;
	while (profiles.some((p) => p.name.toLowerCase() === unique.toLowerCase())) unique = `${clean} ${n++}`;
	const profile = {
		id: `tp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
		name: unique,
		theme,
		createdAt: Date.now()
	};
	writeProfiles([...profiles, profile]);
	return profile;
}
/** Overwrite a profile's colours with the current theme. */
function updateProfileTheme(id, theme) {
	writeProfiles(readProfiles().map((p) => p.id === id ? {
		...p,
		theme
	} : p));
}
function renameProfile(id, name) {
	const clean = name.trim();
	if (!clean) return;
	writeProfiles(readProfiles().map((p) => p.id === id ? {
		...p,
		name: clean
	} : p));
}
function deleteProfile(id) {
	writeProfiles(readProfiles().filter((p) => p.id !== id));
	if (activeProfileId() === id) setActiveProfile(null);
}
/** Re-apply a saved custom theme (also handled pre-paint by THEME_INIT_SCRIPT). */
function initTheme() {
	if (typeof window === "undefined") return;
	const raw = window.localStorage.getItem(STORAGE_KEY);
	if (raw) applyTheme(parseTheme(raw), loadThemeMode());
	else applyThemeMode(loadThemeMode());
}
var MODE_STORAGE_KEY = "app-theme-mode";
/** Event fired whenever the light/dark mode changes, so open UI can follow. */
var THEME_MODE_EVENT = "app-theme-mode-change";
/** Push "light"/"dark" onto <html class="..."> and persist it. */
function applyThemeMode(mode) {
	document.documentElement.classList.toggle("dark", mode === "dark");
	try {
		localStorage.setItem(MODE_STORAGE_KEY, mode);
	} catch {}
	window.dispatchEvent(new CustomEvent(THEME_MODE_EVENT, { detail: mode }));
}
function loadThemeMode() {
	if (typeof window === "undefined") return "light";
	try {
		const raw = localStorage.getItem(MODE_STORAGE_KEY);
		return raw === "dark" || raw === "light" ? raw : "light";
	} catch {
		return "light";
	}
}
/**
* Inline script injected into <head> (via __root.tsx's `scripts` array) so the
* saved dark-mode class AND the saved custom colours are set before first
* paint — no flash, and custom colours survive a reload.
*/
var THEME_INIT_SCRIPT = `(function(){var m="light";try{m=localStorage.getItem("${MODE_STORAGE_KEY}")==="dark"?"dark":"light";if(m==="dark"){document.documentElement.classList.add("dark");}}catch(e){}try{var c=localStorage.getItem("${CSS_KEY}");if(c){var p=JSON.parse(c);var v=(p&&p[m])?p[m]:p;for(var k in v){if(typeof v[k]==="string"){document.documentElement.style.setProperty(k,v[k]);}}}}catch(e){}})();`;
/** React hook backing the light/dark switch inside the Colours card. */
function useTheme() {
	const [theme, setThemeState] = (0, import_react.useState)(() => loadThemeMode());
	(0, import_react.useEffect)(() => {
		const sync = (e) => {
			const mode = e.detail;
			if (mode === "light" || mode === "dark") setThemeState(mode);
		};
		window.addEventListener(THEME_MODE_EVENT, sync);
		return () => window.removeEventListener(THEME_MODE_EVENT, sync);
	}, []);
	const setTheme = (mode) => {
		setThemeState(mode);
		if (typeof window === "undefined") return;
		applyThemeMode(mode);
		if (applyCachedMode(mode)) return;
		if (window.localStorage.getItem(STORAGE_KEY)) applyTheme(loadTheme(), mode);
	};
	return {
		theme,
		setTheme
	};
}
//#endregion
export { themeToCssVars as C, withLightness as D, withChroma as E, withPair as O, setActiveProfile as S, useTheme as T, oklchToHex as _, activeProfileId as a, resetTheme as b, chromaOf as c, deriveDarkPair as d, deriveLightPair as f, loadTheme as g, listProfiles as h, THEME_PRESETS as i, createProfile as l, lightnessOf as m, EXTRA_SLOTS as n, applyTheme as o, initTheme as p, THEME_INIT_SCRIPT as r, applyThemePreview as s, DEFAULT_THEME as t, deleteProfile as u, pairFor as v, updateProfileTheme as w, saveTheme as x, renameProfile as y };
