import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { d as cn } from "./receipt-storage-Cfwc252O.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { p as Slot } from "../_libs/@radix-ui/react-accordion~BillsTab-ej99WNMk~CustomersTab-D9DeeGOv~ExpensesTab-QGiGazY~n7x2bpy6+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/arrange-mode-DuiNpMo2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = cva("inline-flex min-w-0 touch-manipulation items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium cursor-pointer transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow-[0_6px_18px_-8px_var(--primary)] hover:bg-primary/90 hover:shadow-[0_10px_24px_-10px_var(--primary)]",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "frost-soft border border-border/70 shadow-sm hover:bg-accent/60 hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent/70 hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "relative h-9 px-4 py-2 after:absolute after:inset-x-0 after:-inset-y-1.5",
			/** Visually 32px, but an invisible ::after grows the tappable area to
			* 48px tall (Material's minimum touch target) without changing the
			* layout. Only vertical, so neighbours in a row don't overlap. */
			sm: "relative h-8 rounded-lg px-3 text-xs after:absolute after:inset-x-0 after:-inset-y-2",
			lg: "h-10 rounded-xl px-8",
			/** 36px visually; ::after extends the hit area to 48x48. */
			icon: "relative h-9 w-9 after:absolute after:-inset-1.5",
			/** Android's own Material guidance (and the plan) call for a 48dp
			* minimum touch target — size-11 (44px) was under that bar. */
			touch: "size-12 rounded-xl"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var Ctx = (0, import_react.createContext)({
	on: false,
	setOn: () => {},
	interactive: false,
	setInteractive: () => {},
	drag: null,
	over: null,
	startDrag: () => {},
	hover: () => {},
	endDrag: () => {}
});
function useArrangeMode() {
	return (0, import_react.useContext)(Ctx);
}
/**
* True when a parent wrapper already drew the frame for this block, so nested
* helpers (a standalone `<LayoutPart>` inside `<LayoutParts>`) don't double up.
*/
var FramedCtx = (0, import_react.createContext)(false);
function useAlreadyFramed() {
	return (0, import_react.useContext)(FramedCtx);
}
/**
* "Arrange mode" — the app itself becomes the layout editor.
*
* When it is on, every arrangeable card and row keeps rendering its real
* content but gains a frame with its name, drag handle, arrows and on/off
* switch. Hidden blocks stay on screen (faded) so they can be switched back on
* where they actually live. This replaced the old grey-box mock-up dialog.
*
* The contexts and hooks (`useArrangeMode`, `useAlreadyFramed`) live in
* `arrange-mode-context.ts` — this file holds only the provider components.
*/
function ArrangeModeProvider({ children }) {
	const [on, setOn] = (0, import_react.useState)(false);
	const [interactive, setInteractive] = (0, import_react.useState)(false);
	const [drag, setDrag] = (0, import_react.useState)(null);
	const [over, setOver] = (0, import_react.useState)(null);
	const startDrag = (0, import_react.useCallback)((scope, id) => setDrag({
		scope,
		id
	}), []);
	const hover = (0, import_react.useCallback)((scope, id) => setOver((current) => current?.scope === scope && current.id === id ? current : {
		scope,
		id
	}), []);
	const endDrag = (0, import_react.useCallback)(() => {
		setDrag(null);
		setOver(null);
	}, []);
	const value = (0, import_react.useMemo)(() => ({
		on,
		setOn,
		interactive,
		setInteractive,
		drag,
		over,
		startDrag,
		hover,
		endDrag
	}), [
		on,
		interactive,
		drag,
		over,
		startDrag,
		hover,
		endDrag
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value,
		children
	});
}
function FramedProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FramedCtx.Provider, {
		value: true,
		children
	});
}
//#endregion
export { useAlreadyFramed as a, buttonVariants as i, Button as n, useArrangeMode as o, FramedProvider as r, ArrangeModeProvider as t };
