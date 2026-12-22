import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { a as ChevronUp, i as EyeOff, n as Lock, o as ChevronDown, r as Eye } from "../_libs/lucide-react16.mjs";
import { t as GripVertical } from "../_libs/lucide-react31.mjs";
import { d as cn } from "./receipt-storage-Cfwc252O.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { Bi as useTabSectionOrder, Cn as orderedSections, Dn as partDef, Dr as setSectionVisible, On as partLabel, Or as setSurfacePartVisible, Ri as useSurfacePartOrder, Sn as orderedParts, Tr as setPartVisible, gn as moveSurfacePart, hi as useLayoutPrefs, hn as moveSection, mn as movePart, s as LOCKED_SECTION_ID, vi as usePartOrder, wn as orderedSurfaceParts, xr as sectionLabel } from "./biz-DhCD0ju1.mjs";
import { a as useAlreadyFramed, o as useArrangeMode, r as FramedProvider } from "./arrange-mode-DuiNpMo2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LayoutSection-CkVXA-dK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ArrangeFrame({ id, scope, label, visible, locked, canMoveUp, canMoveDown, tight, onMove, onToggle, onDropFrom, children }) {
	const { drag, over, startDrag, hover, endDrag, interactive } = useArrangeMode();
	const isDragging = drag?.scope === scope && drag.id === id;
	const isOver = over?.scope === scope && over.id === id && !isDragging && drag?.scope === scope;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		draggable: true,
		onDragStart: (e) => {
			e.stopPropagation();
			e.dataTransfer.effectAllowed = "move";
			e.dataTransfer.setData("text/plain", id);
			startDrag(scope, id);
		},
		onDragOver: (e) => {
			if (drag?.scope !== scope) return;
			e.preventDefault();
			e.stopPropagation();
			hover(scope, id);
		},
		onDrop: (e) => {
			if (drag?.scope !== scope) return;
			e.preventDefault();
			e.stopPropagation();
			if (drag && drag.id !== id) onDropFrom(drag.id);
			endDrag();
		},
		onDragEnd: endDrag,
		className: cn("pointer-events-auto relative rounded-xl border-2 border-dashed border-primary/35 bg-primary/[0.03] transition-all", tight ? "p-1" : "p-1.5", isDragging && "opacity-40", isOver && "border-primary bg-primary/10 ring-2 ring-primary/25", !visible && "border-muted-foreground/30 bg-muted/25"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-1 px-1 pb-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripVertical, {
					className: "h-5 w-5 shrink-0 cursor-grab text-primary/70",
					"aria-hidden": true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("min-w-0 flex-1 truncate text-[11px] font-semibold uppercase tracking-wide", visible ? "text-primary/80" : "text-muted-foreground"),
					children: label
				}),
				!visible && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "shrink-0 rounded-full bg-muted px-1.5 text-[11px] font-semibold uppercase text-muted-foreground",
					children: "Off"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": `Move ${label} up`,
					disabled: !canMoveUp,
					onClick: () => onMove(-1),
					className: "grid size-12 shrink-0 place-items-center rounded-lg text-muted-foreground disabled:opacity-30 hover:bg-muted hover:text-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-5 w-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": `Move ${label} down`,
					disabled: !canMoveDown,
					onClick: () => onMove(1),
					className: "grid size-12 shrink-0 place-items-center rounded-lg text-muted-foreground disabled:opacity-30 hover:bg-muted hover:text-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-5 w-5" })
				}),
				locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
					className: "h-3 w-3 shrink-0 text-muted-foreground",
					"aria-label": "Always on"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": visible ? `Hide ${label}` : `Show ${label}`,
					onClick: onToggle,
					className: "grid size-12 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground",
					children: visible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-5 w-5" })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("select-none", !interactive && "pointer-events-none", !visible && "opacity-45 saturate-50"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FramedProvider, { children })
		})]
	});
}
function SectionFrame({ tabId, sectionId, children }) {
	const { layout, update } = useLayoutPrefs();
	const sections = orderedSections(layout, tabId);
	const index = sections.findIndex((s) => s.id === sectionId);
	const state = sections[index];
	const move = (fromId, steps, dir) => update((prev) => {
		let next = prev;
		for (let i = 0; i < steps; i++) next = moveSection(next, tabId, fromId, dir);
		return next;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrangeFrame, {
		id: sectionId,
		scope: `tab:${tabId}`,
		label: sectionLabel(sectionId),
		visible: state?.visible ?? true,
		locked: sectionId === LOCKED_SECTION_ID,
		canMoveUp: index > 0,
		canMoveDown: index >= 0 && index < sections.length - 1,
		onMove: (dir) => move(sectionId, 1, dir),
		onToggle: () => update((prev) => setSectionVisible(prev, tabId, sectionId, !(state?.visible ?? true))),
		onDropFrom: (fromId) => {
			const ids = sections.map((s) => s.id);
			const from = ids.indexOf(fromId);
			const to = ids.indexOf(sectionId);
			if (from < 0 || to < 0 || from === to) return;
			move(fromId, Math.abs(to - from), to > from ? 1 : -1);
		},
		children
	});
}
function PartFrame({ ownerId, isSurface, partId, children }) {
	const { layout, update } = useLayoutPrefs();
	const parts = isSurface ? orderedSurfaceParts(layout, ownerId) : orderedParts(layout, ownerId);
	const index = parts.findIndex((p) => p.id === partId);
	const state = parts[index];
	const def = partDef(partId);
	const move = (fromId, steps, dir) => update((prev) => {
		let next = prev;
		for (let i = 0; i < steps; i++) next = isSurface ? moveSurfacePart(next, ownerId, fromId, dir) : movePart(next, ownerId, fromId, dir);
		return next;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrangeFrame, {
		tight: true,
		id: partId,
		scope: `${isSurface ? "surface" : "section"}:${ownerId}`,
		label: def?.label ?? partLabel(partId),
		visible: state?.visible ?? true,
		locked: def?.locked === true,
		canMoveUp: index > 0,
		canMoveDown: index >= 0 && index < parts.length - 1,
		onMove: (dir) => move(partId, 1, dir),
		onToggle: () => update((prev) => isSurface ? setSurfacePartVisible(prev, ownerId, partId, !(state?.visible ?? true)) : setPartVisible(prev, ownerId, partId, !(state?.visible ?? true))),
		onDropFrom: (fromId) => {
			const ids = parts.map((p) => p.id);
			const from = ids.indexOf(fromId);
			const to = ids.indexOf(partId);
			if (from < 0 || to < 0 || from === to) return;
			move(fromId, Math.abs(to - from), to > from ? 1 : -1);
		},
		children
	});
}
/**
* Marks one toggle-able / reorderable block inside a tab.
*
* On its own it just checks visibility; inside `<LayoutSections>` the parent
* also uses its `id` to place it in the user's chosen order. In arrange mode
* the block keeps rendering (even when switched off) wrapped in its frame.
*/
function LayoutSection({ id, tabId, children }) {
	const derivedTab = tabId ?? id.split(".")[0] ?? "";
	const { visible } = useTabSectionOrder(derivedTab);
	const arrange = useArrangeMode();
	const framed = useAlreadyFramed();
	if (arrange.on) {
		if (framed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionFrame, {
			tabId: derivedTab,
			sectionId: id,
			children
		});
	}
	if (!visible.has(id)) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
/**
* Renders its `<LayoutSection>` children filtered by visibility and sorted by
* the user's saved order for this tab. Children without a known id keep their
* original position at the top.
*/
function LayoutSections({ tabId, className, children }) {
	const { order, visible } = useTabSectionOrder(tabId);
	const arrange = useArrangeMode();
	const rank = new Map(order.map((id, i) => [id, i]));
	const items = import_react.Children.toArray(children).filter(import_react.isValidElement).map((el, i) => {
		return {
			el,
			i,
			id: el.props.id
		};
	}).filter((x) => x.id && !arrange.on ? visible.has(x.id) : true).sort((a, b) => {
		const ra = a.id ? rank.get(a.id) ?? 9999 : -1;
		const rb = b.id ? rank.get(b.id) ?? 9999 : -1;
		return ra === rb ? a.i - b.i : ra - rb;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className,
		children: items.map((x) => arrange.on && x.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionFrame, {
			tabId,
			sectionId: x.id,
			children: x.el
		}, x.id) : x.el)
	});
}
function useOrderFor(sectionId, surfaceId) {
	const section = usePartOrder(sectionId ?? "");
	const surface = useSurfacePartOrder(surfaceId ?? "");
	return surfaceId ? surface : section;
}
function arrange(children, ctx, keepHidden) {
	return import_react.Children.toArray(children).filter(import_react.isValidElement).map((el, i) => ({
		el,
		i,
		id: el.props.id
	})).filter((x) => x.id && ctx.known && !keepHidden ? ctx.visible.has(x.id) : true).sort((a, b) => {
		const rank = (id) => id ? ctx.order.indexOf(id) === -1 ? 9999 : ctx.order.indexOf(id) : -1;
		const ra = rank(a.id);
		const rb = rank(b.id);
		return ra === rb ? a.i - b.i : ra - rb;
	});
}
/**
* Renders its `<LayoutPart>` children filtered and sorted by the owner's saved
* part arrangement. Pass `sectionId` for a card, `surfaceId` for a pop-up.
*/
function LayoutParts({ sectionId, surfaceId, className, children }) {
	const ctx = useOrderFor(sectionId, surfaceId);
	const mode = useArrangeMode();
	const owner = surfaceId ?? sectionId ?? "";
	const items = arrange(children, ctx, mode.on);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className,
		children: items.map((x) => mode.on && x.id && ctx.known ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartFrame, {
			ownerId: owner,
			isSurface: Boolean(surfaceId),
			partId: x.id,
			children: x.el
		}, x.id) : x.el)
	});
}
/** One row/field/button inside a card or pop-up. Hidden when switched off. */
function LayoutPart({ id, sectionId, surfaceId, className, children }) {
	const derived = id.split(".").slice(0, 2).join(".");
	const isSurface = id.startsWith("surface.");
	const ownerSection = isSurface ? void 0 : sectionId ?? derived;
	const ownerSurface = surfaceId ?? (isSurface ? derived : void 0);
	const ctx = useOrderFor(ownerSection, ownerSurface);
	const mode = useArrangeMode();
	const framed = useAlreadyFramed();
	const body = className ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className,
		children
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
	if (mode.on) {
		if (framed || !ctx.known) return body;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartFrame, {
			ownerId: ownerSurface ?? ownerSection ?? "",
			isSurface: Boolean(ownerSurface),
			partId: id,
			children: body
		});
	}
	if (ctx.known && !ctx.visible.has(id)) return null;
	return body;
}
//#endregion
export { LayoutSections as i, LayoutParts as n, LayoutSection as r, LayoutPart as t };
