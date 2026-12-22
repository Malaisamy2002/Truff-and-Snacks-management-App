import { o as __toESM } from "../_runtime.mjs";
import { c as describeSaveError, d as isDesktop, u as isAndroid, v as revealInFolder, x as saveToInvoicesFolder, y as saveExportFile } from "./desktop-dn9qHbF3.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { o as ChevronDown, s as Check } from "../_libs/lucide-react16.mjs";
import { t as ChevronRight } from "../_libs/lucide-react17.mjs";
import { n as Merge } from "../_libs/lucide-react20.mjs";
import { t as Circle } from "../_libs/lucide-react21.mjs";
import { n as Cookie, t as History } from "../_libs/lucide-react23.mjs";
import { n as FileBraces, t as FileSpreadsheet } from "../_libs/lucide-react28.mjs";
import { t as FileDown } from "../_libs/lucide-react29.mjs";
import { t as FileText } from "../_libs/lucide-react30.mjs";
import { n as Pencil, t as Plus } from "../_libs/lucide-react38.mjs";
import { t as Search } from "../_libs/lucide-react49.mjs";
import { t as Sparkles } from "../_libs/lucide-react53.mjs";
import { t as Trash2 } from "../_libs/lucide-react55.mjs";
import { t as Trophy } from "../_libs/lucide-react58.mjs";
import { t as Users } from "../_libs/lucide-react60.mjs";
import { _ as localDateStr, d as cn, f as db, m as errorMessage } from "./receipt-storage-Cfwc252O.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as toast } from "../_libs/sonner.mjs";
import { An as pendingLabel, Ci as useSaveCustomer, Ct as customerVisitCounts, Gi as useTurfBookings, Ii as useSnackSales, Lr as tabKey, St as customerTag, Vi as useTabSummaries, Xr as useBills, Yi as useUpdateCustomer, Zr as useCleanupDuplicateCustomers, gi as useMergeCustomers, ii as useDeleteCustomer, ni as useCustomers, un as money, yt as customerOutstandingByCustomer, zi as useTabEntries } from "./biz-PA5RPPvM.mjs";
import { n as exportToExcel, r as exportWorkbook } from "./xlsx-BlHpnSek.mjs";
import { n as Button } from "./arrange-mode-ga5NNdxy.mjs";
import { t as Input } from "./input-DyzPKzE4.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, d as DialogContent, f as DialogDescription, g as DialogTrigger, h as DialogTitle, i as AlertDialogContent, m as DialogHeader, n as AlertDialogAction, o as AlertDialogFooter, p as DialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog, u as Dialog } from "./alert-dialog-BJZccZIv.mjs";
import { t as Label } from "./label-BgjLCKo_.mjs";
import { i as LayoutSections, n as LayoutParts, r as LayoutSection, t as LayoutPart } from "./LayoutSection-D1ObV2E3.mjs";
import { t as Badge } from "./badge-UKYNBZM-.mjs";
import { t as Checkbox } from "./checkbox-D_yCynNz.mjs";
import { n as CardContent, t as Card } from "./card-vg7WUlyy.mjs";
import { a as SectionHeading, l as useSortState, o as SortMenu, s as compareBy } from "./SortMenu-Ca643OH4.mjs";
import { n as RadioGroupItem, t as RadioGroup } from "./radio-group-COn1MPfT.mjs";
import { a as DropdownMenuSeparator, i as DropdownMenuLabel, n as DropdownMenuContent, o as DropdownMenuTrigger, r as DropdownMenuItem, t as DropdownMenu } from "./dropdown-menu-BIiYwm3Q.mjs";
import { i as comparePhoneForSort, n as CustomerDetailDialog, r as CustomerTeamsDirectory, t as CustomerDetailContent } from "./CustomerDetailDialog-v4bgizNT.mjs";
import { t as ListDisclosure } from "./ListDisclosure-r53SEBRJ.mjs";
import { t as goToTab } from "./nav-oMoZb3p1.mjs";
import { t as useIsMobile } from "./use-mobile-D7hCUPdX.mjs";
import { n as downloadReportPdf } from "./report-pdf-M0m-fGJe.mjs";
import { a as ContextMenuItemIndicator, c as ContextMenuRadioItem$1, d as ContextMenuSubTrigger$1, f as ContextMenuTrigger$1, i as ContextMenuItem$1, l as ContextMenuSeparator$1, n as ContextMenuCheckboxItem$1, o as ContextMenuLabel$1, r as ContextMenuContent$1, s as ContextMenuPortal, t as ContextMenu$1, u as ContextMenuSubContent$1 } from "../_libs/radix-ui__react-context-menu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CustomersTab-vdIPA3Yd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ContextMenu = ContextMenu$1;
var ContextMenuTrigger = ContextMenuTrigger$1;
var ContextMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ContextMenuSubTrigger$1, {
	ref,
	className: cn("flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto h-4 w-4" })]
}));
ContextMenuSubTrigger.displayName = ContextMenuSubTrigger$1.displayName;
var ContextMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextMenuSubContent$1, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-context-menu-content-transform-origin)", className),
	...props
}));
ContextMenuSubContent.displayName = ContextMenuSubContent$1.displayName;
var ContextMenuContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextMenuPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextMenuContent$1, {
	ref,
	className: cn("z-50 max-h-(--radix-context-menu-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-context-menu-content-transform-origin)", className),
	...props
}) }));
ContextMenuContent.displayName = ContextMenuContent$1.displayName;
var ContextMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextMenuItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", inset && "pl-8", className),
	...props
}));
ContextMenuItem.displayName = ContextMenuItem$1.displayName;
var ContextMenuCheckboxItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ContextMenuCheckboxItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), children]
}));
ContextMenuCheckboxItem.displayName = ContextMenuCheckboxItem$1.displayName;
var ContextMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ContextMenuRadioItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-4 w-4 fill-current" }) })
	}), children]
}));
ContextMenuRadioItem.displayName = ContextMenuRadioItem$1.displayName;
var ContextMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextMenuLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold text-foreground", inset && "pl-8", className),
	...props
}));
ContextMenuLabel.displayName = ContextMenuLabel$1.displayName;
var ContextMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextMenuSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-border", className),
	...props
}));
ContextMenuSeparator.displayName = ContextMenuSeparator$1.displayName;
var ContextMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest text-muted-foreground", className),
		...props
	});
};
ContextMenuShortcut.displayName = "ContextMenuShortcut";
/**
* Manual merge for customers the automatic dedupe can't catch — e.g. the same
* person saved once as "Ravi" and once as "Ravi Kumar" with a different phone.
* Pick who to keep, tick who gets absorbed into them, and edit the final
* name/phone before confirming. All their bills, turf bookings and snack
* sales get re-pointed to the kept identity.
*/
function MergeCustomersDialog({ customers }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [keepId, setKeepId] = (0, import_react.useState)(null);
	const [absorbIds, setAbsorbIds] = (0, import_react.useState)([]);
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const merge = useMergeCustomers();
	const reset = () => {
		setKeepId(null);
		setAbsorbIds([]);
		setName("");
		setPhone("");
	};
	const selectKeep = (id) => {
		setKeepId(id);
		setAbsorbIds((ids) => ids.filter((x) => x !== id));
		const c = customers.find((c) => c.id === id);
		if (c) {
			setName(c.name);
			setPhone(c.phone ?? "");
		}
	};
	const toggleAbsorb = (id) => {
		if (id === keepId) return;
		setAbsorbIds((ids) => ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
	};
	const keep = (0, import_react.useMemo)(() => customers.find((c) => c.id === keepId) ?? null, [customers, keepId]);
	const absorb = (0, import_react.useMemo)(() => customers.filter((c) => absorbIds.includes(c.id)), [customers, absorbIds]);
	const canMerge = keep && absorb.length > 0 && name.trim().length > 0;
	const doMerge = () => {
		if (!keep || !canMerge) return;
		merge.mutate({
			keep,
			absorb,
			finalName: name,
			finalPhone: phone.trim() || null
		}, {
			onSuccess: () => {
				toast.success(`Merged ${absorb.length} customer${absorb.length > 1 ? "s" : ""} into ${name.trim()}`);
				setOpen(false);
				reset();
			},
			onError: (e) => toast.error(errorMessage(e))
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: (o) => {
			setOpen(o);
			if (!o) reset();
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				size: "sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Merge, { className: "mr-1 h-4 w-4" }), " Merge customers"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85dvh] overflow-y-auto sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Merge duplicate customers" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
				surfaceId: "surface.merge-customers",
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.merge-customers.explainer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Pick the record to keep, tick the duplicates to fold into it, then confirm the final name/phone. Their bills, bookings and snack orders move over automatically." })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.merge-customers.keep",
						children: customers.length < 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "py-6 text-center text-sm text-muted-foreground",
							children: "You need at least two saved customers to merge."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "1. Keep this customer"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
								value: keepId ?? "",
								onValueChange: selectKeep,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "max-h-40 space-y-1 overflow-y-auto rounded-lg border p-2",
									children: customers.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center gap-2 rounded-md p-1.5 text-sm hover:bg-muted",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, { value: c.id }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "min-w-0 flex-1 truncate",
												children: c.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-muted-foreground",
												children: c.phone || "—"
											})
										]
									}, c.id))
								})
							})]
						})
					}),
					customers.length >= 2 && keepId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.merge-customers.merge",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "2. Fold these into it"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "max-h-40 space-y-1 overflow-y-auto rounded-lg border p-2",
								children: customers.filter((c) => c.id !== keepId).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 rounded-md p-1.5 text-sm hover:bg-muted",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											checked: absorbIds.includes(c.id),
											onCheckedChange: () => toggleAbsorb(c.id)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "min-w-0 flex-1 truncate",
											children: c.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted-foreground",
											children: c.phone || "—"
										})
									]
								}, c.id))
							})]
						})
					}),
					customers.length >= 2 && keepId && absorb.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.merge-customers.final",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2 rounded-lg border border-dashed p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "3. Final name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: name,
									onChange: (e) => setName(e.target.value)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "Final phone"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									inputMode: "numeric",
									value: phone,
									onChange: (e) => setPhone(e.target.value.replace(/\D/g, "")),
									placeholder: "10 digits"
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "surface.merge-customers.actions",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => setOpen(false),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							disabled: !canMerge || merge.isPending,
							onClick: doMerge,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Merge, { className: "mr-1 h-4 w-4" }), " Merge"]
						})] })
					})
				]
			})]
		})]
	});
}
function customerTeamsToExportRows(teams) {
	return teams.map((t) => ({
		ID: t.id,
		"Customer ID": t.customer_id,
		Name: t.name,
		Notes: t.notes ?? ""
	}));
}
function customerPlayersToExportRows(players) {
	return players.map((p) => ({
		ID: p.id,
		"Team ID": p.team_id,
		Name: p.name,
		Phone: p.phone ?? "",
		Notes: p.notes ?? ""
	}));
}
var dateStamp$1 = () => localDateStr();
function csvCell$1(value) {
	let text = String(value ?? "");
	if (/^[=+\-@]/.test(text)) text = "'" + text;
	return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, "\"\"")}"` : text;
}
function customersToCsv(rows) {
	const columns = [
		"ID",
		"Name",
		"Phone",
		"Visits",
		"Due",
		"On tab"
	];
	return [columns.map(csvCell$1).join(","), ...rows.map((row) => columns.map((column) => csvCell$1(row[column])).join(","))].join("\r\n");
}
/** A full customer CSV is a portable multi-section export: the customer rows
* are followed by explicit Teams and Players sections. CSV has no worksheets,
* so blank lines + section headers preserve the same information that the XLSX
* export stores on separate sheets. */
function customersWithTeamsToCsv(customers, teams, players) {
	const teamColumns = [
		"ID",
		"Customer ID",
		"Name",
		"Notes"
	];
	const playerColumns = [
		"ID",
		"Team ID",
		"Name",
		"Phone",
		"Notes"
	];
	return [
		customersToCsv(customers),
		"",
		"Teams",
		teamColumns.map(csvCell$1).join(","),
		...teams.map((row) => teamColumns.map((column) => csvCell$1(row[column])).join(",")),
		"",
		"Players",
		playerColumns.map(csvCell$1).join(","),
		...players.map((row) => playerColumns.map((column) => csvCell$1(row[column])).join(","))
	].join("\r\n");
}
function customerNameContactsToCsv(rows) {
	const columns = ["Name", "Contact No"];
	return [columns.map(csvCell$1).join(","), ...rows.map((row) => columns.map((column) => csvCell$1(row[column])).join(","))].join("\r\n");
}
async function saveBytes(bytes, filename, mimeType) {
	return saveExportBytes(bytes, filename, mimeType);
}
/** Shared save helper (desktop folder / Android Downloads / browser download).
* `label` and `section` default to the customer export wording so existing
* callers are unchanged; the Teams export reuses it with its own label. */
async function saveExportBytes(bytes, filename, mimeType, label = "Customer export", section = "Customers") {
	if (isAndroid()) {
		const result = await saveExportFile(bytes, filename, mimeType);
		if (!result.saved) {
			toast.error(`Couldn't save ${label.toLowerCase()}`, { description: result.error ?? filename });
			return false;
		}
		toast.success(`${label} saved to Downloads`, { description: filename });
		return true;
	}
	if (isDesktop()) try {
		const path = await saveToInvoicesFolder(bytes, filename, section);
		await revealInFolder(path);
		toast.success(`${label} saved`, { description: filename });
		return true;
	} catch (error) {
		toast.error(`Couldn't save ${label.toLowerCase()}`, { description: describeSaveError(error) });
		return false;
	}
	const blob = new Blob([bytes], { type: mimeType });
	const url = URL.createObjectURL(blob);
	const anchor = document.createElement("a");
	anchor.href = url;
	anchor.download = filename;
	document.body.appendChild(anchor);
	anchor.click();
	anchor.remove();
	URL.revokeObjectURL(url);
	toast.success(`${label} downloaded`, { description: filename });
	return true;
}
async function exportCustomers(rows, format, scope = "all", profile = "full") {
	if (rows.length === 0) {
		toast.info("No customers to export");
		return false;
	}
	const suffix = scope === "selected" ? "selected" : "all";
	const baseName = profile === "name-contact" ? `customer-name-contact-${suffix}-${dateStamp$1()}` : `customers-${suffix}-${dateStamp$1()}`;
	if (profile === "name-contact") {
		const contactRows = rows.map((row) => ({
			Name: row.Name,
			"Contact No": row.Phone
		}));
		if (format === "xlsx") return exportToExcel(contactRows, baseName, "Name & Contact");
		if (format === "pdf") return downloadReportPdf({
			title: "Customer Name & Contact List",
			subtitle: `${contactRows.length} contact${contactRows.length === 1 ? "" : "s"} · Exported ${(/* @__PURE__ */ new Date()).toLocaleDateString("en-IN")}`,
			fileName: baseName,
			tables: [{
				title: "Name & Contact",
				columns: ["Name", "Contact No"],
				align: ["left", "left"],
				rows: contactRows.map((row) => ({ cells: [row.Name || "—", row["Contact No"] || "—"] }))
			}]
		});
		if (format === "json") return saveBytes(new TextEncoder().encode(JSON.stringify(contactRows, null, 2)), `${baseName}.json`, "application/json;charset=utf-8");
		const csv = `\uFEFF${customerNameContactsToCsv(contactRows)}`;
		return saveBytes(new TextEncoder().encode(csv), `${baseName}.csv`, "text/csv;charset=utf-8");
	}
	if (format === "xlsx") {
		const scopedCustomerIds = new Set(rows.map((customer) => customer.ID));
		const teams = (await db.teams.toArray()).filter((team) => !team.deleted_at && (scope === "all" || scopedCustomerIds.has(team.customer_id)));
		const teamIds = new Set(teams.map((team) => team.id));
		const players = (await db.team_players.toArray()).filter((player) => teamIds.has(player.team_id));
		return exportWorkbook([
			{
				name: "Customers",
				rows
			},
			{
				name: "Teams",
				rows: customerTeamsToExportRows(teams)
			},
			{
				name: "Players",
				rows: customerPlayersToExportRows(players)
			}
		], baseName);
	}
	if (format === "pdf") return downloadReportPdf({
		title: "Customer Directory",
		subtitle: `${rows.length} customer${rows.length === 1 ? "" : "s"} · Exported ${(/* @__PURE__ */ new Date()).toLocaleDateString("en-IN")}`,
		fileName: baseName,
		tables: [{
			title: "Customers",
			columns: [
				"Name",
				"Phone",
				"Visits",
				"Due",
				"On tab"
			],
			align: [
				"left",
				"left",
				"right",
				"right",
				"right"
			],
			rows: rows.map((row) => ({ cells: [
				row.Name || "—",
				row.Phone || "—",
				String(row.Visits),
				`Rs ${row.Due.toLocaleString("en-IN")}`,
				`Rs ${row["On tab"].toLocaleString("en-IN")}`
			] }))
		}]
	});
	if (format === "json") {
		const json = JSON.stringify(rows, null, 2);
		return saveBytes(new TextEncoder().encode(json), `${baseName}.json`, "application/json;charset=utf-8");
	}
	const teams = (await db.teams.toArray()).filter((team) => !team.deleted_at && (scope === "all" || rows.some((customer) => customer.ID === team.customer_id)));
	const teamIds = new Set(teams.map((team) => team.id));
	const players = (await db.team_players.toArray()).filter((player) => teamIds.has(player.team_id));
	const csv = `\uFEFF${customersWithTeamsToCsv(rows, customerTeamsToExportRows(teams), customerPlayersToExportRows(players))}`;
	return saveBytes(new TextEncoder().encode(csv), `${baseName}.csv`, "text/csv;charset=utf-8");
}
var TEAM_COLUMNS = [
	"Customer ID",
	"Customer",
	"Customer phone",
	"Team ID",
	"Team",
	"Team notes",
	"Player ID",
	"Player",
	"Player phone",
	"Player notes"
];
var NAME_CONTACT_COLUMNS = [
	"Team",
	"Player",
	"Contact No"
];
var dateStamp = () => localDateStr();
/** Same CSV rules as the customer export: quote when needed, and neutralise
* spreadsheet formula injection while keeping phone numbers as text. */
function csvCell(value) {
	let text = String(value ?? "");
	if (/^[=+\-@]/.test(text)) text = "'" + text;
	return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, "\"\"")}"` : text;
}
/**
* Joins customers, teams and players into flat export rows. Pure — all the
* filtering (soft-deleted teams, customer scope) happens here so it can be
* unit-tested without a database.
*
* `customerIds` limits the export to those customers' teams ("selected"
* scope); `undefined` means every team.
*/
function buildTeamExportRows(customers, teams, players, customerIds) {
	const customerById = new Map(customers.map((c) => [c.id, c]));
	const playersByTeam = /* @__PURE__ */ new Map();
	for (const p of players) {
		const list = playersByTeam.get(p.team_id);
		if (list) list.push(p);
		else playersByTeam.set(p.team_id, [p]);
	}
	const live = teams.filter((t) => !t.deleted_at && (!customerIds || customerIds.has(t.customer_id))).sort((a, b) => {
		const ca = customerById.get(a.customer_id)?.name ?? "";
		const cb = customerById.get(b.customer_id)?.name ?? "";
		return ca.localeCompare(cb, "en", { sensitivity: "base" }) || a.name.localeCompare(b.name, "en", { sensitivity: "base" });
	});
	const out = [];
	for (const team of live) {
		const customer = customerById.get(team.customer_id);
		const base = {
			"Customer ID": team.customer_id,
			Customer: customer?.name ?? "",
			"Customer phone": customer?.phone ?? "",
			"Team ID": team.id,
			Team: team.name,
			"Team notes": team.notes ?? ""
		};
		const teamPlayers = (playersByTeam.get(team.id) ?? []).sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
		if (teamPlayers.length === 0) {
			out.push({
				...base,
				"Player ID": "",
				Player: "",
				"Player phone": "",
				"Player notes": ""
			});
			continue;
		}
		for (const p of teamPlayers) out.push({
			...base,
			"Player ID": p.id,
			Player: p.name,
			"Player phone": p.phone ?? "",
			"Player notes": p.notes ?? ""
		});
	}
	return out;
}
/** Name + contact only: one row per player that has a name. Teams without
* players are skipped (there is no contact to list). */
function teamNameContactRows(rows) {
	return rows.filter((r) => r["Player ID"] !== "").map((r) => ({
		Team: r.Team,
		Player: r.Player,
		"Contact No": r["Player phone"]
	}));
}
function teamsToCsv(rows) {
	return [TEAM_COLUMNS.map(csvCell).join(","), ...rows.map((row) => TEAM_COLUMNS.map((column) => csvCell(row[column])).join(","))].join("\r\n");
}
function teamNameContactsToCsv(rows) {
	return [NAME_CONTACT_COLUMNS.map(csvCell).join(","), ...rows.map((row) => NAME_CONTACT_COLUMNS.map((column) => csvCell(row[column])).join(","))].join("\r\n");
}
/** Loads the rows from the local database. Soft-deleted teams are excluded. */
async function loadTeamExportRows(customerIds) {
	const [customers, teams, players] = await Promise.all([
		db.customers.toArray(),
		db.teams.toArray(),
		db.team_players.toArray()
	]);
	return buildTeamExportRows(customers, teams, players, customerIds);
}
async function exportTeams(format, scope = "all", profile = "full", selectedCustomerIds) {
	const rows = await loadTeamExportRows(scope === "selected" ? new Set(selectedCustomerIds ?? []) : void 0);
	if (rows.length === 0) {
		toast.info("No teams to export");
		return false;
	}
	const suffix = scope === "selected" ? "selected" : "all";
	const baseName = profile === "name-contact" ? `team-name-contact-${suffix}-${dateStamp()}` : `teams-${suffix}-${dateStamp()}`;
	const label = "Teams export";
	const save = (bytes, name, mime) => saveExportBytes(bytes, name, mime, label, "Teams");
	const subtitleDate = (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN");
	if (profile === "name-contact") {
		const contacts = teamNameContactRows(rows);
		if (contacts.length === 0) {
			toast.info("No players to export", { description: "These teams have no players yet." });
			return false;
		}
		if (format === "xlsx") return exportToExcel(contacts, baseName, "Team Name & Contact");
		if (format === "pdf") return downloadReportPdf({
			title: "Team Players — Name & Contact",
			subtitle: `${contacts.length} player${contacts.length === 1 ? "" : "s"} · Exported ${subtitleDate}`,
			fileName: baseName,
			tables: [{
				title: "Name & Contact",
				columns: [
					"Team",
					"Player",
					"Contact No"
				],
				align: [
					"left",
					"left",
					"left"
				],
				rows: contacts.map((r) => ({ cells: [
					r.Team || "—",
					r.Player || "—",
					r["Contact No"] || "—"
				] }))
			}]
		}, void 0, "Teams");
		if (format === "json") return save(new TextEncoder().encode(JSON.stringify(contacts, null, 2)), `${baseName}.json`, "application/json;charset=utf-8");
		return save(new TextEncoder().encode(`\uFEFF${teamNameContactsToCsv(contacts)}`), `${baseName}.csv`, "text/csv;charset=utf-8");
	}
	if (format === "xlsx") return exportToExcel(rows, baseName, "Teams");
	if (format === "pdf") {
		const teamCount = new Set(rows.map((r) => r["Team ID"])).size;
		return downloadReportPdf({
			title: "Teams & Players",
			subtitle: `${teamCount} team${teamCount === 1 ? "" : "s"} · Exported ${subtitleDate}`,
			fileName: baseName,
			tables: [{
				title: "Teams",
				columns: [
					"Customer",
					"Team",
					"Player",
					"Phone"
				],
				align: [
					"left",
					"left",
					"left",
					"left"
				],
				rows: rows.map((r) => ({ cells: [
					r.Customer || "—",
					r.Team || "—",
					r.Player || "—",
					r["Player phone"] || "—"
				] }))
			}]
		}, void 0, "Teams");
	}
	if (format === "json") return save(new TextEncoder().encode(JSON.stringify(rows, null, 2)), `${baseName}.json`, "application/json;charset=utf-8");
	return save(new TextEncoder().encode(`\uFEFF${teamsToCsv(rows)}`), `${baseName}.csv`, "text/csv;charset=utf-8");
}
var normalizePhoneDigits = (value) => value.replace(/\p{Nd}/gu, (d) => {
	const cp = d.codePointAt(0);
	const base = [
		1632,
		1776,
		2406,
		3046,
		3174,
		3302,
		3430
	].find((start) => cp >= start && cp <= start + 9);
	return base === void 0 ? d : String(cp - base);
}).replace(/\D/g, "");
var CUSTOMER_PAGE_SIZE = 50;
var CUSTOMER_SORT_OPTIONS = [
	{
		value: "recent",
		label: "Recently added",
		defaultDir: "desc"
	},
	{
		value: "name",
		label: "Name (A–Z)",
		defaultDir: "asc"
	},
	{
		value: "number",
		label: "Number (0–9)",
		defaultDir: "asc"
	},
	{
		value: "due",
		label: "Outstanding balance",
		defaultDir: "desc"
	}
];
/**
* One row of the directory. Memoized (and fed only primitives + stable
* callbacks) so typing in the search box, ticking a checkbox or paging doesn't
* re-render — and re-create the Radix context menu for — every row on the
* page, only the ones whose own data changed.
*/
var CustomerRow = (0, import_react.memo)(function CustomerRow({ customer: c, visits, due, tabDue, isActive, isChecked, isMobile, onToggleSelect, onOpen, onEdit, onDelete }) {
	const tag = customerTag(visits);
	const card = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("frost-soft lift flex items-center justify-between gap-3 rounded-xl border p-3", isActive ? "border-primary/50 ring-1 ring-primary/30" : void 0),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
				"aria-label": "Select customer",
				checked: isChecked,
				onCheckedChange: () => onToggleSelect(c.id)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "min-w-0 flex-1 text-left",
				onClick: () => onOpen({
					name: c.name,
					phone: c.phone ?? null
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-x-2 gap-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-full truncate text-sm font-medium underline decoration-dotted underline-offset-2",
							children: c.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: tag === "VIP" ? "default" : tag === "Regular" ? "secondary" : "outline",
							className: "shrink-0 text-[11px]",
							children: tag
						}),
						tabDue > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "destructive",
							className: "shrink-0 text-[11px]",
							children: pendingLabel(tabDue)
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						c.phone || "No phone",
						" · ",
						visits,
						" visit",
						visits === 1 ? "" : "s",
						due > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-destructive",
							children: [" · Due ", money(due)]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: "outline",
				"aria-label": `Delete ${c.name}`,
				title: "Delete customer",
				onClick: () => onDelete({
					id: c.id,
					name: c.name
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
			})
		]
	});
	if (isMobile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: card });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ContextMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextMenuTrigger, {
		asChild: true,
		children: card
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ContextMenuContent, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ContextMenuItem, {
			onSelect: () => goToTab("turf", {
				name: c.name,
				phone: c.phone ?? null
			}),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "size-4" }), " New booking"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ContextMenuItem, {
			onSelect: () => goToTab("snacks", {
				name: c.name,
				phone: c.phone ?? null
			}),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cookie, { className: "size-4" }), " New sale"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextMenuSeparator, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ContextMenuItem, {
			onSelect: () => onOpen({
				name: c.name,
				phone: c.phone ?? null
			}),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "size-4" }), " View history"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ContextMenuItem, {
			onSelect: () => onEdit({
				id: c.id,
				name: c.name,
				phone: c.phone ?? ""
			}),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }), " Edit"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextMenuSeparator, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ContextMenuItem, {
			className: "text-destructive focus:text-destructive",
			onSelect: () => onDelete({
				id: c.id,
				name: c.name
			}),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), " Delete"]
		})
	] })] });
});
function CustomerDirectoryCard() {
	const { data: customers = [] } = useCustomers();
	const { data: bills = [] } = useBills();
	const { data: bookings = [] } = useTurfBookings();
	const { data: sales = [] } = useSnackSales();
	const save = useSaveCustomer();
	const update = useUpdateCustomer();
	const del = useDeleteCustomer();
	const cleanup = useCleanupDuplicateCustomers();
	const [q, setQ] = (0, import_react.useState)("");
	const deferredQ = (0, import_react.useDeferredValue)(q);
	const [page, setPage] = (0, import_react.useState)(1);
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		phone: ""
	});
	const [openCustomer, setOpenCustomer] = (0, import_react.useState)(null);
	const [confirmDelete, setConfirmDelete] = (0, import_react.useState)(null);
	/** Set while the "Edit" row action's dialog is open — the fields are a
	* local draft, only written back to the actual customer on Save. */
	const [editTarget, setEditTarget] = (0, import_react.useState)(null);
	const isMobile = useIsMobile();
	(0, import_react.useEffect)(() => {
		const handler = (event) => {
			const detail = event.detail;
			if (detail?.name) setOpenCustomer(detail);
		};
		window.addEventListener("customer:open", handler);
		return () => window.removeEventListener("customer:open", handler);
	}, []);
	/**
	* Bulk-select, mirroring Bills' `selected`/`toggleSelect` pattern (see
	* BillsTab.tsx) — the only two bulk actions that make sense for a
	* customer row are "remove" (reuses the same delete mutation/confirm
	* flow every row's own Trash2 button uses, just looped) and "export"
	* (now supports CSV, Excel, PDF and JSON exports). No bulk "mark paid"-style
	* mutation exists here since
	* customers themselves carry no payment state of their own.
	*/
	const [selected, setSelected] = (0, import_react.useState)([]);
	const toggleSelect = (0, import_react.useCallback)((id) => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]), []);
	const [confirmBulkDelete, setConfirmBulkDelete] = (0, import_react.useState)(false);
	/**
	* Visit count per saved customer = bills + turf bookings + snack sales.
	* Keyed by customer id and matched phone-first (`matchesCustomer`), so two
	* different people who share a name each keep their own visits.
	*/
	const visitsById = (0, import_react.useMemo)(() => customerVisitCounts(customers, {
		bills,
		bookings,
		sales
	}), [
		customers,
		bills,
		bookings,
		sales
	]);
	const tabSummaries = useTabSummaries();
	const { data: tabEntries = [] } = useTabEntries();
	/**
	* Outstanding balance per customer, straight from the one dues engine
	* (`customerOutstanding`): running tab + unpaid bookings + unpaid bills,
	* with tab-owned and merged amounts already removed at the source so no
	* rupee is counted twice.
	*/
	const dueById = (0, import_react.useMemo)(() => {
		const grouped = customerOutstandingByCustomer(customers, {
			bills,
			bookings,
			tabEntries
		});
		return new Map(customers.map((c) => [c.id, grouped.get(c.id)?.total ?? 0]));
	}, [
		customers,
		bills,
		bookings,
		tabEntries
	]);
	/** Open-tab balance per customer, for the "On tab" badge in the list. */
	const tabDueById = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const c of customers) map.set(c.id, tabSummaries.get(tabKey(c.name, c.phone ?? null))?.balance ?? 0);
		return map;
	}, [customers, tabSummaries]);
	const sort = useSortState("customers", CUSTOMER_SORT_OPTIONS, {
		field: "recent",
		dir: "desc"
	});
	const filtered = (0, import_react.useMemo)(() => {
		const term = deferredQ.trim().toLowerCase();
		const base = term ? customers.filter((c) => c.name.toLowerCase().includes(term) || (c.phone ?? "").toLowerCase().includes(term)) : customers;
		if (sort.field === "recent") return sort.dir === "desc" ? base : [...base].reverse();
		return [...base].sort((a, b) => {
			if (sort.field === "due") {
				const da = dueById.get(a.id) ?? 0;
				const db = dueById.get(b.id) ?? 0;
				return compareBy(da, db, sort.dir);
			}
			if (sort.field === "number") return comparePhoneForSort(a.phone, b.phone, sort.dir) || a.name.localeCompare(b.name, void 0, { sensitivity: "base" });
			return compareBy(a.name.toLowerCase(), b.name.toLowerCase(), sort.dir);
		});
	}, [
		customers,
		deferredQ,
		sort.field,
		sort.dir,
		dueById
	]);
	const pageCount = Math.max(1, Math.ceil(filtered.length / CUSTOMER_PAGE_SIZE));
	const displayedCustomers = (0, import_react.useMemo)(() => filtered.slice((page - 1) * CUSTOMER_PAGE_SIZE, page * CUSTOMER_PAGE_SIZE), [filtered, page]);
	(0, import_react.useEffect)(() => {
		setPage(1);
	}, [
		deferredQ,
		sort.field,
		sort.dir
	]);
	(0, import_react.useEffect)(() => {
		setPage((current) => Math.min(current, pageCount));
	}, [pageCount]);
	const add = () => {
		if (!form.name.trim()) {
			toast.error("Customer name required");
			return;
		}
		if (form.phone && !/^\d{10}$/.test(normalizePhoneDigits(form.phone))) {
			toast.error("Phone must be 10 digits");
			return;
		}
		save.mutate({
			name: form.name.trim(),
			phone: normalizePhoneDigits(form.phone.trim()) || null
		}, {
			onSuccess: (result) => {
				if (result === "duplicate") {
					toast.info("Customer already saved");
					return;
				}
				setForm({
					name: "",
					phone: ""
				});
				toast.success(result === "updated" ? "Existing customer updated" : "Customer added");
			},
			onError: (e) => toast.error(errorMessage(e))
		});
	};
	const saveEdit = () => {
		if (!editTarget) return;
		if (!editTarget.name.trim()) {
			toast.error("Customer name required");
			return;
		}
		if (editTarget.phone && !/^\d{10}$/.test(normalizePhoneDigits(editTarget.phone))) {
			toast.error("Phone must be 10 digits");
			return;
		}
		update.mutate({
			id: editTarget.id,
			name: editTarget.name.trim(),
			phone: editTarget.phone.trim() || null
		}, {
			onSuccess: () => {
				setEditTarget(null);
				toast.success("Customer updated");
			},
			onError: (e) => toast.error(errorMessage(e))
		});
	};
	const bulkDeleteCustomers = async () => {
		const ids = [...selected];
		setConfirmBulkDelete(false);
		for (const id of ids) await del.mutateAsync(id);
		setSelected([]);
		toast.success(`Removed ${ids.length} customer${ids.length === 1 ? "" : "s"}`);
	};
	const buildExportRows = (0, import_react.useCallback)((source) => source.map((c) => ({
		ID: c.id,
		Name: c.name,
		Phone: c.phone ?? "",
		Visits: visitsById.get(c.id) ?? 0,
		Due: dueById.get(c.id) ?? 0,
		"On tab": tabDueById.get(c.id) ?? 0
	})), [
		visitsById,
		dueById,
		tabDueById
	]);
	const runCustomerExport = (0, import_react.useCallback)((format, scope = "all", profile = "full") => {
		const source = scope === "selected" ? customers.filter((c) => selected.includes(c.id)) : customers;
		exportCustomers(buildExportRows(source), format, scope, profile);
	}, [
		customers,
		selected,
		buildExportRows
	]);
	const runTeamsExport = (0, import_react.useCallback)((format, scope = "all", profile = "full") => {
		exportTeams(format, scope, profile, selected);
	}, [selected]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "CUSTOMERS",
			title: "Customer database",
			icon: Users,
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutParts, {
				sectionId: "customers.directory",
				className: "flex min-w-0 max-w-full flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "customers.directory.export",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								className: "gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }),
									"Export",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4" })
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
							align: "end",
							className: "w-56",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
									onClick: () => runCustomerExport("csv"),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }),
										" CSV",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-auto text-xs text-muted-foreground",
											children: "Universal"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
									onClick: () => runCustomerExport("xlsx"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "size-4" }), " Excel (.xlsx)"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
									onClick: () => runCustomerExport("pdf"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }), " PDF report"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
									onClick: () => runCustomerExport("json"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileBraces, { className: "size-4" }), " JSON backup/data"]
								})
							]
						})] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "customers.directory.name-contact",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								className: "gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }),
									"Name + Contact",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4" })
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
							align: "end",
							className: "w-56",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
									onClick: () => runCustomerExport("csv", "all", "name-contact"),
									children: "CSV"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
									onClick: () => runCustomerExport("xlsx", "all", "name-contact"),
									children: "Excel (.xlsx)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
									onClick: () => runCustomerExport("pdf", "all", "name-contact"),
									children: "PDF"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
									onClick: () => runCustomerExport("json", "all", "name-contact"),
									children: "JSON"
								})
							]
						})] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "customers.directory.teams-export",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								className: "gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4" }),
									"Teams export",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4" })
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
							align: "end",
							className: "w-56",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel, { children: "All teams & players" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
									onClick: () => runTeamsExport("csv"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }), " CSV"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
									onClick: () => runTeamsExport("xlsx"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "size-4" }), " Excel (.xlsx)"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
									onClick: () => runTeamsExport("pdf"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }), " PDF report"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
									onClick: () => runTeamsExport("json"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileBraces, { className: "size-4" }), " JSON"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel, { children: "Name + Contact Only" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
									onClick: () => runTeamsExport("csv", "all", "name-contact"),
									children: "CSV"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
									onClick: () => runTeamsExport("xlsx", "all", "name-contact"),
									children: "Excel (.xlsx)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
									onClick: () => runTeamsExport("pdf", "all", "name-contact"),
									children: "PDF"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
									onClick: () => runTeamsExport("json", "all", "name-contact"),
									children: "JSON"
								})
							]
						})] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPart, {
						id: "customers.directory.sort",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortMenu, {
							options: CUSTOMER_SORT_OPTIONS,
							field: sort.field,
							dir: sort.dir,
							onFieldChange: sort.setField,
							onToggleDir: sort.toggleDir
						})
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "frost",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "space-y-3 p-4",
				children: [
					isMobile && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerDetailDialog, {
						name: openCustomer?.name ?? null,
						phone: openCustomer?.phone ?? null,
						onOpenChange: (o) => !o && setOpenCustomer(null)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
						open: confirmDelete != null,
						onOpenChange: (o) => !o && setConfirmDelete(null),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
							"Remove \"",
							confirmDelete?.name,
							"\" from customers?"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "This only removes the saved contact entry — their bills, bookings and sales history are stored separately and are not affected. You can re-add them anytime." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
							onClick: (e) => {
								e.preventDefault();
								if (!confirmDelete) return;
								const id = confirmDelete.id;
								setConfirmDelete(null);
								del.mutate(id, { onSuccess: () => toast.success("Removed") });
							},
							children: "Remove"
						})] })] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
						open: confirmBulkDelete,
						onOpenChange: (o) => !o && setConfirmBulkDelete(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
							"Remove ",
							selected.length,
							" customer",
							selected.length === 1 ? "" : "s",
							"?"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "This only removes the saved contact entries — their bills, bookings and sales history are stored separately and are not affected. You can re-add them anytime." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
							onClick: (e) => {
								e.preventDefault();
								bulkDeleteCustomers();
							},
							children: "Remove"
						})] })] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
						open: editTarget != null,
						onOpenChange: (o) => !o && setEditTarget(null),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Edit customer" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Updates the saved name/phone only — past bills, bookings and sales already recorded under the old details are unchanged." })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "micro-label",
										children: "Name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: editTarget?.name ?? "",
										onChange: (e) => setEditTarget((t) => t ? {
											...t,
											name: e.target.value
										} : t),
										placeholder: "Customer name"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "micro-label",
										children: "Phone"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										inputMode: "numeric",
										value: editTarget?.phone ?? "",
										onChange: (e) => setEditTarget((t) => t ? {
											...t,
											phone: normalizePhoneDigits(e.target.value)
										} : t),
										placeholder: "10 digits"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => setEditTarget(null),
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								disabled: update.isPending,
								onClick: saveEdit,
								children: "Save"
							})] })
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "pl-9",
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Search name or phone",
							"data-shortcut": "search"
						})]
					}),
					(() => {
						const rowsList = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "max-h-80 space-y-2 overflow-y-auto",
							children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "py-6 text-center text-sm text-muted-foreground",
								children: customers.length ? "No matches." : "No saved customers yet."
							}) : displayedCustomers.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerRow, {
								customer: c,
								visits: visitsById.get(c.id) ?? 0,
								due: dueById.get(c.id) ?? 0,
								tabDue: tabDueById.get(c.id) ?? 0,
								isActive: !isMobile && openCustomer?.name === c.name && (openCustomer?.phone ?? null) === (c.phone ?? null),
								isChecked: selected.includes(c.id),
								isMobile,
								onToggleSelect: toggleSelect,
								onOpen: setOpenCustomer,
								onEdit: setEditTarget,
								onDelete: setConfirmDelete
							}, c.id))
						});
						const pagination = filtered.length > CUSTOMER_PAGE_SIZE && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Showing ",
								(page - 1) * CUSTOMER_PAGE_SIZE + 1,
								"–",
								Math.min(page * CUSTOMER_PAGE_SIZE, filtered.length),
								" of",
								" ",
								filtered.length
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										disabled: page === 1,
										onClick: () => setPage((current) => current - 1),
										children: "Previous"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-1",
										children: [
											"Page ",
											page,
											" of ",
											pageCount
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										disabled: page === pageCount,
										onClick: () => setPage((current) => current + 1),
										children: "Next"
									})
								]
							})]
						});
						const bulkBar = selected.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "frost border-primary/40",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "flex flex-wrap items-center gap-2 pt-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm font-medium",
										children: [selected.length, " selected"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "destructive",
										className: "h-10",
										onClick: () => setConfirmBulkDelete(true),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), " Remove"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											className: "h-10 gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }),
												" Export",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4" })
											]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
										align: "start",
										className: "w-56",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
												onClick: () => runCustomerExport("csv", "selected"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }), " CSV"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
												onClick: () => runCustomerExport("xlsx", "selected"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "size-4" }), " Excel (.xlsx)"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
												onClick: () => runCustomerExport("pdf", "selected"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }), " PDF report"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
												onClick: () => runCustomerExport("json", "selected"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileBraces, { className: "size-4" }), " JSON"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel, { children: "Name + Contact Only" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
												onClick: () => runCustomerExport("csv", "selected", "name-contact"),
												children: "CSV"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
												onClick: () => runCustomerExport("xlsx", "selected", "name-contact"),
												children: "Excel (.xlsx)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
												onClick: () => runCustomerExport("pdf", "selected", "name-contact"),
												children: "PDF"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
												onClick: () => runCustomerExport("json", "selected", "name-contact"),
												children: "JSON"
											})
										]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											className: "h-10 gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4" }),
												" Teams export",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4" })
											]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
										align: "start",
										className: "w-56",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel, { children: "Teams of selected" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
												onClick: () => runTeamsExport("csv", "selected"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }), " CSV"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
												onClick: () => runTeamsExport("xlsx", "selected"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "size-4" }), " Excel (.xlsx)"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
												onClick: () => runTeamsExport("pdf", "selected"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }), " PDF report"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
												onClick: () => runTeamsExport("json", "selected"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileBraces, { className: "size-4" }), " JSON"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel, { children: "Name + Contact Only" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
												onClick: () => runTeamsExport("csv", "selected", "name-contact"),
												children: "CSV"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
												onClick: () => runTeamsExport("xlsx", "selected", "name-contact"),
												children: "Excel (.xlsx)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
												onClick: () => runTeamsExport("pdf", "selected", "name-contact"),
												children: "PDF"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
												onClick: () => runTeamsExport("json", "selected", "name-contact"),
												children: "JSON"
											})
										]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										className: "h-10",
										onClick: () => setSelected([]),
										children: "Clear"
									})
								]
							})
						});
						return isMobile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ListDisclosure, {
							storageKey: "customers.directory",
							label: "Saved customers",
							count: filtered.length,
							children: [
								bulkBar,
								rowsList,
								pagination
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-start gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "micro-label px-1",
										children: [
											"Saved customers",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-muted-foreground",
												children: [
													"(",
													filtered.length,
													")"
												]
											})
										]
									}),
									bulkBar,
									rowsList,
									pagination
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sticky top-[calc(var(--app-header-h,calc(4.25rem+env(safe-area-inset-top)))+1.75rem)] min-w-0",
								children: openCustomer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "frost",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
										className: "max-h-[calc(100dvh-var(--app-header-h,calc(4.25rem+env(safe-area-inset-top)))-1.75rem)] overflow-y-auto pt-5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerDetailContent, {
											name: openCustomer.name,
											phone: openCustomer.phone
										})
									})
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "frost-well border-dashed",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "flex min-h-[16rem] flex-col items-center justify-center gap-2 pt-5 text-center text-sm text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-6 opacity-50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Select a customer to see their full history and balance." })]
									})
								})
							})]
						});
					})(),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "frost-well grid grid-cols-2 gap-2 rounded-xl p-3 md:grid-cols-[1.4fr_1fr_auto] md:items-end",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "micro-label",
									children: "Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.name,
									onChange: (e) => setForm({
										...form,
										name: e.target.value
									}),
									placeholder: "Customer name"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "micro-label",
									children: "Phone"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									inputMode: "numeric",
									value: form.phone,
									onChange: (e) => setForm({
										...form,
										phone: normalizePhoneDigits(e.target.value)
									}),
									placeholder: "10 digits"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "col-span-2 md:col-span-1",
								onClick: add,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1 h-4 w-4" }), " Add"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							disabled: cleanup.isPending,
							onClick: () => cleanup.mutate(void 0, {
								onSuccess: (n) => toast.success(n ? `Removed ${n} duplicate${n > 1 ? "s" : ""}` : "No duplicates found"),
								onError: (e) => toast.error(errorMessage(e))
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mr-1 h-4 w-4" }), " Remove duplicates"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MergeCustomersDialog, { customers })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Exact duplicate names/phones are merged automatically — use \"Merge customers\" for near-duplicates (e.g. a typo or a second phone number) that need a manual pick. VIP tag kicks in at 5+ visits. Saved customers power the name/phone autofill in Turf, Snacks and Bills."
					})
				]
			})
		})]
	});
}
/**
* Top-level "Customers" tab (Windows).
*
* Previously the customer directory lived inside Settings, which is where the
* original UX plan's "no dedicated top-level Customers tab" gap came from —
* it also blocked the Customers-specific two-pane view. This is a thin
* wrapper: `CustomerDirectoryCard` still holds all the actual list/search/
* add/merge logic, unchanged from when it lived in Settings, other than the
* desktop two-pane treatment added directly inside it. Wrapped in
* `LayoutSections` (matching every other tab) so the one section still
* participates in Settings → Layout & arrangement, even though there's only
* one section to arrange today.
*/
function CustomersTab() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LayoutSections, {
			tabId: "customers",
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
				id: "customers.directory",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerDirectoryCard, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutSection, {
				id: "customers.teams",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerTeamsDirectory, {})
			})]
		})
	});
}
//#endregion
export { CustomersTab };
