import { r as __exportAll } from "../_runtime.mjs";
import { d as isDesktop, n as __exportAll$1, u as isAndroid } from "./desktop-dn9qHbF3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/backup-passphrase-Do1YAInN.js
var backup_passphrase_Do1YAInN_exports = /* @__PURE__ */ __exportAll({
	a: () => secureDelete,
	i: () => writeBackupPassphrase,
	n: () => hasBackupPassphrase,
	o: () => secureGet,
	r: () => readBackupPassphrase,
	s: () => secureSet,
	t: () => backup_passphrase_exports
});
/**
* Thin wrapper around the `android-save` plugin's `secureSet`/`secureGet`/
* `secureDelete` commands (see `src-tauri/plugins/android-save`), which
* store values in an `EncryptedSharedPreferences` file backed by a
* Keystore-derived AES256-GCM master key.
*
* This exists because desktop's `keyring_*` commands (OS credential store —
* Windows Credential Manager / macOS Keychain / libsecret) are
* `#[cfg(not(target_os = "android"))]`-gated: there is no equivalent OS
* credential store on Android reachable the same way, so telegram-backup.ts
* previously fell back to plaintext `localStorage` for every Android build
* (audit item 1.3). Callers should only reach for this module when
* `isAndroid()` is true — on any other target these commands simply don't
* exist and every call rejects.
*
* `key` is validated against a fixed allowlist on the Kotlin side (see
* `AndroidSavePlugin.secureSet/secureGet/secureDelete`) rather than trusted
* as an arbitrary caller-supplied name — the same principle desktop's
* `keyring_*` commands apply to `account` (see `src-tauri/src/lib.rs`).
*/
var tauriCorePromise = null;
function tauriCore() {
	if (!tauriCorePromise) tauriCorePromise = import("../_libs/tauri-apps__api.mjs").then((n) => n.r);
	return tauriCorePromise;
}
async function secureInvoke(command, payload) {
	const { invoke } = await tauriCore();
	return invoke(`plugin:android-save|${command}`, { payload });
}
/** Reads a stored secret, or `null` if nothing is stored (or the read failed). */
async function secureGet(key) {
	try {
		return (await secureInvoke("secure_get", { key }))?.value ?? null;
	} catch {
		return null;
	}
}
/** Stores a secret, replacing any existing value under the same key. */
async function secureSet(key, value) {
	await secureInvoke("secure_set", {
		key,
		value
	});
}
/** Deletes a stored secret. Never throws on "nothing was there to delete". */
async function secureDelete(key) {
	try {
		await secureInvoke("secure_delete", { key });
	} catch {}
}
var backup_passphrase_exports = /* @__PURE__ */ __exportAll$1({
	hasBackupPassphrase: () => hasBackupPassphrase,
	readBackupPassphrase: () => readBackupPassphrase,
	writeBackupPassphrase: () => writeBackupPassphrase
});
/**
* The single passphrase used to encrypt every backup archive that leaves
* this device — the Telegram full backup (see `backup-crypto.ts` and audit
* item 1.4). Stored in the same tiered secret store already used for the
* Telegram bot token (Android Keystore-backed `EncryptedSharedPreferences` /
* `keyring_*` on desktop / `localStorage` fallback in the plain browser
* build — see `android-secure-store.ts`, `telegram-backup.ts`) so it's
* applied automatically on every backup/restore without retyping it each
* time.
*
* `keyring_*` validates `account` against a fixed allowlist on the Rust
* side (see `src-tauri/src/lib.rs`) rather than trusting whatever string a
* caller passes — this module can only ever read/write its own
* `"backup-passphrase"` slot, never an arbitrary named credential.
*
* Worth being explicit about what this does and doesn't protect against:
* it keeps the archive opaque to Telegram itself, and to anyone who gains
* access to that chat without also having this device. It does NOT protect
* against a compromised or stolen *unlocked* device — the passphrase lives
* in the same tier of storage as the tokens it's meant to add a layer of
* protection beyond. A device lock/passcode covers that case.
*/
var WEB_KEY = "ks:backup-passphrase";
var KEYRING_ACCOUNT = "backup-passphrase";
var SECURE_STORE_KEY = "backup-passphrase";
async function readBackupPassphrase() {
	if (isAndroid()) return await secureGet(SECURE_STORE_KEY) ?? "";
	if (isDesktop()) {
		const { invoke } = await import("../_libs/tauri-apps__api.mjs").then((n) => n.r);
		return await invoke("keyring_get_token", { account: KEYRING_ACCOUNT }) ?? "";
	}
	if (typeof window === "undefined") return "";
	try {
		return window.localStorage.getItem(WEB_KEY) ?? "";
	} catch {
		return "";
	}
}
async function writeBackupPassphrase(passphrase) {
	if (isAndroid()) {
		if (passphrase) await secureSet(SECURE_STORE_KEY, passphrase);
		else await secureDelete(SECURE_STORE_KEY);
		try {
			window.localStorage.removeItem(WEB_KEY);
		} catch {}
		return;
	}
	if (isDesktop()) {
		const { invoke } = await import("../_libs/tauri-apps__api.mjs").then((n) => n.r);
		if (passphrase) await invoke("keyring_set_token", {
			account: KEYRING_ACCOUNT,
			token: passphrase
		});
		else await invoke("keyring_delete_token", { account: KEYRING_ACCOUNT });
		try {
			window.localStorage.removeItem(WEB_KEY);
		} catch {}
		return;
	}
	if (typeof window === "undefined") return;
	if (passphrase) window.localStorage.setItem(WEB_KEY, passphrase);
	else window.localStorage.removeItem(WEB_KEY);
}
async function hasBackupPassphrase() {
	return (await readBackupPassphrase()).length > 0;
}
//#endregion
export { secureGet as a, secureDelete as i, hasBackupPassphrase as n, secureSet as o, readBackupPassphrase as r, writeBackupPassphrase as s, backup_passphrase_Do1YAInN_exports as t };
