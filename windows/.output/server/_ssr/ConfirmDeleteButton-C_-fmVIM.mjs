import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as Trash2 } from "../_libs/lucide-react55.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { n as Button } from "./arrange-mode-DuiNpMo2.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-CoIYVYhN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ConfirmDeleteButton-C_-fmVIM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Trash-icon button that confirms before deleting. Several destructive actions
* across the app (bills, expenses, snack sales, turf bookings) used to fire a
* single-tap delete straight to the mutation with no way back, inconsistent
* with the AlertDialog-gated deletes elsewhere (customers, backups, archive).
* This centralizes that confirmation so every delete goes through the same gate.
*
* `icon`/`confirmLabel` are optional so every existing call site (a plain
* delete) keeps its exact prior look with no changes — they only exist so a
* different destructive-but-not-delete action (e.g. voiding a bill, see
* `useVoidBill` in data.ts) can reuse the same confirm-dialog gate instead of
* a second bespoke component.
*/
function ConfirmDeleteButton({ title, description, onConfirm, ariaLabel, size = "icon", className, iconClassName = "h-4 w-4", disabled, icon: Icon = Trash2, confirmLabel = "Delete" }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		variant: "ghost",
		size,
		className,
		"aria-label": ariaLabel,
		disabled,
		onClick: () => setOpen(true),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: iconClassName })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: description })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
			onClick: (e) => {
				e.preventDefault();
				setOpen(false);
				onConfirm();
			},
			children: confirmLabel
		})] })] })
	})] });
}
//#endregion
export { ConfirmDeleteButton as t };
