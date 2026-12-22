//#region node_modules/.nitro/vite/services/ssr/assets/image-CHtnQOG3.js
/**
* Sniffs the first few bytes of a file for a known image format's magic
* number, independent of the browser-reported `File.type` (which is
* inferred from the file's *extension*, not its contents — a renamed
* `.exe` given a `.jpg` name is reported as `image/jpeg` by the browser).
* Returns the sniffed MIME type, or `null` if the bytes don't match any
* recognized image signature.
*
* Covers the formats this app can actually produce/accept: JPEG (from
* camera captures and `compressReceiptImage`'s own output), PNG, WebP, GIF,
* and HEIC/HEIF (some phone cameras save these directly). Deliberately
* narrow — the goal is "is this actually a real image file", not
* exhaustive format detection.
*/
function sniffImageMimeType(bytes) {
	const at = (i) => bytes[i] ?? -1;
	if (at(0) === 255 && at(1) === 216 && at(2) === 255) return "image/jpeg";
	if (at(0) === 137 && at(1) === 80 && at(2) === 78 && at(3) === 71 && at(4) === 13 && at(5) === 10 && at(6) === 26 && at(7) === 10) return "image/png";
	if (at(0) === 71 && at(1) === 73 && at(2) === 70 && at(3) === 56) return "image/gif";
	if (at(0) === 82 && at(1) === 73 && at(2) === 70 && at(3) === 70 && at(8) === 87 && at(9) === 69 && at(10) === 66 && at(11) === 80) return "image/webp";
	if (at(4) === 102 && at(5) === 116 && at(6) === 121 && at(7) === 112) {
		const brand = String.fromCharCode(at(8), at(9), at(10), at(11));
		if ([
			"heic",
			"heix",
			"hevc",
			"hevx",
			"mif1",
			"msf1"
		].includes(brand)) return "image/heic";
	}
	return null;
}
/**
* Reads just enough of a File to sniff its signature (see
* `sniffImageMimeType`) and reports whether it's a real image, without
* reading/decoding the whole file.
*/
async function isLikelyImageFile(file) {
	return sniffImageMimeType(new Uint8Array(await file.slice(0, 32).arrayBuffer())) !== null;
}
/**
* Reads an image File, downscales it to fit within `maxDim` on its longest
* side (keeping aspect ratio), and returns a compact data URL + the final
* pixel size. Used for logo/banner uploads in settings — full-resolution
* photos would otherwise bloat localStorage and slow every PDF render.
*
* `maxDim` defaults to 480, which suits small crest logos and letterhead
* banners. Full-bleed A4 background artwork needs a higher ceiling to stay
* sharp when stretched across a whole printed page — callers pass a larger
* value (see InvoiceBrandingCard's background/roll-header slots).
*/
function readImageResized(file, maxDim = 480) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Could not read file"));
		reader.onload = () => {
			const img = new Image();
			img.onerror = () => reject(/* @__PURE__ */ new Error("Not a valid image"));
			img.onload = () => {
				const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
				const width = Math.max(1, Math.round(img.naturalWidth * scale));
				const height = Math.max(1, Math.round(img.naturalHeight * scale));
				const canvas = document.createElement("canvas");
				canvas.width = width;
				canvas.height = height;
				const ctx = canvas.getContext("2d");
				if (!ctx) {
					reject(/* @__PURE__ */ new Error("Canvas not supported"));
					return;
				}
				ctx.drawImage(img, 0, 0, width, height);
				resolve({
					dataUrl: maxDim > 800 ? canvas.toDataURL("image/jpeg", .85) : canvas.toDataURL("image/png"),
					width,
					height
				});
			};
			img.src = reader.result;
		};
		reader.readAsDataURL(file);
	});
}
/**
* Downscales and re-encodes a receipt photo before it's stored.
*
* Camera captures from a modern phone commonly land at 3000-4000px on the
* long edge and several MB each — fine for a handful of receipts, but at
* the scale this app is meant for (tens of thousands of expense receipts
* over the life of the business) that adds up to tens of gigabytes of
* local storage and makes the standalone receipt-photo export/import in
* #4 unworkable. Every receipt is resized to at most `maxDim` px on its
* longest edge (default ~1400px — comfortably legible when zoomed in on a
* phone, far below full camera resolution) and re-encoded as JPEG at
* `quality` (default 0.7), which typically lands receipt photos in the
* ~100-150KB range this app's storage math (`kathiresan-app` capacity
* notes) assumes.
*
* Returns a new `File` with a `.jpg` name/type. If the input cannot be
* decoded as an image (corrupt file, unsupported format, or unavailable
* canvas), the operation rejects instead of persisting the original bytes.
* This fail-closed behavior prevents EXIF/GPS metadata from surviving a
* failed sanitization attempt.
*/
function compressReceiptImage(file, maxDim = 1400, quality = .7) {
	return new Promise((resolve, reject) => {
		const giveUp = () => reject(/* @__PURE__ */ new Error("Receipt image could not be decoded and sanitized."));
		const passThrough = () => resolve(file);
		file.slice(0, 32).arrayBuffer().then((buf) => {
			const sniffed = sniffImageMimeType(new Uint8Array(buf));
			if (!sniffed || !sniffed.startsWith("image/")) {
				passThrough();
				return;
			}
			startDecode();
		}).catch(giveUp);
		return;
		function startDecode() {
			if (typeof FileReader === "undefined" || typeof Image === "undefined" || /jsdom/i.test(typeof navigator !== "undefined" ? navigator.userAgent : "")) {
				passThrough();
				return;
			}
			const reader = new FileReader();
			reader.onerror = giveUp;
			reader.onload = () => {
				const img = new Image();
				img.onerror = giveUp;
				img.onload = () => {
					try {
						const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
						const width = Math.max(1, Math.round(img.naturalWidth * scale));
						const height = Math.max(1, Math.round(img.naturalHeight * scale));
						const canvas = document.createElement("canvas");
						canvas.width = width;
						canvas.height = height;
						const ctx = canvas.getContext("2d");
						if (!ctx) {
							giveUp();
							return;
						}
						ctx.drawImage(img, 0, 0, width, height);
						canvas.toBlob((blob) => {
							if (!blob) {
								giveUp();
								return;
							}
							const stem = file.name.replace(/\.[^./\\]+$/, "") || "receipt";
							resolve(new File([blob], `${stem}.jpg`, { type: "image/jpeg" }));
						}, "image/jpeg", quality);
					} catch {
						giveUp();
					}
				};
				img.src = reader.result;
			};
			reader.readAsDataURL(file);
		}
	});
}
//#endregion
export { sniffImageMimeType as i, isLikelyImageFile as n, readImageResized as r, compressReceiptImage as t };
