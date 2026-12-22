import { r as __exportAll } from "../_runtime.mjs";
import { n as addPluginListener } from "./tauri-apps__api.mjs";
//#region node_modules/@tauri-apps/api/app.js
var app_exports = /* @__PURE__ */ __exportAll({
	BundleType: () => BundleType,
	onBackButtonPress: () => onBackButtonPress
});
/**
* Bundle type of the current application.
*/
var BundleType;
(function(BundleType) {
	/** Windows NSIS */
	BundleType["Nsis"] = "nsis";
	/** Windows MSI */
	BundleType["Msi"] = "msi";
	/** Linux Debian package */
	BundleType["Deb"] = "deb";
	/** Linux RPM */
	BundleType["Rpm"] = "rpm";
	/** Linux AppImage */
	BundleType["AppImage"] = "appimage";
	/** macOS app bundle */
	BundleType["App"] = "app";
})(BundleType || (BundleType = {}));
/**
* Listens to the backButton event on Android.
* @param handler
*/
async function onBackButtonPress(handler) {
	return addPluginListener("app", "back-button", handler);
}
//#endregion
export { app_exports as t };
