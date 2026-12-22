import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { s as Check } from "../_libs/lucide-react16.mjs";
import { t as Search } from "../_libs/lucide-react49.mjs";
import { t as UserPlus } from "../_libs/lucide-react59.mjs";
import { d as cn } from "./receipt-storage-Cfwc252O.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { Ci as useSaveCustomer, ni as useCustomers } from "./biz-PA5RPPvM.mjs";
import { n as Button } from "./arrange-mode-ga5NNdxy.mjs";
import { t as Input } from "./input-DyzPKzE4.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CustomerFields-3xNP2CC6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var digits$1 = (v) => (v ?? "").replace(/\D/g, "");
/** Finds the saved name for a phone number (10-digit match). */
function nameForPhone(customers, phone) {
	const p = digits$1(phone);
	if (p.length < 10) return "";
	return customers.find((c) => digits$1(c.phone).endsWith(p.slice(-10)))?.name?.trim() ?? "";
}
/** Finds the saved phone number for a customer name (case-insensitive exact match). */
function phoneForName(customers, name) {
	const n = name.trim().toLowerCase();
	if (n.length < 2) return "";
	const hit = customers.find((c) => (c.name ?? "").trim().toLowerCase() === n && digits$1(c.phone));
	return hit ? digits$1(hit.phone).slice(-10) : "";
}
var digits = (v) => v.replace(/\D/g, "").slice(0, 10);
function matches(c, q) {
	const term = q.trim().toLowerCase();
	if (!term) return true;
	return (c.name ?? "").toLowerCase().includes(term) || (c.phone ?? "").toLowerCase().includes(term.replace(/\D/g, "") || term);
}
/**
* Shared customer block: name + phone are single merged combobox inputs — type to
* search the saved customer directory inline, pick a suggestion to fill both fields.
*/
function CustomerFields({ name, phone, onChange, nameLabel = "Customer", phoneLabel = "Phone", className, inputClassName, allowQuickAdd = true }) {
	const { data: customers = [] } = useCustomers();
	const saveCustomer = useSaveCustomer();
	const [open, setOpen] = (0, import_react.useState)(null);
	const [active, setActive] = (0, import_react.useState)(0);
	const wrapRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const onDocDown = (e) => {
			if (!wrapRef.current?.contains(e.target)) setOpen(null);
		};
		document.addEventListener("mousedown", onDocDown);
		return () => document.removeEventListener("mousedown", onDocDown);
	}, []);
	const withPhone = (0, import_react.useMemo)(() => customers.filter((c) => (c.phone ?? "").trim()), [customers]);
	const suggestions = (0, import_react.useMemo)(() => {
		const pool = open === "phone" ? withPhone : customers;
		const q = open === "phone" ? phone : name;
		return pool.filter((c) => matches(c, q)).slice(0, 8);
	}, [
		open,
		customers,
		withPhone,
		name,
		phone
	]);
	const pick = (c) => {
		onChange({
			name: (c.name ?? "").trim(),
			phone: digits(c.phone ?? "")
		});
		setOpen(null);
		setActive(0);
	};
	const quickAdd = () => {
		if (!name.trim()) {
			toast.error("Enter a name first");
			return;
		}
		saveCustomer.mutate({
			name: name.trim(),
			phone: phone || null
		}, { onSuccess: () => toast.success("Customer saved") });
	};
	const keyNav = (e) => {
		if (!open || !suggestions.length) return;
		if (e.key === "ArrowDown") {
			e.preventDefault();
			setActive((i) => (i + 1) % suggestions.length);
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			setActive((i) => (i - 1 + suggestions.length) % suggestions.length);
		} else if (e.key === "Enter") {
			e.preventDefault();
			const hit = suggestions[active];
			if (hit) pick(hit);
		} else if (e.key === "Escape") setOpen(null);
	};
	const dropdown = (field) => open === field ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute left-0 right-0 top-full z-50 mt-1 overflow-hidden rounded-xl border bg-popover shadow-lg animate-in fade-in-0 zoom-in-95",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 border-b px-3 py-2 text-xs text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-3.5" }), field === "phone" ? "Saved phone numbers" : "Saved customers"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-h-56 overflow-y-auto py-1",
			children: [suggestions.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-3 text-xs text-muted-foreground",
				children: field === "phone" && phone.length >= 10 ? "No saved customer with this number." : "No match — keep typing to add new."
			}), suggestions.map((c, i) => {
				const selected = (c.name ?? "").trim().toLowerCase() === name.trim().toLowerCase();
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onMouseEnter: () => setActive(i),
					onMouseDown: (e) => e.preventDefault(),
					onClick: () => pick(c),
					className: cn("flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm transition-colors", i === active ? "bg-accent text-accent-foreground" : "hover:bg-accent/60"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate font-medium",
						children: c.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground",
						children: [c.phone ?? "—", selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5 text-primary" })]
					})]
				}, c.id);
			})]
		})]
	}) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: wrapRef,
		className: cn("grid gap-3 md:grid-cols-2", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				className: "text-xs text-muted-foreground",
				children: nameLabel
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					className: inputClassName,
					value: name,
					placeholder: "Search or type name",
					autoComplete: "off",
					role: "combobox",
					"aria-expanded": open === "name",
					onFocus: () => {
						setOpen("name");
						setActive(0);
					},
					onKeyDown: keyNav,
					onChange: (e) => {
						const value = e.target.value;
						setOpen("name");
						setActive(0);
						onChange({
							name: value,
							phone: (!phone ? phoneForName(customers, value) : "") || phone
						});
					}
				}), dropdown("name")]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				className: "text-xs text-muted-foreground",
				children: phoneLabel
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						className: inputClassName,
						inputMode: "numeric",
						value: phone,
						placeholder: "Search or type 10-digit",
						autoComplete: "off",
						role: "combobox",
						"aria-expanded": open === "phone",
						onFocus: () => {
							setOpen("phone");
							setActive(0);
						},
						onKeyDown: keyNav,
						onChange: (e) => {
							const value = digits(e.target.value);
							setOpen(value.length >= 10 ? null : "phone");
							setActive(0);
							onChange({
								name: (!name ? nameForPhone(customers, value) : "") || name,
								phone: value
							});
						}
					}), dropdown("phone")]
				}), allowQuickAdd && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "outline",
					size: "icon",
					className: "shrink-0",
					"aria-label": "Save this customer",
					title: "Save this customer",
					onClick: quickAdd,
					disabled: saveCustomer.isPending,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "h-4 w-4" })
				})]
			})]
		})]
	});
}
//#endregion
export { CustomerFields as t };
