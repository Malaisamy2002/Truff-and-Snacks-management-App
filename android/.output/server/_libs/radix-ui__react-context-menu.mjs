import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "./react.mjs";
import { t as require_jsx_runtime } from "./react2.mjs";
import { a as Primitive, d as createContextScope, f as composeEventHandlers, s as useControllableState } from "./@radix-ui/react-accordion~BillsTab-DM-vnrK0~CustomersTab-vdIPA3Yd~ExpensesTab-Cux4RBg~lzxgkg4c+[...].mjs";
import { a as MenuItem, c as MenuPortal, d as MenuSubContent, f as MenuSubTrigger, i as MenuContent, l as MenuRadioItem, n as MenuAnchor, o as MenuItemIndicator, p as createMenuScope, r as MenuCheckboxItem, s as MenuLabel, t as Menu, u as MenuSeparator } from "./radix-ui__react-menu.mjs";
//#region node_modules/@radix-ui/react-context-menu/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", {
	value,
	configurable: true
});
var CONTEXT_MENU_NAME = "ContextMenu";
var [createContextMenuContext, createContextMenuScope] = createContextScope(CONTEXT_MENU_NAME, [createMenuScope]);
var useMenuScope = createMenuScope();
var [ContextMenuProvider, useContextMenuContext] = createContextMenuContext(CONTEXT_MENU_NAME);
var ContextMenu = /* @__PURE__ */ __name((props) => {
	const { __scopeContextMenu, children, onOpenChange, open: openProp, dir, modal = true } = props;
	const hasInteractedRef = import_react.useRef(false);
	const [open, setOpen] = useControllableState({
		prop: openProp,
		defaultProp: false,
		onChange: onOpenChange,
		caller: CONTEXT_MENU_NAME
	});
	const menuScope = useMenuScope(__scopeContextMenu);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextMenuProvider, {
		scope: __scopeContextMenu,
		open,
		onOpenChange: setOpen,
		modal,
		hasInteractedRef,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
			...menuScope,
			dir,
			open,
			onOpenChange: setOpen,
			modal,
			children
		})
	});
}, "ContextMenu");
var TRIGGER_NAME = "ContextMenuTrigger";
var claimedLongPressEvents = /* @__PURE__ */ new WeakSet();
var ContextMenuTrigger = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function ContextMenuTrigger2(props, forwardedRef) {
	const { __scopeContextMenu, disabled = false, ...triggerProps } = props;
	const context = useContextMenuContext(TRIGGER_NAME, __scopeContextMenu);
	const menuScope = useMenuScope(__scopeContextMenu);
	const [point, setPoint] = import_react.useState({
		x: 0,
		y: 0
	});
	const virtualRef = import_react.useMemo(() => ({ current: { getBoundingClientRect: /* @__PURE__ */ __name(() => DOMRect.fromRect({
		width: 0,
		height: 0,
		...point
	}), "getBoundingClientRect") } }), [point]);
	const longPressTimerRef = import_react.useRef(0);
	const clearLongPress = import_react.useCallback(() => window.clearTimeout(longPressTimerRef.current), []);
	const handleOpen = /* @__PURE__ */ __name((event) => {
		context.hasInteractedRef.current = true;
		setPoint({
			x: event.clientX,
			y: event.clientY
		});
		context.onOpenChange(true);
	}, "handleOpen");
	import_react.useEffect(() => clearLongPress, [clearLongPress]);
	import_react.useEffect(() => void (disabled && clearLongPress()), [disabled, clearLongPress]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuAnchor, {
		...menuScope,
		virtualRef
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
		"data-state": context.open ? "open" : "closed",
		"data-disabled": disabled ? "" : void 0,
		...triggerProps,
		ref: forwardedRef,
		style: {
			WebkitTouchCallout: "none",
			...props.style
		},
		onContextMenu: disabled ? props.onContextMenu : composeEventHandlers(props.onContextMenu, (event) => {
			clearLongPress();
			handleOpen(event);
			event.preventDefault();
		}),
		onPointerDown: disabled ? props.onPointerDown : composeEventHandlers(props.onPointerDown, whenTouchOrPen((event) => {
			clearLongPress();
			if (context.open) context.onOpenChange(false);
			if (claimedLongPressEvents.has(event.nativeEvent)) return;
			claimedLongPressEvents.add(event.nativeEvent);
			longPressTimerRef.current = window.setTimeout(() => handleOpen(event), 700);
		})),
		onPointerMove: disabled ? props.onPointerMove : composeEventHandlers(props.onPointerMove, whenTouchOrPen(clearLongPress)),
		onPointerCancel: disabled ? props.onPointerCancel : composeEventHandlers(props.onPointerCancel, whenTouchOrPen(clearLongPress)),
		onPointerUp: disabled ? props.onPointerUp : composeEventHandlers(props.onPointerUp, whenTouchOrPen(clearLongPress))
	})] });
}, "ContextMenuTrigger"));
var ContextMenuPortal = /* @__PURE__ */ __name((props) => {
	const { __scopeContextMenu, ...portalProps } = props;
	const menuScope = useMenuScope(__scopeContextMenu);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuPortal, {
		...menuScope,
		...portalProps
	});
}, "ContextMenuPortal");
var CONTENT_NAME = "ContextMenuContent";
var ContextMenuContent = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function ContextMenuContent2(props, forwardedRef) {
	const { __scopeContextMenu, ...contentProps } = props;
	const context = useContextMenuContext(CONTENT_NAME, __scopeContextMenu);
	const menuScope = useMenuScope(__scopeContextMenu);
	const hasInteractedOutsideRef = import_react.useRef(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuContent, {
		...menuScope,
		side: "right",
		sideOffset: 2,
		align: "start",
		...contentProps,
		ref: forwardedRef,
		onCloseAutoFocus: (event) => {
			props.onCloseAutoFocus?.(event);
			if (!event.defaultPrevented && hasInteractedOutsideRef.current) event.preventDefault();
			hasInteractedOutsideRef.current = false;
		},
		onInteractOutside: (event) => {
			props.onInteractOutside?.(event);
			if (!event.defaultPrevented && !context.modal) hasInteractedOutsideRef.current = true;
		},
		style: {
			...props.style,
			"--radix-context-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
			"--radix-context-menu-content-available-width": "var(--radix-popper-available-width)",
			"--radix-context-menu-content-available-height": "var(--radix-popper-available-height)",
			"--radix-context-menu-trigger-width": "var(--radix-popper-anchor-width)",
			"--radix-context-menu-trigger-height": "var(--radix-popper-anchor-height)"
		}
	});
}, "ContextMenuContent"));
var ContextMenuLabel = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function ContextMenuLabel2(props, forwardedRef) {
	const { __scopeContextMenu, ...labelProps } = props;
	const menuScope = useMenuScope(__scopeContextMenu);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuLabel, {
		...menuScope,
		...labelProps,
		ref: forwardedRef
	});
}, "ContextMenuLabel"));
var ContextMenuItem = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function ContextMenuItem2(props, forwardedRef) {
	const { __scopeContextMenu, ...itemProps } = props;
	const menuScope = useMenuScope(__scopeContextMenu);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
		...menuScope,
		...itemProps,
		ref: forwardedRef
	});
}, "ContextMenuItem"));
var ContextMenuCheckboxItem = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function ContextMenuCheckboxItem2(props, forwardedRef) {
	const { __scopeContextMenu, ...checkboxItemProps } = props;
	const menuScope = useMenuScope(__scopeContextMenu);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuCheckboxItem, {
		...menuScope,
		...checkboxItemProps,
		ref: forwardedRef
	});
}, "ContextMenuCheckboxItem"));
var ContextMenuRadioItem = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function ContextMenuRadioItem2(props, forwardedRef) {
	const { __scopeContextMenu, ...radioItemProps } = props;
	const menuScope = useMenuScope(__scopeContextMenu);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuRadioItem, {
		...menuScope,
		...radioItemProps,
		ref: forwardedRef
	});
}, "ContextMenuRadioItem"));
var ContextMenuItemIndicator = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function ContextMenuItemIndicator2(props, forwardedRef) {
	const { __scopeContextMenu, ...itemIndicatorProps } = props;
	const menuScope = useMenuScope(__scopeContextMenu);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItemIndicator, {
		...menuScope,
		...itemIndicatorProps,
		ref: forwardedRef
	});
}, "ContextMenuItemIndicator"));
var ContextMenuSeparator = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function ContextMenuSeparator2(props, forwardedRef) {
	const { __scopeContextMenu, ...separatorProps } = props;
	const menuScope = useMenuScope(__scopeContextMenu);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuSeparator, {
		...menuScope,
		...separatorProps,
		ref: forwardedRef
	});
}, "ContextMenuSeparator"));
var ContextMenuSubTrigger = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function ContextMenuSubTrigger2(props, forwardedRef) {
	const { __scopeContextMenu, ...triggerItemProps } = props;
	const menuScope = useMenuScope(__scopeContextMenu);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuSubTrigger, {
		...menuScope,
		...triggerItemProps,
		ref: forwardedRef
	});
}, "ContextMenuSubTrigger"));
var ContextMenuSubContent = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function ContextMenuSubContent2(props, forwardedRef) {
	const { __scopeContextMenu, ...subContentProps } = props;
	const menuScope = useMenuScope(__scopeContextMenu);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuSubContent, {
		...menuScope,
		...subContentProps,
		ref: forwardedRef,
		style: {
			...props.style,
			"--radix-context-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
			"--radix-context-menu-content-available-width": "var(--radix-popper-available-width)",
			"--radix-context-menu-content-available-height": "var(--radix-popper-available-height)",
			"--radix-context-menu-trigger-width": "var(--radix-popper-anchor-width)",
			"--radix-context-menu-trigger-height": "var(--radix-popper-anchor-height)"
		}
	});
}, "ContextMenuSubContent"));
function whenTouchOrPen(handler) {
	return (event) => event.pointerType !== "mouse" ? handler(event) : void 0;
}
__name(whenTouchOrPen, "whenTouchOrPen");
//#endregion
export { ContextMenuItemIndicator as a, ContextMenuRadioItem as c, ContextMenuSubTrigger as d, ContextMenuTrigger as f, ContextMenuItem as i, ContextMenuSeparator as l, ContextMenuCheckboxItem as n, ContextMenuLabel as o, ContextMenuContent as r, ContextMenuPortal as s, ContextMenu as t, ContextMenuSubContent as u };
