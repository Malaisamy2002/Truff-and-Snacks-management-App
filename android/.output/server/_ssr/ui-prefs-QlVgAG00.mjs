import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ui-prefs-QlVgAG00.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/**
* Generic localStorage-backed UI preference: the active top-level tab, which
* Settings sections are expanded, etc. Mirrors the pattern in `sort.ts`
* (per-key persistence, JSON-encoded, safe on the server) but for arbitrary
* shapes instead of just `{ field, dir }`, so a page reload restores exactly
* where the person left off instead of resetting to the app's defaults.
*/
var PREFIX = "ks:ui:";
function readPref(key, fallback) {
	if (typeof window === "undefined") return fallback;
	try {
		const raw = window.localStorage.getItem(PREFIX + key);
		if (!raw) return fallback;
		return JSON.parse(raw);
	} catch {
		return fallback;
	}
}
function writePref(key, value) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
	} catch {}
}
/**
* `useState` that persists to localStorage under `ks:ui:<key>` and restores
* itself on the next load/refresh. `validate` can reject a stored value that
* no longer makes sense (e.g. a tab id that was removed) and fall back to
* `initial` instead.
*/
function usePersistedState(key, initial, validate) {
	const [state, setState] = (0, import_react.useState)(() => {
		const stored = readPref(key, initial);
		return validate && !validate(stored) ? initial : stored;
	});
	(0, import_react.useEffect)(() => {
		writePref(key, state);
	}, [key, state]);
	return [state, setState];
}
//#endregion
export { usePersistedState as t };
