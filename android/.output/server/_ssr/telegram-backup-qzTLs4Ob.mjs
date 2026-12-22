import { o as __toESM } from "../_runtime.mjs";
import { _ as removeAppDocument, b as saveToAppDocuments, d as isDesktop, g as readAppDocument, i as appDocumentExists, u as isAndroid, y as saveExportFile } from "./desktop-dn9qHbF3.mjs";
import { D as nowIso, P as receiptMimeType, R as sha256Hex, V as table, f as db, g as istTimestampKey, r as DATA_TABLES } from "./receipt-storage-Cfwc252O.mjs";
import { a as secureGet, i as secureDelete, o as secureSet } from "./backup-passphrase-Do1YAInN.mjs";
import { a as encryptFullBackupBytes, i as decryptFullBackupBytes, n as WrongPassphraseError, t as NoPassphraseSetError } from "./backup-crypto-B3vkNlrP.mjs";
import { $t as isSafeReceiptPath, In as previewRestore, Lt as errorCodeFor, Vt as findInvalidReceiptHashRows, Zn as redact, j as beginOp, na as validateBackupTablesEnvelope, nt as captureLocalSettings, or as restoreBackup, sa as withMigrationLock, wr as setInternalRestoreOptions } from "./biz-PA5RPPvM.mjs";
import { t as fetch$1 } from "../_libs/tauri-apps__plugin-http.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/telegram-backup-qzTLs4Ob.js
var loadJSZip = async () => (await import("../_libs/exceljs~BillsTab-DM-vnrK0~CustomersTab-vdIPA3Yd~ExpensesTab-Cux4RBga~InvestmentsTab-D~l9ndpg1h+[...].mjs").then((n) => /* @__PURE__ */ __toESM(n.t()))).default;
/**
* Telegram full backup — ONE archive, ONE destination, ONE restore action.
*
* Before this module there were two half-backups: `backup.ts` exported every
* table except `receipts` (photo bytes are too big for a diffable JSON
* snapshot — see `DATA_TABLES` in localdb.ts) and `receipts-share.ts`
* exported a separate `.zip` of just the photo files. Restoring meant doing
* both, in order, by hand — and forgetting the second step looked exactly
* like "the photos are gone".
*
* Here both halves are packed into a single zip (`manifest.json` holding
* every table's rows *and* the per-file checksums, plus each receipt photo
* at its usual `Receipts/<date>/<id>.<ext>` path) and that one zip is sent
* to a private Telegram chat through a bot the person owns.
*
* Telegram's Bot API caps a bot upload at 50 MB and `getFile` downloads at
* 20 MB, so anything past ~19 MB is split into parts. Delivery order is not
* guaranteed across rate-limit retries, so every part carries the same
* session timestamp plus its own `part N of M` in BOTH its filename and its
* caption; restore groups by that timestamp instead of trusting order.
*
* The zip-building and checksum logic is deliberately shared with
* `receipts-share.ts` (`sha256Hex`, `resolveImportAction`) rather than
* duplicated, and the table restore goes through `backup.ts`'s
* `restoreBackup` so replace/merge behaves identically to the local import.
*/
var FULL_BACKUP_FORMAT = "turf-snack-ledger-full";
var MANIFEST_NAME = "manifest.json";
/** Hard byte cap per shard — keeps every Telegram part under the 19 MB
*  upload limit with headroom for the zip container overhead. */
var SHARD_MAX_BYTES = 17825792;
/**
* Pure — groups receipts by the LOCAL month of their expense date
* (`spent_at`), splits any group exceeding SHARD_MAX_PHOTOS, and further
* splits when the running byte total would exceed SHARD_MAX_BYTES. Returns
* ordered shard path lists. Deterministic (sorted months, stable order
* within a month) so incremental backups compare cleanly.
*/
function planReceiptShards(items, maxPhotos = 500, maxBytes = SHARD_MAX_BYTES) {
	const byMonth = /* @__PURE__ */ new Map();
	for (const it of items) {
		const month = (it.spent_at || "unknown").slice(0, 7);
		if (!byMonth.has(month)) byMonth.set(month, []);
		byMonth.get(month).push(it);
	}
	const shards = [];
	for (const month of [...byMonth.keys()].sort()) {
		let current = [];
		let bytes = 0;
		for (const it of byMonth.get(month)) {
			if (current.length > 0 && (current.length >= maxPhotos || bytes + it.size > maxBytes)) {
				shards.push(current);
				current = [];
				bytes = 0;
			}
			current.push(it.path);
			bytes += it.size;
		}
		if (current.length > 0) shards.push(current);
	}
	return shards;
}
/** Pure — one `files[]` row for an expense known to have a receipt photo. */
function buildFileEntry(receipt, sha256) {
	const path = receipt.path ?? receipt.receipt_path;
	if (!path) throw new Error("Receipt file entry has no path");
	const expenseId = receipt.expense_id ?? receipt.id;
	return {
		path,
		...expenseId ? { expense_id: expenseId } : {},
		sha256
	};
}
function defaultDeviceLabel() {
	if (isAndroid()) return "Android";
	if (isDesktop()) return "Windows";
	return "Browser";
}
/** Pure — validates and narrows a parsed `manifest.json`. */
function parseFullBackupManifest(text) {
	const parsed = JSON.parse(text);
	if (parsed?.format !== "turf-snack-ledger-full") throw new Error("Not a valid full backup archive");
	if (!parsed.tables && !(parsed.version === 2 && typeof parsed.shard === "number" && parsed.shard > 1)) throw new Error("Not a valid full backup archive");
	if (parsed.version !== 1 && parsed.version !== 2) throw new Error("Unsupported full backup version");
	if (parsed.tables) validateBackupTablesEnvelope(parsed.tables, {
		requireAllDataTables: !parsed.partial,
		allowFullBackupExtras: true
	});
	if (!Array.isArray(parsed.files)) throw new Error("Full backup receipt-file manifest is not an array");
	return {
		...parsed,
		files: parsed.files
	};
}
async function validateReceiptArchiveBeforeRestore(zip, backup) {
	if (!Array.isArray(backup.files)) throw new Error("Full backup receipt-file manifest is not an array");
	const declared = /* @__PURE__ */ new Map();
	for (const file of backup.files) {
		if (!file || !isSafeReceiptPath(file.path) || file.expense_id !== void 0 && typeof file.expense_id !== "string" || typeof file.sha256 !== "string" || !/^[0-9a-f]{64}$/i.test(file.sha256)) throw new Error("Full backup contains an invalid receipt-file manifest entry");
		if (declared.has(file.path)) throw new Error(`Full backup contains duplicate receipt-file path "${file.path}"`);
		declared.set(file.path, file);
	}
	const receiptRows = backup.tables["receipts"] ?? [];
	const referencedReceiptPaths = /* @__PURE__ */ new Set();
	for (const tableName of [
		"expenses",
		"investments",
		"bills"
	]) for (const row of backup.tables[tableName] ?? []) if (row && typeof row.receipt_path === "string" && row.receipt_path.length > 0) {
		if (!isSafeReceiptPath(row.receipt_path)) throw new Error(`Full backup contains an unsafe receipt path in ${tableName}`);
		referencedReceiptPaths.add(row.receipt_path);
	}
	const receiptPaths = /* @__PURE__ */ new Set();
	for (const row of receiptRows) {
		if (!row || typeof row.path !== "string" || !isSafeReceiptPath(row.path) || receiptPaths.has(row.path)) throw new Error("Full backup contains an invalid or duplicate receipt metadata row");
		receiptPaths.add(row.path);
		if (!declared.has(row.path)) throw new Error(`Full backup receipt metadata is missing photo bytes for "${row.path}"`);
		if (!referencedReceiptPaths.has(row.path)) throw new Error(`Full backup contains orphan receipt metadata for "${row.path}"`);
		if (row.created_at != null && typeof row.created_at !== "string") throw new Error(`Full backup receipt metadata has an invalid created_at for "${row.path}"`);
	}
	const hashRows = backup.tables["receipt_hashes"] ?? [];
	for (const hash of hashRows) {
		if (!receiptPaths.has(hash.path)) throw new Error(`Full backup receipt hash has no receipt metadata row for "${hash.path}"`);
		if (!referencedReceiptPaths.has(hash.path)) throw new Error(`Full backup receipt hash is orphaned for "${hash.path}"`);
		const file = declared.get(hash.path);
		if (file && file.sha256.toLowerCase() !== hash.sha256.toLowerCase()) throw new Error(`Full backup receipt hash does not match the photo manifest for "${hash.path}"`);
	}
	const actual = /* @__PURE__ */ new Set();
	for (const path of Object.keys(zip.files)) {
		const entry = zip.files[path];
		if (!entry || entry.dir || path === "manifest.json") continue;
		if (!path.startsWith("Receipts/")) throw new Error(`Full backup contains an undeclared file "${path}"`);
		actual.add(path);
		if (!declared.has(path)) throw new Error(`Full backup contains an undeclared receipt file "${path}"`);
		const fileBytes = await entry.async("uint8array");
		const metadata = receiptRows.find((row) => row.path === path);
		if (metadata?.size != null && Number(metadata.size) !== fileBytes.length) throw new Error(`Receipt photo "${path}" failed its manifest checksum (recorded size mismatch)`);
		const expected = declared.get(path).sha256;
		if ((await sha256Hex(fileBytes)).toLowerCase() !== expected.toLowerCase()) throw new Error(`Receipt photo "${path}" failed its manifest checksum — nothing was restored.`);
	}
	for (const path of declared.keys()) if (!actual.has(path)) throw new Error(`Full backup is missing declared receipt file "${path}" — nothing was restored.`);
}
async function readReceiptBytes(path) {
	if (isDesktop()) {
		if (!await appDocumentExists(path)) throw new Error(`Missing on disk: ${path}`);
		return readAppDocument(path);
	}
	const row = await db.receipts.get(path);
	if (!row?.blob) throw new Error(`Missing in this browser: ${path}`);
	return new Uint8Array(await row.blob.arrayBuffer());
}
/**
* Reads every table AND every receipt photo into one zip. Missing photos are
* reported, never fatal — a partially-restored device should still be able
* to back up what it does have.
*/
async function buildFullBackup(deviceLabel = defaultDeviceLabel(), onProgress) {
	onProgress?.({ phase: "reading" });
	const snapshot = await db.transaction("r", [
		...DATA_TABLES.map((t) => table(t)),
		db.receipts,
		db.receipt_hashes,
		db.expenses,
		db.investments,
		db.bills
	], async () => ({
		tables: Object.fromEntries(await Promise.all(DATA_TABLES.map(async (t) => [t, await table(t).toArray()]))),
		receiptMeta: await db.receipts.toArray(),
		receiptHashes: await db.receipt_hashes.toArray(),
		expenses: await db.expenses.toArray(),
		investments: await db.investments.toArray(),
		bills: await db.bills.toArray()
	}));
	onProgress?.({
		phase: "reading",
		done: DATA_TABLES.length,
		total: DATA_TABLES.length
	});
	const tables = snapshot.tables;
	tables["receipts"] = snapshot.receiptMeta.map((r) => ({
		path: r.path,
		size: r.size ?? r.blob?.size ?? 0,
		created_at: r.created_at
	}));
	tables["receipt_hashes"] = snapshot.receiptHashes;
	const theme = {};
	for (const k of [
		"app-theme-profiles",
		"app-custom-theme",
		"app-custom-theme-css",
		"app-theme-mode"
	]) theme[k] = typeof window === "undefined" ? null : window.localStorage.getItem(k);
	const layout = {};
	const localSettings = typeof window === "undefined" ? {} : captureLocalSettings();
	for (const k of [
		"ks:layout-active",
		"ks:layout-presets",
		"ks:layout-applied-preset",
		"ks:settings-order-version",
		"ks:nav-order-version"
	]) layout[k] = typeof window === "undefined" ? null : window.localStorage.getItem(k);
	const expenses = snapshot.expenses;
	onProgress?.({ phase: "compressing" });
	const withReceipts = [
		...expenses.filter((e) => !!e.receipt_path),
		...snapshot.investments.filter((e) => !!e.receipt_path),
		...snapshot.bills.filter((e) => !!e.receipt_path)
	];
	const zip = new (await (loadJSZip()))();
	const files = [];
	const missingFiles = [];
	const knownReceiptHashes = new Map(snapshot.receiptHashes.map((h) => [h.path, h.sha256]));
	const emittedReceiptPaths = /* @__PURE__ */ new Set();
	for (const owner of withReceipts) {
		const path = owner.receipt_path;
		if (emittedReceiptPaths.has(path)) continue;
		let bytes;
		try {
			bytes = await readReceiptBytes(path);
		} catch {
			missingFiles.push(path);
			emittedReceiptPaths.add(path);
			continue;
		}
		const actual = await sha256Hex(bytes);
		const expected = knownReceiptHashes.get(path);
		if (expected && expected.toLowerCase() !== actual.toLowerCase()) {
			missingFiles.push(path);
			emittedReceiptPaths.add(path);
			continue;
		}
		emittedReceiptPaths.add(path);
		zip.file(path, bytes);
		files.push(buildFileEntry(owner, actual));
	}
	const referencedReceiptPaths = new Set(withReceipts.map((row) => row.receipt_path).filter((p) => !!p));
	for (const row of snapshot.receiptMeta) if (!referencedReceiptPaths.has(row.path)) throw new Error(`Cannot build full backup: receipt photo "${row.path}" is orphaned (not referenced by an expense, investment, or bill).`);
	const backup = {
		format: FULL_BACKUP_FORMAT,
		version: 1,
		created_at: (/* @__PURE__ */ new Date()).toISOString(),
		device_label: deviceLabel,
		tables,
		files,
		theme,
		layout,
		localSettings,
		...missingFiles.length ? {
			partial: true,
			warnings: [`${missingFiles.length} receipt photo(s) were omitted or unreadable`]
		} : {}
	};
	zip.file(MANIFEST_NAME, JSON.stringify(backup));
	return {
		backup,
		bytes: await zip.generateAsync({ type: "uint8array" }),
		missingFiles
	};
}
/**
* Restores rows and photos from one archive, in one pass, and reports one
* combined result so the UI shows a single toast.
*
* Rows go through `backup.ts`'s `restoreBackup` (identical replace/merge
* semantics to the local import). Photos are checksum-checked first and
* never overwrite a file already on this device — exactly the
* `resolveImportAction` rules the receipts import already used.
*/
async function restoreFullBackupImpl(archiveBytes, mode = "replace", passphraseOverride) {
	let bytes = archiveBytes instanceof Uint8Array ? archiveBytes : new Uint8Array(archiveBytes);
	bytes = await decryptFullBackupBytes(bytes, passphraseOverride);
	const zip = await (await loadJSZip()).loadAsync(bytes);
	const manifestEntry = zip.files[MANIFEST_NAME];
	if (!manifestEntry || manifestEntry.dir) throw new Error("This archive has no manifest.json");
	const backup = parseFullBackupManifest(await manifestEntry.async("string"));
	if (backup.partial) throw new Error(`This backup is marked partial${backup.warnings?.length ? `: ${backup.warnings.join("; ")}` : ""}. Complete the backup before restoring it.`);
	const hashRowsEarly = backup.tables["receipt_hashes"] ?? [];
	const earlyHashProblems = findInvalidReceiptHashRows(hashRowsEarly);
	if (earlyHashProblems.length > 0) throw new Error(`This backup's receipt-hash records look corrupted (${earlyHashProblems.length} bad row${earlyHashProblems.length === 1 ? "" : "s"}) — nothing was restored.`);
	await validateReceiptArchiveBeforeRestore(zip, backup);
	const hashRows = backup.tables["receipt_hashes"] ?? [];
	const hashProblems = findInvalidReceiptHashRows(hashRows);
	if (hashProblems.length > 0) throw new Error(`This backup's receipt-hash records look corrupted (${hashProblems.length} bad row${hashProblems.length === 1 ? "" : "s"}) — nothing was restored.`);
	const legacy = {
		format: "turf-snack-ledger",
		version: 1,
		exported_at: backup.created_at,
		tables: backup.tables,
		receipt_hashes: hashRows,
		theme: backup.theme,
		layout: backup.layout,
		localSettings: backup.localSettings
	};
	const backupId = crypto.randomUUID();
	const importMarkerKey = mode === "merge" ? `__migration_imported__:${legacy.backup_id ? String(legacy.backup_id) : `legacy-${await sha256Hex(new TextEncoder().encode(JSON.stringify(legacy)))}`}` : null;
	const oldReceiptPaths = (await db.receipts.toCollection().primaryKeys()).map(String);
	const oldReceiptRows = await db.receipts.toArray();
	const oldReceiptHashes = await db.receipt_hashes.toArray();
	const oldSettings = captureLocalSettings();
	const tableSnapshot = {};
	for (const t of DATA_TABLES) tableSnapshot[t] = await table(t).toArray();
	const oldNativeReceiptBytes = /* @__PURE__ */ new Map();
	if (isDesktop()) for (const path of oldReceiptPaths) try {
		oldNativeReceiptBytes.set(path, await readAppDocument(path));
	} catch {}
	await writeTelegramRecoverySnapshot(backupId, tableSnapshot);
	await writeTelegramRestoreJournal({
		backupId,
		mode,
		completedShards: [],
		completedPhotos: [],
		dbCommitted: false,
		phase: "committed",
		snapshotKey: telegramSnapshotKey(backupId),
		oldReceiptPaths,
		oldReceiptHashes,
		oldSettings,
		inFlightPhotos: [],
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	});
	setInternalRestoreOptions(legacy, { preserveReceiptsDuringRestore: true });
	const newlyWrittenPhotoPaths = /* @__PURE__ */ new Set();
	const incomingPhotoPaths = /* @__PURE__ */ new Set();
	let rowsRestored = 0;
	let filesRestored = 0;
	let filesSkippedExisting = 0;
	let filesSkippedUnmatched = 0;
	const filesCorrupted = [];
	try {
		rowsRestored = await restoreBackup(legacy, mode, { alreadyLocked: true });
		const receiptRows = backup.tables["receipts"] ?? [];
		const createdAtByPath = new Map(receiptRows.map((r) => [r.path, r.created_at]));
		const expenses = await db.expenses.toArray();
		const investments = await db.investments.toArray();
		const bills = await db.bills.toArray();
		const knownReceiptPaths = /* @__PURE__ */ new Set([
			...expenses.map((e) => e.receipt_path).filter((p) => !!p),
			...investments.map((e) => e.receipt_path).filter((p) => !!p),
			...bills.map((e) => e.receipt_path).filter((p) => !!p)
		]);
		for (const path of Object.keys(zip.files)) {
			const entry = zip.files[path];
			if (!entry || entry.dir || path === "manifest.json" || !path.startsWith("Receipts/")) continue;
			if (!knownReceiptPaths.has(path)) {
				filesSkippedUnmatched++;
				continue;
			}
			incomingPhotoPaths.add(path);
			const fileBytes = await entry.async("uint8array");
			const expected = backup.files.find((f) => f.path === path)?.sha256;
			if (!expected || (await sha256Hex(fileBytes)).toLowerCase() !== expected.toLowerCase()) {
				filesCorrupted.push(path);
				throw new Error(`Receipt photo ${path} failed checksum; nothing was restored.`);
			}
			const alreadyExists = isDesktop() ? await appDocumentExists(path) : await db.receipts.get(path) != null;
			if (alreadyExists && mode === "merge") {
				const existingRow = await db.receipts.get(path);
				const existingBytes = isDesktop() ? await readAppDocument(path) : existingRow?.blob instanceof Blob ? new Uint8Array(await existingRow.blob.arrayBuffer()) : null;
				if (!existingBytes) throw new Error(`Full backup merge conflict: existing receipt ${path} is unreadable.`);
				if (!(existingBytes.length === fileBytes.length && (await sha256Hex(existingBytes)).toLowerCase() === (await sha256Hex(fileBytes)).toLowerCase())) throw new Error(`Full backup merge conflict: existing receipt ${path} differs from the backup.`);
				filesSkippedExisting++;
				continue;
			}
			if (!isDesktop() && alreadyExists && mode === "replace") {}
			if (isDesktop()) {
				await saveToAppDocuments(path, fileBytes);
				newlyWrittenPhotoPaths.add(path);
				await db.receipts.put({
					path,
					size: fileBytes.length,
					created_at: createdAtByPath.get(path) ?? nowIso()
				});
			} else {
				await db.receipts.put({
					path,
					blob: new Blob([fileBytes.slice().buffer], { type: receiptMimeType(path) }),
					size: fileBytes.length,
					created_at: createdAtByPath.get(path) ?? nowIso()
				});
				newlyWrittenPhotoPaths.add(path);
			}
			filesRestored++;
			await writeTelegramRestoreJournal({
				backupId,
				mode,
				completedShards: [],
				completedPhotos: [...newlyWrittenPhotoPaths],
				dbCommitted: true,
				phase: "committed",
				snapshotKey: telegramSnapshotKey(backupId),
				oldReceiptPaths,
				oldReceiptHashes,
				oldSettings,
				inFlightPhotos: [],
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
		}
		if (mode === "replace") {
			await db.transaction("rw", [db.receipts, db.receipt_hashes], async () => {
				for (const path of (await db.receipts.toCollection().primaryKeys()).map(String)) if (!incomingPhotoPaths.has(path)) await db.receipts.delete(path);
				await db.receipt_hashes.clear();
				if (hashRows.length) await db.receipt_hashes.bulkPut(hashRows);
			});
			for (const path of oldReceiptPaths) if (!incomingPhotoPaths.has(path) && isDesktop()) try {
				await removeAppDocument(path);
			} catch {}
		}
		await db.app_settings.delete(telegramRestoreJournalKey(backupId));
		await deleteTelegramRecoverySnapshot(backupId);
		return {
			rowsRestored,
			filesRestored,
			filesSkippedExisting,
			filesCorrupted,
			filesSkippedUnmatched
		};
	} catch (e) {
		try {
			await writeTelegramRestoreJournal({
				backupId,
				mode,
				completedShards: [],
				completedPhotos: [...newlyWrittenPhotoPaths],
				dbCommitted: true,
				phase: "rollingBack",
				snapshotKey: telegramSnapshotKey(backupId),
				oldReceiptPaths,
				oldReceiptHashes,
				oldSettings,
				inFlightPhotos: [],
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
		} catch {}
		try {
			if (isDesktop()) for (const path of newlyWrittenPhotoPaths) {
				const old = oldNativeReceiptBytes.get(path);
				if (old) await saveToAppDocuments(path, old);
				else await removeAppDocument(path).catch(() => {});
			}
			await db.transaction("rw", DATA_TABLES.map((t) => table(t)).concat([db.receipts, db.receipt_hashes]), async () => {
				for (const t of DATA_TABLES) {
					const target = table(t);
					await target.clear();
					const rows = tableSnapshot[t] ?? [];
					if (rows.length) await target.bulkAdd(rows);
				}
				await db.receipts.clear();
				if (oldReceiptRows.length) await db.receipts.bulkAdd(oldReceiptRows);
				await db.receipt_hashes.clear();
				if (oldReceiptHashes.length) await db.receipt_hashes.bulkPut(oldReceiptHashes);
			});
			if (typeof window !== "undefined") {
				for (const k of Object.keys(window.localStorage)) if ((k.startsWith("ks:") || k.startsWith("app-") || k.startsWith("sn-")) && !k.startsWith("ks:telegram-backup") && !/(token|passphrase|password|secret|api[-_]?key|credential|private[-_]?key|access[-_]?key)/i.test(k)) window.localStorage.removeItem(k);
				for (const [k, v] of Object.entries(oldSettings)) if (v != null) window.localStorage.setItem(k, v);
			}
			if (isDesktop()) {
				for (const path of newlyWrittenPhotoPaths) if (!oldNativeReceiptBytes.has(path)) await removeAppDocument(path).catch(() => {});
			}
			if (importMarkerKey) await db.app_settings.delete(importMarkerKey);
			await db.app_settings.delete(telegramRestoreJournalKey(backupId));
			await deleteTelegramRecoverySnapshot(backupId);
		} catch {}
		throw e;
	}
}
/**
* Restore a complete single-file Telegram backup under the same migration
* lock as local imports and sharded Telegram restores. The lock covers the
* metadata and receipt-photo phases together so concurrent migrations cannot
* interleave.
*/
async function restoreFullBackup(archiveBytes, mode = "replace", passphraseOverride, onProgress) {
	const op = beginOp("telegram-restore", "Restoring latest Telegram backup");
	try {
		const result = await withMigrationLock(() => restoreFullBackupImpl(archiveBytes, mode, passphraseOverride));
		onProgress?.({
			phase: "finalizing",
			done: 1,
			total: 1,
			label: "Finalizing Telegram restore"
		});
		op.finish(result.filesCorrupted.length ? "warning" : "success", "Telegram restore completed", {
			records: result.rowsRestored,
			photos: {
				saved: result.filesRestored,
				missing: result.filesSkippedUnmatched + result.filesCorrupted.length
			},
			encrypted: true
		});
		return result;
	} catch (e) {
		op.finish("error", "Telegram restore failed", {
			errorCode: errorCodeFor(e),
			errorMessage: redact(e instanceof Error ? e.message : String(e))
		});
		throw e;
	}
}
/**
* Read-only "what will actually happen" preview for a full (Telegram or
* local-file) archive, mirrored after `backup.ts`'s `previewRestore` — same
* idea, extended to also cover the receipt-photo half that only this format
* carries. Never decrypts into a write path and never touches `db`/disk.
*
* Row counts come straight from `previewRestore` by handing it the same
* `legacy` shape `restoreFullBackup` builds for `restoreBackup`, so the two
* can't drift apart. Photo counts replicate `restoreFullBackup`'s own
* zip-file loop and `resolveImportAction` call one-for-one, just without the
* final `saveToAppDocuments`/`db.receipts.put` write — `resolveImportAction`
* doesn't take a mode, so these three numbers are the same for merge and
* replace, exactly as the actual restore behaves (see that function's own
* comment on why photos aren't cleared in replace mode).
*/
async function previewFullBackup(archiveBytes, mode = "replace", passphraseOverride) {
	const op = beginOp("preview", "Previewing Telegram restore");
	try {
		let bytes = archiveBytes instanceof Uint8Array ? archiveBytes : new Uint8Array(archiveBytes);
		bytes = await decryptFullBackupBytes(bytes, passphraseOverride);
		const zip = await (await loadJSZip()).loadAsync(bytes);
		const manifestEntry = zip.files[MANIFEST_NAME];
		if (!manifestEntry || manifestEntry.dir) throw new Error("This archive has no manifest.json");
		const backup = parseFullBackupManifest(await manifestEntry.async("string"));
		const legacy = {
			format: "turf-snack-ledger",
			version: 1,
			exported_at: backup.created_at,
			tables: backup.tables
		};
		const tables = await previewRestore(legacy, mode);
		const expenses = await db.expenses.toArray();
		const investments = await db.investments.toArray();
		const bills = await db.bills.toArray();
		const knownReceiptPaths = /* @__PURE__ */ new Set([
			...expenses.map((e) => e.receipt_path).filter((p) => !!p),
			...investments.map((e) => e.receipt_path).filter((p) => !!p),
			...bills.map((e) => e.receipt_path).filter((p) => !!p)
		]);
		let filesToAdd = 0;
		let filesSkippedExisting = 0;
		let filesSkippedUnmatched = 0;
		for (const path of Object.keys(zip.files)) {
			const entry = zip.files[path];
			if (!entry || entry.dir || path === "manifest.json" || !path.startsWith("Receipts/")) continue;
			const alreadyExists = isDesktop() ? await appDocumentExists(path) : await db.receipts.get(path) != null;
			if (!knownReceiptPaths.has(path)) filesSkippedUnmatched++;
			else if (alreadyExists && mode === "merge") filesSkippedExisting++;
			else filesToAdd++;
		}
		const result = {
			mode,
			tables,
			filesToAdd,
			filesSkippedExisting,
			filesSkippedUnmatched
		};
		op.finish("success", "Telegram restore preview ready", {
			records: tables.totalAdded,
			photos: {
				saved: filesToAdd,
				missing: filesSkippedUnmatched
			}
		});
		return result;
	} catch (e) {
		op.finish("error", "Telegram restore preview failed", {
			errorCode: errorCodeFor(e),
			errorMessage: redact(e instanceof Error ? e.message : String(e))
		});
		throw e;
	}
}
function fullBackupFileName(created = /* @__PURE__ */ new Date()) {
	return `turf-ledger-full-${istTimestampKey(created)}.zip`;
}
/**
* The Telegram backup path is sharded, but the optional "Save local copy"
* action historically built one complete JSZip archive in memory. Refuse that
* legacy path before construction when the receipt working set is large enough
* to threaten low-RAM devices. Users can still use the normal sharded Telegram
* backup, while small local copies keep the existing one-file UX.
*/
var LOCAL_FULL_COPY_MAX_ESTIMATED_BYTES = 134217728;
async function estimateFullBackupBytes() {
	const rows = await db.receipts.toArray();
	return rows.reduce((sum, row) => sum + Math.max(0, Number(row.size ?? row.blob?.size ?? 0)), 0) + rows.length * 256 * 2 + 2097152;
}
async function assertLocalFullCopyWithinMemoryBudget() {
	if (await estimateFullBackupBytes() > 134217728) throw new Error(`Local full-backup copy is limited to about ${Math.round(LOCAL_FULL_COPY_MAX_ESTIMATED_BYTES / 1048576)} MiB of receipt data. Use “Backup now” to Telegram for large photo libraries; it uses bounded shards instead of one in-memory archive.`);
}
/**
* Saves the combined archive to the device — the no-setup fallback. Same
* dual path as `backup.ts`'s `downloadBackup`: the Android plugin writes
* straight to public Downloads (the native Save dialog's `content://` URI
* silently produces a 0-byte file there), a native dialog on real desktop,
* a Blob download in the browser. `null` means the person cancelled.
*/
async function saveFullBackupLocally(bytes, name = fullBackupFileName(), onProgress) {
	onProgress?.({
		phase: "writing",
		bytesDone: 0,
		bytesTotal: bytes.byteLength
	});
	const op = beginOp("local-export", "Saving local full backup");
	try {
		if (isAndroid()) {
			const result = await saveExportFile(bytes, name, "application/zip");
			if (!result.saved) throw new Error(`Couldn't save the backup: ${result.error ?? "unknown reason"}`);
			onProgress?.({
				phase: "writing",
				bytesDone: bytes.byteLength,
				bytesTotal: bytes.byteLength
			});
			op.finish("success", "Local full backup saved", { bytes: bytes.byteLength });
			return result.path ?? name;
		}
		if (isDesktop()) {
			const { save } = await import("../_libs/tauri-apps__plugin-dialog.mjs").then((n) => n.t);
			const { writeFile } = await import("../_libs/tauri-apps__plugin-fs.mjs").then((n) => n.t);
			const path = await save({
				defaultPath: name,
				filters: [{
					name: "Full backup",
					extensions: ["zip"]
				}]
			});
			if (!path) {
				op.finish("cancelled", "Local full backup cancelled", { bytes: bytes.byteLength });
				return null;
			}
			await writeFile(path, bytes);
			onProgress?.({
				phase: "writing",
				bytesDone: bytes.byteLength,
				bytesTotal: bytes.byteLength
			});
			op.finish("success", "Local full backup saved", { bytes: bytes.byteLength });
			return path;
		}
		const blob = new Blob([bytes.buffer.slice(0)], { type: "application/zip" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = name;
		a.click();
		URL.revokeObjectURL(url);
		onProgress?.({
			phase: "writing",
			bytesDone: bytes.byteLength,
			bytesTotal: bytes.byteLength
		});
		op.finish("success", "Local full backup downloaded", { bytes: bytes.byteLength });
		return name;
	} catch (e) {
		op.finish("error", "Local full backup failed", {
			errorCode: errorCodeFor(e),
			errorMessage: redact(e instanceof Error ? e.message : String(e))
		});
		throw e;
	}
}
/** Desktop-only native open dialog for a saved full backup. `null` = cancelled. */
async function pickFullBackupFile() {
	const { open } = await import("../_libs/tauri-apps__plugin-dialog.mjs").then((n) => n.t);
	const { readFile } = await import("../_libs/tauri-apps__plugin-fs.mjs").then((n) => n.t);
	const path = await open({
		multiple: false,
		filters: [{
			name: "Full backup",
			extensions: ["zip"]
		}]
	});
	if (!path || Array.isArray(path)) return null;
	return readFile(path);
}
var DEFAULT_TELEGRAM_CONFIG = {
	botToken: "",
	chatId: "",
	extraBotTokens: [],
	deviceLabel: ""
};
var META_KEY = "ks:telegram-backup";
var WEB_TOKEN_KEY = "ks:telegram-backup-token";
var KEYRING_ACCOUNT = "telegram-backup-token";
var SECURE_STORE_KEY = "telegram-backup-token";
var WEB_EXTRA_TOKENS_KEY = "ks:telegram-backup-extra-tokens";
var KEYRING_EXTRA_ACCOUNT = "telegram-backup-extra-tokens";
var SECURE_STORE_EXTRA_KEY = "telegram-backup-extra-tokens";
function metaDefaults() {
	const { botToken: _t, extraBotTokens: _e, ...rest } = DEFAULT_TELEGRAM_CONFIG;
	return rest;
}
function readMeta() {
	if (typeof window === "undefined") return metaDefaults();
	try {
		const raw = window.localStorage.getItem(META_KEY);
		return raw ? {
			...metaDefaults(),
			...JSON.parse(raw)
		} : metaDefaults();
	} catch {
		return metaDefaults();
	}
}
function writeMeta(meta) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(META_KEY, JSON.stringify(meta));
}
var tauriCorePromise = null;
function tauriCore() {
	if (!tauriCorePromise) tauriCorePromise = import("../_libs/tauri-apps__api.mjs").then((n) => n.r);
	return tauriCorePromise;
}
async function readSecret(webKey, keyringAccount, secureStoreKey) {
	if (isAndroid()) return await secureGet(secureStoreKey) ?? "";
	if (isDesktop()) {
		const { invoke } = await tauriCore();
		return await invoke("keyring_get_token", { account: keyringAccount }) ?? "";
	}
	if (typeof window === "undefined") return "";
	try {
		return window.localStorage.getItem(webKey) ?? "";
	} catch {
		return "";
	}
}
async function writeSecret(webKey, keyringAccount, secureStoreKey, value) {
	if (isAndroid()) {
		if (value) await secureSet(secureStoreKey, value);
		else await secureDelete(secureStoreKey);
		return;
	}
	if (isDesktop()) {
		const { invoke } = await tauriCore();
		if (value) await invoke("keyring_set_token", {
			account: keyringAccount,
			token: value
		});
		else await invoke("keyring_delete_token", { account: keyringAccount });
		return;
	}
	if (typeof window === "undefined") return;
	if (value) window.localStorage.setItem(webKey, value);
	else window.localStorage.removeItem(webKey);
}
async function readToken() {
	return readSecret(WEB_TOKEN_KEY, KEYRING_ACCOUNT, SECURE_STORE_KEY);
}
async function writeToken(token) {
	return writeSecret(WEB_TOKEN_KEY, KEYRING_ACCOUNT, SECURE_STORE_KEY, token);
}
async function readExtraTokens() {
	const raw = await readSecret(WEB_EXTRA_TOKENS_KEY, KEYRING_EXTRA_ACCOUNT, SECURE_STORE_EXTRA_KEY);
	if (!raw) return [];
	try {
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.map(String) : [];
	} catch {
		return [];
	}
}
async function writeExtraTokens(tokens) {
	const cleaned = tokens.filter(Boolean);
	return writeSecret(WEB_EXTRA_TOKENS_KEY, KEYRING_EXTRA_ACCOUNT, SECURE_STORE_EXTRA_KEY, cleaned.length ? JSON.stringify(cleaned) : "");
}
async function readTelegramConfig() {
	const [meta, botToken, extraBotTokens] = await Promise.all([
		readMeta(),
		readToken(),
		readExtraTokens()
	]);
	return {
		...meta,
		extraBotTokens,
		botToken
	};
}
async function writeTelegramConfig(cfg) {
	const op = beginOp("telegram-config", "Saving Telegram configuration");
	try {
		const { botToken, extraBotTokens, ...meta } = cfg;
		writeMeta(meta);
		await Promise.all([writeToken(botToken), writeExtraTokens(extraBotTokens ?? [])]);
		op.finish("success", "Telegram configuration saved");
	} catch (e) {
		op.finish("error", "Telegram configuration could not be saved", {
			errorCode: errorCodeFor(e),
			errorMessage: redact(e instanceof Error ? e.message : String(e))
		});
		throw e;
	}
}
function isTelegramConfigured(cfg) {
	return !!cfg.botToken?.trim() && !!cfg.chatId?.trim();
}
async function validateTelegramConfig(cfg) {
	const op = beginOp("telegram-config", "Validating Telegram configuration");
	try {
		if (!cfg.botToken?.trim()) throw new Error("Enter the Telegram bot token.");
		if (!cfg.chatId?.trim()) throw new Error("Enter the Telegram chat ID.");
		const me = await callApi(cfg.botToken, "getMe", {});
		await callApi(cfg.botToken, "getChat", { chat_id: cfg.chatId });
		op.finish("success", "Telegram configuration validated");
		return { username: me?.username };
	} catch (e) {
		op.finish("error", "Telegram configuration validation failed", {
			errorCode: errorCodeFor(e),
			errorMessage: redact(e instanceof Error ? e.message : String(e))
		});
		throw e;
	}
}
/**
* Walks the exact path a backup and restore use, stopping at the first
* failure and naming it: token, chat, bot permissions, upload, download
* (the step that fails on a WebView CORS block), cleanup.
* Sends one tiny document and deletes it again.
*/
async function testTelegramConnection(cfg, onStep) {
	const steps = [];
	const token = cfg.botToken?.trim() ?? "";
	const chatId = cfg.chatId?.trim() ?? "";
	const fail = (name, e) => {
		const detail = redact(e instanceof Error ? e.message : String(e));
		const step = {
			name,
			ok: false,
			detail
		};
		steps.push(step);
		onStep?.(step);
		return {
			ok: false,
			steps,
			failedStep: name,
			message: `Test failed at "${name}": ${detail}`
		};
	};
	const pass = (name, detail) => {
		const step = detail ? {
			name,
			ok: true,
			detail
		} : {
			name,
			ok: true
		};
		steps.push(step);
		onStep?.(step);
	};
	const quick = { maxAttempts: 2 };
	if (!token) return fail("Bot token", /* @__PURE__ */ new Error("Enter the Telegram bot token."));
	if (!chatId) return fail("Chat ID", /* @__PURE__ */ new Error("Enter the Telegram chat ID."));
	let botId;
	try {
		const me = await callApi(token, "getMe", {}, quick);
		botId = me?.id;
		pass("Bot token and network", me?.username ? `@${me.username}` : void 0);
	} catch (e) {
		return fail("Bot token and network", e);
	}
	let chatType = "";
	try {
		chatType = (await callApi(token, "getChat", { chat_id: chatId }, quick))?.type ?? "";
		pass("Chat ID", chatType || void 0);
	} catch (e) {
		return fail("Chat ID", e);
	}
	if (chatType !== "private" && botId !== void 0) try {
		const m = await callApi(token, "getChatMember", {
			chat_id: chatId,
			user_id: botId
		}, quick);
		if (m?.status !== "administrator" && m?.status !== "creator") throw new Error("The bot is in the chat but is not an admin. Make it an admin that can post, pin and delete messages.");
		const missing = [
			m.can_post_messages === false ? "post messages" : "",
			m.can_pin_messages === false ? "pin messages" : "",
			m.can_delete_messages === false ? "delete messages" : ""
		].filter(Boolean);
		if (missing.length) throw new Error(`The bot is an admin but can't ${missing.join(", ")}.`);
		pass("Bot is admin");
	} catch (e) {
		return fail("Bot is admin", e);
	}
	let messageId;
	let fileId;
	try {
		const form = new FormData();
		form.append("chat_id", chatId);
		form.append("document", new Blob(["connection test"], { type: "text/plain" }), "connection-test.txt");
		const res = await telegramFetch(`${API_ROOT}/bot${token}/sendDocument`, {
			method: "POST",
			body: form
		}, { retryNetwork: false });
		const body = await res.json().catch(() => null);
		if (!res.ok || !body?.ok) throw new Error(telegramErrorMessage(res.status, body));
		messageId = body.result?.message_id;
		fileId = body.result?.document?.file_id;
		pass("Upload");
	} catch (e) {
		return fail("Upload", e);
	}
	let result = null;
	try {
		const bytes = await downloadChunk(token, fileId ?? "", {});
		if (new TextDecoder().decode(bytes) !== "connection test") throw new Error("The downloaded test file didn't match what was sent.");
		pass("Download");
	} catch (e) {
		result = fail("Download", e);
	}
	try {
		if (messageId !== void 0) await callApi(token, "deleteMessage", {
			chat_id: chatId,
			message_id: messageId
		}, quick);
		if (!result) pass("Cleanup");
	} catch (e) {
		if (!result) result = fail("Cleanup", e);
	}
	return result ?? {
		ok: true,
		steps,
		message: "All checks passed: backup and restore should work."
	};
}
function encodePairingPayload(cfg) {
	return JSON.stringify({
		v: 1,
		botToken: cfg.botToken,
		chatId: cfg.chatId,
		extraBotTokens: cfg.extraBotTokens,
		lastUpload: readLastUpload() ?? void 0
	});
}
/** Pure — reads a scanned QR's text back into credentials, or throws. */
function decodePairingPayload(text) {
	let parsed;
	try {
		parsed = JSON.parse(text);
	} catch {
		throw new Error("That QR code isn't a Telegram backup setup code");
	}
	if (parsed.v !== 1 || !parsed.botToken || !parsed.chatId) throw new Error("That QR code is missing the bot token or chat ID");
	return {
		botToken: String(parsed.botToken),
		chatId: String(parsed.chatId),
		extraBotTokens: Array.isArray(parsed.extraBotTokens) ? parsed.extraBotTokens.map(String) : [],
		...parsed.lastUpload && Array.isArray(parsed.lastUpload.messageIds) ? { lastUpload: parsed.lastUpload } : {}
	};
}
/** 19 MB — under both the bot upload limit and `getFile`'s 20 MB download cap. */
var CHUNK_BYTES = 19922944;
/** Pure — splits payload bytes into ordered parts. */
function splitIntoChunks(bytes, chunkBytes = CHUNK_BYTES) {
	if (bytes.length <= chunkBytes) return [bytes];
	const parts = [];
	for (let offset = 0; offset < bytes.length; offset += chunkBytes) parts.push(bytes.subarray(offset, Math.min(offset + chunkBytes, bytes.length)));
	return parts;
}
/** Filename-safe form of the session's ISO timestamp. */
function sessionId(created = /* @__PURE__ */ new Date()) {
	return created.toISOString().replace(/[:.]/g, "-");
}
var API_ROOT = "https://api.telegram.org";
/** Pure — the token used for a given chunk when several bots are configured. */
function botTokenForChunk(cfg, index) {
	const pool = [cfg.botToken, ...(cfg.extraBotTokens ?? []).filter(Boolean)];
	return pool[index % pool.length] ?? cfg.botToken;
}
/** Pure — how long to wait after a 429, from Telegram's own `retry_after`. */
function retryAfterMs(body, attempt) {
	const retryAfter = body?.parameters?.retry_after;
	if (typeof retryAfter === "number" && retryAfter > 0) return retryAfter * 1e3;
	return Math.min(6e4, 3e3 * 2 ** Math.max(0, attempt - 1));
}
function abortError(message = "The Telegram request was cancelled.") {
	return new DOMException(message, "AbortError");
}
/** Sleeps for `ms`, but rejects with an AbortError as soon as `signal` fires. */
var sleep = (ms, signal) => new Promise((resolve, reject) => {
	if (signal?.aborted) {
		reject(abortError());
		return;
	}
	const timer = setTimeout(() => {
		signal?.removeEventListener("abort", onAbort);
		resolve();
	}, ms);
	const onAbort = () => {
		clearTimeout(timer);
		reject(abortError());
	};
	signal?.addEventListener("abort", onAbort, { once: true });
});
/**
* Telegram's file-download endpoint (`/file/bot<token>/...`) answers without
* an `Access-Control-Allow-Origin` header, so the Android/Windows WebView
* refuses to hand the bytes to JavaScript and `fetch` throws a bare network
* error. Inside Tauri those downloads go through the native HTTP plugin
* (no CORS). Uploads and JSON calls already work in the WebView and stay on
* the browser `fetch`.
*/
var inTauri = () => typeof window !== "undefined" && typeof window.__TAURI_INTERNALS__?.invoke === "function";
function fetchFor(url) {
	return inTauri() && url.includes("/file/bot") ? fetch$1 : fetch;
}
/** The API method / step name only. The full URL contains the bot token. */
function safeStep(url) {
	if (url.includes("/file/bot")) return "file download";
	return url.split("/bot")[1]?.split("/")[1]?.split("?")[0] ?? "request";
}
function classifyNetworkError(e, timedOut) {
	const err = e;
	const online = typeof navigator === "undefined" ? true : navigator.onLine;
	return {
		kind: timedOut ? "timeout" : online ? "network" : "offline",
		name: err?.name ?? "Error",
		message: err?.message ?? "fetch failed"
	};
}
var withJitter = (ms) => Math.round(ms * (.8 + Math.random() * .4));
/** Resolves on the `online` event, after `maxMs`, or rejects on abort. */
function waitForOnline(signal, maxMs) {
	return new Promise((resolve, reject) => {
		if (signal?.aborted) {
			reject(abortError());
			return;
		}
		const cleanup = () => {
			clearTimeout(timer);
			if (typeof window !== "undefined") window.removeEventListener("online", done);
			signal?.removeEventListener("abort", cancel);
		};
		const done = () => {
			cleanup();
			resolve();
		};
		const cancel = () => {
			cleanup();
			reject(abortError());
		};
		const timer = setTimeout(done, maxMs);
		if (typeof window !== "undefined") window.addEventListener("online", done, { once: true });
		signal?.addEventListener("abort", cancel, { once: true });
	});
}
async function telegramFetch(url, init, options = {}) {
	const retryNetwork = options.retryNetwork !== false;
	const signal = options.signal ?? init?.signal ?? void 0;
	const attempts = retryNetwork ? Math.max(1, options.maxAttempts ?? 5) : 1;
	const perAttemptMs = options.timeoutMs ?? (retryNetwork ? 6e4 : 3e5);
	const doFetch = fetchFor(url);
	let last = null;
	for (let attempt = 1; attempt <= attempts; attempt++) {
		if (signal?.aborted) throw abortError();
		const ctl = new AbortController();
		let timedOut = false;
		const onCancel = () => ctl.abort();
		signal?.addEventListener("abort", onCancel, { once: true });
		const timer = setTimeout(() => {
			timedOut = true;
			ctl.abort();
		}, perAttemptMs);
		try {
			return await doFetch(url, {
				...init,
				signal: ctl.signal
			});
		} catch (e) {
			if (signal?.aborted) throw abortError();
			last = classifyNetworkError(e, timedOut || e?.name === "AbortError");
			if (!retryNetwork) throw e;
			if (last.kind === "offline") await waitForOnline(signal, 3e4);
			else if (attempt < attempts) await sleep(withJitter(retryAfterMs(null, attempt)), signal);
		} finally {
			clearTimeout(timer);
			signal?.removeEventListener("abort", onCancel);
		}
	}
	throw new Error(`Couldn't reach Telegram (${safeStep(url)}, ${attempts} attempts): ${last?.kind} - ${last?.name}: ${last?.message}. Check the internet connection, then try again.`);
}
/** Turns a failed Telegram response body into a sentence a person can act on. */
function telegramErrorMessage(status, body) {
	const description = body?.description ?? `HTTP ${status}`;
	if (status === 401) return "Telegram rejected the bot token — check it and paste it in again.";
	if (status === 403) return "The bot can't post in that chat. Add it to the channel/group and make it an admin that can post messages.";
	if (status === 400 && /chat not found/i.test(description)) return "Telegram couldn't find that chat ID. Check the chat ID in the setup fields.";
	if (status === 400 && /message to (forward|copy) not found|message_id_invalid/i.test(description)) return BACKUP_MESSAGE_MISSING;
	return `Telegram refused the request: ${description}`;
}
/** Shown when a backup message no longer exists or none of the bots can see it. */
var BACKUP_MESSAGE_MISSING = "That backup message isn't in this Telegram chat any more (deleted, a wrong message number, or sent by a bot that isn't set up here). Pick a backup from the recent list, add the bot that made it under extra bots, or tap 'Backup now' on the device that has the data.";
/** Pure — true when an error means the Telegram message can't be found. */
function isBackupMessageMissing(e) {
	return e instanceof Error && e.message === "That backup message isn't in this Telegram chat any more (deleted, a wrong message number, or sent by a bot that isn't set up here). Pick a backup from the recent list, add the bot that made it under extra bots, or tap 'Backup now' on the device that has the data.";
}
/**
* Sends one archive as one logical backup: a single `sendDocument` when it
* fits, otherwise one `sendDocument` per ~19 MB part, each tagged with the
* same session id in its filename and caption. 429s wait for Telegram's own
* `retry_after`; extra bots are round-robined per part to spread the limit.
*/
/**
* Shared send loop: splits `bytes` into ~19 MB parts and posts each with
* `sendDocument`, retrying 429/5xx per Telegram's own backoff. Callers
* supply their own filename/caption naming (`uploadFullBackup` and
* `uploadYearArchive` each use a different, non-colliding name prefix) so
* the two archive kinds never get grouped together when restoring. This
* function only sends — remembering "last upload" pointers is the caller's
* job, since full backups and year archives keep separate pointers.
*/
async function findRecentTelegramDocumentMessage(token, chatId, fileName) {
	try {
		const updates = await callApi(token, "getUpdates", {
			limit: 100,
			allowed_updates: ["message", "channel_post"]
		});
		for (const update of updates ?? []) {
			const post = update.message ?? update.channel_post;
			if (String(post?.chat?.id ?? "") !== String(chatId)) continue;
			if (post?.document?.file_name === fileName && typeof post.message_id === "number" && post.document.file_id) return {
				messageId: post.message_id,
				fileId: post.document.file_id
			};
		}
	} catch {}
	return null;
}
async function uploadChunks(cfg, bytes, makeFileName, makeCaption, onProgress, signal) {
	const parts = splitIntoChunks(bytes);
	const messageIds = [];
	const botIndexes = [];
	const fileIds = [];
	let bytesDone = 0;
	for (let i = 0; i < parts.length; i++) {
		if (signal?.aborted) throw new DOMException("The backup was cancelled", "AbortError");
		const part = i + 1;
		onProgress?.({
			part,
			total: parts.length,
			phase: "uploading",
			bytesDone,
			bytesTotal: bytes.byteLength
		});
		const fileName = makeFileName(part, parts.length);
		const caption = makeCaption(part, parts.length);
		const token = botTokenForChunk(cfg, i);
		for (let attempt = 1;; attempt++) {
			const form = new FormData();
			form.append("chat_id", cfg.chatId);
			form.append("caption", caption);
			form.append("document", new Blob([parts[i].slice().buffer], { type: "application/zip" }), fileName);
			let res;
			try {
				res = await telegramFetch(`${API_ROOT}/bot${token}/sendDocument`, {
					method: "POST",
					body: form,
					...signal ? { signal } : {}
				}, { retryNetwork: false });
			} catch (networkError) {
				if (signal?.aborted || networkError?.name === "AbortError") throw abortError("The backup was cancelled");
				const recovered = await findRecentTelegramDocumentMessage(token, cfg.chatId, fileName);
				if (recovered != null) {
					messageIds.push(recovered.messageId);
					fileIds.push(recovered.fileId);
					botIndexes.push(i % (1 + (cfg.extraBotTokens ?? []).filter(Boolean).length));
					break;
				}
				if (attempt < 5) {
					await sleep(retryAfterMs(null, attempt), signal);
					continue;
				}
				throw networkError;
			}
			const body = await res.json().catch(() => null);
			if (res.ok && body?.ok) {
				bytesDone += parts[i].byteLength;
				onProgress?.({
					part,
					total: parts.length,
					phase: "uploading",
					bytesDone,
					bytesTotal: bytes.byteLength
				});
				if (typeof body.result?.message_id !== "number") throw new Error("Telegram accepted the backup upload but did not return a message ID; try the backup again.");
				messageIds.push(body.result.message_id);
				const uploadedFileId = body.result?.document?.file_id;
				if (!uploadedFileId) throw new Error("Telegram accepted the backup upload but did not return a document file_id; try the backup again.");
				fileIds.push(uploadedFileId);
				botIndexes.push(i % (1 + (cfg.extraBotTokens ?? []).filter(Boolean).length));
				break;
			}
			if (res.status >= 500 && attempt < 5) {
				const recovered = await findRecentTelegramDocumentMessage(token, cfg.chatId, fileName);
				if (recovered != null) {
					messageIds.push(recovered.messageId);
					fileIds.push(recovered.fileId);
					botIndexes.push(i % (1 + (cfg.extraBotTokens ?? []).filter(Boolean).length));
					break;
				}
				await sleep(retryAfterMs(body, attempt), signal);
				continue;
			}
			if (res.status === 429 && attempt < 5) {
				const waitMs = retryAfterMs(body, attempt);
				onProgress?.({
					part,
					total: parts.length,
					phase: "uploading",
					bytesDone,
					bytesTotal: bytes.byteLength,
					retry: {
						attempt,
						max: 5,
						retryAfterMs: waitMs
					}
				});
				await sleep(waitMs, signal);
				continue;
			}
			throw new Error(telegramErrorMessage(res.status, body));
		}
	}
	return {
		messageIds,
		botIndexes,
		fileIds,
		parts: parts.length
	};
}
var YEAR_ARCHIVE_NAME_PREFIX = "turf-ledger-year-archive";
/** Pure — the filename for one part of one year's archive. */
function yearArchiveFileName(year, session, part, total) {
	return total === 1 ? `${YEAR_ARCHIVE_NAME_PREFIX}-${year}-${session}.zip` : `${YEAR_ARCHIVE_NAME_PREFIX}-${year}-${session}.zip.part${part}of${total}`;
}
/** Pure — the caption every part of a year archive carries. */
function yearArchiveCaption(year, session, part, total, deviceLabel) {
	const who = deviceLabel ? ` from ${deviceLabel}` : "";
	return total === 1 ? `${YEAR_ARCHIVE_NAME_PREFIX} ${year} ${session}${who}` : `${YEAR_ARCHIVE_NAME_PREFIX} ${year} ${session}${who} part ${part}/${total}`;
}
var YEAR_ARCHIVE_LAST_UPLOAD_PREFIX = "ks:telegram-year-archive-last-";
function rememberLastYearArchiveUpload(info) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(`${YEAR_ARCHIVE_LAST_UPLOAD_PREFIX}${info.year}`, JSON.stringify(info));
	} catch {}
}
/**
* Sends one year's archive to Telegram, chunked the same way as a full
* backup. Used by `archive.ts` before it deletes that year's rows locally —
* the upload is the safety net that makes local deletion acceptable, so
* this throws (rather than failing silently) on any Telegram error.
*/
async function uploadYearArchiveImpl(cfg, year, archiveBytes, options = {}) {
	if (!isTelegramConfigured(cfg)) throw new Error("Add the bot token and chat ID before archiving a year to Telegram.");
	const session = options.session ?? sessionId();
	const deviceLabel = options.deviceLabel ?? cfg.deviceLabel ?? defaultDeviceLabel();
	const { messageIds, parts } = await uploadChunks(cfg, archiveBytes, (part, total) => yearArchiveFileName(year, session, part, total), (part, total) => yearArchiveCaption(year, session, part, total, deviceLabel), options.onProgress, options.signal);
	rememberLastYearArchiveUpload({
		year,
		session,
		total: parts,
		messageIds,
		at: (/* @__PURE__ */ new Date()).toISOString()
	});
	return {
		year,
		session,
		parts,
		messageIds
	};
}
var LAST_UPLOAD_KEY = "ks:telegram-backup-last";
var LAST_UPLOAD_HISTORY_KEY = "ks:telegram-backup-history";
function readUploadHistory() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(LAST_UPLOAD_HISTORY_KEY);
		return raw ? JSON.parse(raw) : [];
	} catch {
		return [];
	}
}
function rememberUploadHistory(info) {
	const history = [info, ...readUploadHistory().filter((x) => x?.session !== info.session)];
	try {
		if (typeof window !== "undefined") window.localStorage.setItem(LAST_UPLOAD_HISTORY_KEY, JSON.stringify(history));
	} catch {}
	return history;
}
async function pruneOldTelegramBackups(cfg, current) {
	const history = rememberUploadHistory(current);
	const stale = history.slice(7);
	for (const old of stale) for (let i = 0; i < old.messageIds.length; i++) {
		const token = botTokenForChunk(cfg, old.botIndexes?.[i] ?? 0);
		try {
			await callApi(token, "deleteMessage", {
				chat_id: cfg.chatId,
				message_id: old.messageIds[i]
			});
		} catch (e) {
			if (isMessageGoneError(e)) continue;
		}
	}
	try {
		if (typeof window !== "undefined") window.localStorage.setItem(LAST_UPLOAD_HISTORY_KEY, JSON.stringify(history.slice(0, 7)));
	} catch {}
}
function rememberLastUpload(info) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(LAST_UPLOAD_KEY, JSON.stringify(info));
	} catch {}
}
/** Pure — the remembered upload only if it belongs to this chat and is complete. */
function lastUploadForChat(last, chatId) {
	if (!last || last.messageIds.length !== last.total) return null;
	if (last.chatId && String(last.chatId) !== String(chatId)) return null;
	return last;
}
/** Drops the remembered upload after Telegram confirms its messages are gone. */
function forgetLastUpload() {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(LAST_UPLOAD_KEY);
	} catch {}
}
/** Forgets every Telegram message number this device remembers (last upload,
* upload history and yearly archive pointers). Used after the chat history
* was cleared, so stale numbers never point at deleted/wrong messages. */
function forgetAllTelegramPointers() {
	if (typeof window === "undefined") return;
	try {
		const ls = window.localStorage;
		const drop = [];
		for (let i = 0; i < ls.length; i++) {
			const k = ls.key(i);
			if (k && (k === LAST_UPLOAD_KEY || k === LAST_UPLOAD_HISTORY_KEY || k.startsWith(YEAR_ARCHIVE_LAST_UPLOAD_PREFIX))) drop.push(k);
		}
		for (const k of drop) ls.removeItem(k);
	} catch {}
}
/** Pure — true for Telegram "that message is gone" errors on delete/forward. */
function isMessageGoneError(e) {
	if (isBackupMessageMissing(e)) return true;
	const msg = e instanceof Error ? e.message : String(e ?? "");
	return /message to (delete|forward|copy) not found|message_id_invalid|message can't be deleted/i.test(msg);
}
/** Drops one remembered upload (by session) from the local history. */
function forgetUploadSession(session) {
	if (typeof window === "undefined") return;
	try {
		const left = readUploadHistory().filter((h) => h?.session !== session);
		window.localStorage.setItem(LAST_UPLOAD_HISTORY_KEY, JSON.stringify(left));
		if (readLastUpload()?.session === session) window.localStorage.removeItem(LAST_UPLOAD_KEY);
	} catch {}
}
function readLastUpload() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(LAST_UPLOAD_KEY);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}
var FORWARD_CLEANUP_KEY = "ks:telegram-forward-cleanup";
function readPendingForwards() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(FORWARD_CLEANUP_KEY);
		const list = raw ? JSON.parse(raw) : [];
		return Array.isArray(list) ? list : [];
	} catch {
		return [];
	}
}
function writePendingForwards(list) {
	if (typeof window === "undefined") return;
	try {
		if (list.length) window.localStorage.setItem(FORWARD_CLEANUP_KEY, JSON.stringify(list.slice(-50)));
		else window.localStorage.removeItem(FORWARD_CLEANUP_KEY);
	} catch {}
}
/** Only "not found" means a forwarded copy is already gone; "can't be deleted"
* is a real refusal (no permission) and must stay tracked. */
function isCopyAlreadyGone(e) {
	return /message to delete not found|message_id_invalid/i.test(e instanceof Error ? e.message : String(e ?? ""));
}
/** How many forwarded copies this device could not delete from the chat yet. */
function pendingForwardedCopies() {
	return readPendingForwards().length;
}
/**
* Reading a backup message works by forwarding it (the only Bot API way to
* learn its file_id). The forwarded copy must not pile up in the chat: delete
* it now (awaited, one retry); if Telegram refuses, remember it so a later
* sweep retries instead of silently leaving clutter behind.
*/
async function deleteForwardedCopy(cfg, token, messageId) {
	for (let attempt = 1; attempt <= 2; attempt++) try {
		await callApi(token, "deleteMessage", {
			chat_id: cfg.chatId,
			message_id: messageId
		}, { maxAttempts: 2 });
		return;
	} catch (e) {
		if (isCopyAlreadyGone(e)) return;
	}
	const pool = [cfg.botToken, ...(cfg.extraBotTokens ?? []).filter(Boolean)];
	const botIndex = Math.max(0, pool.indexOf(token));
	writePendingForwards([...readPendingForwards().filter((x) => !(x.id === messageId && x.chatId === String(cfg.chatId))), {
		id: messageId,
		botIndex,
		chatId: String(cfg.chatId)
	}]);
}
/** Best-effort retry of earlier failed deletions (bounded, cancellable). */
async function sweepForwardedCopies(cfg, signal) {
	const pool = [cfg.botToken, ...(cfg.extraBotTokens ?? []).filter(Boolean)];
	const left = [];
	for (const item of readPendingForwards().slice(0, 10)) {
		if (item.chatId !== String(cfg.chatId)) {
			left.push(item);
			continue;
		}
		const token = pool[item.botIndex];
		if (!token || signal?.aborted) {
			left.push(item);
			continue;
		}
		try {
			await callApi(token, "deleteMessage", {
				chat_id: cfg.chatId,
				message_id: item.id
			}, {
				signal,
				maxAttempts: 1
			});
		} catch (e) {
			if (!isCopyAlreadyGone(e)) left.push(item);
		}
	}
	writePendingForwards([...left, ...readPendingForwards().slice(10)]);
	return readPendingForwards().length;
}
/**
* Reads a backup message's document by forwarding it (the only Bot API way to
* get a file_id from a message number), silently, then deletes the forwarded
* copy so the chat isn't cluttered. Tries the preferred bot first, then every
* other configured bot, because bots only see messages they can access.
*/
async function readBackupMessage(cfg, messageId, preferredToken, signal, limits = {}) {
	const pool = [cfg.botToken, ...(cfg.extraBotTokens ?? []).filter(Boolean)];
	const order = preferredToken ? [preferredToken, ...pool.filter((t) => t !== preferredToken)] : pool;
	let goneError = null;
	let otherError = null;
	for (const token of order) {
		if (signal?.aborted) throw abortError();
		try {
			const fwd = await callApi(token, "forwardMessage", {
				chat_id: cfg.chatId,
				from_chat_id: cfg.chatId,
				message_id: messageId,
				disable_notification: true
			}, {
				signal,
				maxAttempts: limits.maxAttempts
			});
			if (typeof fwd?.message_id === "number") await deleteForwardedCopy(cfg, token, fwd.message_id);
			const doc = fwd?.document;
			if (doc?.file_id && doc.file_name) return {
				fileId: doc.file_id,
				fileName: doc.file_name,
				botToken: token
			};
			return null;
		} catch (e) {
			if (e?.name === "AbortError") throw e;
			if (isMessageGoneError(e)) goneError = e;
			else otherError = e;
		}
	}
	if (otherError) throw otherError;
	if (goneError) throw goneError;
	return null;
}
async function callApi(token, method, params, options = {}) {
	const maxAttempts = Math.max(1, options.maxAttempts ?? 5);
	for (let attempt = 1;; attempt++) {
		const res = await telegramFetch(`${API_ROOT}/bot${token}/${method}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(params)
		}, {
			signal: options.signal,
			maxAttempts
		});
		const body = await res.json().catch(() => null);
		if (res.ok && body?.ok) return body.result;
		if ((res.status === 429 || res.status >= 500) && attempt < maxAttempts) {
			const waitMs = retryAfterMs(body, attempt);
			try {
				options.onRetry?.({
					attempt,
					max: maxAttempts,
					retryAfterMs: waitMs
				});
			} catch {}
			await sleep(waitMs, options.signal);
			continue;
		}
		throw new Error(telegramErrorMessage(res.status, body));
	}
}
/** Downloads one document's bytes via `getFile` + the file endpoint. */
async function downloadChunk(token, fileId, options = {}) {
	const file = await callApi(token, "getFile", { file_id: fileId }, {
		signal: options.signal,
		onRetry: options.onRetry
	});
	if (!file?.file_path) throw new Error("Telegram didn't return a download path for that part.");
	const res = await telegramFetch(`${API_ROOT}/file/bot${token}/${file.file_path}`, void 0, { signal: options.signal });
	if (!res.ok) throw new Error(`Couldn't download a backup part (HTTP ${res.status}).`);
	const total = Number(res.headers.get("content-length") ?? "");
	if (!res.body) {
		const bytes = new Uint8Array(await res.arrayBuffer());
		options.onProgress?.(bytes.byteLength, Number.isFinite(total) ? total : void 0);
		return bytes;
	}
	const reader = res.body.getReader();
	const chunks = [];
	let done = 0;
	for (;;) {
		if (options.signal?.aborted) throw new DOMException("The Telegram restore was cancelled before data was written.", "AbortError");
		const part = await reader.read();
		if (part.done) break;
		if (part.value) {
			chunks.push(part.value);
			done += part.value.byteLength;
			options.onProgress?.(done, Number.isFinite(total) ? total : void 0);
		}
	}
	const bytes = new Uint8Array(done);
	let offset = 0;
	for (const chunk of chunks) {
		bytes.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return bytes;
}
/** One-line summary for the single post-restore toast. */
function restoreSummary(result) {
	const parts = [`${result.rowsRestored} record${result.rowsRestored === 1 ? "" : "s"}`, `${result.filesRestored} receipt photo${result.filesRestored === 1 ? "" : "s"}`];
	if (result.filesSkippedExisting > 0) parts.push(`${result.filesSkippedExisting} photo(s) already on this device`);
	if (result.filesSkippedUnmatched > 0) parts.push(`${result.filesSkippedUnmatched} photo(s) didn't match an expense`);
	if (result.filesCorrupted.length > 0) parts.push(`${result.filesCorrupted.length} photo(s) failed a checksum and were not restored`);
	return parts.join(" · ");
}
/**
* Builds a version-2 sharded full backup: photos stream out in per-month
* shards (capped by SHARD_MAX_PHOTOS and SHARD_MAX_BYTES), each shard zip
* is generated with `streamFiles` + STORE so peak memory stays at one
* shard's photos regardless of how many receipts exist. Each generated backup is self-contained. `lastManifest` is accepted for
* compatibility with older callers, but unchanged files are still included
* so the newest backup can always be restored independently.
*/
async function buildShardedFullBackup(deviceLabel = defaultDeviceLabel(), opts = {}) {
	opts.onProgress?.({ phase: "reading" });
	const snap = await db.transaction("r", [
		...DATA_TABLES.map((t) => table(t)),
		db.receipts,
		db.receipt_hashes
	], async () => ({
		tables: Object.fromEntries(await Promise.all(DATA_TABLES.map(async (t) => [t, await table(t).toArray()]))),
		expenses: await db.expenses.toArray(),
		investments: await db.investments.toArray(),
		bills: await db.bills.toArray(),
		receiptRows: await db.receipts.toArray(),
		hashRows: await db.receipt_hashes.toArray()
	}));
	const expenses = snap.expenses;
	const investments = snap.investments;
	const byPath = /* @__PURE__ */ new Map();
	for (const expense of expenses) if (expense.receipt_path) byPath.set(expense.receipt_path, expense);
	for (const bill of snap.bills) if (bill.receipt_path) byPath.set(bill.receipt_path, {
		id: bill.id,
		spent_at: bill.bill_date
	});
	const receiptRowsByPath = new Map(snap.receiptRows.map((r) => [r.path, r]));
	new Set([
		...expenses,
		...investments,
		...snap.bills
	].map((row) => row.receipt_path).filter((p) => !!p));
	const receiptMetaRows = [];
	const receiptItemsByPath = /* @__PURE__ */ new Map();
	for (const expense of expenses) {
		const path = typeof expense.receipt_path === "string" ? expense.receipt_path : "";
		if (!path) continue;
		if (!isSafeReceiptPath(path)) throw new Error(`Telegram backup aborted: unsafe receipt path "${path}".`);
		const row = receiptRowsByPath.get(path);
		receiptItemsByPath.set(path, {
			path,
			spent_at: expense.spent_at,
			size: row?.size ?? row?.blob?.size ?? 0,
			expense_id: expense.id
		});
	}
	for (const investment of investments) {
		const path = typeof investment.receipt_path === "string" ? investment.receipt_path : "";
		if (!path) continue;
		if (!isSafeReceiptPath(path)) throw new Error(`Telegram backup aborted: unsafe receipt path "${path}".`);
		const row = receiptRowsByPath.get(path);
		receiptItemsByPath.set(path, {
			path,
			spent_at: investment.investment_date,
			size: row?.size ?? row?.blob?.size ?? 0,
			expense_id: investment.id
		});
	}
	for (const bill of snap.bills) {
		const path = typeof bill.receipt_path === "string" ? bill.receipt_path : "";
		if (!path) continue;
		if (!isSafeReceiptPath(path)) throw new Error(`Telegram backup aborted: unsafe receipt path "${path}".`);
		const row = receiptRowsByPath.get(path);
		receiptItemsByPath.set(path, {
			path,
			spent_at: bill.bill_date,
			size: row?.size ?? row?.blob?.size ?? 0,
			expense_id: bill.id
		});
	}
	for (const r of snap.receiptRows) {
		if (!isSafeReceiptPath(r.path)) throw new Error(`Telegram backup aborted: unsafe receipt path "${r.path}".`);
		receiptMetaRows.push({
			path: r.path,
			size: r.size ?? r.blob?.size ?? 0,
			created_at: r.created_at
		});
		if (!receiptItemsByPath.has(r.path)) receiptItemsByPath.set(r.path, {
			path: r.path,
			spent_at: byPath.get(r.path)?.spent_at ?? r.created_at.slice(0, 10),
			size: r.size ?? r.blob?.size ?? 0
		});
	}
	const receiptItems = [...receiptItemsByPath.values()];
	const normalizedReceiptKeys = /* @__PURE__ */ new Set();
	for (const item of receiptItems) {
		const key = item.path.normalize("NFC").toLowerCase();
		if (normalizedReceiptKeys.has(key)) throw new Error(`Telegram backup aborted: receipt paths collide by case/Unicode normalization ("${item.path}").`);
		normalizedReceiptKeys.add(key);
	}
	const hashRows = snap.hashRows;
	const allReceiptPaths = new Set(snap.receiptRows.map((r) => r.path));
	for (const hash of hashRows) {
		if (!allReceiptPaths.has(hash.path)) throw new Error(`Cannot build sharded full backup: receipt hash "${hash.path}" is orphaned.`);
		if (!receiptRowsByPath.has(hash.path)) throw new Error(`Cannot build sharded full backup: receipt hash "${hash.path}" has no receipt metadata row.`);
	}
	const hashes = new Map(hashRows.map((h) => [h.path, h.sha256]));
	let planned = planReceiptShards(receiptItems);
	if (planned.length === 0) planned.push([]);
	const JSZip = await loadJSZip();
	const shardBytes = [];
	const shardHashes = [];
	const shardPhotoCounts = [];
	const files = [];
	const missingFiles = [];
	const created = (/* @__PURE__ */ new Date()).toISOString();
	const backupId = crypto.randomUUID();
	const tables = snap.tables;
	const allSettings = captureLocalSettings();
	const theme = {};
	const layout = {};
	for (const [k, v] of Object.entries(allSettings)) {
		if (k.startsWith("app-theme-")) theme[k] = v;
		if (k.startsWith("ks:layout-") || k === "ks:settings-order-version" || k === "ks:nav-order-version") layout[k] = v;
	}
	const localSettings = allSettings;
	const unavailable = /* @__PURE__ */ new Set();
	for (const item of receiptItems) try {
		const bytes = await readReceiptBytes(item.path);
		const known = hashes.get(item.path);
		if (known && (await sha256Hex(bytes)).toLowerCase() !== known.toLowerCase()) unavailable.add(item.path);
	} catch {
		unavailable.add(item.path);
	}
	if (unavailable.size) {
		for (const row of tables["expenses"] ?? []) if (typeof row["receipt_path"] === "string" && unavailable.has(row["receipt_path"])) row["receipt_path"] = null;
		for (const row of tables["investments"] ?? []) if (typeof row["receipt_path"] === "string" && unavailable.has(row["receipt_path"])) row["receipt_path"] = null;
		for (const row of tables["bills"] ?? []) if (typeof row["receipt_path"] === "string" && unavailable.has(row["receipt_path"])) row["receipt_path"] = null;
	}
	missingFiles.push(...unavailable);
	planned = planReceiptShards(receiptItems.filter((x) => !unavailable.has(x.path)));
	if (planned.length === 0) planned.push([]);
	for (let i = 0; i < planned.length; i++) {
		const zip = new JSZip();
		const shardFiles = [];
		for (const path of planned[i]) {
			const expense = byPath.get(path);
			const known = hashes.get(path);
			let bytes;
			try {
				bytes = await readReceiptBytes(path);
			} catch {
				missingFiles.push(path);
				continue;
			}
			const actual = await sha256Hex(bytes);
			if (known && actual.toLowerCase() !== known.toLowerCase()) {
				missingFiles.push(path);
				continue;
			}
			zip.file(path, bytes);
			const entry = buildFileEntry({
				path,
				expense_id: expense?.id
			}, actual);
			shardFiles.push(entry);
			files.push(entry);
		}
		const manifest = {
			format: FULL_BACKUP_FORMAT,
			version: 2,
			shard: i + 1,
			shardCount: planned.length,
			created_at: created,
			device_label: deviceLabel,
			backup_id: backupId,
			schema_version: db.verno,
			app_version: {
				"BASE_URL": "/",
				"DEV": false,
				"MODE": "production",
				"PROD": true,
				"SSR": true,
				"TSS_DEV_SERVER": "false",
				"TSS_DEV_SSR_STYLES_BASEPATH": "/",
				"TSS_DEV_SSR_STYLES_ENABLED": "true",
				"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
				"TSS_INLINE_CSS_ENABLED": "false",
				"TSS_ROUTER_BASEPATH": "",
				"TSS_SERVER_FN_BASE": "/_serverFn/"
			}["VITE_APP_VERSION"] ?? "r17",
			files: shardFiles,
			tables: i === 0 ? {
				...tables,
				receipts: receiptMetaRows,
				receipt_hashes: hashRows
			} : null,
			theme: i === 0 ? theme : void 0,
			layout: i === 0 ? layout : void 0,
			localSettings: i === 0 ? localSettings : void 0
		};
		zip.file(MANIFEST_NAME, JSON.stringify(manifest));
		const builtShard = await zip.generateAsync({
			type: "uint8array",
			streamFiles: true,
			compression: "STORE"
		});
		if (builtShard.length > 19922891) throw new Error(`Shard ${i + 1} is ${Math.ceil(builtShard.length / 1048576)} MiB after packaging; reduce the receipt size or use the regular disk backup path.`);
		shardPhotoCounts.push(shardFiles.length);
		shardHashes.push(await sha256Hex(builtShard));
		if (opts.collectShards !== false) shardBytes.push(builtShard);
		await opts.onShardBuilt?.(builtShard, i + 1, planned.length);
		await opts.onShard?.(i + 1, planned.length);
	}
	return {
		top: {
			format: "turf-snack-ledger-full-manifest",
			version: 2,
			created_at: created,
			device_label: deviceLabel,
			shardCount: planned.length,
			shards: shardHashes.map((sha256, i) => ({
				index: i + 1,
				sha256,
				photoCount: shardPhotoCounts[i] ?? 0
			})),
			files,
			backup_id: backupId,
			schema_version: db.verno,
			app_version: {
				"BASE_URL": "/",
				"DEV": false,
				"MODE": "production",
				"PROD": true,
				"SSR": true,
				"TSS_DEV_SERVER": "false",
				"TSS_DEV_SSR_STYLES_BASEPATH": "/",
				"TSS_DEV_SSR_STYLES_ENABLED": "true",
				"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
				"TSS_INLINE_CSS_ENABLED": "false",
				"TSS_ROUTER_BASEPATH": "",
				"TSS_SERVER_FN_BASE": "/_serverFn/"
			}["VITE_APP_VERSION"] ?? "r17",
			theme,
			layout,
			localSettings,
			...missingFiles.length ? {
				partial: true,
				warnings: [`${missingFiles.length} receipt photo(s) were omitted or unreadable`]
			} : {}
		},
		shardBytes,
		missingFiles
	};
}
var SHARDED_BACKUP_PREFIX = "turf-ledger-full-shard";
var SHARDED_MANIFEST_PREFIX = "turf-ledger-full-manifest";
function shardedShardFileName(session, index, total) {
	return `${SHARDED_BACKUP_PREFIX}-${session}.shard${index}of${total}.bin`;
}
function shardedManifestFileName(session) {
	return `${SHARDED_MANIFEST_PREFIX}-${session}.json`;
}
function parseShardedShardName(name) {
	const m = new RegExp(`^${SHARDED_BACKUP_PREFIX}-(.+?)\\.shard(\\d+)of(\\d+)\\.bin$`).exec(name);
	if (!m) return null;
	const index = Number(m[2]), total = Number(m[3]);
	if (!Number.isInteger(index) || !Number.isInteger(total) || index < 1 || index > total) return null;
	return {
		session: m[1],
		index,
		total
	};
}
function parseShardedManifestName(name) {
	const m = new RegExp(`^${SHARDED_MANIFEST_PREFIX}-(.+?)\\.json$`).exec(name);
	return m ? { session: m[1] } : null;
}
/** Uploads the actual R3 shards to Telegram. Each shard is independently
* encrypted before transport, so restore can download/decrypt/verify one
* shard at a time instead of rebuilding one multi-GB archive in memory. */
/** Set by the sharded upload when the manifest could not be pinned, so the
* backup log can record a warning instead of a silent success. */
var lastPinWarning = null;
async function uploadShardedFullBackupImpl(cfg, deviceLabel = cfg.deviceLabel ?? defaultDeviceLabel(), onProgress, signal) {
	lastPinWarning = null;
	if (!isTelegramConfigured(cfg)) throw new Error("Add the bot token and chat ID before backing up to Telegram.");
	const session = sessionId();
	const messageIds = [];
	const botIndexes = [];
	const shardFileIds = [];
	try {
		const built = await buildShardedFullBackup(deviceLabel, {
			collectShards: false,
			onShardBuilt: async (plainShard, index, total) => {
				onProgress?.({
					shard: index,
					total,
					phase: "encrypting",
					bytesDone: 0,
					bytesTotal: plainShard.byteLength
				});
				const encrypted = await encryptFullBackupBytes(plainShard);
				if (encrypted.length > 19922944) throw new Error(`Encrypted shard ${index} exceeds the single-document Telegram limit; the shard must be smaller before encryption.`);
				const { messageIds: ids, botIndexes: indexes, fileIds } = await uploadChunks(cfg, encrypted, () => shardedShardFileName(session, index, total), () => `Sharded full backup ${session} shard ${index}/${total} from ${deviceLabel}`, (progress) => onProgress?.({
					shard: index,
					total,
					phase: progress.phase,
					bytesDone: progress.bytesDone,
					bytesTotal: progress.bytesTotal,
					retry: progress.retry
				}), signal);
				messageIds.push(...ids);
				botIndexes.push(...indexes);
				shardFileIds.push(...fileIds);
			},
			onShard: onProgress ? (done, total) => onProgress({
				shard: done,
				total
			}) : void 0
		});
		if (built.missingFiles.length > 0) console.warn(`Telegram backup is partial: ${built.missingFiles.length} receipt photo(s) were omitted.`, built.missingFiles);
		const shardMessageIds = [...messageIds];
		const shardBotIndexes = [...botIndexes];
		if (shardMessageIds.length !== built.top.shardCount || shardBotIndexes.length !== built.top.shardCount || shardFileIds.length !== built.top.shardCount) throw new Error("Telegram backup did not receive exactly one message ID for each shard; refusing to publish an incomplete manifest.");
		const manifestTop = {
			...built.top,
			telegram: {
				shardMessageIds,
				shardBotIndexes,
				shardFileIds
			}
		};
		const manifestBytes = new TextEncoder().encode(JSON.stringify(manifestTop));
		const encryptedManifest = await encryptFullBackupBytes(manifestBytes);
		if (encryptedManifest.length > 19922944) throw new Error(`Encrypted sharded-backup manifest is ${Math.ceil(encryptedManifest.length / 1048576)} MiB and exceeds the single-document Telegram limit.`);
		const { messageIds: manifestIds, botIndexes: manifestBotIndexes } = await uploadChunks(cfg, encryptedManifest, () => shardedManifestFileName(session), () => `Sharded full backup ${session} manifest from ${deviceLabel}`);
		messageIds.push(...manifestIds);
		botIndexes.push(...manifestBotIndexes);
		const manifestMessageId = manifestIds.at(-1);
		if (typeof manifestMessageId === "number") try {
			await callApi(botTokenForChunk(cfg, manifestBotIndexes.at(-1) ?? 0), "pinChatMessage", {
				chat_id: cfg.chatId,
				message_id: manifestMessageId,
				disable_notification: true
			});
		} catch (e) {
			console.warn("Telegram manifest pin failed; exact message ID remains available.", e);
			lastPinWarning = redact(e instanceof Error ? e.message : String(e));
		}
		if (typeof manifestMessageId !== "number") throw new Error("Telegram backup manifest upload completed without a message ID.");
		const uploadInfo = {
			session,
			total: messageIds.length,
			messageIds,
			botIndexes,
			chatId: String(cfg.chatId),
			at: (/* @__PURE__ */ new Date()).toISOString()
		};
		rememberLastUpload(uploadInfo);
		if (built.missingFiles.length === 0) pruneOldTelegramBackups(cfg, uploadInfo);
		else rememberUploadHistory(uploadInfo);
		return {
			session,
			shardCount: built.top.shardCount,
			messageIds,
			manifestMessageId,
			missingFiles: built.missingFiles
		};
	} catch (error) {
		if (error instanceof DOMException && error.name === "AbortError" && messageIds.length) for (let i = 0; i < messageIds.length; i++) try {
			await callApi(botTokenForChunk(cfg, botIndexes[i] ?? i), "deleteMessage", {
				chat_id: cfg.chatId,
				message_id: messageIds[i]
			});
		} catch {}
		throw error;
	}
}
async function uploadYearArchive(cfg, year, archiveBytes, options = {}) {
	const op = beginOp("telegram-year-archive", `Uploading ${year} archive`);
	let retries = 0;
	let retryAfterMs;
	const wrappedOptions = {
		...options,
		onProgress: (progress) => {
			if (progress.retry) {
				retries = Math.max(retries, progress.retry.attempt);
				retryAfterMs = progress.retry.retryAfterMs;
			}
			options.onProgress?.(progress);
		}
	};
	try {
		const result = await uploadYearArchiveImpl(cfg, year, archiveBytes, wrappedOptions);
		op.finish("success", `Year ${year} archive uploaded`, {
			parts: {
				done: result.parts,
				total: result.parts
			},
			bytes: archiveBytes.byteLength,
			encrypted: true,
			...retries ? {
				retries,
				retryAfterMs
			} : {}
		});
		return result;
	} catch (e) {
		op.finish("error", `Year ${year} archive upload failed`, {
			errorCode: errorCodeFor(e),
			errorMessage: redact(e instanceof Error ? e.message : String(e)),
			...retries ? {
				retries,
				retryAfterMs
			} : {}
		});
		throw e;
	}
}
async function uploadShardedFullBackup(cfg, deviceLabel = cfg.deviceLabel ?? defaultDeviceLabel(), onProgress, options = {}) {
	const op = options.log === false ? null : beginOp("telegram-upload", "Telegram backup upload");
	try {
		const result = await withMigrationLock(() => uploadShardedFullBackupImpl(cfg, deviceLabel, onProgress, options.signal));
		const pinNote = lastPinWarning;
		op?.finish(pinNote ? "warning" : "success", pinNote ? "Backup uploaded but could not be pinned; a new device will need the message ID" : "Telegram backup completed", {
			parts: {
				done: result.shardCount,
				total: result.shardCount
			},
			encrypted: true,
			...pinNote ? { errorMessage: pinNote } : {}
		});
		return result;
	} catch (e) {
		op?.finish("error", "Telegram backup failed", {
			errorCode: errorCodeFor(e),
			errorMessage: redact(e instanceof Error ? e.message : String(e))
		});
		throw e;
	}
}
function latestCompleteShardedSet(documents) {
	const sets = /* @__PURE__ */ new Map();
	for (const doc of documents) {
		const man = parseShardedManifestName(doc.fileName);
		if (man) {
			const set = sets.get(man.session) ?? {
				session: man.session,
				manifest: doc,
				shards: []
			};
			set.manifest = doc;
			sets.set(man.session, set);
			continue;
		}
		const shard = parseShardedShardName(doc.fileName);
		if (!shard) continue;
		const set = sets.get(shard.session) ?? {
			session: shard.session,
			manifest: null,
			shards: []
		};
		set.total = set.total ?? shard.total;
		if (set.total !== shard.total) continue;
		if (!set.shards.some((x) => x.fileName === doc.fileName)) set.shards.push(doc);
		sets.set(shard.session, set);
	}
	return [...sets.values()].filter((x) => x.manifest && x.total != null && x.shards.length === x.total).sort((a, b) => (Math.max(...xIds(a)) || 0) - (Math.max(...xIds(b)) || 0)).at(-1) ?? null;
	function xIds(x) {
		return [x.manifest.messageId ?? 0, ...x.shards.map((s) => s.messageId ?? 0)];
	}
}
/**
* Replacement-device restore path. Telegram does not expose arbitrary chat
* history through the Bot API, so a historical backup cannot be discovered
* reliably with getUpdates alone. The user can paste the Telegram message ID
* (or a t.me/c/.../<message> link) of the backup manifest. We fetch exactly
* that message, read its session, then use getUpdates for the shard set only
* when those messages are still available; otherwise the manifest must carry
* the shard message IDs. Current uploads therefore also store the shard
* message IDs in a sidecar manifest index message.
*/
function parseTelegramMessageLocator(input) {
	const value = input.trim();
	if (/^\d+$/.test(value)) return Number(value);
	const match = value.match(/(?:^|\/)\d+$/);
	if (!match) throw new Error("Enter a Telegram backup message ID or a copied Telegram message link.");
	const id = Number(match[0].slice(1));
	if (!Number.isSafeInteger(id) || id <= 0) throw new Error("Invalid Telegram message ID.");
	return id;
}
/** Decrypts with the typed passphrase when given, else this device's saved one. */
function decryptWith(passphrase, bytes) {
	return decryptFullBackupBytes(bytes, passphrase || void 0);
}
/** Errors that must reach the UI untouched (never swallowed by a fallback). */
function isPassphraseOrAbort(e) {
	return e instanceof WrongPassphraseError || e instanceof NoPassphraseSetError || e instanceof DOMException && e.name === "AbortError";
}
/** Selection errors are per-item and actionable: the picked message is bad,
* the rest of the list and the saved-file fallback are untouched. */
var BackupSelectionError = class extends Error {
	code;
	constructor(code, message) {
		super(message);
		this.name = "BackupSelectionError";
		this.code = code;
	}
};
/** True when the picked message itself is unusable (stale/wrong), as opposed
* to a passphrase, network or cancel problem. */
function isStaleSelectionError(e) {
	return e instanceof BackupSelectionError || isMessageGoneError(e);
}
var STALE_SELECTION_HELP = "Pick another backup from the list, tap Refresh, paste the message link of the backup's manifest, or restore from a saved backup file.";
async function fetchShardedFullBackupByMessage(cfg, messageLocator, options = {}) {
	if (!isTelegramConfigured(cfg)) throw new Error("Add the bot token and chat ID before restoring from Telegram.");
	const messageId = parseTelegramMessageLocator(messageLocator);
	let staleError = null;
	let hardError = null;
	const note = (e) => {
		if (isStaleSelectionError(e)) staleError = e;
		else hardError = e;
	};
	const tokens = [cfg.botToken, ...(cfg.extraBotTokens ?? []).filter(Boolean)];
	for (let botIndex = 0; botIndex < tokens.length; botIndex++) {
		const token = tokens[botIndex];
		try {
			const fwd = await readBackupMessage({
				...cfg,
				extraBotTokens: [],
				botToken: token
			}, messageId, token, options.signal);
			if (!fwd) {
				note(new BackupSelectionError("not-a-backup", `Message ${messageId} isn't a backup file in this chat. ${STALE_SELECTION_HELP}`));
				continue;
			}
			const doc = {
				file_id: fwd.fileId,
				file_name: fwd.fileName
			};
			const parsedManifest = parseShardedManifestName(doc.file_name);
			if (!parsedManifest) {
				note(new BackupSelectionError("shard-not-manifest", `Message ${messageId} is a backup part, not the backup's main file. ${STALE_SELECTION_HELP}`));
				continue;
			}
			const manifestBytes = await downloadChunk(token, doc.file_id, {
				signal: options.signal,
				onRetry: (retry) => options.onProgress?.({
					phase: "downloading",
					retry
				})
			});
			const top = JSON.parse(new TextDecoder().decode(await decryptWith(options.passphrase, manifestBytes)));
			if (top.version !== 2 || !Number.isInteger(top.shardCount) || top.shardCount < 1) throw new Error("Telegram backup manifest is invalid.");
			if (top.telegram && Array.isArray(top.telegram.shardFileIds) && top.telegram.shardFileIds.length === top.shardCount) {
				const shardIds = top.telegram.shardMessageIds ?? [];
				const shardBots = top.telegram.shardBotIndexes ?? [];
				const shardFiles = top.telegram.shardFileIds;
				const ordered = [];
				for (let i = 0; i < shardIds.length; i++) {
					const shardToken = tokens[Number.isInteger(shardBots[i]) ? shardBots[i] : 0];
					if (!shardToken) throw new Error(`Telegram backup references an unavailable bot for shard ${i + 1}.`);
					const shardFileId = shardFiles[i];
					const shardDocName = shardedShardFileName(parsedManifest.session, i + 1, top.shardCount);
					const parsed = parseShardedShardName(shardDocName);
					if (!shardFileId || !parsed) throw new Error(`Telegram backup shard ${i + 1} could not be opened.`);
					if (!parsed || parsed.session !== parsedManifest.session || parsed.index !== i + 1 || parsed.total !== top.shardCount) throw new Error(`Telegram backup shard ${i + 1} does not match the selected manifest.`);
					ordered.push({
						fileName: shardDocName,
						fileId: shardFileId,
						messageId: shardIds[i],
						botToken: shardToken
					});
				}
				return {
					session: parsedManifest.session,
					top,
					shards: telegramShardSource({
						ordered,
						token,
						session: parsedManifest.session,
						top,
						passphrase: options.passphrase,
						signal: options.signal,
						onProgress: options.onProgress
					})
				};
			}
			const found = [];
			for (const discoveryToken of tokens) {
				let offset;
				for (;;) {
					const updates = await callApi(discoveryToken, "getUpdates", {
						...offset == null ? {} : { offset },
						limit: 100,
						allowed_updates: ["message", "channel_post"]
					});
					for (const update of updates ?? []) {
						const post = update.message ?? update.channel_post;
						const d = post?.document;
						if (!d?.file_id || !d.file_name || String(post?.chat?.id ?? "") !== String(cfg.chatId)) continue;
						if (parseShardedShardName(d.file_name)?.session === parsedManifest.session) found.push({
							fileName: d.file_name,
							fileId: d.file_id,
							messageId: post?.message_id,
							botToken: discoveryToken
						});
					}
					if (!updates || updates.length < 100) break;
					const ids = updates.map((u) => u.update_id).filter((x) => Number.isInteger(x));
					if (!ids.length) break;
					offset = Math.max(...ids) + 1;
				}
			}
			const set = latestCompleteShardedSet([{
				fileName: doc.file_name,
				fileId: doc.file_id,
				messageId,
				botToken: token
			}, ...found]);
			if (!set) throw new Error("This older Telegram backup has no durable shard index and its shard messages are no longer in Telegram bot update history. Create a fresh R17 backup on the original device.");
			const ordered = [...set.shards].sort((a, b) => parseShardedShardName(a.fileName).index - parseShardedShardName(b.fileName).index);
			return {
				session: set.session,
				top,
				shards: telegramShardSource({
					ordered,
					token,
					session: parsedManifest.session,
					top,
					passphrase: options.passphrase,
					signal: options.signal,
					onProgress: options.onProgress
				})
			};
		} catch (error) {
			if (isPassphraseOrAbort(error)) throw error;
			note(error);
			if (botIndex === tokens.length - 1) throw hardError ?? staleError;
		}
	}
	const final = hardError ?? staleError;
	throw final instanceof Error ? final : /* @__PURE__ */ new Error("Telegram backup message could not be opened with the configured bot(s).");
}
async function fetchLatestShardedFullBackupImpl(cfg, options = {}) {
	if (!isTelegramConfigured(cfg)) throw new Error("Add the bot token and chat ID before restoring from Telegram.");
	if (options.signal?.aborted) throw new DOMException("The Telegram restore was cancelled before data was written.", "AbortError");
	const tokens = [cfg.botToken, ...(cfg.extraBotTokens ?? []).filter(Boolean)];
	const found = [];
	let pinnedFailure = null;
	for (const token of tokens) try {
		const doc = (await callApi(token, "getChat", { chat_id: cfg.chatId })).pinned_message?.document;
		if (doc?.file_id && doc.file_name) {
			const parsed = parseShardedManifestName(doc.file_name);
			if (parsed) {
				const manifestBytes = await downloadChunk(token, doc.file_id, {
					signal: options.signal,
					onRetry: (retry) => options.onProgress?.({
						phase: "downloading",
						retry
					})
				});
				const top = JSON.parse(new TextDecoder().decode(await decryptWith(options.passphrase, manifestBytes)));
				if (!(top.version === 2 && top.telegram?.shardFileIds?.length === top.shardCount)) pinnedFailure = "The pinned backup is an older format without shard locators.";
				if (top.version === 2 && top.telegram?.shardFileIds?.length === top.shardCount) {
					const ordered = top.telegram.shardFileIds.map((fileId, i) => ({
						fileName: shardedShardFileName(parsed.session, i + 1, top.shardCount),
						fileId,
						messageId: top.telegram?.shardMessageIds?.[i],
						botToken: botTokenForChunk(cfg, top.telegram?.shardBotIndexes?.[i] ?? 0)
					}));
					return {
						session: parsed.session,
						top,
						shards: telegramShardSource({
							ordered,
							token,
							session: parsed.session,
							top,
							passphrase: options.passphrase,
							signal: options.signal,
							onProgress: options.onProgress
						})
					};
				}
			}
		}
	} catch (e) {
		if (isPassphraseOrAbort(e)) throw e;
		pinnedFailure = e instanceof Error ? e.message : String(e);
		console.warn("Pinned Telegram manifest discovery failed; falling back to legacy discovery.", e);
	}
	for (const token of tokens) {
		let offset;
		for (;;) {
			const updates = await callApi(token, "getUpdates", {
				...offset == null ? {} : { offset },
				limit: 100,
				allowed_updates: ["message", "channel_post"]
			});
			for (const update of updates ?? []) {
				const post = update.message ?? update.channel_post;
				const doc = post?.document;
				if (!post || !doc?.file_id || !doc.file_name || String(post.chat?.id ?? "") !== String(cfg.chatId)) continue;
				if (!parseShardedShardName(doc.file_name) && !parseShardedManifestName(doc.file_name)) continue;
				found.push({
					fileName: doc.file_name,
					fileId: doc.file_id,
					...typeof post.message_id === "number" ? { messageId: post.message_id } : {},
					botToken: token
				});
			}
			if (!updates || updates.length < 100) break;
			const ids = updates.map((u) => u.update_id).filter((x) => Number.isInteger(x));
			if (!ids.length) break;
			offset = Math.max(...ids) + 1;
		}
	}
	let set = latestCompleteShardedSet(found);
	if (!set) {
		const last = lastUploadForChat(readLastUpload(), cfg.chatId);
		if (last) {
			const docs = [];
			for (let i = 0; i < last.messageIds.length; i++) {
				const token = botTokenForChunk(cfg, last.botIndexes?.[i] ?? i);
				try {
					const doc = await readBackupMessage(cfg, last.messageIds[i], token);
					if (doc) docs.push({
						fileName: doc.fileName,
						fileId: doc.fileId,
						messageId: last.messageIds[i],
						botToken: doc.botToken
					});
				} catch (e) {
					if (isBackupMessageMissing(e)) forgetLastUpload();
				}
			}
			set = latestCompleteShardedSet(docs);
		}
	}
	if (!set) throw new Error("No complete sharded backup found in that Telegram chat. The backup may be older than Telegram update history or was not completed." + (pinnedFailure ? ` (Pinned backup could not be opened: ${pinnedFailure})` : ""));
	const topBytes = await downloadChunk(set.manifest.botToken ?? cfg.botToken, set.manifest.fileId);
	const top = JSON.parse(new TextDecoder().decode(await decryptWith(options.passphrase, topBytes)));
	if (top.version !== 2 || top.shardCount !== set.shards.length) throw new Error("Sharded backup manifest is incomplete or invalid.");
	const shards = telegramShardSource({
		ordered: [...set.shards].sort((a, b) => parseShardedShardName(a.fileName).index - parseShardedShardName(b.fileName).index),
		token: cfg.botToken,
		session: set.session,
		top,
		passphrase: options.passphrase,
		signal: options.signal,
		onProgress: options.onProgress
	});
	return {
		session: set.session,
		top,
		shards
	};
}
var RESTORE_CACHE_DIR = "tg-restore";
var safeSegment = (v) => v.replace(/[^A-Za-z0-9_-]/g, "_");
/**
* A cache file is `<64 hex chars: sha256 of the payload><payload>`. The
* payload is the shard exactly as Telegram sent it (encrypted). It is only
* written after the shard decrypted AND matched the manifest checksum.
*/
async function readCachedShard(path) {
	try {
		const { appDocumentExists, readAppDocument } = await import("./desktop-dn9qHbF3.mjs").then((n) => n.l).then((n) => n.c);
		if (!await appDocumentExists(path)) return null;
		const file = await readAppDocument(path);
		if (file.length <= 64) return null;
		const header = new TextDecoder().decode(file.subarray(0, 64));
		const payload = file.subarray(64);
		return (await sha256Hex(payload)).toLowerCase() === header.toLowerCase() ? payload : null;
	} catch {
		return null;
	}
}
async function writeCachedShard(path, payload) {
	try {
		const { saveToAppDocuments } = await import("./desktop-dn9qHbF3.mjs").then((n) => n.l).then((n) => n.c);
		const header = new TextEncoder().encode(await sha256Hex(payload));
		const file = new Uint8Array(header.length + payload.length);
		file.set(header, 0);
		file.set(payload, header.length);
		await saveToAppDocuments(path, file);
	} catch {}
}
/** Removes every cached restore shard. Safe to call at any time. */
async function clearTelegramRestoreCache() {
	try {
		const { getAppDocsBaseForInternalUse } = await import("./desktop-dn9qHbF3.mjs").then((n) => n.l).then((n) => n.c);
		const { remove } = await import("../_libs/tauri-apps__plugin-fs.mjs").then((n) => n.t);
		const { baseDir } = await getAppDocsBaseForInternalUse();
		await remove(`TurfApp/${RESTORE_CACHE_DIR}`, {
			baseDir,
			recursive: true
		});
	} catch {}
}
var cacheSessionCleared = null;
/**
* Builds the shard source for a Telegram restore: one place for download,
* decrypt, checksum, disk cache and a one-shard lookahead (shard n+1 downloads
* while shard n is being restored).
*/
function telegramShardSource(args) {
	const { ordered, token, session, top, passphrase, signal, onProgress } = args;
	const inflight = /* @__PURE__ */ new Map();
	const cancelled = () => new DOMException("The Telegram restore was cancelled before data was written.", "AbortError");
	const load = async (index) => {
		const shard = ordered[index];
		const expected = top.shards?.[index]?.sha256?.toLowerCase();
		const idHash = (await sha256Hex(new TextEncoder().encode(shard.fileId))).slice(0, 16);
		const path = `${RESTORE_CACHE_DIR}/${safeSegment(session)}/${index + 1}-${idHash}.bin`;
		if (cacheSessionCleared !== session) {
			await clearTelegramRestoreCache();
			cacheSessionCleared = session;
		}
		const cached = await readCachedShard(path);
		if (cached) try {
			const plain = await decryptWith(passphrase, cached);
			if (!expected || (await sha256Hex(plain)).toLowerCase() === expected) return plain;
		} catch (e) {
			if (isPassphraseOrAbort(e)) throw e;
		}
		const encrypted = await downloadChunk(shard.botToken ?? token, shard.fileId, {
			signal,
			onRetry: (retry) => onProgress?.({
				phase: "downloading",
				retry
			})
		});
		const plain = await decryptWith(passphrase, encrypted);
		if (!expected || (await sha256Hex(plain)).toLowerCase() === expected) await writeCachedShard(path, encrypted);
		return plain;
	};
	const start = (index) => {
		let p = inflight.get(index);
		if (!p) {
			p = load(index);
			inflight.set(index, p);
			p.catch(() => void 0);
		}
		return p;
	};
	return { fetch: async (index) => {
		if (signal?.aborted) throw cancelled();
		if (!ordered[index]) return null;
		const current = start(index);
		if (ordered[index + 1]) start(index + 1);
		try {
			return await current;
		} finally {
			inflight.delete(index);
		}
	} };
}
var telegramRestoreJournalKey = (backupId) => `__telegram_restore__:${backupId}`;
async function readTelegramRestoreJournal(backupId) {
	if (!backupId) return null;
	const row = await db.app_settings.get(telegramRestoreJournalKey(backupId));
	if (!row || typeof row.value !== "string") return null;
	try {
		const parsed = JSON.parse(row.value);
		return parsed.backupId === backupId && Array.isArray(parsed.completedShards) && Array.isArray(parsed.completedPhotos) ? parsed : null;
	} catch {
		return null;
	}
}
async function writeTelegramRestoreJournal(journal) {
	await db.app_settings.put({
		key: telegramRestoreJournalKey(journal.backupId),
		value: JSON.stringify({
			...journal,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		})
	});
}
var telegramSnapshotKey = (backupId) => `__telegram_restore_snapshot__:${backupId}`;
async function writeTelegramRecoverySnapshot(backupId, tables) {
	const key = telegramSnapshotKey(backupId);
	await db.app_settings.put({
		key,
		value: JSON.stringify({ tables })
	});
}
async function readTelegramRecoverySnapshot(backupId) {
	const row = await db.app_settings.get(telegramSnapshotKey(backupId));
	if (!row || typeof row.value !== "string") return null;
	try {
		const parsed = JSON.parse(row.value);
		return parsed.tables && typeof parsed.tables === "object" ? parsed.tables : null;
	} catch {
		return null;
	}
}
async function deleteTelegramRecoverySnapshot(backupId) {
	await db.app_settings.delete(telegramSnapshotKey(backupId));
}
/** Recover a Telegram restore that was interrupted by process death. The
* snapshot contains only DB metadata; receipt bytes are never copied.
* Incoming photos are removed from the journaled in-flight/completed set,
* while pre-existing paths are preserved. */
async function recoverPendingTelegramRestoreSessions() {
	const rows = await db.app_settings.toArray();
	for (const row of rows) {
		if (!row.key.startsWith("__telegram_restore__:") || typeof row.value !== "string") continue;
		try {
			const journal = JSON.parse(row.value);
			if (!journal?.backupId || !journal.snapshotKey) continue;
			const snapshot = await readTelegramRecoverySnapshot(journal.backupId);
			if (!snapshot) continue;
			const oldPaths = new Set(journal.oldReceiptPaths ?? []);
			const incoming = /* @__PURE__ */ new Set([...journal.completedPhotos ?? [], ...journal.inFlightPhotos ?? []]);
			for (const path of incoming) {
				if (oldPaths.has(path)) continue;
				try {
					if (isDesktop()) await removeAppDocument(path);
				} catch {}
				try {
					await db.receipts.delete(path);
				} catch {}
			}
			await db.transaction("rw", DATA_TABLES.map((t) => table(t)), async () => {
				for (const t of DATA_TABLES) {
					const target = table(t);
					await target.clear();
					const rowsForTable = snapshot[t] ?? [];
					if (rowsForTable.length) await target.bulkAdd(rowsForTable);
				}
			});
			await db.receipt_hashes.clear();
			if (journal.oldReceiptHashes?.length) await db.receipt_hashes.bulkPut(journal.oldReceiptHashes);
			if (typeof window !== "undefined") {
				for (const k of Object.keys(window.localStorage)) if ((k.startsWith("ks:") || k.startsWith("app-") || k.startsWith("sn-")) && !k.startsWith("ks:telegram-backup") && !/(token|passphrase|password|secret|api[-_]?key|credential|private[-_]?key|access[-_]?key)/i.test(k)) window.localStorage.removeItem(k);
				for (const [k, v] of Object.entries(journal.oldSettings ?? {})) if (v != null) window.localStorage.setItem(k, v);
			}
			await deleteTelegramRecoverySnapshot(journal.backupId);
			await db.app_settings.delete(telegramRestoreJournalKey(journal.backupId));
		} catch (error) {
			console.error("Failed to recover an interrupted Telegram restore", error);
		}
	}
}
async function restoreFullBackupShardedImpl(shards, mode = "replace", top, onProgress, signal) {
	const JSZip = await loadJSZip();
	const result = {
		rowsRestored: 0,
		filesRestored: 0,
		filesSkippedExisting: 0,
		filesCorrupted: [],
		filesSkippedUnmatched: 0
	};
	const source = Array.isArray(shards) ? { fetch: async (i) => shards[i] ?? null } : shards;
	const backupId = String(top?.backup_id ?? "");
	if (top?.partial) throw new Error(`This Telegram backup is marked partial${top.warnings?.length ? `: ${top.warnings.join("; ")}` : ""}. Complete the backup before restoring it.`);
	if (mode === "merge" && backupId) {
		if (await db.app_settings.get(`__migration_imported__:${backupId}`)) return result;
	}
	const journal = backupId ? await readTelegramRestoreJournal(backupId) : null;
	const completedPhotos = new Set(journal?.completedPhotos ?? []);
	const completed = new Set(journal?.completedShards ?? []);
	const aggregatedTables = {};
	const aggregatedReceiptHashes = [];
	const aggregatedReceiptMeta = [];
	const incomingPhotoHashes = /* @__PURE__ */ new Map();
	let shardOneSettings;
	const validatedIncomingPhotoPaths = /* @__PURE__ */ new Set();
	const validatedIncomingPhotoKeys = /* @__PURE__ */ new Set();
	let validatedCount = 0;
	let expectedCount = top?.shardCount ?? Number.MAX_SAFE_INTEGER;
	for (let i = 0; i < expectedCount; i++) {
		if (signal?.aborted) throw new DOMException("The Telegram restore was cancelled before data was written.", "AbortError");
		onProgress?.({
			phase: "downloading",
			done: i,
			total: expectedCount === Number.MAX_SAFE_INTEGER ? void 0 : expectedCount,
			label: `Downloading backup part ${i + 1}`
		});
		const bytes = await source.fetch(i);
		if (bytes === null || bytes.length === 0) break;
		if (top?.shards[i] && (await sha256Hex(bytes)).toLowerCase() !== top.shards[i].sha256.toLowerCase()) throw new Error(`Shard ${i + 1} failed its top-manifest checksum; nothing was restored.`);
		const z = await JSZip.loadAsync(bytes);
		const me = z.files[MANIFEST_NAME];
		if (!me || me.dir) throw new Error(`Shard ${i + 1} has no manifest; nothing was restored.`);
		const m = parseFullBackupManifest(await me.async("string"));
		if (m.version !== 2 || m.shard !== i + 1) throw new Error(`Shard ${i + 1} is missing or out of order; nothing was restored.`);
		if (top && m.shardCount !== top.shardCount) throw new Error(`Shard ${i + 1} has an inconsistent shard count; nothing was restored.`);
		if (!top) {
			if (typeof m.shardCount !== "number" || !Number.isSafeInteger(m.shardCount) || m.shardCount < 1) throw new Error(`Shard ${i + 1} does not declare a valid shard count; nothing was restored.`);
			if (expectedCount === Number.MAX_SAFE_INTEGER) expectedCount = m.shardCount;
			else if (m.shardCount !== expectedCount) throw new Error(`Shard ${i + 1} has an inconsistent shard count; nothing was restored.`);
		}
		for (const f of m.files) {
			if (!isSafeReceiptPath(f.path)) throw new Error(`Shard ${i + 1} contains an unsafe receipt path; nothing was restored.`);
			const normalizedPath = f.path.normalize("NFC").toLowerCase();
			if (validatedIncomingPhotoKeys.has(normalizedPath)) throw new Error(`Telegram backup contains duplicate receipt path ${f.path}; nothing was restored.`);
			validatedIncomingPhotoKeys.add(normalizedPath);
			validatedIncomingPhotoPaths.add(f.path);
			const ze = z.files[f.path];
			if (!ze || ze.dir) throw new Error(`Shard ${i + 1} is missing receipt photo ${f.path}; nothing was restored.`);
			const photo = await ze.async("uint8array");
			const actualPhotoHash = await sha256Hex(photo);
			if (actualPhotoHash.toLowerCase() !== f.sha256.toLowerCase()) throw new Error(`Shard ${i + 1} receipt photo ${f.path} failed checksum; nothing was restored.`);
			incomingPhotoHashes.set(f.path, actualPhotoHash);
		}
		if (m.shard === 1) shardOneSettings = {
			theme: m.theme,
			layout: m.layout,
			localSettings: m.localSettings
		};
		if (m.tables) for (const [tableName, rows] of Object.entries(m.tables)) {
			if (tableName === "receipt_hashes") {
				aggregatedReceiptHashes.push(...rows ?? []);
				continue;
			}
			if (tableName === "receipts") {
				aggregatedReceiptMeta.push(...rows ?? []);
				continue;
			}
			if (!aggregatedTables[tableName]) aggregatedTables[tableName] = [];
			aggregatedTables[tableName].push(...rows ?? []);
		}
		validatedCount++;
		onProgress?.({
			phase: "verifying",
			done: validatedCount,
			total: expectedCount === Number.MAX_SAFE_INTEGER ? validatedCount : expectedCount,
			label: `Verified backup part ${validatedCount}${expectedCount !== Number.MAX_SAFE_INTEGER ? `/${expectedCount}` : ""}`
		});
		if (!top && bytes.length === 0) break;
	}
	if (validatedCount !== expectedCount) throw new Error(`Telegram backup is incomplete: expected ${expectedCount === Number.MAX_SAFE_INTEGER ? "at least one" : expectedCount} shard(s), received ${validatedCount}. Nothing was restored.`);
	const incomingReferencedReceiptPaths = /* @__PURE__ */ new Set();
	for (const tableName of [
		"expenses",
		"investments",
		"bills"
	]) for (const row of aggregatedTables[tableName] ?? []) if (typeof row["receipt_path"] === "string" && row["receipt_path"]) incomingReferencedReceiptPaths.add(row["receipt_path"]);
	const incomingReceiptMetaByPath = new Map(aggregatedReceiptMeta.map((r) => [r.path, r]));
	for (const meta of aggregatedReceiptMeta) {
		if (!isSafeReceiptPath(meta.path)) throw new Error(`Telegram backup contains an unsafe receipt metadata path "${meta.path}"; nothing was restored.`);
		if (!incomingPhotoHashes.has(meta.path)) throw new Error(`Telegram backup is missing receipt photo bytes for "${meta.path}"; nothing was restored.`);
	}
	for (const path of incomingReferencedReceiptPaths) if (!incomingReceiptMetaByPath.has(path) || !incomingPhotoHashes.has(path)) throw new Error(`Telegram backup receipt reference "${path}" has no complete metadata/photo pair; nothing was restored.`);
	const seenHashPaths = /* @__PURE__ */ new Set();
	for (const hash of aggregatedReceiptHashes) {
		if (seenHashPaths.has(hash.path)) throw new Error(`Telegram backup contains duplicate receipt hash "${hash.path}"; nothing was restored.`);
		seenHashPaths.add(hash.path);
		const actual = incomingPhotoHashes.get(hash.path);
		if (!actual || actual.toLowerCase() !== String(hash.sha256).toLowerCase()) throw new Error(`Telegram backup receipt hash does not match photo "${hash.path}"; nothing was restored.`);
		if (!incomingReceiptMetaByPath.has(hash.path)) throw new Error(`Telegram backup receipt hash "${hash.path}" has no receipt metadata; nothing was restored.`);
	}
	if (expectedCount !== Number.MAX_SAFE_INTEGER) {
		const extraShard = await source.fetch(expectedCount);
		if (extraShard !== null && extraShard.length > 0) throw new Error(`Telegram backup contains an unexpected extra shard after ${expectedCount}; nothing was restored.`);
	}
	if (signal?.aborted) throw new DOMException("The Telegram restore was cancelled before data was written.", "AbortError");
	const tableSnapshot = {};
	for (const t of DATA_TABLES) tableSnapshot[t] = await table(t).toArray();
	const oldSettings = captureLocalSettings();
	const oldReceiptHashes = await db.receipt_hashes.toArray();
	const oldReceiptPaths = new Set((await db.receipts.toCollection().primaryKeys()).map(String));
	if (backupId) await writeTelegramRecoverySnapshot(backupId, tableSnapshot);
	const incomingPhotoPaths = new Set(validatedIncomingPhotoPaths);
	const newlyWrittenPhotoPaths = /* @__PURE__ */ new Set();
	const aggregateBackup = {
		format: "turf-snack-ledger",
		backup_id: backupId || crypto.randomUUID(),
		schema_version: top?.schema_version,
		app_version: top?.app_version,
		version: 5,
		exported_at: (/* @__PURE__ */ new Date()).toISOString(),
		tables: aggregatedTables,
		photo_manifest: [],
		receipt_hashes: [],
		theme: top?.theme ?? shardOneSettings?.theme,
		layout: top?.layout ?? shardOneSettings?.layout,
		localSettings: top?.localSettings ?? shardOneSettings?.localSettings
	};
	if (backupId) await writeTelegramRestoreJournal({
		backupId,
		mode,
		completedShards: [],
		completedPhotos: [],
		dbCommitted: false,
		phase: "committed",
		snapshotKey: telegramSnapshotKey(backupId),
		oldReceiptPaths: [...oldReceiptPaths],
		oldReceiptHashes,
		oldSettings,
		inFlightPhotos: [],
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	});
	setInternalRestoreOptions(aggregateBackup, {
		preserveReceiptsDuringRestore: true,
		suppressImportMarker: true,
		restoreCommitJournalKey: backupId ? telegramRestoreJournalKey(backupId) : void 0,
		restoreCommitJournalValue: backupId ? JSON.stringify({
			backupId,
			mode,
			completedShards: [],
			completedPhotos: [...completedPhotos],
			dbCommitted: true,
			phase: "committed",
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		}) : void 0
	});
	try {
		onProgress?.({
			phase: "restoring-records",
			done: 0,
			total: DATA_TABLES.length,
			label: "Restoring records"
		});
		if (!journal?.dbCommitted || journal.phase === "rollingBack") result.rowsRestored = await restoreBackup(aggregateBackup, mode, {
			alreadyLocked: true,
			onProgress: (progress) => onProgress?.({
				phase: progress.phase === "restoring-photos" ? "restoring-photos" : progress.phase === "restoring-records" ? "restoring-records" : progress.phase === "verifying" ? "verifying" : "restoring-records",
				done: progress.done,
				total: progress.total,
				label: progress.label
			})
		});
		onProgress?.({
			phase: "restoring-records",
			done: DATA_TABLES.length,
			total: DATA_TABLES.length,
			label: `Restored records (${result.rowsRestored.toLocaleString()} rows)`
		});
		if (aggregatedReceiptHashes.length) await db.transaction("rw", [db.receipt_hashes], async () => {
			if (mode === "replace") await db.receipt_hashes.clear();
			if (aggregatedReceiptHashes.length) await db.receipt_hashes.bulkPut(aggregatedReceiptHashes);
		});
		onProgress?.({
			phase: "restoring-photos",
			done: 0,
			total: validatedIncomingPhotoPaths.size,
			label: `Restoring receipt photos (0/${validatedIncomingPhotoPaths.size})`
		});
		let photoDone = 0;
		for (let i = 0; i < validatedCount; i++) {
			const shardBytes = await source.fetch(i);
			if (!shardBytes) throw new Error(`Telegram shard ${i + 1} disappeared during restore.`);
			const zip = await JSZip.loadAsync(shardBytes);
			const manifest = parseFullBackupManifest(await zip.files[MANIFEST_NAME].async("string"));
			for (const f of manifest.files) {
				if (backupId) await writeTelegramRestoreJournal({
					backupId,
					mode,
					completedShards: [...completed].sort((a, b) => a - b),
					completedPhotos: [...completedPhotos],
					dbCommitted: true,
					phase: "committed",
					snapshotKey: telegramSnapshotKey(backupId),
					oldReceiptPaths: [...oldReceiptPaths],
					oldReceiptHashes,
					oldSettings,
					inFlightPhotos: [f.path],
					updatedAt: (/* @__PURE__ */ new Date()).toISOString()
				});
				const ze = zip.files[f.path];
				if (!ze || ze.dir) throw new Error(`Shard ${i + 1} is missing receipt photo ${f.path}.`);
				const bytes = await ze.async("uint8array");
				if ((await sha256Hex(bytes)).toLowerCase() !== f.sha256.toLowerCase()) throw new Error(`Shard ${i + 1} receipt photo ${f.path} failed checksum.`);
				incomingPhotoPaths.add(f.path);
				if (isDesktop()) {
					if (await appDocumentExists(f.path)) {
						const existing = await readAppDocument(f.path);
						if (existing.length !== bytes.length || (await sha256Hex(existing)).toLowerCase() !== f.sha256.toLowerCase()) throw new Error(`Telegram restore conflict: existing receipt ${f.path} differs from the backup.`);
						if (!await db.receipts.get(f.path)) {
							await db.receipts.put({
								path: f.path,
								size: bytes.length,
								created_at: incomingReceiptMetaByPath.get(f.path)?.created_at ?? (/* @__PURE__ */ new Date()).toISOString()
							});
							result.filesRestored++;
						} else result.filesSkippedExisting++;
						completedPhotos.add(f.path);
						photoDone++;
						onProgress?.({
							phase: "restoring-photos",
							done: photoDone,
							total: validatedIncomingPhotoPaths.size,
							label: `Restoring receipt photos (${photoDone}/${validatedIncomingPhotoPaths.size})`
						});
						continue;
					}
					await saveToAppDocuments(f.path, bytes);
					newlyWrittenPhotoPaths.add(f.path);
					await db.receipts.put({
						path: f.path,
						size: bytes.length,
						created_at: incomingReceiptMetaByPath.get(f.path)?.created_at ?? (/* @__PURE__ */ new Date()).toISOString()
					});
				} else {
					const existing = await db.receipts.get(f.path);
					if (existing) {
						const existingBlob = existing.blob instanceof Blob ? new Uint8Array(await existing.blob.arrayBuffer()) : null;
						if (!existingBlob || existingBlob.length !== bytes.length || (await sha256Hex(existingBlob)).toLowerCase() !== f.sha256.toLowerCase()) throw new Error(`Telegram restore conflict: existing receipt ${f.path} differs from the backup.`);
						result.filesSkippedExisting++;
						completedPhotos.add(f.path);
						photoDone++;
						onProgress?.({
							phase: "restoring-photos",
							done: photoDone,
							total: validatedIncomingPhotoPaths.size,
							label: `Restoring receipt photos (${photoDone}/${validatedIncomingPhotoPaths.size})`
						});
						continue;
					}
					await db.receipts.put({
						path: f.path,
						blob: new Blob([bytes.slice().buffer], { type: receiptMimeType(f.path) }),
						size: bytes.length,
						created_at: incomingReceiptMetaByPath.get(f.path)?.created_at ?? (/* @__PURE__ */ new Date()).toISOString()
					});
					newlyWrittenPhotoPaths.add(f.path);
				}
				result.filesRestored++;
				completedPhotos.add(f.path);
				photoDone++;
				onProgress?.({
					phase: "restoring-photos",
					done: photoDone,
					total: validatedIncomingPhotoPaths.size,
					label: `Restoring receipt photos (${photoDone}/${validatedIncomingPhotoPaths.size})`
				});
			}
			completed.add(i);
			if (backupId) await writeTelegramRestoreJournal({
				backupId,
				mode,
				completedShards: [...completed].sort((a, b) => a - b),
				completedPhotos: [...completedPhotos],
				dbCommitted: true,
				phase: "committed",
				snapshotKey: telegramSnapshotKey(backupId),
				oldReceiptPaths: [...oldReceiptPaths],
				oldReceiptHashes,
				oldSettings,
				inFlightPhotos: [],
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
		}
		if (mode === "replace") {
			await db.receipt_hashes.clear();
			if (aggregatedReceiptHashes.length) await db.receipt_hashes.bulkPut(aggregatedReceiptHashes);
		}
		if (backupId) await db.transaction("rw", [db.app_settings], async () => {
			if (mode === "merge") await db.app_settings.put({
				key: `__migration_imported__:${backupId}`,
				value: (/* @__PURE__ */ new Date()).toISOString()
			});
			await db.app_settings.delete(telegramRestoreJournalKey(backupId));
			await db.app_settings.delete(telegramSnapshotKey(backupId));
		});
		if (mode === "replace") {
			const keep = incomingPhotoPaths;
			for (const path of oldReceiptPaths) {
				if (keep.has(path)) continue;
				if (isDesktop()) try {
					await removeAppDocument(path);
				} catch {}
				await db.receipts.delete(path);
			}
		}
		return result;
	} catch (e) {
		if (backupId) try {
			await writeTelegramRestoreJournal({
				backupId,
				mode,
				completedShards: [],
				completedPhotos: [],
				dbCommitted: false,
				phase: "rollingBack",
				snapshotKey: telegramSnapshotKey(backupId),
				oldReceiptPaths: [...oldReceiptPaths],
				oldReceiptHashes,
				oldSettings,
				inFlightPhotos: [],
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
		} catch {}
		for (const path of newlyWrittenPhotoPaths) {
			try {
				if (isDesktop()) await removeAppDocument(path);
			} catch {}
			try {
				await db.receipts.delete(path);
			} catch {}
		}
		let rollbackSucceeded = false;
		try {
			await db.transaction("rw", DATA_TABLES.map((t) => table(t)), async () => {
				for (const t of DATA_TABLES) {
					await table(t).clear();
					const rows = tableSnapshot[t] ?? [];
					if (rows.length) await table(t).bulkAdd(rows);
				}
			});
			await db.receipt_hashes.clear();
			if (oldReceiptHashes.length) await db.receipt_hashes.bulkPut(oldReceiptHashes);
			if (typeof window !== "undefined") {
				for (const k of Object.keys(window.localStorage)) if ((k.startsWith("ks:") || k.startsWith("app-") || k.startsWith("sn-")) && !k.startsWith("ks:telegram-backup") && !/(token|passphrase|password|secret|api[-_]?key|credential|private[-_]?key|access[-_]?key)/i.test(k)) window.localStorage.removeItem(k);
				for (const [k, v] of Object.entries(oldSettings)) if (v != null) window.localStorage.setItem(k, v);
			}
			rollbackSucceeded = true;
		} catch {}
		if (backupId && rollbackSucceeded) try {
			await db.app_settings.delete(telegramRestoreJournalKey(backupId));
			await db.app_settings.delete(telegramSnapshotKey(backupId));
		} catch {}
		throw e;
	}
}
/**
* Restore a complete Telegram backup under the same migration lock used by
* local imports. The lock deliberately covers both the database phase and the
* potentially long receipt-photo phase so another migration cannot interleave
* with a sharded restore.
*/
async function detectTelegramChatId(cfg) {
	if (!cfg.botToken?.trim()) throw new Error("Enter the Telegram bot token first.");
	const updates = await callApi(cfg.botToken, "getUpdates", {
		limit: 100,
		allowed_updates: ["message", "channel_post"]
	});
	for (const update of updates ?? []) {
		const id = (update.message?.chat ?? update.channel_post?.chat)?.id;
		if (id != null) return String(id);
	}
	return null;
}
var TELEGRAM_TOKEN = /^\d{6,12}:[A-Za-z0-9_-]{30,}$/;
var TELEGRAM_CHAT_ID = /^-?\d{5,}$/;
function parseTelegramScan(input) {
	const text = input.replace(/[\u200B-\u200D\uFEFF]/g, "").trim().replace(/^["']|["']$/g, "");
	if (text.length > 4096) throw new Error("That code doesn't look like Telegram bot details");
	try {
		return {
			...decodePairingPayload(text),
			source: "pairing"
		};
	} catch {}
	const url = text.match(/^https?:\/\/api\.telegram\.org\/bot([^/?#\s]+)(?:[/?#].*)?$/i);
	if (url?.[1]) {
		if (!TELEGRAM_TOKEN.test(url[1])) throw new Error("That code doesn't look like Telegram bot details");
		const chat = text.match(/[?&]chat_id=(-?\d{5,})(?:[&#]|$)/)?.[1];
		return {
			botToken: url[1],
			...chat && TELEGRAM_CHAT_ID.test(chat) ? { chatId: chat } : {},
			source: "token"
		};
	}
	const parts = text.split(/\s*[|,]\s*|\s*\n\s*|\s+/).filter(Boolean);
	const token = parts.find((part) => TELEGRAM_TOKEN.test(part));
	const chatId = parts.find((part) => TELEGRAM_CHAT_ID.test(part));
	if (token) return {
		botToken: token,
		...chatId ? { chatId } : {},
		source: "token"
	};
	if (TELEGRAM_CHAT_ID.test(text)) return {
		chatId: text,
		source: "chat-id"
	};
	throw new Error("That code doesn't look like Telegram bot details");
}
async function fetchLatestShardedFullBackup(cfg, options = {}) {
	return fetchLatestShardedFullBackupImpl(cfg, options);
}
async function restoreFullBackupSharded(shards, mode = "replace", top, options = {}) {
	const op = beginOp("telegram-restore", "Restoring Telegram backup shards");
	try {
		const result = await withMigrationLock(() => restoreFullBackupShardedImpl(shards, mode, top, options.onProgress, options.signal));
		op.finish(result.filesCorrupted.length ? "warning" : "success", "Telegram sharded restore completed", {
			records: result.rowsRestored,
			photos: {
				saved: result.filesRestored,
				missing: result.filesSkippedUnmatched + result.filesCorrupted.length
			},
			encrypted: true
		});
		await clearTelegramRestoreCache();
		return result;
	} catch (e) {
		op.finish("error", "Telegram sharded restore failed", {
			errorCode: errorCodeFor(e),
			errorMessage: redact(e instanceof Error ? e.message : String(e))
		});
		throw e;
	}
}
/** Turns a session id like 2026-10-08T07-09-48-851Z back into an ISO date. */
function sessionToIso(session) {
	const m = /^(\d{4}-\d{2}-\d{2})T(\d{2})-(\d{2})-(\d{2})-(\d{3})Z$/.exec(session);
	if (!m) return null;
	return `${m[1]}T${m[2]}:${m[3]}:${m[4]}.${m[5]}Z`;
}
var DISCOVERY_CALL_ATTEMPTS = 2;
/** Backups checked against Telegram at the same time. */
var DISCOVERY_CONCURRENCY = 3;
var TELEGRAM_HISTORY_LIMIT_NOTE = "Telegram bots can't search old chat history. This list combines backups this device remembers, the pinned message, and recent messages the bots can still see — older or cross-device backups may not appear.";
var TELEGRAM_FALLBACK_NOTE = "If a backup is missing: paste its message link or ID (long-press the backup's manifest file in Telegram → Copy Link), or restore from a saved backup file.";
/** Links the caller's cancel signal with a deadline; `timedOut()` tells them apart. */
function withDeadline(parent, ms) {
	const controller = new AbortController();
	let expired = false;
	const onParent = () => controller.abort();
	if (parent?.aborted) controller.abort();
	else parent?.addEventListener("abort", onParent, { once: true });
	const timer = setTimeout(() => {
		expired = true;
		controller.abort();
	}, ms);
	return {
		signal: controller.signal,
		timedOut: () => expired,
		dispose: () => {
			clearTimeout(timer);
			parent?.removeEventListener("abort", onParent);
		}
	};
}
/**
* Finds restorable backups for this chat — bounded, cancellable, and honest
* about Telegram's limits:
*  - device-local pointers (what this device uploaded) and Telegram-discovered
*    items (pinned message, recent updates) are merged but labelled by origin;
*  - every candidate manifest message is checked against Telegram (it must be
*    a document with a manifest name for the same session) before it is
*    offered as restorable;
*  - a deleted/wrong/non-manifest message is moved to `stale` with an
*    actionable reason and never blocks the rest of the list;
*  - a deadline (default 30 s) and the caller's AbortSignal bound the work;
*    only the caller's cancel throws (AbortError).
* Nothing is downloaded or decrypted here.
*/
async function discoverTelegramBackups(cfg, options = {}) {
	if (!isTelegramConfigured(cfg)) throw new Error("Add the bot token and chat ID first.");
	const deadline = withDeadline(options.signal, options.deadlineMs ?? 3e4);
	const signal = deadline.signal;
	const notes = [TELEGRAM_HISTORY_LIMIT_NOTE];
	const userCancelled = () => options.signal?.aborted === true;
	try {
		const cands = /* @__PURE__ */ new Map();
		const add = (origin, session, id, at) => {
			if (typeof id !== "number" || !Number.isInteger(id) || id <= 0) return;
			const key = `${session}#${id}`;
			const found = cands.get(key);
			if (found) found.origins.add(origin);
			else cands.set(key, {
				session,
				id,
				at: sessionToIso(session) ?? at ?? (/* @__PURE__ */ new Date(0)).toISOString(),
				origins: /* @__PURE__ */ new Set([origin])
			});
		};
		for (const h of [readLastUpload(), ...readUploadHistory()]) {
			if (!h?.session || !h.messageIds?.length) continue;
			if (h.chatId && String(h.chatId) !== String(cfg.chatId)) continue;
			add("device", h.session, h.messageIds.at(-1), h.at);
		}
		const tokens = [cfg.botToken, ...(cfg.extraBotTokens ?? []).filter(Boolean)];
		let reached = false;
		let updatesBlocked = false;
		let updatesSeen = 0;
		const unreachableErrors = [];
		const probeBot = async (token) => {
			if (signal.aborted) return;
			try {
				const chat = await callApi(token, "getChat", { chat_id: cfg.chatId }, {
					signal,
					maxAttempts: DISCOVERY_CALL_ATTEMPTS
				});
				reached = true;
				const name = chat.pinned_message?.document?.file_name;
				const parsed = name ? parseShardedManifestName(name) : null;
				if (parsed) add("pinned", parsed.session, chat.pinned_message?.message_id);
			} catch (e) {
				if (e?.name === "AbortError") return;
				unreachableErrors.push(e instanceof Error ? e.message : String(e));
			}
			if (signal.aborted) return;
			try {
				const updates = await callApi(token, "getUpdates", {
					limit: 100,
					allowed_updates: ["message", "channel_post"]
				}, {
					signal,
					maxAttempts: DISCOVERY_CALL_ATTEMPTS
				});
				reached = true;
				for (const u of updates ?? []) {
					const post = u.message ?? u.channel_post;
					if (String(post?.chat?.id ?? "") !== String(cfg.chatId)) continue;
					const name = post?.document?.file_name;
					const parsed = name ? parseShardedManifestName(name) : null;
					if (parsed) {
						updatesSeen++;
						add("updates", parsed.session, post?.message_id);
					}
				}
			} catch (e) {
				if (e?.name === "AbortError") return;
				if (/conflict|webhook/i.test(e instanceof Error ? e.message : "")) updatesBlocked = true;
				else unreachableErrors.push(e instanceof Error ? e.message : String(e));
			}
		};
		await Promise.all(tokens.map(probeBot));
		if (userCancelled()) throw abortError("Loading backups was cancelled.");
		if (updatesBlocked) notes.push("A webhook or another app is using one of the bots, so Telegram won't show its recent messages here.");
		if (reached && updatesSeen === 0) notes.push("No recent backup messages are visible to the bots (Telegram expires or consumes them), so only remembered and pinned backups can be listed.");
		const bySession = /* @__PURE__ */ new Map();
		for (const c of cands.values()) {
			const list = bySession.get(c.session) ?? [];
			list.push(c);
			bySession.set(c.session, list);
		}
		const sessions = [...bySession.entries()].map(([session, list]) => ({
			session,
			at: list[0].at,
			list: list.sort((a, b) => b.id - a.id)
		})).sort((a, b) => b.at.localeCompare(a.at));
		const stale = [];
		let timedOut = false;
		const originsOf = (list) => [...new Set(list.flatMap((c) => [...c.origins]))];
		/** Checks one backup (one session) against Telegram. Never throws except
		* for the person's own cancel. */
		const checkSession = async (session, at, list) => {
			const origins = originsOf(list);
			const direct = list.find((c) => c.origins.has("pinned") || c.origins.has("updates"));
			if (direct) return {
				kind: "backup",
				backup: {
					session,
					manifestMessageId: direct.id,
					at,
					origins,
					status: "verified"
				}
			};
			const unchecked = (warning) => ({
				kind: "backup",
				backup: {
					session,
					manifestMessageId: list[0].id,
					at,
					origins,
					status: "unverified",
					warning
				}
			});
			if (signal.aborted) {
				if (userCancelled()) throw abortError("Loading backups was cancelled.");
				timedOut = true;
				return unchecked("Not checked — loading took too long. Restore will check it.");
			}
			let firstStale = null;
			let transient = null;
			for (const c of list) try {
				const doc = await readBackupMessage(cfg, c.id, cfg.botToken, signal, { maxAttempts: DISCOVERY_CALL_ATTEMPTS });
				reached = true;
				const parsed = doc ? parseShardedManifestName(doc.fileName) : null;
				if (!doc || !parsed) firstStale ??= {
					c,
					code: "not-a-manifest",
					message: `Message #${c.id} isn't a backup manifest file any more (wrong message number, or the message was replaced).`
				};
				else if (parsed.session !== session) firstStale ??= {
					c,
					code: "wrong-session",
					message: `Message #${c.id} belongs to a different backup, not the one made at this time.`
				};
				else return {
					kind: "backup",
					backup: {
						session,
						manifestMessageId: c.id,
						at,
						origins,
						status: "verified"
					}
				};
			} catch (e) {
				if (e?.name === "AbortError") {
					if (userCancelled()) throw abortError("Loading backups was cancelled.");
					timedOut = true;
					transient = "Not checked — loading took too long.";
					break;
				}
				if (isMessageGoneError(e)) {
					reached = true;
					firstStale ??= {
						c,
						code: "message-gone",
						message: `Message #${c.id} was deleted from this chat, or none of the configured bots can see it.`
					};
				} else transient = telegramFailureHint(e);
			}
			if (transient) return unchecked(`${transient} Restore will check it again.`);
			if (firstStale) return {
				kind: "stale",
				forget: firstStale.c.origins.has("device"),
				item: {
					session,
					manifestMessageId: firstStale.c.id,
					at,
					origins,
					code: firstStale.code,
					message: firstStale.message
				}
			};
			return { kind: "skipped" };
		};
		const toCheck = sessions.slice(0, 10);
		const outcomes = new Array(toCheck.length);
		let next = 0;
		const worker = async () => {
			for (;;) {
				const i = next++;
				if (i >= toCheck.length) return;
				const { session, at, list } = toCheck[i];
				outcomes[i] = await checkSession(session, at, list);
			}
		};
		await Promise.all(Array.from({ length: Math.min(DISCOVERY_CONCURRENCY, toCheck.length) }, worker));
		if (userCancelled()) throw abortError("Loading backups was cancelled.");
		const backups = [];
		for (const o of outcomes) {
			if (!o) continue;
			if (o.kind === "backup") {
				if (backups.length < 5) backups.push(o.backup);
			} else if (o.kind === "stale") {
				stale.push(o.item);
				if (o.forget) forgetUploadSession(o.item.session);
			}
		}
		await Promise.race([sweepForwardedCopies(cfg).catch(() => 0), new Promise((r) => setTimeout(r, 3e3))]);
		const leftoverCopies = pendingForwardedCopies();
		if (leftoverCopies > 0) notes.push(`${leftoverCopies} temporary forwarded cop${leftoverCopies === 1 ? "y" : "ies"} made while checking backups couldn't be deleted from the chat. Give the bots permission to delete messages there, or delete the "Forwarded from" copies by hand.`);
		if (timedOut) notes.push("Loading hit its time limit. Backups marked “not checked” are still offered; tap Refresh to try again.");
		if (!reached && unreachableErrors.length && !backups.length) throw new Error(unreachableErrors[unreachableErrors.length - 1]);
		if (!backups.length) notes.push(TELEGRAM_FALLBACK_NOTE);
		else if (stale.length) notes.push(TELEGRAM_FALLBACK_NOTE);
		return {
			backups: backups.sort((a, b) => b.at.localeCompare(a.at) || b.manifestMessageId - a.manifestMessageId),
			stale,
			telegramReachable: reached,
			timedOut,
			leftoverCopies,
			notes
		};
	} finally {
		deadline.dispose();
	}
}
function telegramFailureHint(e) {
	const msg = e instanceof Error ? e.message : String(e ?? "");
	if (/429|too many|retry/i.test(msg)) return "Telegram is rate-limiting requests.";
	if (/token|can't post|forbidden/i.test(msg)) return msg;
	return "Telegram couldn't be reached.";
}
//#endregion
export { saveFullBackupLocally as C, validateTelegramConfig as D, uploadYearArchive as E, writeTelegramConfig as O, restoreSummary as S, uploadShardedFullBackup as T, previewFullBackup as _, defaultDeviceLabel as a, restoreFullBackup as b, encodePairingPayload as c, forgetAllTelegramPointers as d, fullBackupFileName as f, pickFullBackupFile as g, parseTelegramScan as h, buildShardedFullBackup as i, fetchLatestShardedFullBackup as l, isTelegramConfigured as m, assertLocalFullCopyWithinMemoryBudget as n, detectTelegramChatId as o, isStaleSelectionError as p, buildFullBackup as r, discoverTelegramBackups as s, DEFAULT_TELEGRAM_CONFIG as t, fetchShardedFullBackupByMessage as u, readTelegramConfig as v, testTelegramConnection as w, restoreFullBackupSharded as x, recoverPendingTelegramRestoreSessions as y };
