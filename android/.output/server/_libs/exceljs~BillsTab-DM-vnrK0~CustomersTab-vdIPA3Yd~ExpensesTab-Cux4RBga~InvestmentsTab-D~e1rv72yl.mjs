import { a as __toCommonJS, i as __require, n as __esmMin, r as __exportAll, t as __commonJSMin } from "../_runtime.mjs";
import { n as init_globalthis, t as globalthis_default } from "./unenv2.mjs";
import { t as require_lib$1 } from "./exceljs~BillsTab-DM-vnrK0~CustomersTab-vdIPA3Yd~ExpensesTab-Cux4RBga~InvestmentsTab-D~l9ndpg1h+[...].mjs";
import { n as require_graceful_fs, r as require_readable, t as require_archiver } from "./archiver~BillsTab-DM-vnrK0~CustomersTab-vdIPA3Yd~ExpensesTab-Cux4RBga~InvestmentsTab-~e3krqp11+[...].mjs";
import { t as require_src$1 } from "./@fast-csv/format~BillsTab-DM-vnrK0~CustomersTab-vdIPA3Yd~ExpensesTab-Cux4RBga~Investm~nu01ckzs+[...].mjs";
import { t as require_src$2 } from "./@fast-csv/parse~BillsTab-DM-vnrK0~CustomersTab-vdIPA3Yd~ExpensesTab-Cux4RBga~Investme~gpp83rc1+[...].mjs";
import { n as require_utc, r as require_customParseFormat, t as require_dayjs_min } from "./dayjs.mjs";
import { t as require_duplexer2 } from "./duplexer2~BillsTab-DM-vnrK0~CustomersTab-vdIPA3Yd~ExpensesTab-Cux4RBga~InvestmentsTab~jhak2ivm+[...].mjs";
import { t as require_bluebird } from "./bluebird.mjs";
import processModule from "node:process";
import { Buffer } from "node:buffer";
import { setImmediate } from "node:timers";
//#region node_modules/exceljs/lib/utils/under-dash.js
var require_under_dash = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { toString } = Object.prototype;
	var escapeHtmlRegex = /["&<>]/;
	var _ = {
		each: function each(obj, cb) {
			if (obj) if (Array.isArray(obj)) obj.forEach(cb);
			else Object.keys(obj).forEach((key) => {
				cb(obj[key], key);
			});
		},
		some: function some(obj, cb) {
			if (obj) {
				if (Array.isArray(obj)) return obj.some(cb);
				return Object.keys(obj).some((key) => cb(obj[key], key));
			}
			return false;
		},
		every: function every(obj, cb) {
			if (obj) {
				if (Array.isArray(obj)) return obj.every(cb);
				return Object.keys(obj).every((key) => cb(obj[key], key));
			}
			return true;
		},
		map: function map(obj, cb) {
			if (obj) {
				if (Array.isArray(obj)) return obj.map(cb);
				return Object.keys(obj).map((key) => cb(obj[key], key));
			}
			return [];
		},
		keyBy(a, p) {
			return a.reduce((o, v) => {
				o[v[p]] = v;
				return o;
			}, {});
		},
		isEqual: function isEqual(a, b) {
			const aType = typeof a;
			const bType = typeof b;
			const aArray = Array.isArray(a);
			const bArray = Array.isArray(b);
			let keys;
			if (aType !== bType) return false;
			switch (typeof a) {
				case "object":
					if (aArray || bArray) {
						if (aArray && bArray) return a.length === b.length && a.every((aValue, index) => {
							const bValue = b[index];
							return _.isEqual(aValue, bValue);
						});
						return false;
					}
					if (a === null || b === null) return a === b;
					keys = Object.keys(a);
					if (Object.keys(b).length !== keys.length) return false;
					for (const key of keys) if (!b.hasOwnProperty(key)) return false;
					return _.every(a, (aValue, key) => {
						const bValue = b[key];
						return _.isEqual(aValue, bValue);
					});
				default: return a === b;
			}
		},
		escapeHtml(html) {
			const regexResult = escapeHtmlRegex.exec(html);
			if (!regexResult) return html;
			let result = "";
			let escape = "";
			let lastIndex = 0;
			let i = regexResult.index;
			for (; i < html.length; i++) {
				switch (html.charAt(i)) {
					case "\"":
						escape = "&quot;";
						break;
					case "&":
						escape = "&amp;";
						break;
					case "'":
						escape = "&apos;";
						break;
					case "<":
						escape = "&lt;";
						break;
					case ">":
						escape = "&gt;";
						break;
					default: continue;
				}
				if (lastIndex !== i) result += html.substring(lastIndex, i);
				lastIndex = i + 1;
				result += escape;
			}
			if (lastIndex !== i) return result + html.substring(lastIndex, i);
			return result;
		},
		strcmp(a, b) {
			if (a < b) return -1;
			if (a > b) return 1;
			return 0;
		},
		isUndefined(val) {
			return toString.call(val) === "[object Undefined]";
		},
		isObject(val) {
			return toString.call(val) === "[object Object]";
		},
		deepMerge() {
			const target = arguments[0] || {};
			const { length } = arguments;
			let src, clone, copyIsArray;
			function assignValue(val, key) {
				src = target[key];
				copyIsArray = Array.isArray(val);
				if (_.isObject(val) || copyIsArray) {
					if (copyIsArray) {
						copyIsArray = false;
						clone = src && Array.isArray(src) ? src : [];
					} else clone = src && _.isObject(src) ? src : {};
					target[key] = _.deepMerge(clone, val);
				} else if (!_.isUndefined(val)) target[key] = val;
			}
			for (let i = 0; i < length; i++) _.each(arguments[i], assignValue);
			return target;
		}
	};
	module.exports = _;
}));
//#endregion
//#region node_modules/exceljs/lib/utils/col-cache.js
var require_col_cache = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var addressRegex = /^[A-Z]+\d+$/;
	var colCache = {
		_dictionary: [
			"A",
			"B",
			"C",
			"D",
			"E",
			"F",
			"G",
			"H",
			"I",
			"J",
			"K",
			"L",
			"M",
			"N",
			"O",
			"P",
			"Q",
			"R",
			"S",
			"T",
			"U",
			"V",
			"W",
			"X",
			"Y",
			"Z"
		],
		_l2nFill: 0,
		_l2n: {},
		_n2l: [],
		_level(n) {
			if (n <= 26) return 1;
			if (n <= 676) return 2;
			return 3;
		},
		_fill(level) {
			let c;
			let v;
			let l1;
			let l2;
			let l3;
			let n = 1;
			if (level >= 4) throw new Error("Out of bounds. Excel supports columns from 1 to 16384");
			if (this._l2nFill < 1 && level >= 1) {
				while (n <= 26) {
					c = this._dictionary[n - 1];
					this._n2l[n] = c;
					this._l2n[c] = n;
					n++;
				}
				this._l2nFill = 1;
			}
			if (this._l2nFill < 2 && level >= 2) {
				n = 27;
				while (n <= 702) {
					v = n - 27;
					l1 = v % 26;
					l2 = Math.floor(v / 26);
					c = this._dictionary[l2] + this._dictionary[l1];
					this._n2l[n] = c;
					this._l2n[c] = n;
					n++;
				}
				this._l2nFill = 2;
			}
			if (this._l2nFill < 3 && level >= 3) {
				n = 703;
				while (n <= 16384) {
					v = n - 703;
					l1 = v % 26;
					l2 = Math.floor(v / 26) % 26;
					l3 = Math.floor(v / 676);
					c = this._dictionary[l3] + this._dictionary[l2] + this._dictionary[l1];
					this._n2l[n] = c;
					this._l2n[c] = n;
					n++;
				}
				this._l2nFill = 3;
			}
		},
		l2n(l) {
			if (!this._l2n[l]) this._fill(l.length);
			if (!this._l2n[l]) throw new Error(`Out of bounds. Invalid column letter: ${l}`);
			return this._l2n[l];
		},
		n2l(n) {
			if (n < 1 || n > 16384) throw new Error(`${n} is out of bounds. Excel supports columns from 1 to 16384`);
			if (!this._n2l[n]) this._fill(this._level(n));
			return this._n2l[n];
		},
		_hash: {},
		validateAddress(value) {
			if (!addressRegex.test(value)) throw new Error(`Invalid Address: ${value}`);
			return true;
		},
		decodeAddress(value) {
			const addr = value.length < 5 && this._hash[value];
			if (addr) return addr;
			let hasCol = false;
			let col = "";
			let colNumber = 0;
			let hasRow = false;
			let row = "";
			let rowNumber = 0;
			for (let i = 0, char; i < value.length; i++) {
				char = value.charCodeAt(i);
				if (!hasRow && char >= 65 && char <= 90) {
					hasCol = true;
					col += value[i];
					colNumber = colNumber * 26 + char - 64;
				} else if (char >= 48 && char <= 57) {
					hasRow = true;
					row += value[i];
					rowNumber = rowNumber * 10 + char - 48;
				} else if (hasRow && hasCol && char !== 36) break;
			}
			if (!hasCol) colNumber = void 0;
			else if (colNumber > 16384) throw new Error(`Out of bounds. Invalid column letter: ${col}`);
			if (!hasRow) rowNumber = void 0;
			value = col + row;
			const address = {
				address: value,
				col: colNumber,
				row: rowNumber,
				$col$row: `$${col}$${row}`
			};
			if (colNumber <= 100 && rowNumber <= 100) {
				this._hash[value] = address;
				this._hash[address.$col$row] = address;
			}
			return address;
		},
		getAddress(r, c) {
			if (c) {
				const address = this.n2l(c) + r;
				return this.decodeAddress(address);
			}
			return this.decodeAddress(r);
		},
		decode(value) {
			const parts = value.split(":");
			if (parts.length === 2) {
				const tl = this.decodeAddress(parts[0]);
				const br = this.decodeAddress(parts[1]);
				const result = {
					top: Math.min(tl.row, br.row),
					left: Math.min(tl.col, br.col),
					bottom: Math.max(tl.row, br.row),
					right: Math.max(tl.col, br.col)
				};
				result.tl = this.n2l(result.left) + result.top;
				result.br = this.n2l(result.right) + result.bottom;
				result.dimensions = `${result.tl}:${result.br}`;
				return result;
			}
			return this.decodeAddress(value);
		},
		decodeEx(value) {
			const groups = value.match(/(?:(?:(?:'((?:[^']|'')*)')|([^'^ !]*))!)?(.*)/);
			const sheetName = groups[1] || groups[2];
			const reference = groups[3];
			const parts = reference.split(":");
			if (parts.length > 1) {
				let tl = this.decodeAddress(parts[0]);
				let br = this.decodeAddress(parts[1]);
				const top = Math.min(tl.row, br.row);
				const left = Math.min(tl.col, br.col);
				const bottom = Math.max(tl.row, br.row);
				const right = Math.max(tl.col, br.col);
				tl = this.n2l(left) + top;
				br = this.n2l(right) + bottom;
				return {
					top,
					left,
					bottom,
					right,
					sheetName,
					tl: {
						address: tl,
						col: left,
						row: top,
						$col$row: `$${this.n2l(left)}$${top}`,
						sheetName
					},
					br: {
						address: br,
						col: right,
						row: bottom,
						$col$row: `$${this.n2l(right)}$${bottom}`,
						sheetName
					},
					dimensions: `${tl}:${br}`
				};
			}
			if (reference.startsWith("#")) return sheetName ? {
				sheetName,
				error: reference
			} : { error: reference };
			const address = this.decodeAddress(reference);
			return sheetName ? {
				sheetName,
				...address
			} : address;
		},
		encodeAddress(row, col) {
			return colCache.n2l(col) + row;
		},
		encode() {
			switch (arguments.length) {
				case 2: return colCache.encodeAddress(arguments[0], arguments[1]);
				case 4: return `${colCache.encodeAddress(arguments[0], arguments[1])}:${colCache.encodeAddress(arguments[2], arguments[3])}`;
				default: throw new Error("Can only encode with 2 or 4 arguments");
			}
		},
		inRange(range, address) {
			const [left, top, , right, bottom] = range;
			const [col, row] = address;
			return col >= left && col <= right && row >= top && row <= bottom;
		}
	};
	module.exports = colCache;
}));
//#endregion
//#region node_modules/exceljs/lib/doc/range.js
var require_range = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var colCache = require_col_cache();
	module.exports = class Range {
		constructor() {
			this.decode(arguments);
		}
		setTLBR(t, l, b, r, s) {
			if (arguments.length < 4) {
				const tl = colCache.decodeAddress(t);
				const br = colCache.decodeAddress(l);
				this.model = {
					top: Math.min(tl.row, br.row),
					left: Math.min(tl.col, br.col),
					bottom: Math.max(tl.row, br.row),
					right: Math.max(tl.col, br.col),
					sheetName: b
				};
				this.setTLBR(tl.row, tl.col, br.row, br.col, s);
			} else this.model = {
				top: Math.min(t, b),
				left: Math.min(l, r),
				bottom: Math.max(t, b),
				right: Math.max(l, r),
				sheetName: s
			};
		}
		decode(argv) {
			switch (argv.length) {
				case 5:
					this.setTLBR(argv[0], argv[1], argv[2], argv[3], argv[4]);
					break;
				case 4:
					this.setTLBR(argv[0], argv[1], argv[2], argv[3]);
					break;
				case 3:
					this.setTLBR(argv[0], argv[1], argv[2]);
					break;
				case 2:
					this.setTLBR(argv[0], argv[1]);
					break;
				case 1: {
					const value = argv[0];
					if (value instanceof Range) this.model = {
						top: value.model.top,
						left: value.model.left,
						bottom: value.model.bottom,
						right: value.model.right,
						sheetName: value.sheetName
					};
					else if (value instanceof Array) this.decode(value);
					else if (value.top && value.left && value.bottom && value.right) this.model = {
						top: value.top,
						left: value.left,
						bottom: value.bottom,
						right: value.right,
						sheetName: value.sheetName
					};
					else {
						const tlbr = colCache.decodeEx(value);
						if (tlbr.top) this.model = {
							top: tlbr.top,
							left: tlbr.left,
							bottom: tlbr.bottom,
							right: tlbr.right,
							sheetName: tlbr.sheetName
						};
						else this.model = {
							top: tlbr.row,
							left: tlbr.col,
							bottom: tlbr.row,
							right: tlbr.col,
							sheetName: tlbr.sheetName
						};
					}
					break;
				}
				case 0:
					this.model = {
						top: 0,
						left: 0,
						bottom: 0,
						right: 0
					};
					break;
				default: throw new Error(`Invalid number of arguments to _getDimensions() - ${argv.length}`);
			}
		}
		get top() {
			return this.model.top || 1;
		}
		set top(value) {
			this.model.top = value;
		}
		get left() {
			return this.model.left || 1;
		}
		set left(value) {
			this.model.left = value;
		}
		get bottom() {
			return this.model.bottom || 1;
		}
		set bottom(value) {
			this.model.bottom = value;
		}
		get right() {
			return this.model.right || 1;
		}
		set right(value) {
			this.model.right = value;
		}
		get sheetName() {
			return this.model.sheetName;
		}
		set sheetName(value) {
			this.model.sheetName = value;
		}
		get _serialisedSheetName() {
			const { sheetName } = this.model;
			if (sheetName) {
				if (/^[a-zA-Z0-9]*$/.test(sheetName)) return `${sheetName}!`;
				return `'${sheetName}'!`;
			}
			return "";
		}
		expand(top, left, bottom, right) {
			if (!this.model.top || top < this.top) this.top = top;
			if (!this.model.left || left < this.left) this.left = left;
			if (!this.model.bottom || bottom > this.bottom) this.bottom = bottom;
			if (!this.model.right || right > this.right) this.right = right;
		}
		expandRow(row) {
			if (row) {
				const { dimensions, number } = row;
				if (dimensions) this.expand(number, dimensions.min, number, dimensions.max);
			}
		}
		expandToAddress(addressStr) {
			const address = colCache.decodeEx(addressStr);
			this.expand(address.row, address.col, address.row, address.col);
		}
		get tl() {
			return colCache.n2l(this.left) + this.top;
		}
		get $t$l() {
			return `$${colCache.n2l(this.left)}$${this.top}`;
		}
		get br() {
			return colCache.n2l(this.right) + this.bottom;
		}
		get $b$r() {
			return `$${colCache.n2l(this.right)}$${this.bottom}`;
		}
		get range() {
			return `${this._serialisedSheetName + this.tl}:${this.br}`;
		}
		get $range() {
			return `${this._serialisedSheetName + this.$t$l}:${this.$b$r}`;
		}
		get shortRange() {
			return this.count > 1 ? this.range : this._serialisedSheetName + this.tl;
		}
		get $shortRange() {
			return this.count > 1 ? this.$range : this._serialisedSheetName + this.$t$l;
		}
		get count() {
			return (1 + this.bottom - this.top) * (1 + this.right - this.left);
		}
		toString() {
			return this.range;
		}
		intersects(other) {
			if (other.sheetName && this.sheetName && other.sheetName !== this.sheetName) return false;
			if (other.bottom < this.top) return false;
			if (other.top > this.bottom) return false;
			if (other.right < this.left) return false;
			if (other.left > this.right) return false;
			return true;
		}
		contains(addressStr) {
			const address = colCache.decodeEx(addressStr);
			return this.containsEx(address);
		}
		containsEx(address) {
			if (address.sheetName && this.sheetName && address.sheetName !== this.sheetName) return false;
			return address.row >= this.top && address.row <= this.bottom && address.col >= this.left && address.col <= this.right;
		}
		forEachAddress(cb) {
			for (let col = this.left; col <= this.right; col++) for (let row = this.top; row <= this.bottom; row++) cb(colCache.encodeAddress(row, col), row, col);
		}
	};
}));
//#endregion
//#region node_modules/exceljs/lib/doc/enums.js
var require_enums = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		ValueType: {
			Null: 0,
			Merge: 1,
			Number: 2,
			String: 3,
			Date: 4,
			Hyperlink: 5,
			Formula: 6,
			SharedString: 7,
			RichText: 8,
			Boolean: 9,
			Error: 10
		},
		FormulaType: {
			None: 0,
			Master: 1,
			Shared: 2
		},
		RelationshipType: {
			None: 0,
			OfficeDocument: 1,
			Worksheet: 2,
			CalcChain: 3,
			SharedStrings: 4,
			Styles: 5,
			Theme: 6,
			Hyperlink: 7
		},
		DocumentType: { Xlsx: 1 },
		ReadingOrder: {
			LeftToRight: 1,
			RightToLeft: 2
		},
		ErrorValue: {
			NotApplicable: "#N/A",
			Ref: "#REF!",
			Name: "#NAME?",
			DivZero: "#DIV/0!",
			Null: "#NULL!",
			Value: "#VALUE!",
			Num: "#NUM!"
		}
	};
}));
//#endregion
//#region node_modules/exceljs/lib/utils/shared-formula.js
var require_shared_formula = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var colCache = require_col_cache();
	var replacementCandidateRx = /(([a-z_\-0-9]*)!)?([a-z0-9_$]{2,})([(])?/gi;
	var CRrx = /^([$])?([a-z]+)([$])?([1-9][0-9]*)$/i;
	function slideFormula(formula, fromCell, toCell) {
		const offset = colCache.decode(fromCell);
		const to = colCache.decode(toCell);
		return formula.replace(replacementCandidateRx, (refMatch, sheet, sheetMaybe, addrPart, trailingParen) => {
			if (trailingParen) return refMatch;
			const match = CRrx.exec(addrPart);
			if (match) {
				const colDollar = match[1];
				const colStr = match[2].toUpperCase();
				const rowDollar = match[3];
				const rowStr = match[4];
				if (colStr.length > 3 || colStr.length === 3 && colStr > "XFD") return refMatch;
				let col = colCache.l2n(colStr);
				let row = parseInt(rowStr, 10);
				if (!colDollar) col += to.col - offset.col;
				if (!rowDollar) row += to.row - offset.row;
				return (sheet || "") + (colDollar || "") + colCache.n2l(col) + (rowDollar || "") + row;
			}
			return refMatch;
		});
	}
	module.exports = { slideFormula };
}));
//#endregion
//#region node_modules/exceljs/lib/doc/note.js
var require_note = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var Note = class Note {
		constructor(note) {
			this.note = note;
		}
		get model() {
			let value = null;
			switch (typeof this.note) {
				case "string":
					value = {
						type: "note",
						note: { texts: [{ text: this.note }] }
					};
					break;
				default: value = {
					type: "note",
					note: this.note
				};
			}
			return _.deepMerge({}, Note.DEFAULT_CONFIGS, value);
		}
		set model(value) {
			const { note } = value;
			const { texts } = note;
			if (texts.length === 1 && Object.keys(texts[0]).length === 1) this.note = texts[0].text;
			else this.note = note;
		}
		static fromModel(model) {
			const note = new Note();
			note.model = model;
			return note;
		}
	};
	Note.DEFAULT_CONFIGS = { note: {
		margins: {
			insetmode: "auto",
			inset: [
				.13,
				.13,
				.25,
				.25
			]
		},
		protection: {
			locked: "True",
			lockText: "True"
		},
		editAs: "absolute"
	} };
	module.exports = Note;
}));
//#endregion
//#region node_modules/exceljs/lib/doc/cell.js
var require_cell = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var colCache = require_col_cache();
	var _ = require_under_dash();
	var Enums = require_enums();
	var { slideFormula } = require_shared_formula();
	var Note = require_note();
	var Cell = class Cell {
		constructor(row, column, address) {
			if (!row || !column) throw new Error("A Cell needs a Row");
			this._row = row;
			this._column = column;
			colCache.validateAddress(address);
			this._address = address;
			this._value = Value.create(Cell.Types.Null, this);
			this.style = this._mergeStyle(row.style, column.style, {});
			this._mergeCount = 0;
		}
		get worksheet() {
			return this._row.worksheet;
		}
		get workbook() {
			return this._row.worksheet.workbook;
		}
		destroy() {
			delete this.style;
			delete this._value;
			delete this._row;
			delete this._column;
			delete this._address;
		}
		get numFmt() {
			return this.style.numFmt;
		}
		set numFmt(value) {
			this.style.numFmt = value;
		}
		get font() {
			return this.style.font;
		}
		set font(value) {
			this.style.font = value;
		}
		get alignment() {
			return this.style.alignment;
		}
		set alignment(value) {
			this.style.alignment = value;
		}
		get border() {
			return this.style.border;
		}
		set border(value) {
			this.style.border = value;
		}
		get fill() {
			return this.style.fill;
		}
		set fill(value) {
			this.style.fill = value;
		}
		get protection() {
			return this.style.protection;
		}
		set protection(value) {
			this.style.protection = value;
		}
		_mergeStyle(rowStyle, colStyle, style) {
			const numFmt = rowStyle && rowStyle.numFmt || colStyle && colStyle.numFmt;
			if (numFmt) style.numFmt = numFmt;
			const font = rowStyle && rowStyle.font || colStyle && colStyle.font;
			if (font) style.font = font;
			const alignment = rowStyle && rowStyle.alignment || colStyle && colStyle.alignment;
			if (alignment) style.alignment = alignment;
			const border = rowStyle && rowStyle.border || colStyle && colStyle.border;
			if (border) style.border = border;
			const fill = rowStyle && rowStyle.fill || colStyle && colStyle.fill;
			if (fill) style.fill = fill;
			const protection = rowStyle && rowStyle.protection || colStyle && colStyle.protection;
			if (protection) style.protection = protection;
			return style;
		}
		get address() {
			return this._address;
		}
		get row() {
			return this._row.number;
		}
		get col() {
			return this._column.number;
		}
		get $col$row() {
			return `$${this._column.letter}$${this.row}`;
		}
		get type() {
			return this._value.type;
		}
		get effectiveType() {
			return this._value.effectiveType;
		}
		toCsvString() {
			return this._value.toCsvString();
		}
		addMergeRef() {
			this._mergeCount++;
		}
		releaseMergeRef() {
			this._mergeCount--;
		}
		get isMerged() {
			return this._mergeCount > 0 || this.type === Cell.Types.Merge;
		}
		merge(master, ignoreStyle) {
			this._value.release();
			this._value = Value.create(Cell.Types.Merge, this, master);
			if (!ignoreStyle) this.style = master.style;
		}
		unmerge() {
			if (this.type === Cell.Types.Merge) {
				this._value.release();
				this._value = Value.create(Cell.Types.Null, this);
				this.style = this._mergeStyle(this._row.style, this._column.style, {});
			}
		}
		isMergedTo(master) {
			if (this._value.type !== Cell.Types.Merge) return false;
			return this._value.isMergedTo(master);
		}
		get master() {
			if (this.type === Cell.Types.Merge) return this._value.master;
			return this;
		}
		get isHyperlink() {
			return this._value.type === Cell.Types.Hyperlink;
		}
		get hyperlink() {
			return this._value.hyperlink;
		}
		get value() {
			return this._value.value;
		}
		set value(v) {
			if (this.type === Cell.Types.Merge) {
				this._value.master.value = v;
				return;
			}
			this._value.release();
			this._value = Value.create(Value.getType(v), this, v);
		}
		get note() {
			return this._comment && this._comment.note;
		}
		set note(note) {
			this._comment = new Note(note);
		}
		get text() {
			return this._value.toString();
		}
		get html() {
			return _.escapeHtml(this.text);
		}
		toString() {
			return this.text;
		}
		_upgradeToHyperlink(hyperlink) {
			if (this.type === Cell.Types.String) this._value = Value.create(Cell.Types.Hyperlink, this, {
				text: this._value.value,
				hyperlink
			});
		}
		get formula() {
			return this._value.formula;
		}
		get result() {
			return this._value.result;
		}
		get formulaType() {
			return this._value.formulaType;
		}
		get fullAddress() {
			const { worksheet } = this._row;
			return {
				sheetName: worksheet.name,
				address: this.address,
				row: this.row,
				col: this.col
			};
		}
		get name() {
			return this.names[0];
		}
		set name(value) {
			this.names = [value];
		}
		get names() {
			return this.workbook.definedNames.getNamesEx(this.fullAddress);
		}
		set names(value) {
			const { definedNames } = this.workbook;
			definedNames.removeAllNames(this.fullAddress);
			value.forEach((name) => {
				definedNames.addEx(this.fullAddress, name);
			});
		}
		addName(name) {
			this.workbook.definedNames.addEx(this.fullAddress, name);
		}
		removeName(name) {
			this.workbook.definedNames.removeEx(this.fullAddress, name);
		}
		removeAllNames() {
			this.workbook.definedNames.removeAllNames(this.fullAddress);
		}
		get _dataValidations() {
			return this.worksheet.dataValidations;
		}
		get dataValidation() {
			return this._dataValidations.find(this.address);
		}
		set dataValidation(value) {
			this._dataValidations.add(this.address, value);
		}
		get model() {
			const { model } = this._value;
			model.style = this.style;
			if (this._comment) model.comment = this._comment.model;
			return model;
		}
		set model(value) {
			this._value.release();
			this._value = Value.create(value.type, this);
			this._value.model = value;
			if (value.comment) switch (value.comment.type) {
				case "note": this._comment = Note.fromModel(value.comment);
			}
			if (value.style) this.style = value.style;
			else this.style = {};
		}
	};
	Cell.Types = Enums.ValueType;
	var NullValue = class {
		constructor(cell) {
			this.model = {
				address: cell.address,
				type: Cell.Types.Null
			};
		}
		get value() {
			return null;
		}
		set value(value) {}
		get type() {
			return Cell.Types.Null;
		}
		get effectiveType() {
			return Cell.Types.Null;
		}
		get address() {
			return this.model.address;
		}
		set address(value) {
			this.model.address = value;
		}
		toCsvString() {
			return "";
		}
		release() {}
		toString() {
			return "";
		}
	};
	var NumberValue = class {
		constructor(cell, value) {
			this.model = {
				address: cell.address,
				type: Cell.Types.Number,
				value
			};
		}
		get value() {
			return this.model.value;
		}
		set value(value) {
			this.model.value = value;
		}
		get type() {
			return Cell.Types.Number;
		}
		get effectiveType() {
			return Cell.Types.Number;
		}
		get address() {
			return this.model.address;
		}
		set address(value) {
			this.model.address = value;
		}
		toCsvString() {
			return this.model.value.toString();
		}
		release() {}
		toString() {
			return this.model.value.toString();
		}
	};
	var StringValue = class {
		constructor(cell, value) {
			this.model = {
				address: cell.address,
				type: Cell.Types.String,
				value
			};
		}
		get value() {
			return this.model.value;
		}
		set value(value) {
			this.model.value = value;
		}
		get type() {
			return Cell.Types.String;
		}
		get effectiveType() {
			return Cell.Types.String;
		}
		get address() {
			return this.model.address;
		}
		set address(value) {
			this.model.address = value;
		}
		toCsvString() {
			return `"${this.model.value.replace(/"/g, "\"\"")}"`;
		}
		release() {}
		toString() {
			return this.model.value;
		}
	};
	var RichTextValue = class {
		constructor(cell, value) {
			this.model = {
				address: cell.address,
				type: Cell.Types.String,
				value
			};
		}
		get value() {
			return this.model.value;
		}
		set value(value) {
			this.model.value = value;
		}
		toString() {
			return this.model.value.richText.map((t) => t.text).join("");
		}
		get type() {
			return Cell.Types.RichText;
		}
		get effectiveType() {
			return Cell.Types.RichText;
		}
		get address() {
			return this.model.address;
		}
		set address(value) {
			this.model.address = value;
		}
		toCsvString() {
			return `"${this.text.replace(/"/g, "\"\"")}"`;
		}
		release() {}
	};
	var DateValue = class {
		constructor(cell, value) {
			this.model = {
				address: cell.address,
				type: Cell.Types.Date,
				value
			};
		}
		get value() {
			return this.model.value;
		}
		set value(value) {
			this.model.value = value;
		}
		get type() {
			return Cell.Types.Date;
		}
		get effectiveType() {
			return Cell.Types.Date;
		}
		get address() {
			return this.model.address;
		}
		set address(value) {
			this.model.address = value;
		}
		toCsvString() {
			return this.model.value.toISOString();
		}
		release() {}
		toString() {
			return this.model.value.toString();
		}
	};
	var HyperlinkValue = class {
		constructor(cell, value) {
			this.model = {
				address: cell.address,
				type: Cell.Types.Hyperlink,
				text: value ? value.text : void 0,
				hyperlink: value ? value.hyperlink : void 0
			};
			if (value && value.tooltip) this.model.tooltip = value.tooltip;
		}
		get value() {
			const v = {
				text: this.model.text,
				hyperlink: this.model.hyperlink
			};
			if (this.model.tooltip) v.tooltip = this.model.tooltip;
			return v;
		}
		set value(value) {
			this.model = {
				text: value.text,
				hyperlink: value.hyperlink
			};
			if (value.tooltip) this.model.tooltip = value.tooltip;
		}
		get text() {
			return this.model.text;
		}
		set text(value) {
			this.model.text = value;
		}
		get hyperlink() {
			return this.model.hyperlink;
		}
		set hyperlink(value) {
			this.model.hyperlink = value;
		}
		get type() {
			return Cell.Types.Hyperlink;
		}
		get effectiveType() {
			return Cell.Types.Hyperlink;
		}
		get address() {
			return this.model.address;
		}
		set address(value) {
			this.model.address = value;
		}
		toCsvString() {
			return this.model.hyperlink;
		}
		release() {}
		toString() {
			return this.model.text;
		}
	};
	var MergeValue = class {
		constructor(cell, master) {
			this.model = {
				address: cell.address,
				type: Cell.Types.Merge,
				master: master ? master.address : void 0
			};
			this._master = master;
			if (master) master.addMergeRef();
		}
		get value() {
			return this._master.value;
		}
		set value(value) {
			if (value instanceof Cell) {
				if (this._master) this._master.releaseMergeRef();
				value.addMergeRef();
				this._master = value;
			} else this._master.value = value;
		}
		isMergedTo(master) {
			return master === this._master;
		}
		get master() {
			return this._master;
		}
		get type() {
			return Cell.Types.Merge;
		}
		get effectiveType() {
			return this._master.effectiveType;
		}
		get address() {
			return this.model.address;
		}
		set address(value) {
			this.model.address = value;
		}
		toCsvString() {
			return "";
		}
		release() {
			this._master.releaseMergeRef();
		}
		toString() {
			return this.value.toString();
		}
	};
	var FormulaValue = class {
		constructor(cell, value) {
			this.cell = cell;
			this.model = {
				address: cell.address,
				type: Cell.Types.Formula,
				shareType: value ? value.shareType : void 0,
				ref: value ? value.ref : void 0,
				formula: value ? value.formula : void 0,
				sharedFormula: value ? value.sharedFormula : void 0,
				result: value ? value.result : void 0
			};
		}
		_copyModel(model) {
			const copy = {};
			const cp = (name) => {
				const value = model[name];
				if (value) copy[name] = value;
			};
			cp("formula");
			cp("result");
			cp("ref");
			cp("shareType");
			cp("sharedFormula");
			return copy;
		}
		get value() {
			return this._copyModel(this.model);
		}
		set value(value) {
			this.model = this._copyModel(value);
		}
		validate(value) {
			switch (Value.getType(value)) {
				case Cell.Types.Null:
				case Cell.Types.String:
				case Cell.Types.Number:
				case Cell.Types.Date: break;
				case Cell.Types.Hyperlink:
				case Cell.Types.Formula:
				default: throw new Error("Cannot process that type of result value");
			}
		}
		get dependencies() {
			return {
				ranges: this.formula.match(/([a-zA-Z0-9]+!)?[A-Z]{1,3}\d{1,4}:[A-Z]{1,3}\d{1,4}/g),
				cells: this.formula.replace(/([a-zA-Z0-9]+!)?[A-Z]{1,3}\d{1,4}:[A-Z]{1,3}\d{1,4}/g, "").match(/([a-zA-Z0-9]+!)?[A-Z]{1,3}\d{1,4}/g)
			};
		}
		get formula() {
			return this.model.formula || this._getTranslatedFormula();
		}
		set formula(value) {
			this.model.formula = value;
		}
		get formulaType() {
			if (this.model.formula) return Enums.FormulaType.Master;
			if (this.model.sharedFormula) return Enums.FormulaType.Shared;
			return Enums.FormulaType.None;
		}
		get result() {
			return this.model.result;
		}
		set result(value) {
			this.model.result = value;
		}
		get type() {
			return Cell.Types.Formula;
		}
		get effectiveType() {
			const v = this.model.result;
			if (v === null || v === void 0) return Enums.ValueType.Null;
			if (v instanceof String || typeof v === "string") return Enums.ValueType.String;
			if (typeof v === "number") return Enums.ValueType.Number;
			if (v instanceof Date) return Enums.ValueType.Date;
			if (v.text && v.hyperlink) return Enums.ValueType.Hyperlink;
			if (v.formula) return Enums.ValueType.Formula;
			return Enums.ValueType.Null;
		}
		get address() {
			return this.model.address;
		}
		set address(value) {
			this.model.address = value;
		}
		_getTranslatedFormula() {
			if (!this._translatedFormula && this.model.sharedFormula) {
				const { worksheet } = this.cell;
				const master = worksheet.findCell(this.model.sharedFormula);
				this._translatedFormula = master && slideFormula(master.formula, master.address, this.model.address);
			}
			return this._translatedFormula;
		}
		toCsvString() {
			return `${this.model.result || ""}`;
		}
		release() {}
		toString() {
			return this.model.result ? this.model.result.toString() : "";
		}
	};
	var SharedStringValue = class {
		constructor(cell, value) {
			this.model = {
				address: cell.address,
				type: Cell.Types.SharedString,
				value
			};
		}
		get value() {
			return this.model.value;
		}
		set value(value) {
			this.model.value = value;
		}
		get type() {
			return Cell.Types.SharedString;
		}
		get effectiveType() {
			return Cell.Types.SharedString;
		}
		get address() {
			return this.model.address;
		}
		set address(value) {
			this.model.address = value;
		}
		toCsvString() {
			return this.model.value.toString();
		}
		release() {}
		toString() {
			return this.model.value.toString();
		}
	};
	var BooleanValue = class {
		constructor(cell, value) {
			this.model = {
				address: cell.address,
				type: Cell.Types.Boolean,
				value
			};
		}
		get value() {
			return this.model.value;
		}
		set value(value) {
			this.model.value = value;
		}
		get type() {
			return Cell.Types.Boolean;
		}
		get effectiveType() {
			return Cell.Types.Boolean;
		}
		get address() {
			return this.model.address;
		}
		set address(value) {
			this.model.address = value;
		}
		toCsvString() {
			return this.model.value ? 1 : 0;
		}
		release() {}
		toString() {
			return this.model.value.toString();
		}
	};
	var ErrorValue = class {
		constructor(cell, value) {
			this.model = {
				address: cell.address,
				type: Cell.Types.Error,
				value
			};
		}
		get value() {
			return this.model.value;
		}
		set value(value) {
			this.model.value = value;
		}
		get type() {
			return Cell.Types.Error;
		}
		get effectiveType() {
			return Cell.Types.Error;
		}
		get address() {
			return this.model.address;
		}
		set address(value) {
			this.model.address = value;
		}
		toCsvString() {
			return this.toString();
		}
		release() {}
		toString() {
			return this.model.value.error.toString();
		}
	};
	var JSONValue = class {
		constructor(cell, value) {
			this.model = {
				address: cell.address,
				type: Cell.Types.String,
				value: JSON.stringify(value),
				rawValue: value
			};
		}
		get value() {
			return this.model.rawValue;
		}
		set value(value) {
			this.model.rawValue = value;
			this.model.value = JSON.stringify(value);
		}
		get type() {
			return Cell.Types.String;
		}
		get effectiveType() {
			return Cell.Types.String;
		}
		get address() {
			return this.model.address;
		}
		set address(value) {
			this.model.address = value;
		}
		toCsvString() {
			return this.model.value;
		}
		release() {}
		toString() {
			return this.model.value;
		}
	};
	var Value = {
		getType(value) {
			if (value === null || value === void 0) return Cell.Types.Null;
			if (value instanceof String || typeof value === "string") return Cell.Types.String;
			if (typeof value === "number") return Cell.Types.Number;
			if (typeof value === "boolean") return Cell.Types.Boolean;
			if (value instanceof Date) return Cell.Types.Date;
			if (value.text && value.hyperlink) return Cell.Types.Hyperlink;
			if (value.formula || value.sharedFormula) return Cell.Types.Formula;
			if (value.richText) return Cell.Types.RichText;
			if (value.sharedString) return Cell.Types.SharedString;
			if (value.error) return Cell.Types.Error;
			return Cell.Types.JSON;
		},
		types: [
			{
				t: Cell.Types.Null,
				f: NullValue
			},
			{
				t: Cell.Types.Number,
				f: NumberValue
			},
			{
				t: Cell.Types.String,
				f: StringValue
			},
			{
				t: Cell.Types.Date,
				f: DateValue
			},
			{
				t: Cell.Types.Hyperlink,
				f: HyperlinkValue
			},
			{
				t: Cell.Types.Formula,
				f: FormulaValue
			},
			{
				t: Cell.Types.Merge,
				f: MergeValue
			},
			{
				t: Cell.Types.JSON,
				f: JSONValue
			},
			{
				t: Cell.Types.SharedString,
				f: SharedStringValue
			},
			{
				t: Cell.Types.RichText,
				f: RichTextValue
			},
			{
				t: Cell.Types.Boolean,
				f: BooleanValue
			},
			{
				t: Cell.Types.Error,
				f: ErrorValue
			}
		].reduce((p, t) => {
			p[t.t] = t.f;
			return p;
		}, []),
		create(type, cell, value) {
			const T = this.types[type];
			if (!T) throw new Error(`Could not create Value of type ${type}`);
			return new T(cell, value);
		}
	};
	module.exports = Cell;
}));
//#endregion
//#region node_modules/exceljs/lib/doc/row.js
var require_row = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var Enums = require_enums();
	var colCache = require_col_cache();
	var Cell = require_cell();
	var Row = class {
		constructor(worksheet, number) {
			this._worksheet = worksheet;
			this._number = number;
			this._cells = [];
			this.style = {};
			this.outlineLevel = 0;
		}
		get number() {
			return this._number;
		}
		get worksheet() {
			return this._worksheet;
		}
		commit() {
			this._worksheet._commitRow(this);
		}
		destroy() {
			delete this._worksheet;
			delete this._cells;
			delete this.style;
		}
		findCell(colNumber) {
			return this._cells[colNumber - 1];
		}
		getCellEx(address) {
			let cell = this._cells[address.col - 1];
			if (!cell) {
				const column = this._worksheet.getColumn(address.col);
				cell = new Cell(this, column, address.address);
				this._cells[address.col - 1] = cell;
			}
			return cell;
		}
		getCell(col) {
			if (typeof col === "string") {
				const column = this._worksheet.getColumnKey(col);
				if (column) col = column.number;
				else col = colCache.l2n(col);
			}
			return this._cells[col - 1] || this.getCellEx({
				address: colCache.encodeAddress(this._number, col),
				row: this._number,
				col
			});
		}
		splice(start, count, ...inserts) {
			const nKeep = start + count;
			const nExpand = inserts.length - count;
			const nEnd = this._cells.length;
			let i;
			let cSrc;
			let cDst;
			if (nExpand < 0) for (i = start + inserts.length; i <= nEnd; i++) {
				cDst = this._cells[i - 1];
				cSrc = this._cells[i - nExpand - 1];
				if (cSrc) {
					cDst = this.getCell(i);
					cDst.value = cSrc.value;
					cDst.style = cSrc.style;
					cDst._comment = cSrc._comment;
				} else if (cDst) {
					cDst.value = null;
					cDst.style = {};
					cDst._comment = void 0;
				}
			}
			else if (nExpand > 0) for (i = nEnd; i >= nKeep; i--) {
				cSrc = this._cells[i - 1];
				if (cSrc) {
					cDst = this.getCell(i + nExpand);
					cDst.value = cSrc.value;
					cDst.style = cSrc.style;
					cDst._comment = cSrc._comment;
				} else this._cells[i + nExpand - 1] = void 0;
			}
			for (i = 0; i < inserts.length; i++) {
				cDst = this.getCell(start + i);
				cDst.value = inserts[i];
				cDst.style = {};
				cDst._comment = void 0;
			}
		}
		eachCell(options, iteratee) {
			if (!iteratee) {
				iteratee = options;
				options = null;
			}
			if (options && options.includeEmpty) {
				const n = this._cells.length;
				for (let i = 1; i <= n; i++) iteratee(this.getCell(i), i);
			} else this._cells.forEach((cell, index) => {
				if (cell && cell.type !== Enums.ValueType.Null) iteratee(cell, index + 1);
			});
		}
		addPageBreak(lft, rght) {
			const ws = this._worksheet;
			const left = Math.max(0, lft - 1) || 0;
			const right = Math.max(0, rght - 1) || 16838;
			const pb = {
				id: this._number,
				max: right,
				man: 1
			};
			if (left) pb.min = left;
			ws.rowBreaks.push(pb);
		}
		get values() {
			const values = [];
			this._cells.forEach((cell) => {
				if (cell && cell.type !== Enums.ValueType.Null) values[cell.col] = cell.value;
			});
			return values;
		}
		set values(value) {
			this._cells = [];
			if (!value) {} else if (value instanceof Array) {
				let offset = 0;
				if (value.hasOwnProperty("0")) offset = 1;
				value.forEach((item, index) => {
					if (item !== void 0) this.getCellEx({
						address: colCache.encodeAddress(this._number, index + offset),
						row: this._number,
						col: index + offset
					}).value = item;
				});
			} else this._worksheet.eachColumnKey((column, key) => {
				if (value[key] !== void 0) this.getCellEx({
					address: colCache.encodeAddress(this._number, column.number),
					row: this._number,
					col: column.number
				}).value = value[key];
			});
		}
		get hasValues() {
			return _.some(this._cells, (cell) => cell && cell.type !== Enums.ValueType.Null);
		}
		get cellCount() {
			return this._cells.length;
		}
		get actualCellCount() {
			let count = 0;
			this.eachCell(() => {
				count++;
			});
			return count;
		}
		get dimensions() {
			let min = 0;
			let max = 0;
			this._cells.forEach((cell) => {
				if (cell && cell.type !== Enums.ValueType.Null) {
					if (!min || min > cell.col) min = cell.col;
					if (max < cell.col) max = cell.col;
				}
			});
			return min > 0 ? {
				min,
				max
			} : null;
		}
		_applyStyle(name, value) {
			this.style[name] = value;
			this._cells.forEach((cell) => {
				if (cell) cell[name] = value;
			});
			return value;
		}
		get numFmt() {
			return this.style.numFmt;
		}
		set numFmt(value) {
			this._applyStyle("numFmt", value);
		}
		get font() {
			return this.style.font;
		}
		set font(value) {
			this._applyStyle("font", value);
		}
		get alignment() {
			return this.style.alignment;
		}
		set alignment(value) {
			this._applyStyle("alignment", value);
		}
		get protection() {
			return this.style.protection;
		}
		set protection(value) {
			this._applyStyle("protection", value);
		}
		get border() {
			return this.style.border;
		}
		set border(value) {
			this._applyStyle("border", value);
		}
		get fill() {
			return this.style.fill;
		}
		set fill(value) {
			this._applyStyle("fill", value);
		}
		get hidden() {
			return !!this._hidden;
		}
		set hidden(value) {
			this._hidden = value;
		}
		get outlineLevel() {
			return this._outlineLevel || 0;
		}
		set outlineLevel(value) {
			this._outlineLevel = value;
		}
		get collapsed() {
			return !!(this._outlineLevel && this._outlineLevel >= this._worksheet.properties.outlineLevelRow);
		}
		get model() {
			const cells = [];
			let min = 0;
			let max = 0;
			this._cells.forEach((cell) => {
				if (cell) {
					const cellModel = cell.model;
					if (cellModel) {
						if (!min || min > cell.col) min = cell.col;
						if (max < cell.col) max = cell.col;
						cells.push(cellModel);
					}
				}
			});
			return this.height || cells.length ? {
				cells,
				number: this.number,
				min,
				max,
				height: this.height,
				style: this.style,
				hidden: this.hidden,
				outlineLevel: this.outlineLevel,
				collapsed: this.collapsed
			} : null;
		}
		set model(value) {
			if (value.number !== this._number) throw new Error("Invalid row number in model");
			this._cells = [];
			let previousAddress;
			value.cells.forEach((cellModel) => {
				switch (cellModel.type) {
					case Cell.Types.Merge: break;
					default: {
						let address;
						if (cellModel.address) address = colCache.decodeAddress(cellModel.address);
						else if (previousAddress) {
							const { row } = previousAddress;
							const col = previousAddress.col + 1;
							address = {
								row,
								col,
								address: colCache.encodeAddress(row, col),
								$col$row: `$${colCache.n2l(col)}$${row}`
							};
						}
						previousAddress = address;
						const cell = this.getCellEx(address);
						cell.model = cellModel;
						break;
					}
				}
			});
			if (value.height) this.height = value.height;
			else delete this.height;
			this.hidden = value.hidden;
			this.outlineLevel = value.outlineLevel || 0;
			this.style = value.style && JSON.parse(JSON.stringify(value.style)) || {};
		}
	};
	module.exports = Row;
}));
//#endregion
//#region node_modules/exceljs/lib/doc/column.js
var require_column = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var Enums = require_enums();
	var colCache = require_col_cache();
	var DEFAULT_COLUMN_WIDTH = 9;
	module.exports = class Column {
		constructor(worksheet, number, defn) {
			this._worksheet = worksheet;
			this._number = number;
			if (defn !== false) this.defn = defn;
		}
		get number() {
			return this._number;
		}
		get worksheet() {
			return this._worksheet;
		}
		get letter() {
			return colCache.n2l(this._number);
		}
		get isCustomWidth() {
			return this.width !== void 0 && this.width !== DEFAULT_COLUMN_WIDTH;
		}
		get defn() {
			return {
				header: this._header,
				key: this.key,
				width: this.width,
				style: this.style,
				hidden: this.hidden,
				outlineLevel: this.outlineLevel
			};
		}
		set defn(value) {
			if (value) {
				this.key = value.key;
				this.width = value.width !== void 0 ? value.width : DEFAULT_COLUMN_WIDTH;
				this.outlineLevel = value.outlineLevel;
				if (value.style) this.style = value.style;
				else this.style = {};
				this.header = value.header;
				this._hidden = !!value.hidden;
			} else {
				delete this._header;
				delete this._key;
				delete this.width;
				this.style = {};
				this.outlineLevel = 0;
			}
		}
		get headers() {
			return this._header && this._header instanceof Array ? this._header : [this._header];
		}
		get header() {
			return this._header;
		}
		set header(value) {
			if (value !== void 0) {
				this._header = value;
				this.headers.forEach((text, index) => {
					this._worksheet.getCell(index + 1, this.number).value = text;
				});
			} else this._header = void 0;
		}
		get key() {
			return this._key;
		}
		set key(value) {
			if ((this._key && this._worksheet.getColumnKey(this._key)) === this) this._worksheet.deleteColumnKey(this._key);
			this._key = value;
			if (value) this._worksheet.setColumnKey(this._key, this);
		}
		get hidden() {
			return !!this._hidden;
		}
		set hidden(value) {
			this._hidden = value;
		}
		get outlineLevel() {
			return this._outlineLevel || 0;
		}
		set outlineLevel(value) {
			this._outlineLevel = value;
		}
		get collapsed() {
			return !!(this._outlineLevel && this._outlineLevel >= this._worksheet.properties.outlineLevelCol);
		}
		toString() {
			return JSON.stringify({
				key: this.key,
				width: this.width,
				headers: this.headers.length ? this.headers : void 0
			});
		}
		equivalentTo(other) {
			return this.width === other.width && this.hidden === other.hidden && this.outlineLevel === other.outlineLevel && _.isEqual(this.style, other.style);
		}
		get isDefault() {
			if (this.isCustomWidth) return false;
			if (this.hidden) return false;
			if (this.outlineLevel) return false;
			const s = this.style;
			if (s && (s.font || s.numFmt || s.alignment || s.border || s.fill || s.protection)) return false;
			return true;
		}
		get headerCount() {
			return this.headers.length;
		}
		eachCell(options, iteratee) {
			const colNumber = this.number;
			if (!iteratee) {
				iteratee = options;
				options = null;
			}
			this._worksheet.eachRow(options, (row, rowNumber) => {
				iteratee(row.getCell(colNumber), rowNumber);
			});
		}
		get values() {
			const v = [];
			this.eachCell((cell, rowNumber) => {
				if (cell && cell.type !== Enums.ValueType.Null) v[rowNumber] = cell.value;
			});
			return v;
		}
		set values(v) {
			if (!v) return;
			const colNumber = this.number;
			let offset = 0;
			if (v.hasOwnProperty("0")) offset = 1;
			v.forEach((value, index) => {
				this._worksheet.getCell(index + offset, colNumber).value = value;
			});
		}
		_applyStyle(name, value) {
			this.style[name] = value;
			this.eachCell((cell) => {
				cell[name] = value;
			});
			return value;
		}
		get numFmt() {
			return this.style.numFmt;
		}
		set numFmt(value) {
			this._applyStyle("numFmt", value);
		}
		get font() {
			return this.style.font;
		}
		set font(value) {
			this._applyStyle("font", value);
		}
		get alignment() {
			return this.style.alignment;
		}
		set alignment(value) {
			this._applyStyle("alignment", value);
		}
		get protection() {
			return this.style.protection;
		}
		set protection(value) {
			this._applyStyle("protection", value);
		}
		get border() {
			return this.style.border;
		}
		set border(value) {
			this._applyStyle("border", value);
		}
		get fill() {
			return this.style.fill;
		}
		set fill(value) {
			this._applyStyle("fill", value);
		}
		static toModel(columns) {
			const cols = [];
			let col = null;
			if (columns) columns.forEach((column, index) => {
				if (column.isDefault) {
					if (col) col = null;
				} else if (!col || !column.equivalentTo(col)) {
					col = {
						min: index + 1,
						max: index + 1,
						width: column.width !== void 0 ? column.width : DEFAULT_COLUMN_WIDTH,
						style: column.style,
						isCustomWidth: column.isCustomWidth,
						hidden: column.hidden,
						outlineLevel: column.outlineLevel,
						collapsed: column.collapsed
					};
					cols.push(col);
				} else col.max = index + 1;
			});
			return cols.length ? cols : void 0;
		}
		static fromModel(worksheet, cols) {
			cols = cols || [];
			const columns = [];
			let count = 1;
			let index = 0;
			/**
			* sort cols by min
			* If it is not sorted, the subsequent column configuration will be overwritten
			* */
			cols = cols.sort(function(pre, next) {
				return pre.min - next.min;
			});
			while (index < cols.length) {
				const col = cols[index++];
				while (count < col.min) columns.push(new Column(worksheet, count++));
				while (count <= col.max) columns.push(new Column(worksheet, count++, col));
			}
			return columns.length ? columns : null;
		}
	};
}));
//#endregion
//#region node_modules/exceljs/lib/doc/anchor.js
var require_anchor = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var colCache = require_col_cache();
	module.exports = class Anchor {
		constructor(worksheet, address, offset = 0) {
			this.worksheet = worksheet;
			if (!address) {
				this.nativeCol = 0;
				this.nativeColOff = 0;
				this.nativeRow = 0;
				this.nativeRowOff = 0;
			} else if (typeof address === "string") {
				const decoded = colCache.decodeAddress(address);
				this.nativeCol = decoded.col + offset;
				this.nativeColOff = 0;
				this.nativeRow = decoded.row + offset;
				this.nativeRowOff = 0;
			} else if (address.nativeCol !== void 0) {
				this.nativeCol = address.nativeCol || 0;
				this.nativeColOff = address.nativeColOff || 0;
				this.nativeRow = address.nativeRow || 0;
				this.nativeRowOff = address.nativeRowOff || 0;
			} else if (address.col !== void 0) {
				this.col = address.col + offset;
				this.row = address.row + offset;
			} else {
				this.nativeCol = 0;
				this.nativeColOff = 0;
				this.nativeRow = 0;
				this.nativeRowOff = 0;
			}
		}
		static asInstance(model) {
			return model instanceof Anchor || model == null ? model : new Anchor(model);
		}
		get col() {
			return this.nativeCol + Math.min(this.colWidth - 1, this.nativeColOff) / this.colWidth;
		}
		set col(v) {
			this.nativeCol = Math.floor(v);
			this.nativeColOff = Math.floor((v - this.nativeCol) * this.colWidth);
		}
		get row() {
			return this.nativeRow + Math.min(this.rowHeight - 1, this.nativeRowOff) / this.rowHeight;
		}
		set row(v) {
			this.nativeRow = Math.floor(v);
			this.nativeRowOff = Math.floor((v - this.nativeRow) * this.rowHeight);
		}
		get colWidth() {
			return this.worksheet && this.worksheet.getColumn(this.nativeCol + 1) && this.worksheet.getColumn(this.nativeCol + 1).isCustomWidth ? Math.floor(this.worksheet.getColumn(this.nativeCol + 1).width * 1e4) : 64e4;
		}
		get rowHeight() {
			return this.worksheet && this.worksheet.getRow(this.nativeRow + 1) && this.worksheet.getRow(this.nativeRow + 1).height ? Math.floor(this.worksheet.getRow(this.nativeRow + 1).height * 1e4) : 18e4;
		}
		get model() {
			return {
				nativeCol: this.nativeCol,
				nativeColOff: this.nativeColOff,
				nativeRow: this.nativeRow,
				nativeRowOff: this.nativeRowOff
			};
		}
		set model(value) {
			this.nativeCol = value.nativeCol;
			this.nativeColOff = value.nativeColOff;
			this.nativeRow = value.nativeRow;
			this.nativeRowOff = value.nativeRowOff;
		}
	};
}));
//#endregion
//#region node_modules/exceljs/lib/doc/image.js
var require_image = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var colCache = require_col_cache();
	var Anchor = require_anchor();
	var Image = class {
		constructor(worksheet, model) {
			this.worksheet = worksheet;
			this.model = model;
		}
		get model() {
			switch (this.type) {
				case "background": return {
					type: this.type,
					imageId: this.imageId
				};
				case "image": return {
					type: this.type,
					imageId: this.imageId,
					hyperlinks: this.range.hyperlinks,
					range: {
						tl: this.range.tl.model,
						br: this.range.br && this.range.br.model,
						ext: this.range.ext,
						editAs: this.range.editAs
					}
				};
				default: throw new Error("Invalid Image Type");
			}
		}
		set model({ type, imageId, range, hyperlinks }) {
			this.type = type;
			this.imageId = imageId;
			if (type === "image") if (typeof range === "string") {
				const decoded = colCache.decode(range);
				this.range = {
					tl: new Anchor(this.worksheet, {
						col: decoded.left,
						row: decoded.top
					}, -1),
					br: new Anchor(this.worksheet, {
						col: decoded.right,
						row: decoded.bottom
					}, 0),
					editAs: "oneCell"
				};
			} else this.range = {
				tl: new Anchor(this.worksheet, range.tl, 0),
				br: range.br && new Anchor(this.worksheet, range.br, 0),
				ext: range.ext,
				editAs: range.editAs,
				hyperlinks: hyperlinks || range.hyperlinks
			};
		}
	};
	module.exports = Image;
}));
//#endregion
//#region node_modules/exceljs/lib/doc/table.js
var require_table = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var colCache = require_col_cache();
	var Column = class {
		constructor(table, column, index) {
			this.table = table;
			this.column = column;
			this.index = index;
		}
		_set(name, value) {
			this.table.cacheState();
			this.column[name] = value;
		}
		get name() {
			return this.column.name;
		}
		set name(value) {
			this._set("name", value);
		}
		get filterButton() {
			return this.column.filterButton;
		}
		set filterButton(value) {
			this.column.filterButton = value;
		}
		get style() {
			return this.column.style;
		}
		set style(value) {
			this.column.style = value;
		}
		get totalsRowLabel() {
			return this.column.totalsRowLabel;
		}
		set totalsRowLabel(value) {
			this._set("totalsRowLabel", value);
		}
		get totalsRowFunction() {
			return this.column.totalsRowFunction;
		}
		set totalsRowFunction(value) {
			this._set("totalsRowFunction", value);
		}
		get totalsRowResult() {
			return this.column.totalsRowResult;
		}
		set totalsRowResult(value) {
			this._set("totalsRowResult", value);
		}
		get totalsRowFormula() {
			return this.column.totalsRowFormula;
		}
		set totalsRowFormula(value) {
			this._set("totalsRowFormula", value);
		}
	};
	var Table = class {
		constructor(worksheet, table) {
			this.worksheet = worksheet;
			if (table) {
				this.table = table;
				this.validate();
				this.store();
			}
		}
		getFormula(column) {
			switch (column.totalsRowFunction) {
				case "none": return null;
				case "average": return `SUBTOTAL(101,${this.table.name}[${column.name}])`;
				case "countNums": return `SUBTOTAL(102,${this.table.name}[${column.name}])`;
				case "count": return `SUBTOTAL(103,${this.table.name}[${column.name}])`;
				case "max": return `SUBTOTAL(104,${this.table.name}[${column.name}])`;
				case "min": return `SUBTOTAL(105,${this.table.name}[${column.name}])`;
				case "stdDev": return `SUBTOTAL(106,${this.table.name}[${column.name}])`;
				case "var": return `SUBTOTAL(107,${this.table.name}[${column.name}])`;
				case "sum": return `SUBTOTAL(109,${this.table.name}[${column.name}])`;
				case "custom": return column.totalsRowFormula;
				default: throw new Error(`Invalid Totals Row Function: ${column.totalsRowFunction}`);
			}
		}
		get width() {
			return this.table.columns.length;
		}
		get height() {
			return this.table.rows.length;
		}
		get filterHeight() {
			return this.height + (this.table.headerRow ? 1 : 0);
		}
		get tableHeight() {
			return this.filterHeight + (this.table.totalsRow ? 1 : 0);
		}
		validate() {
			const { table } = this;
			const assign = (o, name, dflt) => {
				if (o[name] === void 0) o[name] = dflt;
			};
			assign(table, "headerRow", true);
			assign(table, "totalsRow", false);
			assign(table, "style", {});
			assign(table.style, "theme", "TableStyleMedium2");
			assign(table.style, "showFirstColumn", false);
			assign(table.style, "showLastColumn", false);
			assign(table.style, "showRowStripes", false);
			assign(table.style, "showColumnStripes", false);
			const assert = (test, message) => {
				if (!test) throw new Error(message);
			};
			assert(table.ref, "Table must have ref");
			assert(table.columns, "Table must have column definitions");
			assert(table.rows, "Table must have row definitions");
			table.tl = colCache.decodeAddress(table.ref);
			const { row, col } = table.tl;
			assert(row > 0, "Table must be on valid row");
			assert(col > 0, "Table must be on valid col");
			const { width, filterHeight, tableHeight } = this;
			table.autoFilterRef = colCache.encode(row, col, row + filterHeight - 1, col + width - 1);
			table.tableRef = colCache.encode(row, col, row + tableHeight - 1, col + width - 1);
			table.columns.forEach((column, i) => {
				assert(column.name, `Column ${i} must have a name`);
				if (i === 0) assign(column, "totalsRowLabel", "Total");
				else {
					assign(column, "totalsRowFunction", "none");
					column.totalsRowFormula = this.getFormula(column);
				}
			});
		}
		store() {
			const assignStyle = (cell, style) => {
				if (style) Object.keys(style).forEach((key) => {
					cell[key] = style[key];
				});
			};
			const { worksheet, table } = this;
			const { row, col } = table.tl;
			let count = 0;
			if (table.headerRow) {
				const r = worksheet.getRow(row + count++);
				table.columns.forEach((column, j) => {
					const { style, name } = column;
					const cell = r.getCell(col + j);
					cell.value = name;
					assignStyle(cell, style);
				});
			}
			table.rows.forEach((data) => {
				const r = worksheet.getRow(row + count++);
				data.forEach((value, j) => {
					const cell = r.getCell(col + j);
					cell.value = value;
					assignStyle(cell, table.columns[j].style);
				});
			});
			if (table.totalsRow) {
				const r = worksheet.getRow(row + count++);
				table.columns.forEach((column, j) => {
					const cell = r.getCell(col + j);
					if (j === 0) cell.value = column.totalsRowLabel;
					else if (this.getFormula(column)) cell.value = {
						formula: column.totalsRowFormula,
						result: column.totalsRowResult
					};
					else cell.value = null;
					assignStyle(cell, column.style);
				});
			}
		}
		load(worksheet) {
			const { table } = this;
			const { row, col } = table.tl;
			let count = 0;
			if (table.headerRow) {
				const r = worksheet.getRow(row + count++);
				table.columns.forEach((column, j) => {
					const cell = r.getCell(col + j);
					cell.value = column.name;
				});
			}
			table.rows.forEach((data) => {
				const r = worksheet.getRow(row + count++);
				data.forEach((value, j) => {
					const cell = r.getCell(col + j);
					cell.value = value;
				});
			});
			if (table.totalsRow) {
				const r = worksheet.getRow(row + count++);
				table.columns.forEach((column, j) => {
					const cell = r.getCell(col + j);
					if (j === 0) cell.value = column.totalsRowLabel;
					else if (this.getFormula(column)) cell.value = {
						formula: column.totalsRowFormula,
						result: column.totalsRowResult
					};
				});
			}
		}
		get model() {
			return this.table;
		}
		set model(value) {
			this.table = value;
		}
		cacheState() {
			if (!this._cache) this._cache = {
				ref: this.ref,
				width: this.width,
				tableHeight: this.tableHeight
			};
		}
		commit() {
			if (!this._cache) return;
			this.validate();
			const ref = colCache.decodeAddress(this._cache.ref);
			if (this.ref !== this._cache.ref) for (let i = 0; i < this._cache.tableHeight; i++) {
				const row = this.worksheet.getRow(ref.row + i);
				for (let j = 0; j < this._cache.width; j++) {
					const cell = row.getCell(ref.col + j);
					cell.value = null;
				}
			}
			else {
				for (let i = this.tableHeight; i < this._cache.tableHeight; i++) {
					const row = this.worksheet.getRow(ref.row + i);
					for (let j = 0; j < this._cache.width; j++) {
						const cell = row.getCell(ref.col + j);
						cell.value = null;
					}
				}
				for (let i = 0; i < this.tableHeight; i++) {
					const row = this.worksheet.getRow(ref.row + i);
					for (let j = this.width; j < this._cache.width; j++) {
						const cell = row.getCell(ref.col + j);
						cell.value = null;
					}
				}
			}
			this.store();
		}
		addRow(values, rowNumber) {
			this.cacheState();
			if (rowNumber === void 0) this.table.rows.push(values);
			else this.table.rows.splice(rowNumber, 0, values);
		}
		removeRows(rowIndex, count = 1) {
			this.cacheState();
			this.table.rows.splice(rowIndex, count);
		}
		getColumn(colIndex) {
			const column = this.table.columns[colIndex];
			return new Column(this, column, colIndex);
		}
		addColumn(column, values, colIndex) {
			this.cacheState();
			if (colIndex === void 0) {
				this.table.columns.push(column);
				this.table.rows.forEach((row, i) => {
					row.push(values[i]);
				});
			} else {
				this.table.columns.splice(colIndex, 0, column);
				this.table.rows.forEach((row, i) => {
					row.splice(colIndex, 0, values[i]);
				});
			}
		}
		removeColumns(colIndex, count = 1) {
			this.cacheState();
			this.table.columns.splice(colIndex, count);
			this.table.rows.forEach((row) => {
				row.splice(colIndex, count);
			});
		}
		_assign(target, prop, value) {
			this.cacheState();
			target[prop] = value;
		}
		get ref() {
			return this.table.ref;
		}
		set ref(value) {
			this._assign(this.table, "ref", value);
		}
		get name() {
			return this.table.name;
		}
		set name(value) {
			this.table.name = value;
		}
		get displayName() {
			return this.table.displyName || this.table.name;
		}
		set displayNamename(value) {
			this.table.displayName = value;
		}
		get headerRow() {
			return this.table.headerRow;
		}
		set headerRow(value) {
			this._assign(this.table, "headerRow", value);
		}
		get totalsRow() {
			return this.table.totalsRow;
		}
		set totalsRow(value) {
			this._assign(this.table, "totalsRow", value);
		}
		get theme() {
			return this.table.style.name;
		}
		set theme(value) {
			this.table.style.name = value;
		}
		get showFirstColumn() {
			return this.table.style.showFirstColumn;
		}
		set showFirstColumn(value) {
			this.table.style.showFirstColumn = value;
		}
		get showLastColumn() {
			return this.table.style.showLastColumn;
		}
		set showLastColumn(value) {
			this.table.style.showLastColumn = value;
		}
		get showRowStripes() {
			return this.table.style.showRowStripes;
		}
		set showRowStripes(value) {
			this.table.style.showRowStripes = value;
		}
		get showColumnStripes() {
			return this.table.style.showColumnStripes;
		}
		set showColumnStripes(value) {
			this.table.style.showColumnStripes = value;
		}
	};
	module.exports = Table;
}));
//#endregion
//#region node_modules/exceljs/lib/doc/data-validations.js
var require_data_validations = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var DataValidations = class {
		constructor(model) {
			this.model = model || {};
		}
		add(address, validation) {
			return this.model[address] = validation;
		}
		find(address) {
			return this.model[address];
		}
		remove(address) {
			this.model[address] = void 0;
		}
	};
	module.exports = DataValidations;
}));
//#endregion
//#region node_modules/exceljs/lib/utils/encryptor.js
var require_encryptor = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var crypto$2 = __require("node:crypto");
	module.exports = {
		/**
		* Calculate a hash of the concatenated buffers with the given algorithm.
		* @param {string} algorithm - The hash algorithm.
		* @returns {Buffer} The hash
		*/
		hash(algorithm, ...buffers) {
			const hash = crypto$2.createHash(algorithm);
			hash.update(Buffer.concat(buffers));
			return hash.digest();
		},
		/**
		* Convert a password into an encryption key
		* @param {string} password - The password
		* @param {string} hashAlgorithm - The hash algoritm
		* @param {string} saltValue - The salt value
		* @param {number} spinCount - The spin count
		* @param {number} keyBits - The length of the key in bits
		* @param {Buffer} blockKey - The block key
		* @returns {Buffer} The encryption key
		*/
		convertPasswordToHash(password, hashAlgorithm, saltValue, spinCount) {
			hashAlgorithm = hashAlgorithm.toLowerCase();
			if (crypto$2.getHashes().indexOf(hashAlgorithm) < 0) throw new Error(`Hash algorithm '${hashAlgorithm}' not supported!`);
			const passwordBuffer = Buffer.from(password, "utf16le");
			let key = this.hash(hashAlgorithm, Buffer.from(saltValue, "base64"), passwordBuffer);
			for (let i = 0; i < spinCount; i++) {
				const iterator = Buffer.alloc(4);
				iterator.writeUInt32LE(i, 0);
				key = this.hash(hashAlgorithm, key, iterator);
			}
			return key.toString("base64");
		},
		/**
		* Generates cryptographically strong pseudo-random data.
		* @param size The size argument is a number indicating the number of bytes to generate.
		*/
		randomBytes(size) {
			return crypto$2.randomBytes(size);
		}
	};
}));
//#endregion
//#region node_modules/exceljs/lib/utils/copy-style.js
var require_copy_style = /* @__PURE__ */ __commonJSMin(((exports) => {
	var oneDepthCopy = (obj, nestKeys) => ({
		...obj,
		...nestKeys.reduce((memo, key) => {
			if (obj[key]) memo[key] = { ...obj[key] };
			return memo;
		}, {})
	});
	var setIfExists = (src, dst, key, nestKeys = []) => {
		if (src[key]) dst[key] = oneDepthCopy(src[key], nestKeys);
	};
	var isEmptyObj = (obj) => Object.keys(obj).length === 0;
	var copyStyle = (style) => {
		if (!style) return style;
		if (isEmptyObj(style)) return {};
		const copied = { ...style };
		setIfExists(style, copied, "font", ["color"]);
		setIfExists(style, copied, "alignment");
		setIfExists(style, copied, "protection");
		if (style.border) {
			setIfExists(style, copied, "border");
			setIfExists(style.border, copied.border, "top", ["color"]);
			setIfExists(style.border, copied.border, "left", ["color"]);
			setIfExists(style.border, copied.border, "bottom", ["color"]);
			setIfExists(style.border, copied.border, "right", ["color"]);
			setIfExists(style.border, copied.border, "diagonal", ["color"]);
		}
		if (style.fill) {
			setIfExists(style, copied, "fill", [
				"fgColor",
				"bgColor",
				"center"
			]);
			if (style.fill.stops) copied.fill.stops = style.fill.stops.map((s) => oneDepthCopy(s, ["color"]));
		}
		return copied;
	};
	exports.copyStyle = copyStyle;
}));
//#endregion
//#region node_modules/exceljs/lib/doc/worksheet.js
var require_worksheet = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var colCache = require_col_cache();
	var Range = require_range();
	var Row = require_row();
	var Column = require_column();
	var Enums = require_enums();
	var Image = require_image();
	var Table = require_table();
	var DataValidations = require_data_validations();
	var Encryptor = require_encryptor();
	var { copyStyle } = require_copy_style();
	var Worksheet = class {
		constructor(options) {
			options = options || {};
			this._workbook = options.workbook;
			this.id = options.id;
			this.orderNo = options.orderNo;
			this.name = options.name;
			this.state = options.state || "visible";
			this._rows = [];
			this._columns = null;
			this._keys = {};
			this._merges = {};
			this.rowBreaks = [];
			this.properties = Object.assign({}, {
				defaultRowHeight: 15,
				dyDescent: 55,
				outlineLevelCol: 0,
				outlineLevelRow: 0
			}, options.properties);
			this.pageSetup = Object.assign({}, {
				margins: {
					left: .7,
					right: .7,
					top: .75,
					bottom: .75,
					header: .3,
					footer: .3
				},
				orientation: "portrait",
				horizontalDpi: 4294967295,
				verticalDpi: 4294967295,
				fitToPage: !!(options.pageSetup && (options.pageSetup.fitToWidth || options.pageSetup.fitToHeight) && !options.pageSetup.scale),
				pageOrder: "downThenOver",
				blackAndWhite: false,
				draft: false,
				cellComments: "None",
				errors: "displayed",
				scale: 100,
				fitToWidth: 1,
				fitToHeight: 1,
				paperSize: void 0,
				showRowColHeaders: false,
				showGridLines: false,
				firstPageNumber: void 0,
				horizontalCentered: false,
				verticalCentered: false,
				rowBreaks: null,
				colBreaks: null
			}, options.pageSetup);
			this.headerFooter = Object.assign({}, {
				differentFirst: false,
				differentOddEven: false,
				oddHeader: null,
				oddFooter: null,
				evenHeader: null,
				evenFooter: null,
				firstHeader: null,
				firstFooter: null
			}, options.headerFooter);
			this.dataValidations = new DataValidations();
			this.views = options.views || [];
			this.autoFilter = options.autoFilter || null;
			this._media = [];
			this.sheetProtection = null;
			this.tables = {};
			this.conditionalFormattings = [];
		}
		get name() {
			return this._name;
		}
		set name(name) {
			if (name === void 0) name = `sheet${this.id}`;
			if (this._name === name) return;
			if (typeof name !== "string") throw new Error("The name has to be a string.");
			if (name === "") throw new Error("The name can't be empty.");
			if (name === "History") throw new Error("The name \"History\" is protected. Please use a different name.");
			if (/[*?:/\\[\]]/.test(name)) throw new Error(`Worksheet name ${name} cannot include any of the following characters: * ? : \\ / [ ]`);
			if (/(^')|('$)/.test(name)) throw new Error(`The first or last character of worksheet name cannot be a single quotation mark: ${name}`);
			if (name && name.length > 31) {
				console.warn(`Worksheet name ${name} exceeds 31 chars. This will be truncated`);
				name = name.substring(0, 31);
			}
			if (this._workbook._worksheets.find((ws) => ws && ws.name.toLowerCase() === name.toLowerCase())) throw new Error(`Worksheet name already exists: ${name}`);
			this._name = name;
		}
		get workbook() {
			return this._workbook;
		}
		destroy() {
			this._workbook.removeWorksheetEx(this);
		}
		get dimensions() {
			const dimensions = new Range();
			this._rows.forEach((row) => {
				if (row) {
					const rowDims = row.dimensions;
					if (rowDims) dimensions.expand(row.number, rowDims.min, row.number, rowDims.max);
				}
			});
			return dimensions;
		}
		get columns() {
			return this._columns;
		}
		set columns(value) {
			this._headerRowCount = value.reduce((pv, cv) => {
				const headerCount = cv.header && 1 || cv.headers && cv.headers.length || 0;
				return Math.max(pv, headerCount);
			}, 0);
			let count = 1;
			const columns = this._columns = [];
			value.forEach((defn) => {
				const column = new Column(this, count++, false);
				columns.push(column);
				column.defn = defn;
			});
		}
		getColumnKey(key) {
			return this._keys[key];
		}
		setColumnKey(key, value) {
			this._keys[key] = value;
		}
		deleteColumnKey(key) {
			delete this._keys[key];
		}
		eachColumnKey(f) {
			_.each(this._keys, f);
		}
		getColumn(c) {
			if (typeof c === "string") {
				const col = this._keys[c];
				if (col) return col;
				c = colCache.l2n(c);
			}
			if (!this._columns) this._columns = [];
			if (c > this._columns.length) {
				let n = this._columns.length + 1;
				while (n <= c) this._columns.push(new Column(this, n++));
			}
			return this._columns[c - 1];
		}
		spliceColumns(start, count, ...inserts) {
			const nRows = this._rows.length;
			if (inserts.length > 0) for (let i = 0; i < nRows; i++) {
				const rowArguments = [start, count];
				inserts.forEach((insert) => {
					rowArguments.push(insert[i] || null);
				});
				const row = this.getRow(i + 1);
				row.splice.apply(row, rowArguments);
			}
			else this._rows.forEach((r) => {
				if (r) r.splice(start, count);
			});
			const nExpand = inserts.length - count;
			const nKeep = start + count;
			const nEnd = this._columns.length;
			if (nExpand < 0) for (let i = start + inserts.length; i <= nEnd; i++) this.getColumn(i).defn = this.getColumn(i - nExpand).defn;
			else if (nExpand > 0) for (let i = nEnd; i >= nKeep; i--) this.getColumn(i + nExpand).defn = this.getColumn(i).defn;
			for (let i = start; i < start + inserts.length; i++) this.getColumn(i).defn = null;
			this.workbook.definedNames.spliceColumns(this.name, start, count, inserts.length);
		}
		get lastColumn() {
			return this.getColumn(this.columnCount);
		}
		get columnCount() {
			let maxCount = 0;
			this.eachRow((row) => {
				maxCount = Math.max(maxCount, row.cellCount);
			});
			return maxCount;
		}
		get actualColumnCount() {
			const counts = [];
			let count = 0;
			this.eachRow((row) => {
				row.eachCell(({ col }) => {
					if (!counts[col]) {
						counts[col] = true;
						count++;
					}
				});
			});
			return count;
		}
		_commitRow() {}
		get _lastRowNumber() {
			const rows = this._rows;
			let n = rows.length;
			while (n > 0 && rows[n - 1] === void 0) n--;
			return n;
		}
		get _nextRow() {
			return this._lastRowNumber + 1;
		}
		get lastRow() {
			if (this._rows.length) return this._rows[this._rows.length - 1];
		}
		findRow(r) {
			return this._rows[r - 1];
		}
		findRows(start, length) {
			return this._rows.slice(start - 1, start - 1 + length);
		}
		get rowCount() {
			return this._lastRowNumber;
		}
		get actualRowCount() {
			let count = 0;
			this.eachRow(() => {
				count++;
			});
			return count;
		}
		getRow(r) {
			let row = this._rows[r - 1];
			if (!row) row = this._rows[r - 1] = new Row(this, r);
			return row;
		}
		getRows(start, length) {
			if (length < 1) return void 0;
			const rows = [];
			for (let i = start; i < start + length; i++) rows.push(this.getRow(i));
			return rows;
		}
		addRow(value, style = "n") {
			const rowNo = this._nextRow;
			const row = this.getRow(rowNo);
			row.values = value;
			this._setStyleOption(rowNo, style[0] === "i" ? style : "n");
			return row;
		}
		addRows(value, style = "n") {
			const rows = [];
			value.forEach((row) => {
				rows.push(this.addRow(row, style));
			});
			return rows;
		}
		insertRow(pos, value, style = "n") {
			this.spliceRows(pos, 0, value);
			this._setStyleOption(pos, style);
			return this.getRow(pos);
		}
		insertRows(pos, values, style = "n") {
			this.spliceRows(pos, 0, ...values);
			if (style !== "n") {
				for (let i = 0; i < values.length; i++) if (style[0] === "o" && this.findRow(values.length + pos + i) !== void 0) this._copyStyle(values.length + pos + i, pos + i, style[1] === "+");
				else if (style[0] === "i" && this.findRow(pos - 1) !== void 0) this._copyStyle(pos - 1, pos + i, style[1] === "+");
			}
			return this.getRows(pos, values.length);
		}
		_setStyleOption(pos, style = "n") {
			if (style[0] === "o" && this.findRow(pos + 1) !== void 0) this._copyStyle(pos + 1, pos, style[1] === "+");
			else if (style[0] === "i" && this.findRow(pos - 1) !== void 0) this._copyStyle(pos - 1, pos, style[1] === "+");
		}
		_copyStyle(src, dest, styleEmpty = false) {
			const rSrc = this.getRow(src);
			const rDst = this.getRow(dest);
			rDst.style = copyStyle(rSrc.style);
			rSrc.eachCell({ includeEmpty: styleEmpty }, (cell, colNumber) => {
				rDst.getCell(colNumber).style = copyStyle(cell.style);
			});
			rDst.height = rSrc.height;
		}
		duplicateRow(rowNum, count, insert = false) {
			const rSrc = this._rows[rowNum - 1];
			const inserts = new Array(count).fill(rSrc.values);
			this.spliceRows(rowNum + 1, insert ? 0 : count, ...inserts);
			for (let i = 0; i < count; i++) {
				const rDst = this._rows[rowNum + i];
				rDst.style = rSrc.style;
				rDst.height = rSrc.height;
				rSrc.eachCell({ includeEmpty: true }, (cell, colNumber) => {
					rDst.getCell(colNumber).style = cell.style;
				});
			}
		}
		spliceRows(start, count, ...inserts) {
			const nKeep = start + count;
			const nInserts = inserts.length;
			const nExpand = nInserts - count;
			const nEnd = this._rows.length;
			let i;
			let rSrc;
			if (nExpand < 0) {
				if (start === nEnd) this._rows[nEnd - 1] = void 0;
				for (i = nKeep; i <= nEnd; i++) {
					rSrc = this._rows[i - 1];
					if (rSrc) {
						const rDst = this.getRow(i + nExpand);
						rDst.values = rSrc.values;
						rDst.style = rSrc.style;
						rDst.height = rSrc.height;
						rSrc.eachCell({ includeEmpty: true }, (cell, colNumber) => {
							rDst.getCell(colNumber).style = cell.style;
						});
						this._rows[i - 1] = void 0;
					} else this._rows[i + nExpand - 1] = void 0;
				}
			} else if (nExpand > 0) for (i = nEnd; i >= nKeep; i--) {
				rSrc = this._rows[i - 1];
				if (rSrc) {
					const rDst = this.getRow(i + nExpand);
					rDst.values = rSrc.values;
					rDst.style = rSrc.style;
					rDst.height = rSrc.height;
					rSrc.eachCell({ includeEmpty: true }, (cell, colNumber) => {
						rDst.getCell(colNumber).style = cell.style;
						if (cell._value.constructor.name === "MergeValue") {
							const cellToBeMerged = this.getRow(cell._row._number + nInserts).getCell(colNumber);
							const prevMaster = cell._value._master;
							const newMaster = this.getRow(prevMaster._row._number + nInserts).getCell(prevMaster._column._number);
							cellToBeMerged.merge(newMaster);
						}
					});
				} else this._rows[i + nExpand - 1] = void 0;
			}
			for (i = 0; i < nInserts; i++) {
				const rDst = this.getRow(start + i);
				rDst.style = {};
				rDst.values = inserts[i];
			}
			this.workbook.definedNames.spliceRows(this.name, start, count, nInserts);
		}
		eachRow(options, iteratee) {
			if (!iteratee) {
				iteratee = options;
				options = void 0;
			}
			if (options && options.includeEmpty) {
				const n = this._rows.length;
				for (let i = 1; i <= n; i++) iteratee(this.getRow(i), i);
			} else this._rows.forEach((row) => {
				if (row && row.hasValues) iteratee(row, row.number);
			});
		}
		getSheetValues() {
			const rows = [];
			this._rows.forEach((row) => {
				if (row) rows[row.number] = row.values;
			});
			return rows;
		}
		findCell(r, c) {
			const address = colCache.getAddress(r, c);
			const row = this._rows[address.row - 1];
			return row ? row.findCell(address.col) : void 0;
		}
		getCell(r, c) {
			const address = colCache.getAddress(r, c);
			return this.getRow(address.row).getCellEx(address);
		}
		mergeCells(...cells) {
			const dimensions = new Range(cells);
			this._mergeCellsInternal(dimensions);
		}
		mergeCellsWithoutStyle(...cells) {
			const dimensions = new Range(cells);
			this._mergeCellsInternal(dimensions, true);
		}
		_mergeCellsInternal(dimensions, ignoreStyle) {
			_.each(this._merges, (merge) => {
				if (merge.intersects(dimensions)) throw new Error("Cannot merge already merged cells");
			});
			const master = this.getCell(dimensions.top, dimensions.left);
			for (let i = dimensions.top; i <= dimensions.bottom; i++) for (let j = dimensions.left; j <= dimensions.right; j++) if (i > dimensions.top || j > dimensions.left) this.getCell(i, j).merge(master, ignoreStyle);
			this._merges[master.address] = dimensions;
		}
		_unMergeMaster(master) {
			const merge = this._merges[master.address];
			if (merge) {
				for (let i = merge.top; i <= merge.bottom; i++) for (let j = merge.left; j <= merge.right; j++) this.getCell(i, j).unmerge();
				delete this._merges[master.address];
			}
		}
		get hasMerges() {
			return _.some(this._merges, Boolean);
		}
		unMergeCells(...cells) {
			const dimensions = new Range(cells);
			for (let i = dimensions.top; i <= dimensions.bottom; i++) for (let j = dimensions.left; j <= dimensions.right; j++) {
				const cell = this.findCell(i, j);
				if (cell) {
					if (cell.type === Enums.ValueType.Merge) this._unMergeMaster(cell.master);
					else if (this._merges[cell.address]) this._unMergeMaster(cell);
				}
			}
		}
		fillFormula(range, formula, results, shareType = "shared") {
			const { top, left, bottom, right } = colCache.decode(range);
			const width = right - left + 1;
			const masterAddress = colCache.encodeAddress(top, left);
			const isShared = shareType === "shared";
			let getResult;
			if (typeof results === "function") getResult = results;
			else if (Array.isArray(results)) if (Array.isArray(results[0])) getResult = (row, col) => results[row - top][col - left];
			else getResult = (row, col) => results[(row - top) * width + (col - left)];
			else getResult = () => void 0;
			let first = true;
			for (let r = top; r <= bottom; r++) for (let c = left; c <= right; c++) if (first) {
				this.getCell(r, c).value = {
					shareType,
					formula,
					ref: range,
					result: getResult(r, c)
				};
				first = false;
			} else this.getCell(r, c).value = isShared ? {
				sharedFormula: masterAddress,
				result: getResult(r, c)
			} : getResult(r, c);
		}
		addImage(imageId, range) {
			const model = {
				type: "image",
				imageId,
				range
			};
			this._media.push(new Image(this, model));
		}
		getImages() {
			return this._media.filter((m) => m.type === "image");
		}
		addBackgroundImage(imageId) {
			const model = {
				type: "background",
				imageId
			};
			this._media.push(new Image(this, model));
		}
		getBackgroundImageId() {
			const image = this._media.find((m) => m.type === "background");
			return image && image.imageId;
		}
		protect(password, options) {
			return new Promise((resolve) => {
				this.sheetProtection = { sheet: true };
				if (options && "spinCount" in options) options.spinCount = Number.isFinite(options.spinCount) ? Math.round(Math.max(0, options.spinCount)) : 1e5;
				if (password) {
					this.sheetProtection.algorithmName = "SHA-512";
					this.sheetProtection.saltValue = Encryptor.randomBytes(16).toString("base64");
					this.sheetProtection.spinCount = options && "spinCount" in options ? options.spinCount : 1e5;
					this.sheetProtection.hashValue = Encryptor.convertPasswordToHash(password, "SHA512", this.sheetProtection.saltValue, this.sheetProtection.spinCount);
				}
				if (options) {
					this.sheetProtection = Object.assign(this.sheetProtection, options);
					if (!password && "spinCount" in options) delete this.sheetProtection.spinCount;
				}
				resolve();
			});
		}
		unprotect() {
			this.sheetProtection = null;
		}
		addTable(model) {
			const table = new Table(this, model);
			this.tables[model.name] = table;
			return table;
		}
		getTable(name) {
			return this.tables[name];
		}
		removeTable(name) {
			delete this.tables[name];
		}
		getTables() {
			return Object.values(this.tables);
		}
		addConditionalFormatting(cf) {
			this.conditionalFormattings.push(cf);
		}
		removeConditionalFormatting(filter) {
			if (typeof filter === "number") this.conditionalFormattings.splice(filter, 1);
			else if (filter instanceof Function) this.conditionalFormattings = this.conditionalFormattings.filter(filter);
			else this.conditionalFormattings = [];
		}
		get tabColor() {
			console.trace("worksheet.tabColor property is now deprecated. Please use worksheet.properties.tabColor");
			return this.properties.tabColor;
		}
		set tabColor(value) {
			console.trace("worksheet.tabColor property is now deprecated. Please use worksheet.properties.tabColor");
			this.properties.tabColor = value;
		}
		get model() {
			const model = {
				id: this.id,
				name: this.name,
				dataValidations: this.dataValidations.model,
				properties: this.properties,
				state: this.state,
				pageSetup: this.pageSetup,
				headerFooter: this.headerFooter,
				rowBreaks: this.rowBreaks,
				views: this.views,
				autoFilter: this.autoFilter,
				media: this._media.map((medium) => medium.model),
				sheetProtection: this.sheetProtection,
				tables: Object.values(this.tables).map((table) => table.model),
				conditionalFormattings: this.conditionalFormattings
			};
			model.cols = Column.toModel(this.columns);
			const rows = model.rows = [];
			const dimensions = model.dimensions = new Range();
			this._rows.forEach((row) => {
				const rowModel = row && row.model;
				if (rowModel) {
					dimensions.expand(rowModel.number, rowModel.min, rowModel.number, rowModel.max);
					rows.push(rowModel);
				}
			});
			model.merges = [];
			_.each(this._merges, (merge) => {
				model.merges.push(merge.range);
			});
			return model;
		}
		_parseRows(model) {
			this._rows = [];
			model.rows.forEach((rowModel) => {
				const row = new Row(this, rowModel.number);
				this._rows[row.number - 1] = row;
				row.model = rowModel;
			});
		}
		_parseMergeCells(model) {
			_.each(model.mergeCells, (merge) => {
				this.mergeCellsWithoutStyle(merge);
			});
		}
		set model(value) {
			this.name = value.name;
			this._columns = Column.fromModel(this, value.cols);
			this._parseRows(value);
			this._parseMergeCells(value);
			this.dataValidations = new DataValidations(value.dataValidations);
			this.properties = value.properties;
			this.pageSetup = value.pageSetup;
			this.headerFooter = value.headerFooter;
			this.views = value.views;
			this.autoFilter = value.autoFilter;
			this._media = value.media.map((medium) => new Image(this, medium));
			this.sheetProtection = value.sheetProtection;
			this.tables = value.tables.reduce((tables, table) => {
				const t = new Table();
				t.model = table;
				tables[table.name] = t;
				return tables;
			}, {});
			this.conditionalFormattings = value.conditionalFormattings;
		}
	};
	module.exports = Worksheet;
}));
//#endregion
//#region node_modules/exceljs/lib/utils/cell-matrix.js
var require_cell_matrix = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var colCache = require_col_cache();
	var CellMatrix = class {
		constructor(template) {
			this.template = template;
			this.sheets = {};
		}
		addCell(addressStr) {
			this.addCellEx(colCache.decodeEx(addressStr));
		}
		getCell(addressStr) {
			return this.findCellEx(colCache.decodeEx(addressStr), true);
		}
		findCell(addressStr) {
			return this.findCellEx(colCache.decodeEx(addressStr), false);
		}
		findCellAt(sheetName, rowNumber, colNumber) {
			const sheet = this.sheets[sheetName];
			const row = sheet && sheet[rowNumber];
			return row && row[colNumber];
		}
		addCellEx(address) {
			if (address.top) for (let row = address.top; row <= address.bottom; row++) for (let col = address.left; col <= address.right; col++) this.getCellAt(address.sheetName, row, col);
			else this.findCellEx(address, true);
		}
		getCellEx(address) {
			return this.findCellEx(address, true);
		}
		findCellEx(address, create) {
			const sheet = this.findSheet(address, create);
			const row = this.findSheetRow(sheet, address, create);
			return this.findRowCell(row, address, create);
		}
		getCellAt(sheetName, rowNumber, colNumber) {
			const sheet = this.sheets[sheetName] || (this.sheets[sheetName] = []);
			const row = sheet[rowNumber] || (sheet[rowNumber] = []);
			return row[colNumber] || (row[colNumber] = {
				sheetName,
				address: colCache.n2l(colNumber) + rowNumber,
				row: rowNumber,
				col: colNumber
			});
		}
		removeCellEx(address) {
			const sheet = this.findSheet(address);
			if (!sheet) return;
			const row = this.findSheetRow(sheet, address);
			if (!row) return;
			delete row[address.col];
		}
		forEachInSheet(sheetName, callback) {
			const sheet = this.sheets[sheetName];
			if (sheet) sheet.forEach((row, rowNumber) => {
				if (row) row.forEach((cell, colNumber) => {
					if (cell) callback(cell, rowNumber, colNumber);
				});
			});
		}
		forEach(callback) {
			_.each(this.sheets, (sheet, sheetName) => {
				this.forEachInSheet(sheetName, callback);
			});
		}
		map(callback) {
			const results = [];
			this.forEach((cell) => {
				results.push(callback(cell));
			});
			return results;
		}
		findSheet(address, create) {
			const name = address.sheetName;
			if (this.sheets[name]) return this.sheets[name];
			if (create) return this.sheets[name] = [];
		}
		findSheetRow(sheet, address, create) {
			const { row } = address;
			if (sheet && sheet[row]) return sheet[row];
			if (create) return sheet[row] = [];
		}
		findRowCell(row, address, create) {
			const { col } = address;
			if (row && row[col]) return row[col];
			if (create) return row[col] = this.template ? Object.assign(address, JSON.parse(JSON.stringify(this.template))) : address;
		}
		spliceRows(sheetName, start, numDelete, numInsert) {
			const sheet = this.sheets[sheetName];
			if (sheet) {
				const inserts = [];
				for (let i = 0; i < numInsert; i++) inserts.push([]);
				sheet.splice(start, numDelete, ...inserts);
			}
		}
		spliceColumns(sheetName, start, numDelete, numInsert) {
			const sheet = this.sheets[sheetName];
			if (sheet) {
				const inserts = [];
				for (let i = 0; i < numInsert; i++) inserts.push(null);
				_.each(sheet, (row) => {
					row.splice(start, numDelete, ...inserts);
				});
			}
		}
	};
	module.exports = CellMatrix;
}));
//#endregion
//#region node_modules/exceljs/lib/doc/defined-names.js
var require_defined_names = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var colCache = require_col_cache();
	var CellMatrix = require_cell_matrix();
	var Range = require_range();
	var rangeRegexp = /[$](\w+)[$](\d+)(:[$](\w+)[$](\d+))?/;
	var DefinedNames = class {
		constructor() {
			this.matrixMap = {};
		}
		getMatrix(name) {
			return this.matrixMap[name] || (this.matrixMap[name] = new CellMatrix());
		}
		add(locStr, name) {
			const location = colCache.decodeEx(locStr);
			this.addEx(location, name);
		}
		addEx(location, name) {
			const matrix = this.getMatrix(name);
			if (location.top) for (let col = location.left; col <= location.right; col++) for (let row = location.top; row <= location.bottom; row++) {
				const address = {
					sheetName: location.sheetName,
					address: colCache.n2l(col) + row,
					row,
					col
				};
				matrix.addCellEx(address);
			}
			else matrix.addCellEx(location);
		}
		remove(locStr, name) {
			const location = colCache.decodeEx(locStr);
			this.removeEx(location, name);
		}
		removeEx(location, name) {
			this.getMatrix(name).removeCellEx(location);
		}
		removeAllNames(location) {
			_.each(this.matrixMap, (matrix) => {
				matrix.removeCellEx(location);
			});
		}
		forEach(callback) {
			_.each(this.matrixMap, (matrix, name) => {
				matrix.forEach((cell) => {
					callback(name, cell);
				});
			});
		}
		getNames(addressStr) {
			return this.getNamesEx(colCache.decodeEx(addressStr));
		}
		getNamesEx(address) {
			return _.map(this.matrixMap, (matrix, name) => matrix.findCellEx(address) && name).filter(Boolean);
		}
		_explore(matrix, cell) {
			cell.mark = false;
			const { sheetName } = cell;
			const range = new Range(cell.row, cell.col, cell.row, cell.col, sheetName);
			let x;
			let y;
			function vGrow(yy, edge) {
				const c = matrix.findCellAt(sheetName, yy, cell.col);
				if (!c || !c.mark) return false;
				range[edge] = yy;
				c.mark = false;
				return true;
			}
			for (y = cell.row - 1; vGrow(y, "top"); y--);
			for (y = cell.row + 1; vGrow(y, "bottom"); y++);
			function hGrow(xx, edge) {
				const cells = [];
				for (y = range.top; y <= range.bottom; y++) {
					const c = matrix.findCellAt(sheetName, y, xx);
					if (c && c.mark) cells.push(c);
					else return false;
				}
				range[edge] = xx;
				for (let i = 0; i < cells.length; i++) cells[i].mark = false;
				return true;
			}
			for (x = cell.col - 1; hGrow(x, "left"); x--);
			for (x = cell.col + 1; hGrow(x, "right"); x++);
			return range;
		}
		getRanges(name, matrix) {
			matrix = matrix || this.matrixMap[name];
			if (!matrix) return {
				name,
				ranges: []
			};
			matrix.forEach((cell) => {
				cell.mark = true;
			});
			return {
				name,
				ranges: matrix.map((cell) => cell.mark && this._explore(matrix, cell)).filter(Boolean).map((range) => range.$shortRange)
			};
		}
		normaliseMatrix(matrix, sheetName) {
			matrix.forEachInSheet(sheetName, (cell, row, col) => {
				if (cell) {
					if (cell.row !== row || cell.col !== col) {
						cell.row = row;
						cell.col = col;
						cell.address = colCache.n2l(col) + row;
					}
				}
			});
		}
		spliceRows(sheetName, start, numDelete, numInsert) {
			_.each(this.matrixMap, (matrix) => {
				matrix.spliceRows(sheetName, start, numDelete, numInsert);
				this.normaliseMatrix(matrix, sheetName);
			});
		}
		spliceColumns(sheetName, start, numDelete, numInsert) {
			_.each(this.matrixMap, (matrix) => {
				matrix.spliceColumns(sheetName, start, numDelete, numInsert);
				this.normaliseMatrix(matrix, sheetName);
			});
		}
		get model() {
			return _.map(this.matrixMap, (matrix, name) => this.getRanges(name, matrix)).filter((definedName) => definedName.ranges.length);
		}
		set model(value) {
			const matrixMap = this.matrixMap = {};
			value.forEach((definedName) => {
				const matrix = matrixMap[definedName.name] = new CellMatrix();
				definedName.ranges.forEach((rangeStr) => {
					if (rangeRegexp.test(rangeStr.split("!").pop() || "")) matrix.addCell(rangeStr);
				});
			});
		}
	};
	module.exports = DefinedNames;
}));
//#endregion
//#region node_modules/exceljs/lib/utils/utils.js
var require_utils$2 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	init_globalthis();
	var fs$5 = __require("node:fs");
	var inherits = function(cls, superCtor, statics, prototype) {
		cls.super_ = superCtor;
		if (!prototype) {
			prototype = statics;
			statics = null;
		}
		if (statics) Object.keys(statics).forEach((i) => {
			Object.defineProperty(cls, i, Object.getOwnPropertyDescriptor(statics, i));
		});
		const properties = { constructor: {
			value: cls,
			enumerable: false,
			writable: false,
			configurable: true
		} };
		if (prototype) Object.keys(prototype).forEach((i) => {
			properties[i] = Object.getOwnPropertyDescriptor(prototype, i);
		});
		cls.prototype = Object.create(superCtor.prototype, properties);
	};
	var xmlDecodeRegex = /[<>&'"\x7F\x00-\x08\x0B-\x0C\x0E-\x1F]/;
	var utils = {
		nop() {},
		promiseImmediate(value) {
			return new Promise((resolve) => {
				if (globalthis_default.setImmediate) setImmediate(() => {
					resolve(value);
				});
				else setTimeout(() => {
					resolve(value);
				}, 1);
			});
		},
		inherits,
		dateToExcel(d, date1904) {
			return 25569 + d.getTime() / 864e5 - (date1904 ? 1462 : 0);
		},
		excelToDate(v, date1904) {
			const millisecondSinceEpoch = Math.round((v - 25569 + (date1904 ? 1462 : 0)) * 24 * 3600 * 1e3);
			return new Date(millisecondSinceEpoch);
		},
		parsePath(filepath) {
			const last = filepath.lastIndexOf("/");
			return {
				path: filepath.substring(0, last),
				name: filepath.substring(last + 1)
			};
		},
		getRelsPath(filepath) {
			const path = utils.parsePath(filepath);
			return `${path.path}/_rels/${path.name}.rels`;
		},
		xmlEncode(text) {
			const regexResult = xmlDecodeRegex.exec(text);
			if (!regexResult) return text;
			let result = "";
			let escape = "";
			let lastIndex = 0;
			let i = regexResult.index;
			for (; i < text.length; i++) {
				const charCode = text.charCodeAt(i);
				switch (charCode) {
					case 34:
						escape = "&quot;";
						break;
					case 38:
						escape = "&amp;";
						break;
					case 39:
						escape = "&apos;";
						break;
					case 60:
						escape = "&lt;";
						break;
					case 62:
						escape = "&gt;";
						break;
					case 127:
						escape = "";
						break;
					default:
						if (charCode <= 31 && (charCode <= 8 || charCode >= 11 && charCode !== 13)) {
							escape = "";
							break;
						}
						continue;
				}
				if (lastIndex !== i) result += text.substring(lastIndex, i);
				lastIndex = i + 1;
				if (escape) result += escape;
			}
			if (lastIndex !== i) return result + text.substring(lastIndex, i);
			return result;
		},
		xmlDecode(text) {
			return text.replace(/&([a-z]*);/g, (c) => {
				switch (c) {
					case "&lt;": return "<";
					case "&gt;": return ">";
					case "&amp;": return "&";
					case "&apos;": return "'";
					case "&quot;": return "\"";
					default: return c;
				}
			});
		},
		validInt(value) {
			const i = parseInt(value, 10);
			return !Number.isNaN(i) ? i : 0;
		},
		isDateFmt(fmt) {
			if (!fmt) return false;
			fmt = fmt.replace(/\[[^\]]*]/g, "");
			fmt = fmt.replace(/"[^"]*"/g, "");
			return fmt.match(/[ymdhMsb]+/) !== null;
		},
		fs: { exists(path) {
			return new Promise((resolve) => {
				fs$5.access(path, fs$5.constants.F_OK, (err) => {
					resolve(!err);
				});
			});
		} },
		toIsoDateString(dt) {
			return dt.toIsoString().subsstr(0, 10);
		},
		parseBoolean(value) {
			return value === true || value === "true" || value === 1 || value === "1";
		}
	};
	module.exports = utils;
}));
//#endregion
//#region node_modules/exceljs/lib/utils/string-buf.js
var require_string_buf = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var StringBuf = class {
		constructor(options) {
			this._buf = Buffer.alloc(options && options.size || 16384);
			this._encoding = options && options.encoding || "utf8";
			this._inPos = 0;
			this._buffer = void 0;
		}
		get length() {
			return this._inPos;
		}
		get capacity() {
			return this._buf.length;
		}
		get buffer() {
			return this._buf;
		}
		toBuffer() {
			if (!this._buffer) {
				this._buffer = Buffer.alloc(this.length);
				this._buf.copy(this._buffer, 0, 0, this.length);
			}
			return this._buffer;
		}
		reset(position) {
			position = position || 0;
			this._buffer = void 0;
			this._inPos = position;
		}
		_grow(min) {
			let size = this._buf.length * 2;
			while (size < min) size *= 2;
			const buf = Buffer.alloc(size);
			this._buf.copy(buf, 0);
			this._buf = buf;
		}
		addText(text) {
			this._buffer = void 0;
			let inPos = this._inPos + this._buf.write(text, this._inPos, this._encoding);
			while (inPos >= this._buf.length - 4) {
				this._grow(this._inPos + text.length);
				inPos = this._inPos + this._buf.write(text, this._inPos, this._encoding);
			}
			this._inPos = inPos;
		}
		addStringBuf(inBuf) {
			if (inBuf.length) {
				this._buffer = void 0;
				if (this.length + inBuf.length > this.capacity) this._grow(this.length + inBuf.length);
				inBuf._buf.copy(this._buf, this._inPos, 0, inBuf.length);
				this._inPos += inBuf.length;
			}
		}
	};
	module.exports = StringBuf;
}));
//#endregion
//#region node_modules/exceljs/lib/utils/stream-buf.js
var require_stream_buf = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Stream = require_readable();
	var utils = require_utils$2();
	var StringBuf = require_string_buf();
	var StringChunk = class {
		constructor(data, encoding) {
			this._data = data;
			this._encoding = encoding;
		}
		get length() {
			return this.toBuffer().length;
		}
		copy(target, targetOffset, offset, length) {
			return this.toBuffer().copy(target, targetOffset, offset, length);
		}
		toBuffer() {
			if (!this._buffer) this._buffer = Buffer.from(this._data, this._encoding);
			return this._buffer;
		}
	};
	var StringBufChunk = class {
		constructor(data) {
			this._data = data;
		}
		get length() {
			return this._data.length;
		}
		copy(target, targetOffset, offset, length) {
			return this._data._buf.copy(target, targetOffset, offset, length);
		}
		toBuffer() {
			return this._data.toBuffer();
		}
	};
	var BufferChunk = class {
		constructor(data) {
			this._data = data;
		}
		get length() {
			return this._data.length;
		}
		copy(target, targetOffset, offset, length) {
			this._data.copy(target, targetOffset, offset, length);
		}
		toBuffer() {
			return this._data;
		}
	};
	var ReadWriteBuf = class {
		constructor(size) {
			this.size = size;
			this.buffer = Buffer.alloc(size);
			this.iRead = 0;
			this.iWrite = 0;
		}
		toBuffer() {
			if (this.iRead === 0 && this.iWrite === this.size) return this.buffer;
			const buf = Buffer.alloc(this.iWrite - this.iRead);
			this.buffer.copy(buf, 0, this.iRead, this.iWrite);
			return buf;
		}
		get length() {
			return this.iWrite - this.iRead;
		}
		get eod() {
			return this.iRead === this.iWrite;
		}
		get full() {
			return this.iWrite === this.size;
		}
		read(size) {
			let buf;
			if (size === 0) return null;
			if (size === void 0 || size >= this.length) {
				buf = this.toBuffer();
				this.iRead = this.iWrite;
				return buf;
			}
			buf = Buffer.alloc(size);
			this.buffer.copy(buf, 0, this.iRead, size);
			this.iRead += size;
			return buf;
		}
		write(chunk, offset, length) {
			const size = Math.min(length, this.size - this.iWrite);
			chunk.copy(this.buffer, this.iWrite, offset, offset + size);
			this.iWrite += size;
			return size;
		}
	};
	var StreamBuf = function(options) {
		options = options || {};
		this.bufSize = options.bufSize || 1048576;
		this.buffers = [];
		this.batch = options.batch || false;
		this.corked = false;
		this.inPos = 0;
		this.outPos = 0;
		this.pipes = [];
		this.paused = false;
		this.encoding = null;
	};
	utils.inherits(StreamBuf, Stream.Duplex, {
		toBuffer() {
			switch (this.buffers.length) {
				case 0: return null;
				case 1: return this.buffers[0].toBuffer();
				default: return Buffer.concat(this.buffers.map((rwBuf) => rwBuf.toBuffer()));
			}
		},
		_getWritableBuffer() {
			if (this.buffers.length) {
				const last = this.buffers[this.buffers.length - 1];
				if (!last.full) return last;
			}
			const buf = new ReadWriteBuf(this.bufSize);
			this.buffers.push(buf);
			return buf;
		},
		async _pipe(chunk) {
			const write = function(pipe) {
				return new Promise((resolve) => {
					pipe.write(chunk.toBuffer(), () => {
						resolve();
					});
				});
			};
			await Promise.all(this.pipes.map(write));
		},
		_writeToBuffers(chunk) {
			let inPos = 0;
			const inLen = chunk.length;
			while (inPos < inLen) {
				const buffer = this._getWritableBuffer();
				inPos += buffer.write(chunk, inPos, inLen - inPos);
			}
		},
		async write(data, encoding, callback) {
			if (encoding instanceof Function) {
				callback = encoding;
				encoding = "utf8";
			}
			callback = callback || utils.nop;
			let chunk;
			if (data instanceof StringBuf) chunk = new StringBufChunk(data);
			else if (data instanceof Buffer) chunk = new BufferChunk(data);
			else if (typeof data === "string" || data instanceof String || data instanceof ArrayBuffer) chunk = new StringChunk(data, encoding);
			else throw new Error("Chunk must be one of type String, Buffer or StringBuf.");
			if (this.pipes.length) if (this.batch) {
				this._writeToBuffers(chunk);
				while (!this.corked && this.buffers.length > 1) this._pipe(this.buffers.shift());
			} else if (!this.corked) {
				await this._pipe(chunk);
				callback();
			} else {
				this._writeToBuffers(chunk);
				processModule.nextTick(callback);
			}
			else {
				if (!this.paused) this.emit("data", chunk.toBuffer());
				this._writeToBuffers(chunk);
				this.emit("readable");
			}
			return true;
		},
		cork() {
			this.corked = true;
		},
		_flush() {
			if (this.pipes.length) while (this.buffers.length) this._pipe(this.buffers.shift());
		},
		uncork() {
			this.corked = false;
			this._flush();
		},
		end(chunk, encoding, callback) {
			const writeComplete = (error) => {
				if (error) callback(error);
				else {
					this._flush();
					this.pipes.forEach((pipe) => {
						pipe.end();
					});
					this.emit("finish");
				}
			};
			if (chunk) this.write(chunk, encoding, writeComplete);
			else writeComplete();
		},
		read(size) {
			let buffers;
			if (size) {
				buffers = [];
				while (size && this.buffers.length && !this.buffers[0].eod) {
					const first = this.buffers[0];
					const buffer = first.read(size);
					size -= buffer.length;
					buffers.push(buffer);
					if (first.eod && first.full) this.buffers.shift();
				}
				return Buffer.concat(buffers);
			}
			buffers = this.buffers.map((buf) => buf.toBuffer()).filter(Boolean);
			this.buffers = [];
			return Buffer.concat(buffers);
		},
		setEncoding(encoding) {
			this.encoding = encoding;
		},
		pause() {
			this.paused = true;
		},
		resume() {
			this.paused = false;
		},
		isPaused() {
			return !!this.paused;
		},
		pipe(destination) {
			this.pipes.push(destination);
			if (!this.paused && this.buffers.length) this.end();
		},
		unpipe(destination) {
			this.pipes = this.pipes.filter((pipe) => pipe !== destination);
		},
		unshift() {
			throw new Error("Not Implemented");
		},
		wrap() {
			throw new Error("Not Implemented");
		}
	});
	module.exports = StreamBuf;
}));
//#endregion
//#region node_modules/exceljs/lib/utils/browser-buffer-encode.js
var require_browser_buffer_encode = /* @__PURE__ */ __commonJSMin(((exports) => {
	var textEncoder = typeof TextEncoder === "undefined" ? null : new TextEncoder("utf-8");
	var { Buffer: Buffer$1 } = __require("node:buffer");
	function stringToBuffer(str) {
		if (typeof str !== "string") return str;
		if (textEncoder) return Buffer$1.from(textEncoder.encode(str).buffer);
		return Buffer$1.from(str);
	}
	exports.stringToBuffer = stringToBuffer;
}));
//#endregion
//#region node_modules/exceljs/lib/utils/zip-stream.js
var require_zip_stream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var events = __require("node:events");
	var JSZip = require_lib$1();
	var StreamBuf = require_stream_buf();
	var { stringToBuffer } = require_browser_buffer_encode();
	var ZipWriter = class extends events.EventEmitter {
		constructor(options) {
			super();
			this.options = Object.assign({
				type: "nodebuffer",
				compression: "DEFLATE"
			}, options);
			this.zip = new JSZip();
			this.stream = new StreamBuf();
		}
		append(data, options) {
			if (options.hasOwnProperty("base64") && options.base64) this.zip.file(options.name, data, { base64: true });
			else {
				if (processModule.browser && typeof data === "string") data = stringToBuffer(data);
				this.zip.file(options.name, data);
			}
		}
		async finalize() {
			const content = await this.zip.generateAsync(this.options);
			this.stream.end(content);
			this.emit("finish");
		}
		read(size) {
			return this.stream.read(size);
		}
		setEncoding(encoding) {
			return this.stream.setEncoding(encoding);
		}
		pause() {
			return this.stream.pause();
		}
		resume() {
			return this.stream.resume();
		}
		isPaused() {
			return this.stream.isPaused();
		}
		pipe(destination, options) {
			return this.stream.pipe(destination, options);
		}
		unpipe(destination) {
			return this.stream.unpipe(destination);
		}
		unshift(chunk) {
			return this.stream.unshift(chunk);
		}
		wrap(stream) {
			return this.stream.wrap(stream);
		}
	};
	module.exports = { ZipWriter };
}));
//#endregion
//#region node_modules/exceljs/lib/utils/xml-stream.js
var require_xml_stream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var utils = require_utils$2();
	var OPEN_ANGLE = "<";
	var CLOSE_ANGLE = ">";
	var OPEN_ANGLE_SLASH = "</";
	var CLOSE_SLASH_ANGLE = "/>";
	function pushAttribute(xml, name, value) {
		xml.push(` ${name}="${utils.xmlEncode(value.toString())}"`);
	}
	function pushAttributes(xml, attributes) {
		if (attributes) {
			const tmp = [];
			_.each(attributes, (value, name) => {
				if (value !== void 0) pushAttribute(tmp, name, value);
			});
			xml.push(tmp.join(""));
		}
	}
	var XmlStream = class {
		constructor() {
			this._xml = [];
			this._stack = [];
			this._rollbacks = [];
		}
		get tos() {
			return this._stack.length ? this._stack[this._stack.length - 1] : void 0;
		}
		get cursor() {
			return this._xml.length;
		}
		openXml(docAttributes) {
			const xml = this._xml;
			xml.push("<?xml");
			pushAttributes(xml, docAttributes);
			xml.push("?>\n");
		}
		openNode(name, attributes) {
			const parent = this.tos;
			const xml = this._xml;
			if (parent && this.open) xml.push(CLOSE_ANGLE);
			this._stack.push(name);
			xml.push(OPEN_ANGLE);
			xml.push(name);
			pushAttributes(xml, attributes);
			this.leaf = true;
			this.open = true;
		}
		addAttribute(name, value) {
			if (!this.open) throw new Error("Cannot write attributes to node if it is not open");
			if (value !== void 0) pushAttribute(this._xml, name, value);
		}
		addAttributes(attrs) {
			if (!this.open) throw new Error("Cannot write attributes to node if it is not open");
			pushAttributes(this._xml, attrs);
		}
		writeText(text) {
			const xml = this._xml;
			if (this.open) {
				xml.push(CLOSE_ANGLE);
				this.open = false;
			}
			this.leaf = false;
			xml.push(utils.xmlEncode(text.toString()));
		}
		writeXml(xml) {
			if (this.open) {
				this._xml.push(CLOSE_ANGLE);
				this.open = false;
			}
			this.leaf = false;
			this._xml.push(xml);
		}
		closeNode() {
			const node = this._stack.pop();
			const xml = this._xml;
			if (this.leaf) xml.push(CLOSE_SLASH_ANGLE);
			else {
				xml.push(OPEN_ANGLE_SLASH);
				xml.push(node);
				xml.push(CLOSE_ANGLE);
			}
			this.open = false;
			this.leaf = false;
		}
		leafNode(name, attributes, text) {
			this.openNode(name, attributes);
			if (text !== void 0) this.writeText(text);
			this.closeNode();
		}
		closeAll() {
			while (this._stack.length) this.closeNode();
		}
		addRollback() {
			this._rollbacks.push({
				xml: this._xml.length,
				stack: this._stack.length,
				leaf: this.leaf,
				open: this.open
			});
			return this.cursor;
		}
		commit() {
			this._rollbacks.pop();
		}
		rollback() {
			const r = this._rollbacks.pop();
			if (this._xml.length > r.xml) this._xml.splice(r.xml, this._xml.length - r.xml);
			if (this._stack.length > r.stack) this._stack.splice(r.stack, this._stack.length - r.stack);
			this.leaf = r.leaf;
			this.open = r.open;
		}
		get xml() {
			this.closeAll();
			return this._xml.join("");
		}
	};
	XmlStream.StdDocAttributes = {
		version: "1.0",
		encoding: "UTF-8",
		standalone: "yes"
	};
	module.exports = XmlStream;
}));
//#endregion
//#region node_modules/exceljs/lib/utils/browser-buffer-decode.js
var require_browser_buffer_decode = /* @__PURE__ */ __commonJSMin(((exports) => {
	var textDecoder = typeof TextDecoder === "undefined" ? null : new TextDecoder("utf-8");
	function bufferToString(chunk) {
		if (typeof chunk === "string") return chunk;
		if (textDecoder) return textDecoder.decode(chunk);
		return chunk.toString();
	}
	exports.bufferToString = bufferToString;
}));
//#endregion
//#region node_modules/xmlchars/xml/1.0/ed5.js
var require_ed5 = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* Character classes and associated utilities for the 5th edition of XML 1.0.
	*
	* @author Louis-Dominique Dubeau
	* @license MIT
	* @copyright Louis-Dominique Dubeau
	*/
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.CHAR = "	\n\r -퟿-�𐀀-􏿿";
	exports.S = " 	\r\n";
	exports.NAME_START_CHAR = ":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";
	exports.NAME_CHAR = "-" + exports.NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀";
	exports.CHAR_RE = new RegExp("^[" + exports.CHAR + "]$", "u");
	exports.S_RE = new RegExp("^[" + exports.S + "]+$", "u");
	exports.NAME_START_CHAR_RE = new RegExp("^[" + exports.NAME_START_CHAR + "]$", "u");
	exports.NAME_CHAR_RE = new RegExp("^[" + exports.NAME_CHAR + "]$", "u");
	exports.NAME_RE = new RegExp("^[" + exports.NAME_START_CHAR + "][" + exports.NAME_CHAR + "]*$", "u");
	exports.NMTOKEN_RE = new RegExp("^[" + exports.NAME_CHAR + "]+$", "u");
	var TAB = 9;
	var NL = 10;
	var CR = 13;
	var SPACE = 32;
	/** All characters in the ``S`` production. */
	exports.S_LIST = [
		SPACE,
		NL,
		CR,
		TAB
	];
	/**
	* Determines whether a codepoint matches the ``CHAR`` production.
	*
	* @param c The code point.
	*
	* @returns ``true`` if the codepoint matches ``CHAR``.
	*/
	function isChar(c) {
		return c >= SPACE && c <= 55295 || c === NL || c === CR || c === TAB || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
	}
	exports.isChar = isChar;
	/**
	* Determines whether a codepoint matches the ``S`` (space) production.
	*
	* @param c The code point.
	*
	* @returns ``true`` if the codepoint matches ``S``.
	*/
	function isS(c) {
		return c === SPACE || c === NL || c === CR || c === TAB;
	}
	exports.isS = isS;
	/**
	* Determines whether a codepoint matches the ``NAME_START_CHAR`` production.
	*
	* @param c The code point.
	*
	* @returns ``true`` if the codepoint matches ``NAME_START_CHAR``.
	*/
	function isNameStartChar(c) {
		return c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 58 || c === 95 || c === 8204 || c === 8205 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
	}
	exports.isNameStartChar = isNameStartChar;
	/**
	* Determines whether a codepoint matches the ``NAME_CHAR`` production.
	*
	* @param c The code point.
	*
	* @returns ``true`` if the codepoint matches ``NAME_CHAR``.
	*/
	function isNameChar(c) {
		return isNameStartChar(c) || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
	}
	exports.isNameChar = isNameChar;
}));
//#endregion
//#region node_modules/xmlchars/xml/1.1/ed2.js
var require_ed2 = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* Character classes and associated utilities for the 2nd edition of XML 1.1.
	*
	* @author Louis-Dominique Dubeau
	* @license MIT
	* @copyright Louis-Dominique Dubeau
	*/
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.CHAR = "-퟿-�𐀀-􏿿";
	exports.RESTRICTED_CHAR = "-\b\v\f---";
	exports.S = " 	\r\n";
	exports.NAME_START_CHAR = ":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";
	exports.NAME_CHAR = "-" + exports.NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀";
	exports.CHAR_RE = new RegExp("^[" + exports.CHAR + "]$", "u");
	exports.RESTRICTED_CHAR_RE = new RegExp("^[" + exports.RESTRICTED_CHAR + "]$", "u");
	exports.S_RE = new RegExp("^[" + exports.S + "]+$", "u");
	exports.NAME_START_CHAR_RE = new RegExp("^[" + exports.NAME_START_CHAR + "]$", "u");
	exports.NAME_CHAR_RE = new RegExp("^[" + exports.NAME_CHAR + "]$", "u");
	exports.NAME_RE = new RegExp("^[" + exports.NAME_START_CHAR + "][" + exports.NAME_CHAR + "]*$", "u");
	exports.NMTOKEN_RE = new RegExp("^[" + exports.NAME_CHAR + "]+$", "u");
	var TAB = 9;
	var NL = 10;
	var CR = 13;
	var SPACE = 32;
	/** All characters in the ``S`` production. */
	exports.S_LIST = [
		SPACE,
		NL,
		CR,
		TAB
	];
	/**
	* Determines whether a codepoint matches the ``CHAR`` production.
	*
	* @param c The code point.
	*
	* @returns ``true`` if the codepoint matches ``CHAR``.
	*/
	function isChar(c) {
		return c >= 1 && c <= 55295 || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
	}
	exports.isChar = isChar;
	/**
	* Determines whether a codepoint matches the ``RESTRICTED_CHAR`` production.
	*
	* @param c The code point.
	*
	* @returns ``true`` if the codepoint matches ``RESTRICTED_CHAR``.
	*/
	function isRestrictedChar(c) {
		return c >= 1 && c <= 8 || c === 11 || c === 12 || c >= 14 && c <= 31 || c >= 127 && c <= 132 || c >= 134 && c <= 159;
	}
	exports.isRestrictedChar = isRestrictedChar;
	/**
	* Determines whether a codepoint matches the ``CHAR`` production and does not
	* match the ``RESTRICTED_CHAR`` production. ``isCharAndNotRestricted(x)`` is
	* equivalent to ``isChar(x) && !isRestrictedChar(x)``. This function is faster
	* than running the two-call equivalent.
	*
	* @param c The code point.
	*
	* @returns ``true`` if the codepoint matches ``CHAR`` and does not match
	* ``RESTRICTED_CHAR``.
	*/
	function isCharAndNotRestricted(c) {
		return c === 9 || c === 10 || c === 13 || c > 31 && c < 127 || c === 133 || c > 159 && c <= 55295 || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
	}
	exports.isCharAndNotRestricted = isCharAndNotRestricted;
	/**
	* Determines whether a codepoint matches the ``S`` (space) production.
	*
	* @param c The code point.
	*
	* @returns ``true`` if the codepoint matches ``S``.
	*/
	function isS(c) {
		return c === SPACE || c === NL || c === CR || c === TAB;
	}
	exports.isS = isS;
	/**
	* Determines whether a codepoint matches the ``NAME_START_CHAR`` production.
	*
	* @param c The code point.
	*
	* @returns ``true`` if the codepoint matches ``NAME_START_CHAR``.
	*/
	function isNameStartChar(c) {
		return c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 58 || c === 95 || c === 8204 || c === 8205 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
	}
	exports.isNameStartChar = isNameStartChar;
	/**
	* Determines whether a codepoint matches the ``NAME_CHAR`` production.
	*
	* @param c The code point.
	*
	* @returns ``true`` if the codepoint matches ``NAME_CHAR``.
	*/
	function isNameChar(c) {
		return isNameStartChar(c) || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
	}
	exports.isNameChar = isNameChar;
}));
//#endregion
//#region node_modules/xmlchars/xmlns/1.0/ed3.js
var require_ed3 = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* Character class utilities for XML NS 1.0 edition 3.
	*
	* @author Louis-Dominique Dubeau
	* @license MIT
	* @copyright Louis-Dominique Dubeau
	*/
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.NC_NAME_START_CHAR = "A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";
	exports.NC_NAME_CHAR = "-" + exports.NC_NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀";
	exports.NC_NAME_START_CHAR_RE = new RegExp("^[" + exports.NC_NAME_START_CHAR + "]$", "u");
	exports.NC_NAME_CHAR_RE = new RegExp("^[" + exports.NC_NAME_CHAR + "]$", "u");
	exports.NC_NAME_RE = new RegExp("^[" + exports.NC_NAME_START_CHAR + "][" + exports.NC_NAME_CHAR + "]*$", "u");
	/**
	* Determines whether a codepoint matches [[NC_NAME_START_CHAR]].
	*
	* @param c The code point.
	*
	* @returns ``true`` if the codepoint matches.
	*/
	function isNCNameStartChar(c) {
		return c >= 65 && c <= 90 || c === 95 || c >= 97 && c <= 122 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8204 && c <= 8205 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
	}
	exports.isNCNameStartChar = isNCNameStartChar;
	/**
	* Determines whether a codepoint matches [[NC_NAME_CHAR]].
	*
	* @param c The code point.
	*
	* @returns ``true`` if the codepoint matches.
	*/
	function isNCNameChar(c) {
		return isNCNameStartChar(c) || c === 45 || c === 46 || c >= 48 && c <= 57 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
	}
	exports.isNCNameChar = isNCNameChar;
}));
//#endregion
//#region node_modules/saxes/saxes.js
var require_saxes = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	var ed5 = require_ed5();
	var ed2 = require_ed2();
	var NSed3 = require_ed3();
	var isS = ed5.isS;
	var isChar10 = ed5.isChar;
	var isNameStartChar = ed5.isNameStartChar;
	var isNameChar = ed5.isNameChar;
	var S_LIST = ed5.S_LIST;
	var NAME_RE = ed5.NAME_RE;
	var isChar11 = ed2.isChar;
	var isNCNameStartChar = NSed3.isNCNameStartChar;
	var isNCNameChar = NSed3.isNCNameChar;
	var NC_NAME_RE = NSed3.NC_NAME_RE;
	var XML_NAMESPACE = "http://www.w3.org/XML/1998/namespace";
	var XMLNS_NAMESPACE = "http://www.w3.org/2000/xmlns/";
	var rootNS = {
		__proto__: null,
		xml: XML_NAMESPACE,
		xmlns: XMLNS_NAMESPACE
	};
	var XML_ENTITIES = {
		__proto__: null,
		amp: "&",
		gt: ">",
		lt: "<",
		quot: "\"",
		apos: "'"
	};
	var EOC = -1;
	var NL_LIKE = -2;
	var S_BEGIN = 0;
	var S_BEGIN_WHITESPACE = 1;
	var S_DOCTYPE = 2;
	var S_DOCTYPE_QUOTE = 3;
	var S_DTD = 4;
	var S_DTD_QUOTED = 5;
	var S_DTD_OPEN_WAKA = 6;
	var S_DTD_OPEN_WAKA_BANG = 7;
	var S_DTD_COMMENT = 8;
	var S_DTD_COMMENT_ENDING = 9;
	var S_DTD_COMMENT_ENDED = 10;
	var S_DTD_PI = 11;
	var S_DTD_PI_ENDING = 12;
	var S_TEXT = 13;
	var S_ENTITY = 14;
	var S_OPEN_WAKA = 15;
	var S_OPEN_WAKA_BANG = 16;
	var S_COMMENT = 17;
	var S_COMMENT_ENDING = 18;
	var S_COMMENT_ENDED = 19;
	var S_CDATA = 20;
	var S_CDATA_ENDING = 21;
	var S_CDATA_ENDING_2 = 22;
	var S_PI_FIRST_CHAR = 23;
	var S_PI_REST = 24;
	var S_PI_BODY = 25;
	var S_PI_ENDING = 26;
	var S_XML_DECL_NAME_START = 27;
	var S_XML_DECL_NAME = 28;
	var S_XML_DECL_EQ = 29;
	var S_XML_DECL_VALUE_START = 30;
	var S_XML_DECL_VALUE = 31;
	var S_XML_DECL_SEPARATOR = 32;
	var S_XML_DECL_ENDING = 33;
	var S_OPEN_TAG = 34;
	var S_OPEN_TAG_SLASH = 35;
	var S_ATTRIB = 36;
	var S_ATTRIB_NAME = 37;
	var S_ATTRIB_NAME_SAW_WHITE = 38;
	var S_ATTRIB_VALUE = 39;
	var S_ATTRIB_VALUE_QUOTED = 40;
	var S_ATTRIB_VALUE_CLOSED = 41;
	var S_ATTRIB_VALUE_UNQUOTED = 42;
	var S_CLOSE_TAG = 43;
	var S_CLOSE_TAG_SAW_WHITE = 44;
	var TAB = 9;
	var NL = 10;
	var CR = 13;
	var SPACE = 32;
	var BANG = 33;
	var DQUOTE = 34;
	var AMP = 38;
	var SQUOTE = 39;
	var MINUS = 45;
	var FORWARD_SLASH = 47;
	var SEMICOLON = 59;
	var LESS = 60;
	var EQUAL = 61;
	var GREATER = 62;
	var QUESTION = 63;
	var OPEN_BRACKET = 91;
	var CLOSE_BRACKET = 93;
	var NEL = 133;
	var LS = 8232;
	var isQuote = (c) => c === DQUOTE || c === SQUOTE;
	var QUOTES = [DQUOTE, SQUOTE];
	var DOCTYPE_TERMINATOR = [
		...QUOTES,
		OPEN_BRACKET,
		GREATER
	];
	var DTD_TERMINATOR = [
		...QUOTES,
		LESS,
		CLOSE_BRACKET
	];
	var XML_DECL_NAME_TERMINATOR = [
		EQUAL,
		QUESTION,
		...S_LIST
	];
	var ATTRIB_VALUE_UNQUOTED_TERMINATOR = [
		...S_LIST,
		GREATER,
		AMP,
		LESS
	];
	function nsPairCheck(parser, prefix, uri) {
		switch (prefix) {
			case "xml":
				if (uri !== XML_NAMESPACE) parser.fail(`xml prefix must be bound to ${XML_NAMESPACE}.`);
				break;
			case "xmlns": if (uri !== XMLNS_NAMESPACE) parser.fail(`xmlns prefix must be bound to ${XMLNS_NAMESPACE}.`);
		}
		switch (uri) {
			case XMLNS_NAMESPACE:
				parser.fail(prefix === "" ? `the default namespace may not be set to ${uri}.` : `may not assign a prefix (even "xmlns") to the URI \
${XMLNS_NAMESPACE}.`);
				break;
			case XML_NAMESPACE: switch (prefix) {
				case "xml": break;
				case "":
					parser.fail(`the default namespace may not be set to ${uri}.`);
					break;
				default: parser.fail("may not assign the xml namespace to another prefix.");
			}
		}
	}
	function nsMappingCheck(parser, mapping) {
		for (const local of Object.keys(mapping)) nsPairCheck(parser, local, mapping[local]);
	}
	var isNCName = (name) => NC_NAME_RE.test(name);
	var isName = (name) => NAME_RE.test(name);
	var FORBIDDEN_START = 0;
	var FORBIDDEN_BRACKET = 1;
	var FORBIDDEN_BRACKET_BRACKET = 2;
	/**
	* The list of supported events.
	*/
	exports.EVENTS = [
		"xmldecl",
		"text",
		"processinginstruction",
		"doctype",
		"comment",
		"opentagstart",
		"attribute",
		"opentag",
		"closetag",
		"cdata",
		"error",
		"end",
		"ready"
	];
	var EVENT_NAME_TO_HANDLER_NAME = {
		xmldecl: "xmldeclHandler",
		text: "textHandler",
		processinginstruction: "piHandler",
		doctype: "doctypeHandler",
		comment: "commentHandler",
		opentagstart: "openTagStartHandler",
		attribute: "attributeHandler",
		opentag: "openTagHandler",
		closetag: "closeTagHandler",
		cdata: "cdataHandler",
		error: "errorHandler",
		end: "endHandler",
		ready: "readyHandler"
	};
	var SaxesParser = class {
		/**
		* @param opt The parser options.
		*/
		constructor(opt) {
			this.opt = opt !== null && opt !== void 0 ? opt : {};
			this.fragmentOpt = !!this.opt.fragment;
			const xmlnsOpt = this.xmlnsOpt = !!this.opt.xmlns;
			this.trackPosition = this.opt.position !== false;
			this.fileName = this.opt.fileName;
			if (xmlnsOpt) {
				this.nameStartCheck = isNCNameStartChar;
				this.nameCheck = isNCNameChar;
				this.isName = isNCName;
				this.processAttribs = this.processAttribsNS;
				this.pushAttrib = this.pushAttribNS;
				this.ns = Object.assign({ __proto__: null }, rootNS);
				const additional = this.opt.additionalNamespaces;
				if (additional != null) {
					nsMappingCheck(this, additional);
					Object.assign(this.ns, additional);
				}
			} else {
				this.nameStartCheck = isNameStartChar;
				this.nameCheck = isNameChar;
				this.isName = isName;
				this.processAttribs = this.processAttribsPlain;
				this.pushAttrib = this.pushAttribPlain;
			}
			this.stateTable = [
				this.sBegin,
				this.sBeginWhitespace,
				this.sDoctype,
				this.sDoctypeQuote,
				this.sDTD,
				this.sDTDQuoted,
				this.sDTDOpenWaka,
				this.sDTDOpenWakaBang,
				this.sDTDComment,
				this.sDTDCommentEnding,
				this.sDTDCommentEnded,
				this.sDTDPI,
				this.sDTDPIEnding,
				this.sText,
				this.sEntity,
				this.sOpenWaka,
				this.sOpenWakaBang,
				this.sComment,
				this.sCommentEnding,
				this.sCommentEnded,
				this.sCData,
				this.sCDataEnding,
				this.sCDataEnding2,
				this.sPIFirstChar,
				this.sPIRest,
				this.sPIBody,
				this.sPIEnding,
				this.sXMLDeclNameStart,
				this.sXMLDeclName,
				this.sXMLDeclEq,
				this.sXMLDeclValueStart,
				this.sXMLDeclValue,
				this.sXMLDeclSeparator,
				this.sXMLDeclEnding,
				this.sOpenTag,
				this.sOpenTagSlash,
				this.sAttrib,
				this.sAttribName,
				this.sAttribNameSawWhite,
				this.sAttribValue,
				this.sAttribValueQuoted,
				this.sAttribValueClosed,
				this.sAttribValueUnquoted,
				this.sCloseTag,
				this.sCloseTagSawWhite
			];
			this._init();
		}
		/**
		* Indicates whether or not the parser is closed. If ``true``, wait for
		* the ``ready`` event to write again.
		*/
		get closed() {
			return this._closed;
		}
		_init() {
			var _a;
			this.openWakaBang = "";
			this.text = "";
			this.name = "";
			this.piTarget = "";
			this.entity = "";
			this.q = null;
			this.tags = [];
			this.tag = null;
			this.topNS = null;
			this.chunk = "";
			this.chunkPosition = 0;
			this.i = 0;
			this.prevI = 0;
			this.carriedFromPrevious = void 0;
			this.forbiddenState = FORBIDDEN_START;
			this.attribList = [];
			const { fragmentOpt } = this;
			this.state = fragmentOpt ? S_TEXT : S_BEGIN;
			this.reportedTextBeforeRoot = this.reportedTextAfterRoot = this.closedRoot = this.sawRoot = fragmentOpt;
			this.xmlDeclPossible = !fragmentOpt;
			this.xmlDeclExpects = ["version"];
			this.entityReturnState = void 0;
			let { defaultXMLVersion } = this.opt;
			if (defaultXMLVersion === void 0) {
				if (this.opt.forceXMLVersion === true) throw new Error("forceXMLVersion set but defaultXMLVersion is not set");
				defaultXMLVersion = "1.0";
			}
			this.setXMLVersion(defaultXMLVersion);
			this.positionAtNewLine = 0;
			this.doctype = false;
			this._closed = false;
			this.xmlDecl = {
				version: void 0,
				encoding: void 0,
				standalone: void 0
			};
			this.line = 1;
			this.column = 0;
			this.ENTITIES = Object.create(XML_ENTITIES);
			(_a = this.readyHandler) === null || _a === void 0 || _a.call(this);
		}
		/**
		* The stream position the parser is currently looking at. This field is
		* zero-based.
		*
		* This field is not based on counting Unicode characters but is to be
		* interpreted as a plain index into a JavaScript string.
		*/
		get position() {
			return this.chunkPosition + this.i;
		}
		/**
		* The column number of the next character to be read by the parser.  *
		* This field is zero-based. (The first column in a line is 0.)
		*
		* This field reports the index at which the next character would be in the
		* line if the line were represented as a JavaScript string.  Note that this
		* *can* be different to a count based on the number of *Unicode characters*
		* due to how JavaScript handles astral plane characters.
		*
		* See [[column]] for a number that corresponds to a count of Unicode
		* characters.
		*/
		get columnIndex() {
			return this.position - this.positionAtNewLine;
		}
		/**
		* Set an event listener on an event. The parser supports one handler per
		* event type. If you try to set an event handler over an existing handler,
		* the old handler is silently overwritten.
		*
		* @param name The event to listen to.
		*
		* @param handler The handler to set.
		*/
		on(name, handler) {
			this[EVENT_NAME_TO_HANDLER_NAME[name]] = handler;
		}
		/**
		* Unset an event handler.
		*
		* @parma name The event to stop listening to.
		*/
		off(name) {
			this[EVENT_NAME_TO_HANDLER_NAME[name]] = void 0;
		}
		/**
		* Make an error object. The error object will have a message that contains
		* the ``fileName`` option passed at the creation of the parser. If position
		* tracking was turned on, it will also have line and column number
		* information.
		*
		* @param message The message describing the error to report.
		*
		* @returns An error object with a properly formatted message.
		*/
		makeError(message) {
			var _a;
			let msg = (_a = this.fileName) !== null && _a !== void 0 ? _a : "";
			if (this.trackPosition) {
				if (msg.length > 0) msg += ":";
				msg += `${this.line}:${this.column}`;
			}
			if (msg.length > 0) msg += ": ";
			return new Error(msg + message);
		}
		/**
		* Report a parsing error. This method is made public so that client code may
		* check for issues that are outside the scope of this project and can report
		* errors.
		*
		* @param message The error to report.
		*
		* @returns this
		*/
		fail(message) {
			const err = this.makeError(message);
			const handler = this.errorHandler;
			if (handler === void 0) throw err;
			else handler(err);
			return this;
		}
		/**
		* Write a XML data to the parser.
		*
		* @param chunk The XML data to write.
		*
		* @returns this
		*/
		write(chunk) {
			if (this.closed) return this.fail("cannot write after close; assign an onready handler.");
			let end = false;
			if (chunk === null) {
				end = true;
				chunk = "";
			} else if (typeof chunk === "object") chunk = chunk.toString();
			if (this.carriedFromPrevious !== void 0) {
				chunk = `${this.carriedFromPrevious}${chunk}`;
				this.carriedFromPrevious = void 0;
			}
			let limit = chunk.length;
			const lastCode = chunk.charCodeAt(limit - 1);
			if (!end && (lastCode === CR || lastCode >= 55296 && lastCode <= 56319)) {
				this.carriedFromPrevious = chunk[limit - 1];
				limit--;
				chunk = chunk.slice(0, limit);
			}
			const { stateTable } = this;
			this.chunk = chunk;
			this.i = 0;
			while (this.i < limit) stateTable[this.state].call(this);
			this.chunkPosition += limit;
			return end ? this.end() : this;
		}
		/**
		* Close the current stream. Perform final well-formedness checks and reset
		* the parser tstate.
		*
		* @returns this
		*/
		close() {
			return this.write(null);
		}
		/**
		* Get a single code point out of the current chunk. This updates the current
		* position if we do position tracking.
		*
		* This is the algorithm to use for XML 1.0.
		*
		* @returns The character read.
		*/
		getCode10() {
			const { chunk, i } = this;
			this.prevI = i;
			this.i = i + 1;
			if (i >= chunk.length) return EOC;
			const code = chunk.charCodeAt(i);
			this.column++;
			if (code < 55296) {
				if (code >= SPACE || code === TAB) return code;
				switch (code) {
					case NL:
						this.line++;
						this.column = 0;
						this.positionAtNewLine = this.position;
						return NL;
					case CR:
						if (chunk.charCodeAt(i + 1) === NL) this.i = i + 2;
						this.line++;
						this.column = 0;
						this.positionAtNewLine = this.position;
						return NL_LIKE;
					default:
						this.fail("disallowed character.");
						return code;
				}
			}
			if (code > 56319) {
				if (!(code >= 57344 && code <= 65533)) this.fail("disallowed character.");
				return code;
			}
			const final = 65536 + (code - 55296) * 1024 + (chunk.charCodeAt(i + 1) - 56320);
			this.i = i + 2;
			if (final > 1114111) this.fail("disallowed character.");
			return final;
		}
		/**
		* Get a single code point out of the current chunk. This updates the current
		* position if we do position tracking.
		*
		* This is the algorithm to use for XML 1.1.
		*
		* @returns {number} The character read.
		*/
		getCode11() {
			const { chunk, i } = this;
			this.prevI = i;
			this.i = i + 1;
			if (i >= chunk.length) return EOC;
			const code = chunk.charCodeAt(i);
			this.column++;
			if (code < 55296) {
				if (code > 31 && code < 127 || code > 159 && code !== LS || code === TAB) return code;
				switch (code) {
					case NL:
						this.line++;
						this.column = 0;
						this.positionAtNewLine = this.position;
						return NL;
					case CR: {
						const next = chunk.charCodeAt(i + 1);
						if (next === NL || next === NEL) this.i = i + 2;
					}
					case NEL:
					case LS:
						this.line++;
						this.column = 0;
						this.positionAtNewLine = this.position;
						return NL_LIKE;
					default:
						this.fail("disallowed character.");
						return code;
				}
			}
			if (code > 56319) {
				if (!(code >= 57344 && code <= 65533)) this.fail("disallowed character.");
				return code;
			}
			const final = 65536 + (code - 55296) * 1024 + (chunk.charCodeAt(i + 1) - 56320);
			this.i = i + 2;
			if (final > 1114111) this.fail("disallowed character.");
			return final;
		}
		/**
		* Like ``getCode`` but with the return value normalized so that ``NL`` is
		* returned for ``NL_LIKE``.
		*/
		getCodeNorm() {
			const c = this.getCode();
			return c === NL_LIKE ? NL : c;
		}
		unget() {
			this.i = this.prevI;
			this.column--;
		}
		/**
		* Capture characters into a buffer until encountering one of a set of
		* characters.
		*
		* @param chars An array of codepoints. Encountering a character in the array
		* ends the capture. (``chars`` may safely contain ``NL``.)
		*
		* @return The character code that made the capture end, or ``EOC`` if we hit
		* the end of the chunk. The return value cannot be NL_LIKE: NL is returned
		* instead.
		*/
		captureTo(chars) {
			let { i: start } = this;
			const { chunk } = this;
			while (true) {
				const c = this.getCode();
				const isNLLike = c === NL_LIKE;
				const final = isNLLike ? NL : c;
				if (final === EOC || chars.includes(final)) {
					this.text += chunk.slice(start, this.prevI);
					return final;
				}
				if (isNLLike) {
					this.text += `${chunk.slice(start, this.prevI)}\n`;
					start = this.i;
				}
			}
		}
		/**
		* Capture characters into a buffer until encountering a character.
		*
		* @param char The codepoint that ends the capture. **NOTE ``char`` MAY NOT
		* CONTAIN ``NL``.** Passing ``NL`` will result in buggy behavior.
		*
		* @return ``true`` if we ran into the character. Otherwise, we ran into the
		* end of the current chunk.
		*/
		captureToChar(char) {
			let { i: start } = this;
			const { chunk } = this;
			while (true) {
				let c = this.getCode();
				switch (c) {
					case NL_LIKE:
						this.text += `${chunk.slice(start, this.prevI)}\n`;
						start = this.i;
						c = NL;
						break;
					case EOC:
						this.text += chunk.slice(start);
						return false;
				}
				if (c === char) {
					this.text += chunk.slice(start, this.prevI);
					return true;
				}
			}
		}
		/**
		* Capture characters that satisfy ``isNameChar`` into the ``name`` field of
		* this parser.
		*
		* @return The character code that made the test fail, or ``EOC`` if we hit
		* the end of the chunk. The return value cannot be NL_LIKE: NL is returned
		* instead.
		*/
		captureNameChars() {
			const { chunk, i: start } = this;
			while (true) {
				const c = this.getCode();
				if (c === EOC) {
					this.name += chunk.slice(start);
					return EOC;
				}
				if (!isNameChar(c)) {
					this.name += chunk.slice(start, this.prevI);
					return c === NL_LIKE ? NL : c;
				}
			}
		}
		/**
		* Skip white spaces.
		*
		* @return The character that ended the skip, or ``EOC`` if we hit
		* the end of the chunk. The return value cannot be NL_LIKE: NL is returned
		* instead.
		*/
		skipSpaces() {
			while (true) {
				const c = this.getCodeNorm();
				if (c === EOC || !isS(c)) return c;
			}
		}
		setXMLVersion(version) {
			this.currentXMLVersion = version;
			if (version === "1.0") {
				this.isChar = isChar10;
				this.getCode = this.getCode10;
			} else {
				this.isChar = isChar11;
				this.getCode = this.getCode11;
			}
		}
		sBegin() {
			if (this.chunk.charCodeAt(0) === 65279) {
				this.i++;
				this.column++;
			}
			this.state = S_BEGIN_WHITESPACE;
		}
		sBeginWhitespace() {
			const iBefore = this.i;
			const c = this.skipSpaces();
			if (this.prevI !== iBefore) this.xmlDeclPossible = false;
			switch (c) {
				case LESS:
					this.state = S_OPEN_WAKA;
					if (this.text.length !== 0) throw new Error("no-empty text at start");
					break;
				case EOC: break;
				default:
					this.unget();
					this.state = S_TEXT;
					this.xmlDeclPossible = false;
			}
		}
		sDoctype() {
			var _a;
			const c = this.captureTo(DOCTYPE_TERMINATOR);
			switch (c) {
				case GREATER:
					(_a = this.doctypeHandler) === null || _a === void 0 || _a.call(this, this.text);
					this.text = "";
					this.state = S_TEXT;
					this.doctype = true;
					break;
				case EOC: break;
				default:
					this.text += String.fromCodePoint(c);
					if (c === OPEN_BRACKET) this.state = S_DTD;
					else if (isQuote(c)) {
						this.state = S_DOCTYPE_QUOTE;
						this.q = c;
					}
			}
		}
		sDoctypeQuote() {
			const q = this.q;
			if (this.captureToChar(q)) {
				this.text += String.fromCodePoint(q);
				this.q = null;
				this.state = S_DOCTYPE;
			}
		}
		sDTD() {
			const c = this.captureTo(DTD_TERMINATOR);
			if (c === EOC) return;
			this.text += String.fromCodePoint(c);
			if (c === CLOSE_BRACKET) this.state = S_DOCTYPE;
			else if (c === LESS) this.state = S_DTD_OPEN_WAKA;
			else if (isQuote(c)) {
				this.state = S_DTD_QUOTED;
				this.q = c;
			}
		}
		sDTDQuoted() {
			const q = this.q;
			if (this.captureToChar(q)) {
				this.text += String.fromCodePoint(q);
				this.state = S_DTD;
				this.q = null;
			}
		}
		sDTDOpenWaka() {
			const c = this.getCodeNorm();
			this.text += String.fromCodePoint(c);
			switch (c) {
				case BANG:
					this.state = S_DTD_OPEN_WAKA_BANG;
					this.openWakaBang = "";
					break;
				case QUESTION:
					this.state = S_DTD_PI;
					break;
				default: this.state = S_DTD;
			}
		}
		sDTDOpenWakaBang() {
			const char = String.fromCodePoint(this.getCodeNorm());
			const owb = this.openWakaBang += char;
			this.text += char;
			if (owb !== "-") {
				this.state = owb === "--" ? S_DTD_COMMENT : S_DTD;
				this.openWakaBang = "";
			}
		}
		sDTDComment() {
			if (this.captureToChar(MINUS)) {
				this.text += "-";
				this.state = S_DTD_COMMENT_ENDING;
			}
		}
		sDTDCommentEnding() {
			const c = this.getCodeNorm();
			this.text += String.fromCodePoint(c);
			this.state = c === MINUS ? S_DTD_COMMENT_ENDED : S_DTD_COMMENT;
		}
		sDTDCommentEnded() {
			const c = this.getCodeNorm();
			this.text += String.fromCodePoint(c);
			if (c === GREATER) this.state = S_DTD;
			else {
				this.fail("malformed comment.");
				this.state = S_DTD_COMMENT;
			}
		}
		sDTDPI() {
			if (this.captureToChar(QUESTION)) {
				this.text += "?";
				this.state = S_DTD_PI_ENDING;
			}
		}
		sDTDPIEnding() {
			const c = this.getCodeNorm();
			this.text += String.fromCodePoint(c);
			if (c === GREATER) this.state = S_DTD;
		}
		sText() {
			if (this.tags.length !== 0) this.handleTextInRoot();
			else this.handleTextOutsideRoot();
		}
		sEntity() {
			let { i: start } = this;
			const { chunk } = this;
			loop: while (true) switch (this.getCode()) {
				case NL_LIKE:
					this.entity += `${chunk.slice(start, this.prevI)}\n`;
					start = this.i;
					break;
				case SEMICOLON: {
					const { entityReturnState } = this;
					const entity = this.entity + chunk.slice(start, this.prevI);
					this.state = entityReturnState;
					let parsed;
					if (entity === "") {
						this.fail("empty entity name.");
						parsed = "&;";
					} else {
						parsed = this.parseEntity(entity);
						this.entity = "";
					}
					if (entityReturnState !== S_TEXT || this.textHandler !== void 0) this.text += parsed;
					break loop;
				}
				case EOC:
					this.entity += chunk.slice(start);
					break loop;
			}
		}
		sOpenWaka() {
			const c = this.getCode();
			if (isNameStartChar(c)) {
				this.state = S_OPEN_TAG;
				this.unget();
				this.xmlDeclPossible = false;
			} else switch (c) {
				case FORWARD_SLASH:
					this.state = S_CLOSE_TAG;
					this.xmlDeclPossible = false;
					break;
				case BANG:
					this.state = S_OPEN_WAKA_BANG;
					this.openWakaBang = "";
					this.xmlDeclPossible = false;
					break;
				case QUESTION:
					this.state = S_PI_FIRST_CHAR;
					break;
				default:
					this.fail("disallowed character in tag name");
					this.state = S_TEXT;
					this.xmlDeclPossible = false;
			}
		}
		sOpenWakaBang() {
			this.openWakaBang += String.fromCodePoint(this.getCodeNorm());
			switch (this.openWakaBang) {
				case "[CDATA[":
					if (!this.sawRoot && !this.reportedTextBeforeRoot) {
						this.fail("text data outside of root node.");
						this.reportedTextBeforeRoot = true;
					}
					if (this.closedRoot && !this.reportedTextAfterRoot) {
						this.fail("text data outside of root node.");
						this.reportedTextAfterRoot = true;
					}
					this.state = S_CDATA;
					this.openWakaBang = "";
					break;
				case "--":
					this.state = S_COMMENT;
					this.openWakaBang = "";
					break;
				case "DOCTYPE":
					this.state = S_DOCTYPE;
					if (this.doctype || this.sawRoot) this.fail("inappropriately located doctype declaration.");
					this.openWakaBang = "";
					break;
				default: if (this.openWakaBang.length >= 7) this.fail("incorrect syntax.");
			}
		}
		sComment() {
			if (this.captureToChar(MINUS)) this.state = S_COMMENT_ENDING;
		}
		sCommentEnding() {
			var _a;
			const c = this.getCodeNorm();
			if (c === MINUS) {
				this.state = S_COMMENT_ENDED;
				(_a = this.commentHandler) === null || _a === void 0 || _a.call(this, this.text);
				this.text = "";
			} else {
				this.text += `-${String.fromCodePoint(c)}`;
				this.state = S_COMMENT;
			}
		}
		sCommentEnded() {
			const c = this.getCodeNorm();
			if (c !== GREATER) {
				this.fail("malformed comment.");
				this.text += `--${String.fromCodePoint(c)}`;
				this.state = S_COMMENT;
			} else this.state = S_TEXT;
		}
		sCData() {
			if (this.captureToChar(CLOSE_BRACKET)) this.state = S_CDATA_ENDING;
		}
		sCDataEnding() {
			const c = this.getCodeNorm();
			if (c === CLOSE_BRACKET) this.state = S_CDATA_ENDING_2;
			else {
				this.text += `]${String.fromCodePoint(c)}`;
				this.state = S_CDATA;
			}
		}
		sCDataEnding2() {
			var _a;
			const c = this.getCodeNorm();
			switch (c) {
				case GREATER:
					(_a = this.cdataHandler) === null || _a === void 0 || _a.call(this, this.text);
					this.text = "";
					this.state = S_TEXT;
					break;
				case CLOSE_BRACKET:
					this.text += "]";
					break;
				default:
					this.text += `]]${String.fromCodePoint(c)}`;
					this.state = S_CDATA;
			}
		}
		sPIFirstChar() {
			const c = this.getCodeNorm();
			if (this.nameStartCheck(c)) {
				this.piTarget += String.fromCodePoint(c);
				this.state = S_PI_REST;
			} else if (c === QUESTION || isS(c)) {
				this.fail("processing instruction without a target.");
				this.state = c === QUESTION ? S_PI_ENDING : S_PI_BODY;
			} else {
				this.fail("disallowed character in processing instruction name.");
				this.piTarget += String.fromCodePoint(c);
				this.state = S_PI_REST;
			}
		}
		sPIRest() {
			const { chunk, i: start } = this;
			while (true) {
				const c = this.getCodeNorm();
				if (c === EOC) {
					this.piTarget += chunk.slice(start);
					return;
				}
				if (!this.nameCheck(c)) {
					this.piTarget += chunk.slice(start, this.prevI);
					const isQuestion = c === QUESTION;
					if (isQuestion || isS(c)) if (this.piTarget === "xml") {
						if (!this.xmlDeclPossible) this.fail("an XML declaration must be at the start of the document.");
						this.state = isQuestion ? S_XML_DECL_ENDING : S_XML_DECL_NAME_START;
					} else this.state = isQuestion ? S_PI_ENDING : S_PI_BODY;
					else {
						this.fail("disallowed character in processing instruction name.");
						this.piTarget += String.fromCodePoint(c);
					}
					break;
				}
			}
		}
		sPIBody() {
			if (this.text.length === 0) {
				const c = this.getCodeNorm();
				if (c === QUESTION) this.state = S_PI_ENDING;
				else if (!isS(c)) this.text = String.fromCodePoint(c);
			} else if (this.captureToChar(QUESTION)) this.state = S_PI_ENDING;
		}
		sPIEnding() {
			var _a;
			const c = this.getCodeNorm();
			if (c === GREATER) {
				const { piTarget } = this;
				if (piTarget.toLowerCase() === "xml") this.fail("the XML declaration must appear at the start of the document.");
				(_a = this.piHandler) === null || _a === void 0 || _a.call(this, {
					target: piTarget,
					body: this.text
				});
				this.piTarget = this.text = "";
				this.state = S_TEXT;
			} else if (c === QUESTION) this.text += "?";
			else {
				this.text += `?${String.fromCodePoint(c)}`;
				this.state = S_PI_BODY;
			}
			this.xmlDeclPossible = false;
		}
		sXMLDeclNameStart() {
			const c = this.skipSpaces();
			if (c === QUESTION) {
				this.state = S_XML_DECL_ENDING;
				return;
			}
			if (c !== EOC) {
				this.state = S_XML_DECL_NAME;
				this.name = String.fromCodePoint(c);
			}
		}
		sXMLDeclName() {
			const c = this.captureTo(XML_DECL_NAME_TERMINATOR);
			if (c === QUESTION) {
				this.state = S_XML_DECL_ENDING;
				this.name += this.text;
				this.text = "";
				this.fail("XML declaration is incomplete.");
				return;
			}
			if (!(isS(c) || c === EQUAL)) return;
			this.name += this.text;
			this.text = "";
			if (!this.xmlDeclExpects.includes(this.name)) switch (this.name.length) {
				case 0:
					this.fail("did not expect any more name/value pairs.");
					break;
				case 1:
					this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);
					break;
				default: this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`);
			}
			this.state = c === EQUAL ? S_XML_DECL_VALUE_START : S_XML_DECL_EQ;
		}
		sXMLDeclEq() {
			const c = this.getCodeNorm();
			if (c === QUESTION) {
				this.state = S_XML_DECL_ENDING;
				this.fail("XML declaration is incomplete.");
				return;
			}
			if (isS(c)) return;
			if (c !== EQUAL) this.fail("value required.");
			this.state = S_XML_DECL_VALUE_START;
		}
		sXMLDeclValueStart() {
			const c = this.getCodeNorm();
			if (c === QUESTION) {
				this.state = S_XML_DECL_ENDING;
				this.fail("XML declaration is incomplete.");
				return;
			}
			if (isS(c)) return;
			if (!isQuote(c)) {
				this.fail("value must be quoted.");
				this.q = SPACE;
			} else this.q = c;
			this.state = S_XML_DECL_VALUE;
		}
		sXMLDeclValue() {
			const c = this.captureTo([this.q, QUESTION]);
			if (c === QUESTION) {
				this.state = S_XML_DECL_ENDING;
				this.text = "";
				this.fail("XML declaration is incomplete.");
				return;
			}
			if (c === EOC) return;
			const value = this.text;
			this.text = "";
			switch (this.name) {
				case "version": {
					this.xmlDeclExpects = ["encoding", "standalone"];
					const version = value;
					this.xmlDecl.version = version;
					if (!/^1\.[0-9]+$/.test(version)) this.fail("version number must match /^1\\.[0-9]+$/.");
					else if (!this.opt.forceXMLVersion) this.setXMLVersion(version);
					break;
				}
				case "encoding":
					if (!/^[A-Za-z][A-Za-z0-9._-]*$/.test(value)) this.fail("encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/.");
					this.xmlDeclExpects = ["standalone"];
					this.xmlDecl.encoding = value;
					break;
				case "standalone":
					if (value !== "yes" && value !== "no") this.fail("standalone value must match \"yes\" or \"no\".");
					this.xmlDeclExpects = [];
					this.xmlDecl.standalone = value;
			}
			this.name = "";
			this.state = S_XML_DECL_SEPARATOR;
		}
		sXMLDeclSeparator() {
			const c = this.getCodeNorm();
			if (c === QUESTION) {
				this.state = S_XML_DECL_ENDING;
				return;
			}
			if (!isS(c)) {
				this.fail("whitespace required.");
				this.unget();
			}
			this.state = S_XML_DECL_NAME_START;
		}
		sXMLDeclEnding() {
			var _a;
			if (this.getCodeNorm() === GREATER) {
				if (this.piTarget !== "xml") this.fail("processing instructions are not allowed before root.");
				else if (this.name !== "version" && this.xmlDeclExpects.includes("version")) this.fail("XML declaration must contain a version.");
				(_a = this.xmldeclHandler) === null || _a === void 0 || _a.call(this, this.xmlDecl);
				this.name = "";
				this.piTarget = this.text = "";
				this.state = S_TEXT;
			} else this.fail("The character ? is disallowed anywhere in XML declarations.");
			this.xmlDeclPossible = false;
		}
		sOpenTag() {
			var _a;
			const c = this.captureNameChars();
			if (c === EOC) return;
			const tag = this.tag = {
				name: this.name,
				attributes: Object.create(null)
			};
			this.name = "";
			if (this.xmlnsOpt) this.topNS = tag.ns = Object.create(null);
			(_a = this.openTagStartHandler) === null || _a === void 0 || _a.call(this, tag);
			this.sawRoot = true;
			if (!this.fragmentOpt && this.closedRoot) this.fail("documents may contain only one root.");
			switch (c) {
				case GREATER:
					this.openTag();
					break;
				case FORWARD_SLASH:
					this.state = S_OPEN_TAG_SLASH;
					break;
				default:
					if (!isS(c)) this.fail("disallowed character in tag name.");
					this.state = S_ATTRIB;
			}
		}
		sOpenTagSlash() {
			if (this.getCode() === GREATER) this.openSelfClosingTag();
			else {
				this.fail("forward-slash in opening tag not followed by >.");
				this.state = S_ATTRIB;
			}
		}
		sAttrib() {
			const c = this.skipSpaces();
			if (c === EOC) return;
			if (isNameStartChar(c)) {
				this.unget();
				this.state = S_ATTRIB_NAME;
			} else if (c === GREATER) this.openTag();
			else if (c === FORWARD_SLASH) this.state = S_OPEN_TAG_SLASH;
			else this.fail("disallowed character in attribute name.");
		}
		sAttribName() {
			const c = this.captureNameChars();
			if (c === EQUAL) this.state = S_ATTRIB_VALUE;
			else if (isS(c)) this.state = S_ATTRIB_NAME_SAW_WHITE;
			else if (c === GREATER) {
				this.fail("attribute without value.");
				this.pushAttrib(this.name, this.name);
				this.name = this.text = "";
				this.openTag();
			} else if (c !== EOC) this.fail("disallowed character in attribute name.");
		}
		sAttribNameSawWhite() {
			const c = this.skipSpaces();
			switch (c) {
				case EOC: return;
				case EQUAL:
					this.state = S_ATTRIB_VALUE;
					break;
				default:
					this.fail("attribute without value.");
					this.text = "";
					this.name = "";
					if (c === GREATER) this.openTag();
					else if (isNameStartChar(c)) {
						this.unget();
						this.state = S_ATTRIB_NAME;
					} else {
						this.fail("disallowed character in attribute name.");
						this.state = S_ATTRIB;
					}
			}
		}
		sAttribValue() {
			const c = this.getCodeNorm();
			if (isQuote(c)) {
				this.q = c;
				this.state = S_ATTRIB_VALUE_QUOTED;
			} else if (!isS(c)) {
				this.fail("unquoted attribute value.");
				this.state = S_ATTRIB_VALUE_UNQUOTED;
				this.unget();
			}
		}
		sAttribValueQuoted() {
			const { q, chunk } = this;
			let { i: start } = this;
			while (true) switch (this.getCode()) {
				case q:
					this.pushAttrib(this.name, this.text + chunk.slice(start, this.prevI));
					this.name = this.text = "";
					this.q = null;
					this.state = S_ATTRIB_VALUE_CLOSED;
					return;
				case AMP:
					this.text += chunk.slice(start, this.prevI);
					this.state = S_ENTITY;
					this.entityReturnState = S_ATTRIB_VALUE_QUOTED;
					return;
				case NL:
				case NL_LIKE:
				case TAB:
					this.text += `${chunk.slice(start, this.prevI)} `;
					start = this.i;
					break;
				case LESS:
					this.text += chunk.slice(start, this.prevI);
					this.fail("disallowed character.");
					return;
				case EOC:
					this.text += chunk.slice(start);
					return;
			}
		}
		sAttribValueClosed() {
			const c = this.getCodeNorm();
			if (isS(c)) this.state = S_ATTRIB;
			else if (c === GREATER) this.openTag();
			else if (c === FORWARD_SLASH) this.state = S_OPEN_TAG_SLASH;
			else if (isNameStartChar(c)) {
				this.fail("no whitespace between attributes.");
				this.unget();
				this.state = S_ATTRIB_NAME;
			} else this.fail("disallowed character in attribute name.");
		}
		sAttribValueUnquoted() {
			const c = this.captureTo(ATTRIB_VALUE_UNQUOTED_TERMINATOR);
			switch (c) {
				case AMP:
					this.state = S_ENTITY;
					this.entityReturnState = S_ATTRIB_VALUE_UNQUOTED;
					break;
				case LESS:
					this.fail("disallowed character.");
					break;
				case EOC: break;
				default:
					if (this.text.includes("]]>")) this.fail("the string \"]]>\" is disallowed in char data.");
					this.pushAttrib(this.name, this.text);
					this.name = this.text = "";
					if (c === GREATER) this.openTag();
					else this.state = S_ATTRIB;
			}
		}
		sCloseTag() {
			const c = this.captureNameChars();
			if (c === GREATER) this.closeTag();
			else if (isS(c)) this.state = S_CLOSE_TAG_SAW_WHITE;
			else if (c !== EOC) this.fail("disallowed character in closing tag.");
		}
		sCloseTagSawWhite() {
			switch (this.skipSpaces()) {
				case GREATER:
					this.closeTag();
					break;
				case EOC: break;
				default: this.fail("disallowed character in closing tag.");
			}
		}
		handleTextInRoot() {
			let { i: start, forbiddenState } = this;
			const { chunk, textHandler: handler } = this;
			scanLoop: while (true) switch (this.getCode()) {
				case LESS:
					this.state = S_OPEN_WAKA;
					if (handler !== void 0) {
						const { text } = this;
						const slice = chunk.slice(start, this.prevI);
						if (text.length !== 0) {
							handler(text + slice);
							this.text = "";
						} else if (slice.length !== 0) handler(slice);
					}
					forbiddenState = FORBIDDEN_START;
					break scanLoop;
				case AMP:
					this.state = S_ENTITY;
					this.entityReturnState = S_TEXT;
					if (handler !== void 0) this.text += chunk.slice(start, this.prevI);
					forbiddenState = FORBIDDEN_START;
					break scanLoop;
				case CLOSE_BRACKET:
					switch (forbiddenState) {
						case FORBIDDEN_START:
							forbiddenState = FORBIDDEN_BRACKET;
							break;
						case FORBIDDEN_BRACKET:
							forbiddenState = FORBIDDEN_BRACKET_BRACKET;
							break;
						case FORBIDDEN_BRACKET_BRACKET: break;
						default: throw new Error("impossible state");
					}
					break;
				case GREATER:
					if (forbiddenState === FORBIDDEN_BRACKET_BRACKET) this.fail("the string \"]]>\" is disallowed in char data.");
					forbiddenState = FORBIDDEN_START;
					break;
				case NL_LIKE:
					if (handler !== void 0) this.text += `${chunk.slice(start, this.prevI)}\n`;
					start = this.i;
					forbiddenState = FORBIDDEN_START;
					break;
				case EOC:
					if (handler !== void 0) this.text += chunk.slice(start);
					break scanLoop;
				default: forbiddenState = FORBIDDEN_START;
			}
			this.forbiddenState = forbiddenState;
		}
		handleTextOutsideRoot() {
			let { i: start } = this;
			const { chunk, textHandler: handler } = this;
			let nonSpace = false;
			outRootLoop: while (true) {
				const code = this.getCode();
				switch (code) {
					case LESS:
						this.state = S_OPEN_WAKA;
						if (handler !== void 0) {
							const { text } = this;
							const slice = chunk.slice(start, this.prevI);
							if (text.length !== 0) {
								handler(text + slice);
								this.text = "";
							} else if (slice.length !== 0) handler(slice);
						}
						break outRootLoop;
					case AMP:
						this.state = S_ENTITY;
						this.entityReturnState = S_TEXT;
						if (handler !== void 0) this.text += chunk.slice(start, this.prevI);
						nonSpace = true;
						break outRootLoop;
					case NL_LIKE:
						if (handler !== void 0) this.text += `${chunk.slice(start, this.prevI)}\n`;
						start = this.i;
						break;
					case EOC:
						if (handler !== void 0) this.text += chunk.slice(start);
						break outRootLoop;
					default: if (!isS(code)) nonSpace = true;
				}
			}
			if (!nonSpace) return;
			if (!this.sawRoot && !this.reportedTextBeforeRoot) {
				this.fail("text data outside of root node.");
				this.reportedTextBeforeRoot = true;
			}
			if (this.closedRoot && !this.reportedTextAfterRoot) {
				this.fail("text data outside of root node.");
				this.reportedTextAfterRoot = true;
			}
		}
		pushAttribNS(name, value) {
			var _a;
			const { prefix, local } = this.qname(name);
			const attr = {
				name,
				prefix,
				local,
				value
			};
			this.attribList.push(attr);
			(_a = this.attributeHandler) === null || _a === void 0 || _a.call(this, attr);
			if (prefix === "xmlns") {
				const trimmed = value.trim();
				if (this.currentXMLVersion === "1.0" && trimmed === "") this.fail("invalid attempt to undefine prefix in XML 1.0");
				this.topNS[local] = trimmed;
				nsPairCheck(this, local, trimmed);
			} else if (name === "xmlns") {
				const trimmed = value.trim();
				this.topNS[""] = trimmed;
				nsPairCheck(this, "", trimmed);
			}
		}
		pushAttribPlain(name, value) {
			var _a;
			const attr = {
				name,
				value
			};
			this.attribList.push(attr);
			(_a = this.attributeHandler) === null || _a === void 0 || _a.call(this, attr);
		}
		/**
		* End parsing. This performs final well-formedness checks and resets the
		* parser to a clean state.
		*
		* @returns this
		*/
		end() {
			var _a, _b;
			if (!this.sawRoot) this.fail("document must contain a root element.");
			const { tags } = this;
			while (tags.length > 0) {
				const tag = tags.pop();
				this.fail(`unclosed tag: ${tag.name}`);
			}
			if (this.state !== S_BEGIN && this.state !== S_TEXT) this.fail("unexpected end.");
			const { text } = this;
			if (text.length !== 0) {
				(_a = this.textHandler) === null || _a === void 0 || _a.call(this, text);
				this.text = "";
			}
			this._closed = true;
			(_b = this.endHandler) === null || _b === void 0 || _b.call(this);
			this._init();
			return this;
		}
		/**
		* Resolve a namespace prefix.
		*
		* @param prefix The prefix to resolve.
		*
		* @returns The namespace URI or ``undefined`` if the prefix is not defined.
		*/
		resolve(prefix) {
			var _a, _b;
			let uri = this.topNS[prefix];
			if (uri !== void 0) return uri;
			const { tags } = this;
			for (let index = tags.length - 1; index >= 0; index--) {
				uri = tags[index].ns[prefix];
				if (uri !== void 0) return uri;
			}
			uri = this.ns[prefix];
			if (uri !== void 0) return uri;
			return (_b = (_a = this.opt).resolvePrefix) === null || _b === void 0 ? void 0 : _b.call(_a, prefix);
		}
		/**
		* Parse a qname into its prefix and local name parts.
		*
		* @param name The name to parse
		*
		* @returns
		*/
		qname(name) {
			const colon = name.indexOf(":");
			if (colon === -1) return {
				prefix: "",
				local: name
			};
			const local = name.slice(colon + 1);
			const prefix = name.slice(0, colon);
			if (prefix === "" || local === "" || local.includes(":")) this.fail(`malformed name: ${name}.`);
			return {
				prefix,
				local
			};
		}
		processAttribsNS() {
			var _a;
			const { attribList } = this;
			const tag = this.tag;
			{
				const { prefix, local } = this.qname(tag.name);
				tag.prefix = prefix;
				tag.local = local;
				const uri = tag.uri = (_a = this.resolve(prefix)) !== null && _a !== void 0 ? _a : "";
				if (prefix !== "") {
					if (prefix === "xmlns") this.fail("tags may not have \"xmlns\" as prefix.");
					if (uri === "") {
						this.fail(`unbound namespace prefix: ${JSON.stringify(prefix)}.`);
						tag.uri = prefix;
					}
				}
			}
			if (attribList.length === 0) return;
			const { attributes } = tag;
			const seen = /* @__PURE__ */ new Set();
			for (const attr of attribList) {
				const { name, prefix, local } = attr;
				let uri;
				let eqname;
				if (prefix === "") {
					uri = name === "xmlns" ? XMLNS_NAMESPACE : "";
					eqname = name;
				} else {
					uri = this.resolve(prefix);
					if (uri === void 0) {
						this.fail(`unbound namespace prefix: ${JSON.stringify(prefix)}.`);
						uri = prefix;
					}
					eqname = `{${uri}}${local}`;
				}
				if (seen.has(eqname)) this.fail(`duplicate attribute: ${eqname}.`);
				seen.add(eqname);
				attr.uri = uri;
				attributes[name] = attr;
			}
			this.attribList = [];
		}
		processAttribsPlain() {
			const { attribList } = this;
			const attributes = this.tag.attributes;
			for (const { name, value } of attribList) {
				if (attributes[name] !== void 0) this.fail(`duplicate attribute: ${name}.`);
				attributes[name] = value;
			}
			this.attribList = [];
		}
		/**
		* Handle a complete open tag. This parser code calls this once it has seen
		* the whole tag. This method checks for well-formeness and then emits
		* ``onopentag``.
		*/
		openTag() {
			var _a;
			this.processAttribs();
			const { tags } = this;
			const tag = this.tag;
			tag.isSelfClosing = false;
			(_a = this.openTagHandler) === null || _a === void 0 || _a.call(this, tag);
			tags.push(tag);
			this.state = S_TEXT;
			this.name = "";
		}
		/**
		* Handle a complete self-closing tag. This parser code calls this once it has
		* seen the whole tag. This method checks for well-formeness and then emits
		* ``onopentag`` and ``onclosetag``.
		*/
		openSelfClosingTag() {
			var _a, _b, _c;
			this.processAttribs();
			const { tags } = this;
			const tag = this.tag;
			tag.isSelfClosing = true;
			(_a = this.openTagHandler) === null || _a === void 0 || _a.call(this, tag);
			(_b = this.closeTagHandler) === null || _b === void 0 || _b.call(this, tag);
			if ((this.tag = (_c = tags[tags.length - 1]) !== null && _c !== void 0 ? _c : null) === null) this.closedRoot = true;
			this.state = S_TEXT;
			this.name = "";
		}
		/**
		* Handle a complete close tag. This parser code calls this once it has seen
		* the whole tag. This method checks for well-formeness and then emits
		* ``onclosetag``.
		*/
		closeTag() {
			const { tags, name } = this;
			this.state = S_TEXT;
			this.name = "";
			if (name === "") {
				this.fail("weird empty close tag.");
				this.text += "</>";
				return;
			}
			const handler = this.closeTagHandler;
			let l = tags.length;
			while (l-- > 0) {
				const tag = this.tag = tags.pop();
				this.topNS = tag.ns;
				handler === null || handler === void 0 || handler(tag);
				if (tag.name === name) break;
				this.fail("unexpected close tag.");
			}
			if (l === 0) this.closedRoot = true;
			else if (l < 0) {
				this.fail(`unmatched closing tag: ${name}.`);
				this.text += `</${name}>`;
			}
		}
		/**
		* Resolves an entity. Makes any necessary well-formedness checks.
		*
		* @param entity The entity to resolve.
		*
		* @returns The parsed entity.
		*/
		parseEntity(entity) {
			if (entity[0] !== "#") {
				const defined = this.ENTITIES[entity];
				if (defined !== void 0) return defined;
				this.fail(this.isName(entity) ? "undefined entity." : "disallowed character in entity name.");
				return `&${entity};`;
			}
			let num = NaN;
			if (entity[1] === "x" && /^#x[0-9a-f]+$/i.test(entity)) num = parseInt(entity.slice(2), 16);
			else if (/^#[0-9]+$/.test(entity)) num = parseInt(entity.slice(1), 10);
			if (!this.isChar(num)) {
				this.fail("malformed character entity.");
				return `&${entity};`;
			}
			return String.fromCodePoint(num);
		}
	};
	exports.SaxesParser = SaxesParser;
}));
//#endregion
//#region node_modules/exceljs/lib/utils/parse-sax.js
var require_parse_sax = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { SaxesParser } = require_saxes();
	var { PassThrough } = require_readable();
	var { bufferToString } = require_browser_buffer_decode();
	module.exports = async function* (iterable) {
		if (iterable.pipe && !iterable[Symbol.asyncIterator]) iterable = iterable.pipe(new PassThrough());
		const saxesParser = new SaxesParser();
		let error;
		saxesParser.on("error", (err) => {
			error = err;
		});
		let events = [];
		saxesParser.on("opentag", (value) => events.push({
			eventType: "opentag",
			value
		}));
		saxesParser.on("text", (value) => events.push({
			eventType: "text",
			value
		}));
		saxesParser.on("closetag", (value) => events.push({
			eventType: "closetag",
			value
		}));
		for await (const chunk of iterable) {
			saxesParser.write(bufferToString(chunk));
			if (error) throw error;
			yield events;
			events = [];
		}
	};
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/base-xform.js
var require_base_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var parseSax = require_parse_sax();
	var XmlStream = require_xml_stream();
	module.exports = class BaseXform {
		prepare() {}
		render() {}
		parseOpen(node) {}
		parseText(text) {}
		parseClose(name) {}
		reconcile(model, options) {}
		reset() {
			this.model = null;
			if (this.map) Object.values(this.map).forEach((xform) => {
				if (xform instanceof BaseXform) xform.reset();
				else if (xform.xform) xform.xform.reset();
			});
		}
		mergeModel(obj) {
			this.model = Object.assign(this.model || {}, obj);
		}
		async parse(saxParser) {
			for await (const events of saxParser) for (const { eventType, value } of events) if (eventType === "opentag") this.parseOpen(value);
			else if (eventType === "text") this.parseText(value);
			else if (eventType === "closetag") {
				if (!this.parseClose(value.name)) return this.model;
			}
			return this.model;
		}
		async parseStream(stream) {
			return this.parse(parseSax(stream));
		}
		get xml() {
			return this.toXml(this.model);
		}
		toXml(model) {
			const xmlStream = new XmlStream();
			this.render(xmlStream, model);
			return xmlStream.xml;
		}
		static toAttribute(value, dflt, always = false) {
			if (value === void 0) {
				if (always) return dflt;
			} else if (always || value !== dflt) return value.toString();
		}
		static toStringAttribute(value, dflt, always = false) {
			return BaseXform.toAttribute(value, dflt, always);
		}
		static toStringValue(attr, dflt) {
			return attr === void 0 ? dflt : attr;
		}
		static toBoolAttribute(value, dflt, always = false) {
			if (value === void 0) {
				if (always) return dflt;
			} else if (always || value !== dflt) return value ? "1" : "0";
		}
		static toBoolValue(attr, dflt) {
			return attr === void 0 ? dflt : attr === "1";
		}
		static toIntAttribute(value, dflt, always = false) {
			return BaseXform.toAttribute(value, dflt, always);
		}
		static toIntValue(attr, dflt) {
			return attr === void 0 ? dflt : parseInt(attr, 10);
		}
		static toFloatAttribute(value, dflt, always = false) {
			return BaseXform.toAttribute(value, dflt, always);
		}
		static toFloatValue(attr, dflt) {
			return attr === void 0 ? dflt : parseFloat(attr);
		}
	};
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/static-xform.js
var require_static_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var XmlStream = require_xml_stream();
	function build(xmlStream, model) {
		xmlStream.openNode(model.tag, model.$);
		if (model.c) model.c.forEach((child) => {
			build(xmlStream, child);
		});
		if (model.t) xmlStream.writeText(model.t);
		xmlStream.closeNode();
	}
	var StaticXform = class extends BaseXform {
		constructor(model) {
			super();
			this._model = model;
		}
		render(xmlStream) {
			if (!this._xml) {
				const stream = new XmlStream();
				build(stream, this._model);
				this._xml = stream.xml;
			}
			xmlStream.writeXml(this._xml);
		}
		parseOpen() {
			return true;
		}
		parseText() {}
		parseClose(name) {
			switch (name) {
				case this._model.tag: return false;
				default: return true;
			}
		}
	};
	module.exports = StaticXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/list-xform.js
var require_list_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var ListXform = class extends BaseXform {
		constructor(options) {
			super();
			this.tag = options.tag;
			this.always = !!options.always;
			this.count = options.count;
			this.empty = options.empty;
			this.$count = options.$count || "count";
			this.$ = options.$;
			this.childXform = options.childXform;
			this.maxItems = options.maxItems;
		}
		prepare(model, options) {
			const { childXform } = this;
			if (model) model.forEach((childModel, index) => {
				options.index = index;
				childXform.prepare(childModel, options);
			});
		}
		render(xmlStream, model) {
			if (this.always || model && model.length) {
				xmlStream.openNode(this.tag, this.$);
				if (this.count) xmlStream.addAttribute(this.$count, model && model.length || 0);
				const { childXform } = this;
				(model || []).forEach((childModel, index) => {
					childXform.render(xmlStream, childModel, index);
				});
				xmlStream.closeNode();
			} else if (this.empty) xmlStream.leafNode(this.tag);
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case this.tag:
					this.model = [];
					return true;
				default:
					if (this.childXform.parseOpen(node)) {
						this.parser = this.childXform;
						return true;
					}
					return false;
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					this.model.push(this.parser.model);
					this.parser = void 0;
					if (this.maxItems && this.model.length > this.maxItems) throw new Error(`Max ${this.childXform.tag} count (${this.maxItems}) exceeded`);
				}
				return true;
			}
			return false;
		}
		reconcile(model, options) {
			if (model) {
				const { childXform } = this;
				model.forEach((childModel) => {
					childXform.reconcile(childModel, options);
				});
			}
		}
	};
	module.exports = ListXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/style/color-xform.js
var require_color_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var ColorXform = class extends BaseXform {
		constructor(name) {
			super();
			this.name = name || "color";
		}
		get tag() {
			return this.name;
		}
		render(xmlStream, model) {
			if (model) {
				xmlStream.openNode(this.name);
				if (model.argb) xmlStream.addAttribute("rgb", model.argb);
				else if (model.theme !== void 0) {
					xmlStream.addAttribute("theme", model.theme);
					if (model.tint !== void 0) xmlStream.addAttribute("tint", model.tint);
				} else if (model.indexed !== void 0) xmlStream.addAttribute("indexed", model.indexed);
				else xmlStream.addAttribute("auto", "1");
				xmlStream.closeNode();
				return true;
			}
			return false;
		}
		parseOpen(node) {
			if (node.name === this.name) {
				if (node.attributes.rgb) this.model = { argb: node.attributes.rgb };
				else if (node.attributes.theme) {
					this.model = { theme: parseInt(node.attributes.theme, 10) };
					if (node.attributes.tint) this.model.tint = parseFloat(node.attributes.tint);
				} else if (node.attributes.indexed) this.model = { indexed: parseInt(node.attributes.indexed, 10) };
				else this.model = void 0;
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = ColorXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/simple/boolean-xform.js
var require_boolean_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var BooleanXform = class extends BaseXform {
		constructor(options) {
			super();
			this.tag = options.tag;
			this.attr = options.attr;
		}
		render(xmlStream, model) {
			if (model) {
				xmlStream.openNode(this.tag);
				xmlStream.closeNode();
			}
		}
		parseOpen(node) {
			if (node.name === this.tag) this.model = true;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = BooleanXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/simple/integer-xform.js
var require_integer_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var IntegerXform = class extends BaseXform {
		constructor(options) {
			super();
			this.tag = options.tag;
			this.attr = options.attr;
			this.attrs = options.attrs;
			this.zero = options.zero;
		}
		render(xmlStream, model) {
			if (model || this.zero) {
				xmlStream.openNode(this.tag);
				if (this.attrs) xmlStream.addAttributes(this.attrs);
				if (this.attr) xmlStream.addAttribute(this.attr, model);
				else xmlStream.writeText(model);
				xmlStream.closeNode();
			}
		}
		parseOpen(node) {
			if (node.name === this.tag) {
				if (this.attr) this.model = parseInt(node.attributes[this.attr], 10);
				else this.text = [];
				return true;
			}
			return false;
		}
		parseText(text) {
			if (!this.attr) this.text.push(text);
		}
		parseClose() {
			if (!this.attr) this.model = parseInt(this.text.join("") || 0, 10);
			return false;
		}
	};
	module.exports = IntegerXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/simple/string-xform.js
var require_string_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var StringXform = class extends BaseXform {
		constructor(options) {
			super();
			this.tag = options.tag;
			this.attr = options.attr;
			this.attrs = options.attrs;
		}
		render(xmlStream, model) {
			if (model !== void 0) {
				xmlStream.openNode(this.tag);
				if (this.attrs) xmlStream.addAttributes(this.attrs);
				if (this.attr) xmlStream.addAttribute(this.attr, model);
				else xmlStream.writeText(model);
				xmlStream.closeNode();
			}
		}
		parseOpen(node) {
			if (node.name === this.tag) if (this.attr) this.model = node.attributes[this.attr];
			else this.text = [];
		}
		parseText(text) {
			if (!this.attr) this.text.push(text);
		}
		parseClose() {
			if (!this.attr) this.model = this.text.join("");
			return false;
		}
	};
	module.exports = StringXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/style/underline-xform.js
var require_underline_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var UnderlineXform = class UnderlineXform extends BaseXform {
		constructor(model) {
			super();
			this.model = model;
		}
		get tag() {
			return "u";
		}
		render(xmlStream, model) {
			model = model || this.model;
			if (model === true) xmlStream.leafNode("u");
			else {
				const attr = UnderlineXform.Attributes[model];
				if (attr) xmlStream.leafNode("u", attr);
			}
		}
		parseOpen(node) {
			if (node.name === "u") this.model = node.attributes.val || true;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	UnderlineXform.Attributes = {
		single: {},
		double: { val: "double" },
		singleAccounting: { val: "singleAccounting" },
		doubleAccounting: { val: "doubleAccounting" }
	};
	module.exports = UnderlineXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/style/font-xform.js
var require_font_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var ColorXform = require_color_xform();
	var BooleanXform = require_boolean_xform();
	var IntegerXform = require_integer_xform();
	var StringXform = require_string_xform();
	var UnderlineXform = require_underline_xform();
	var _ = require_under_dash();
	var BaseXform = require_base_xform();
	var FontXform = class FontXform extends BaseXform {
		constructor(options) {
			super();
			this.options = options || FontXform.OPTIONS;
			this.map = {
				b: {
					prop: "bold",
					xform: new BooleanXform({
						tag: "b",
						attr: "val"
					})
				},
				i: {
					prop: "italic",
					xform: new BooleanXform({
						tag: "i",
						attr: "val"
					})
				},
				u: {
					prop: "underline",
					xform: new UnderlineXform()
				},
				charset: {
					prop: "charset",
					xform: new IntegerXform({
						tag: "charset",
						attr: "val"
					})
				},
				color: {
					prop: "color",
					xform: new ColorXform()
				},
				condense: {
					prop: "condense",
					xform: new BooleanXform({
						tag: "condense",
						attr: "val"
					})
				},
				extend: {
					prop: "extend",
					xform: new BooleanXform({
						tag: "extend",
						attr: "val"
					})
				},
				family: {
					prop: "family",
					xform: new IntegerXform({
						tag: "family",
						attr: "val"
					})
				},
				outline: {
					prop: "outline",
					xform: new BooleanXform({
						tag: "outline",
						attr: "val"
					})
				},
				vertAlign: {
					prop: "vertAlign",
					xform: new StringXform({
						tag: "vertAlign",
						attr: "val"
					})
				},
				scheme: {
					prop: "scheme",
					xform: new StringXform({
						tag: "scheme",
						attr: "val"
					})
				},
				shadow: {
					prop: "shadow",
					xform: new BooleanXform({
						tag: "shadow",
						attr: "val"
					})
				},
				strike: {
					prop: "strike",
					xform: new BooleanXform({
						tag: "strike",
						attr: "val"
					})
				},
				sz: {
					prop: "size",
					xform: new IntegerXform({
						tag: "sz",
						attr: "val"
					})
				}
			};
			this.map[this.options.fontNameTag] = {
				prop: "name",
				xform: new StringXform({
					tag: this.options.fontNameTag,
					attr: "val"
				})
			};
		}
		get tag() {
			return this.options.tagName;
		}
		render(xmlStream, model) {
			const { map } = this;
			xmlStream.openNode(this.options.tagName);
			_.each(this.map, (defn, tag) => {
				map[tag].xform.render(xmlStream, model[defn.prop]);
			});
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			if (this.map[node.name]) {
				this.parser = this.map[node.name].xform;
				return this.parser.parseOpen(node);
			}
			switch (node.name) {
				case this.options.tagName:
					this.model = {};
					return true;
				default: return false;
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser && !this.parser.parseClose(name)) {
				const item = this.map[name];
				if (this.parser.model) this.model[item.prop] = this.parser.model;
				this.parser = void 0;
				return true;
			}
			switch (name) {
				case this.options.tagName: return false;
				default: return true;
			}
		}
	};
	FontXform.OPTIONS = {
		tagName: "font",
		fontNameTag: "name"
	};
	module.exports = FontXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/style/fill-xform.js
var require_fill_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var ColorXform = require_color_xform();
	var StopXform = class extends BaseXform {
		constructor() {
			super();
			this.map = { color: new ColorXform() };
		}
		get tag() {
			return "stop";
		}
		render(xmlStream, model) {
			xmlStream.openNode("stop");
			xmlStream.addAttribute("position", model.position);
			this.map.color.render(xmlStream, model.color);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "stop":
					this.model = { position: parseFloat(node.attributes.position) };
					return true;
				case "color":
					this.parser = this.map.color;
					this.parser.parseOpen(node);
					return true;
				default: return false;
			}
		}
		parseText() {}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					this.model.color = this.parser.model;
					this.parser = void 0;
				}
				return true;
			}
			return false;
		}
	};
	var PatternFillXform = class extends BaseXform {
		constructor() {
			super();
			this.map = {
				fgColor: new ColorXform("fgColor"),
				bgColor: new ColorXform("bgColor")
			};
		}
		get name() {
			return "pattern";
		}
		get tag() {
			return "patternFill";
		}
		render(xmlStream, model) {
			xmlStream.openNode("patternFill");
			xmlStream.addAttribute("patternType", model.pattern);
			if (model.fgColor) this.map.fgColor.render(xmlStream, model.fgColor);
			if (model.bgColor) this.map.bgColor.render(xmlStream, model.bgColor);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "patternFill":
					this.model = {
						type: "pattern",
						pattern: node.attributes.patternType
					};
					return true;
				default:
					this.parser = this.map[node.name];
					if (this.parser) {
						this.parser.parseOpen(node);
						return true;
					}
					return false;
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					if (this.parser.model) this.model[name] = this.parser.model;
					this.parser = void 0;
				}
				return true;
			}
			return false;
		}
	};
	var GradientFillXform = class extends BaseXform {
		constructor() {
			super();
			this.map = { stop: new StopXform() };
		}
		get name() {
			return "gradient";
		}
		get tag() {
			return "gradientFill";
		}
		render(xmlStream, model) {
			xmlStream.openNode("gradientFill");
			switch (model.gradient) {
				case "angle":
					xmlStream.addAttribute("degree", model.degree);
					break;
				case "path":
					xmlStream.addAttribute("type", "path");
					if (model.center.left) {
						xmlStream.addAttribute("left", model.center.left);
						if (model.center.right === void 0) xmlStream.addAttribute("right", model.center.left);
					}
					if (model.center.right) xmlStream.addAttribute("right", model.center.right);
					if (model.center.top) {
						xmlStream.addAttribute("top", model.center.top);
						if (model.center.bottom === void 0) xmlStream.addAttribute("bottom", model.center.top);
					}
					if (model.center.bottom) xmlStream.addAttribute("bottom", model.center.bottom);
			}
			const stopXform = this.map.stop;
			model.stops.forEach((stopModel) => {
				stopXform.render(xmlStream, stopModel);
			});
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "gradientFill": {
					const model = this.model = { stops: [] };
					if (node.attributes.degree) {
						model.gradient = "angle";
						model.degree = parseInt(node.attributes.degree, 10);
					} else if (node.attributes.type === "path") {
						model.gradient = "path";
						model.center = {
							left: node.attributes.left ? parseFloat(node.attributes.left) : 0,
							top: node.attributes.top ? parseFloat(node.attributes.top) : 0
						};
						if (node.attributes.right !== node.attributes.left) model.center.right = node.attributes.right ? parseFloat(node.attributes.right) : 0;
						if (node.attributes.bottom !== node.attributes.top) model.center.bottom = node.attributes.bottom ? parseFloat(node.attributes.bottom) : 0;
					}
					return true;
				}
				case "stop":
					this.parser = this.map.stop;
					this.parser.parseOpen(node);
					return true;
				default: return false;
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					this.model.stops.push(this.parser.model);
					this.parser = void 0;
				}
				return true;
			}
			return false;
		}
	};
	var FillXform = class FillXform extends BaseXform {
		constructor() {
			super();
			this.map = {
				patternFill: new PatternFillXform(),
				gradientFill: new GradientFillXform()
			};
		}
		get tag() {
			return "fill";
		}
		render(xmlStream, model) {
			xmlStream.addRollback();
			xmlStream.openNode("fill");
			switch (model.type) {
				case "pattern":
					this.map.patternFill.render(xmlStream, model);
					break;
				case "gradient":
					this.map.gradientFill.render(xmlStream, model);
					break;
				default:
					xmlStream.rollback();
					return;
			}
			xmlStream.closeNode();
			xmlStream.commit();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "fill":
					this.model = {};
					return true;
				default:
					this.parser = this.map[node.name];
					if (this.parser) {
						this.parser.parseOpen(node);
						return true;
					}
					return false;
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					this.model = this.parser.model;
					this.model.type = this.parser.name;
					this.parser = void 0;
				}
				return true;
			}
			return false;
		}
		validStyle(value) {
			return FillXform.validPatternValues[value];
		}
	};
	FillXform.validPatternValues = [
		"none",
		"solid",
		"darkVertical",
		"darkGray",
		"mediumGray",
		"lightGray",
		"gray125",
		"gray0625",
		"darkHorizontal",
		"darkVertical",
		"darkDown",
		"darkUp",
		"darkGrid",
		"darkTrellis",
		"lightHorizontal",
		"lightVertical",
		"lightDown",
		"lightUp",
		"lightGrid",
		"lightTrellis",
		"lightGrid"
	].reduce((p, v) => {
		p[v] = true;
		return p;
	}, {});
	FillXform.StopXform = StopXform;
	FillXform.PatternFillXform = PatternFillXform;
	FillXform.GradientFillXform = GradientFillXform;
	module.exports = FillXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/style/border-xform.js
var require_border_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var utils = require_utils$2();
	var ColorXform = require_color_xform();
	var EdgeXform = class EdgeXform extends BaseXform {
		constructor(name) {
			super();
			this.name = name;
			this.map = { color: new ColorXform() };
		}
		get tag() {
			return this.name;
		}
		render(xmlStream, model, defaultColor) {
			const color = model && model.color || defaultColor || this.defaultColor;
			xmlStream.openNode(this.name);
			if (model && model.style) {
				xmlStream.addAttribute("style", model.style);
				if (color) this.map.color.render(xmlStream, color);
			}
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case this.name: {
					const { style } = node.attributes;
					if (style) this.model = { style };
					else this.model = void 0;
					return true;
				}
				case "color":
					this.parser = this.map.color;
					this.parser.parseOpen(node);
					return true;
				default: return false;
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			if (name === this.name) {
				if (this.map.color.model) {
					if (!this.model) this.model = {};
					this.model.color = this.map.color.model;
				}
			}
			return false;
		}
		validStyle(value) {
			return EdgeXform.validStyleValues[value];
		}
	};
	EdgeXform.validStyleValues = [
		"thin",
		"dashed",
		"dotted",
		"dashDot",
		"hair",
		"dashDotDot",
		"slantDashDot",
		"mediumDashed",
		"mediumDashDotDot",
		"mediumDashDot",
		"medium",
		"double",
		"thick"
	].reduce((p, v) => {
		p[v] = true;
		return p;
	}, {});
	var BorderXform = class extends BaseXform {
		constructor() {
			super();
			this.map = {
				top: new EdgeXform("top"),
				left: new EdgeXform("left"),
				bottom: new EdgeXform("bottom"),
				right: new EdgeXform("right"),
				diagonal: new EdgeXform("diagonal")
			};
		}
		render(xmlStream, model) {
			const { color } = model;
			xmlStream.openNode("border");
			if (model.diagonal && model.diagonal.style) {
				if (model.diagonal.up) xmlStream.addAttribute("diagonalUp", "1");
				if (model.diagonal.down) xmlStream.addAttribute("diagonalDown", "1");
			}
			function add(edgeModel, edgeXform) {
				if (edgeModel && !edgeModel.color && model.color) edgeModel = {
					...edgeModel,
					color: model.color
				};
				edgeXform.render(xmlStream, edgeModel, color);
			}
			add(model.left, this.map.left);
			add(model.right, this.map.right);
			add(model.top, this.map.top);
			add(model.bottom, this.map.bottom);
			add(model.diagonal, this.map.diagonal);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "border":
					this.reset();
					this.diagonalUp = utils.parseBoolean(node.attributes.diagonalUp);
					this.diagonalDown = utils.parseBoolean(node.attributes.diagonalDown);
					return true;
				default:
					this.parser = this.map[node.name];
					if (this.parser) {
						this.parser.parseOpen(node);
						return true;
					}
					return false;
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			if (name === "border") {
				const model = this.model = {};
				const add = function(key, edgeModel, extensions) {
					if (edgeModel) {
						if (extensions) Object.assign(edgeModel, extensions);
						model[key] = edgeModel;
					}
				};
				add("left", this.map.left.model);
				add("right", this.map.right.model);
				add("top", this.map.top.model);
				add("bottom", this.map.bottom.model);
				add("diagonal", this.map.diagonal.model, {
					up: this.diagonalUp,
					down: this.diagonalDown
				});
			}
			return false;
		}
	};
	module.exports = BorderXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/defaultnumformats.js
var require_defaultnumformats = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		0: { f: "General" },
		1: { f: "0" },
		2: { f: "0.00" },
		3: { f: "#,##0" },
		4: { f: "#,##0.00" },
		9: { f: "0%" },
		10: { f: "0.00%" },
		11: { f: "0.00E+00" },
		12: { f: "# ?/?" },
		13: { f: "# ??/??" },
		14: { f: "mm-dd-yy" },
		15: { f: "d-mmm-yy" },
		16: { f: "d-mmm" },
		17: { f: "mmm-yy" },
		18: { f: "h:mm AM/PM" },
		19: { f: "h:mm:ss AM/PM" },
		20: { f: "h:mm" },
		21: { f: "h:mm:ss" },
		22: { f: "m/d/yy \"h\":mm" },
		27: {
			"zh-tw": "[$-404]e/m/d",
			"zh-cn": "yyyy\"年\"m\"月\"",
			"ja-jp": "[$-411]ge.m.d",
			"ko-kr": "yyyy\"年\" mm\"月\" dd\"日\""
		},
		28: {
			"zh-tw": "[$-404]e\"年\"m\"月\"d\"日\"",
			"zh-cn": "m\"月\"d\"日\"",
			"ja-jp": "[$-411]ggge\"年\"m\"月\"d\"日\"",
			"ko-kr": "mm-dd"
		},
		29: {
			"zh-tw": "[$-404]e\"年\"m\"月\"d\"日\"",
			"zh-cn": "m\"月\"d\"日\"",
			"ja-jp": "[$-411]ggge\"年\"m\"月\"d\"日\"",
			"ko-kr": "mm-dd"
		},
		30: {
			"zh-tw": "m/d/yy ",
			"zh-cn": "m-d-yy",
			"ja-jp": "m/d/yy",
			"ko-kr": "mm-dd-yy"
		},
		31: {
			"zh-tw": "yyyy\"年\"m\"月\"d\"日\"",
			"zh-cn": "yyyy\"年\"m\"月\"d\"日\"",
			"ja-jp": "yyyy\"年\"m\"月\"d\"日\"",
			"ko-kr": "yyyy\"년\" mm\"월\" dd\"일\""
		},
		32: {
			"zh-tw": "hh\"時\"mm\"分\"",
			"zh-cn": "h\"时\"mm\"分\"",
			"ja-jp": "h\"時\"mm\"分\"",
			"ko-kr": "h\"시\" mm\"분\""
		},
		33: {
			"zh-tw": "hh\"時\"mm\"分\"ss\"秒\"",
			"zh-cn": "h\"时\"mm\"分\"ss\"秒\"",
			"ja-jp": "h\"時\"mm\"分\"ss\"秒\"",
			"ko-kr": "h\"시\" mm\"분\" ss\"초\""
		},
		34: {
			"zh-tw": "上午/下午 hh\"時\"mm\"分\"",
			"zh-cn": "上午/下午 h\"时\"mm\"分\"",
			"ja-jp": "yyyy\"年\"m\"月\"",
			"ko-kr": "yyyy-mm-dd"
		},
		35: {
			"zh-tw": "上午/下午 hh\"時\"mm\"分\"ss\"秒\"",
			"zh-cn": "上午/下午 h\"时\"mm\"分\"ss\"秒\"",
			"ja-jp": "m\"月\"d\"日\"",
			"ko-kr": "yyyy-mm-dd"
		},
		36: {
			"zh-tw": "[$-404]e/m/d",
			"zh-cn": "yyyy\"年\"m\"月\"",
			"ja-jp": "[$-411]ge.m.d",
			"ko-kr": "yyyy\"年\" mm\"月\" dd\"日\""
		},
		37: { f: "#,##0 ;(#,##0)" },
		38: { f: "#,##0 ;[Red](#,##0)" },
		39: { f: "#,##0.00 ;(#,##0.00)" },
		40: { f: "#,##0.00 ;[Red](#,##0.00)" },
		45: { f: "mm:ss" },
		46: { f: "[h]:mm:ss" },
		47: { f: "mmss.0" },
		48: { f: "##0.0E+0" },
		49: { f: "@" },
		50: {
			"zh-tw": "[$-404]e/m/d",
			"zh-cn": "yyyy\"年\"m\"月\"",
			"ja-jp": "[$-411]ge.m.d",
			"ko-kr": "yyyy\"年\" mm\"月\" dd\"日\""
		},
		51: {
			"zh-tw": "[$-404]e\"年\"m\"月\"d\"日\"",
			"zh-cn": "m\"月\"d\"日\"",
			"ja-jp": "[$-411]ggge\"年\"m\"月\"d\"日\"",
			"ko-kr": "mm-dd"
		},
		52: {
			"zh-tw": "上午/下午 hh\"時\"mm\"分\"",
			"zh-cn": "yyyy\"年\"m\"月\"",
			"ja-jp": "yyyy\"年\"m\"月\"",
			"ko-kr": "yyyy-mm-dd"
		},
		53: {
			"zh-tw": "上午/下午 hh\"時\"mm\"分\"ss\"秒\"",
			"zh-cn": "m\"月\"d\"日\"",
			"ja-jp": "m\"月\"d\"日\"",
			"ko-kr": "yyyy-mm-dd"
		},
		54: {
			"zh-tw": "[$-404]e\"年\"m\"月\"d\"日\"",
			"zh-cn": "m\"月\"d\"日\"",
			"ja-jp": "[$-411]ggge\"年\"m\"月\"d\"日\"",
			"ko-kr": "mm-dd"
		},
		55: {
			"zh-tw": "上午/下午 hh\"時\"mm\"分\"",
			"zh-cn": "上午/下午 h\"时\"mm\"分\"",
			"ja-jp": "yyyy\"年\"m\"月\"",
			"ko-kr": "yyyy-mm-dd"
		},
		56: {
			"zh-tw": "上午/下午 hh\"時\"mm\"分\"ss\"秒\"",
			"zh-cn": "上午/下午 h\"时\"mm\"分\"ss\"秒\"",
			"ja-jp": "m\"月\"d\"日\"",
			"ko-kr": "yyyy-mm-dd"
		},
		57: {
			"zh-tw": "[$-404]e/m/d",
			"zh-cn": "yyyy\"年\"m\"月\"",
			"ja-jp": "[$-411]ge.m.d",
			"ko-kr": "yyyy\"年\" mm\"月\" dd\"日\""
		},
		58: {
			"zh-tw": "[$-404]e\"年\"m\"月\"d\"日\"",
			"zh-cn": "m\"月\"d\"日\"",
			"ja-jp": "[$-411]ggge\"年\"m\"月\"d\"日\"",
			"ko-kr": "mm-dd"
		},
		59: { "th-th": "t0" },
		60: { "th-th": "t0.00" },
		61: { "th-th": "t#,##0" },
		62: { "th-th": "t#,##0.00" },
		67: { "th-th": "t0%" },
		68: { "th-th": "t0.00%" },
		69: { "th-th": "t# ?/?" },
		70: { "th-th": "t# ??/??" },
		81: { "th-th": "d/m/bb" }
	};
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/style/numfmt-xform.js
var require_numfmt_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var defaultNumFormats = require_defaultnumformats();
	var BaseXform = require_base_xform();
	function hashDefaultFormats() {
		const hash = {};
		_.each(defaultNumFormats, (dnf, id) => {
			if (dnf.f) hash[dnf.f] = parseInt(id, 10);
		});
		return hash;
	}
	var defaultFmtHash = hashDefaultFormats();
	var NumFmtXform = class extends BaseXform {
		constructor(id, formatCode) {
			super();
			this.id = id;
			this.formatCode = formatCode;
		}
		get tag() {
			return "numFmt";
		}
		render(xmlStream, model) {
			xmlStream.leafNode("numFmt", {
				numFmtId: model.id,
				formatCode: model.formatCode
			});
		}
		parseOpen(node) {
			switch (node.name) {
				case "numFmt":
					this.model = {
						id: parseInt(node.attributes.numFmtId, 10),
						formatCode: node.attributes.formatCode.replace(/[\\](.)/g, "$1")
					};
					return true;
				default: return false;
			}
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	NumFmtXform.getDefaultFmtId = function getDefaultFmtId(formatCode) {
		return defaultFmtHash[formatCode];
	};
	NumFmtXform.getDefaultFmtCode = function getDefaultFmtCode(numFmtId) {
		return defaultNumFormats[numFmtId] && defaultNumFormats[numFmtId].f;
	};
	module.exports = NumFmtXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/style/alignment-xform.js
var require_alignment_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Enums = require_enums();
	var utils = require_utils$2();
	var BaseXform = require_base_xform();
	var validation = {
		horizontalValues: [
			"left",
			"center",
			"right",
			"fill",
			"centerContinuous",
			"distributed",
			"justify"
		].reduce((p, v) => {
			p[v] = true;
			return p;
		}, {}),
		horizontal(value) {
			return this.horizontalValues[value] ? value : void 0;
		},
		verticalValues: [
			"top",
			"middle",
			"bottom",
			"distributed",
			"justify"
		].reduce((p, v) => {
			p[v] = true;
			return p;
		}, {}),
		vertical(value) {
			if (value === "middle") return "center";
			return this.verticalValues[value] ? value : void 0;
		},
		wrapText(value) {
			return value ? true : void 0;
		},
		shrinkToFit(value) {
			return value ? true : void 0;
		},
		textRotation(value) {
			switch (value) {
				case "vertical": return value;
				default:
					value = utils.validInt(value);
					return value >= -90 && value <= 90 ? value : void 0;
			}
		},
		indent(value) {
			value = utils.validInt(value);
			return Math.max(0, value);
		},
		readingOrder(value) {
			switch (value) {
				case "ltr": return Enums.ReadingOrder.LeftToRight;
				case "rtl": return Enums.ReadingOrder.RightToLeft;
				default: return;
			}
		}
	};
	var textRotationXform = {
		toXml(textRotation) {
			textRotation = validation.textRotation(textRotation);
			if (textRotation) {
				if (textRotation === "vertical") return 255;
				const tr = Math.round(textRotation);
				if (tr >= 0 && tr <= 90) return tr;
				if (tr < 0 && tr >= -90) return 90 - tr;
			}
		},
		toModel(textRotation) {
			const tr = utils.validInt(textRotation);
			if (tr !== void 0) {
				if (tr === 255) return "vertical";
				if (tr >= 0 && tr <= 90) return tr;
				if (tr > 90 && tr <= 180) return 90 - tr;
			}
		}
	};
	var AlignmentXform = class extends BaseXform {
		get tag() {
			return "alignment";
		}
		render(xmlStream, model) {
			xmlStream.addRollback();
			xmlStream.openNode("alignment");
			let isValid = false;
			function add(name, value) {
				if (value) {
					xmlStream.addAttribute(name, value);
					isValid = true;
				}
			}
			add("horizontal", validation.horizontal(model.horizontal));
			add("vertical", validation.vertical(model.vertical));
			add("wrapText", validation.wrapText(model.wrapText) ? "1" : false);
			add("shrinkToFit", validation.shrinkToFit(model.shrinkToFit) ? "1" : false);
			add("indent", validation.indent(model.indent));
			add("textRotation", textRotationXform.toXml(model.textRotation));
			add("readingOrder", validation.readingOrder(model.readingOrder));
			xmlStream.closeNode();
			if (isValid) xmlStream.commit();
			else xmlStream.rollback();
		}
		parseOpen(node) {
			const model = {};
			let valid = false;
			function add(truthy, name, value) {
				if (truthy) {
					model[name] = value;
					valid = true;
				}
			}
			add(node.attributes.horizontal, "horizontal", node.attributes.horizontal);
			add(node.attributes.vertical, "vertical", node.attributes.vertical === "center" ? "middle" : node.attributes.vertical);
			add(node.attributes.wrapText, "wrapText", utils.parseBoolean(node.attributes.wrapText));
			add(node.attributes.shrinkToFit, "shrinkToFit", utils.parseBoolean(node.attributes.shrinkToFit));
			add(node.attributes.indent, "indent", parseInt(node.attributes.indent, 10));
			add(node.attributes.textRotation, "textRotation", textRotationXform.toModel(node.attributes.textRotation));
			add(node.attributes.readingOrder, "readingOrder", node.attributes.readingOrder === "2" ? "rtl" : "ltr");
			this.model = valid ? model : null;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = AlignmentXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/style/protection-xform.js
var require_protection_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var validation = { boolean(value, dflt) {
		if (value === void 0) return dflt;
		return value;
	} };
	var ProtectionXform = class extends BaseXform {
		get tag() {
			return "protection";
		}
		render(xmlStream, model) {
			xmlStream.addRollback();
			xmlStream.openNode("protection");
			let isValid = false;
			function add(name, value) {
				if (value !== void 0) {
					xmlStream.addAttribute(name, value);
					isValid = true;
				}
			}
			add("locked", validation.boolean(model.locked, true) ? void 0 : "0");
			add("hidden", validation.boolean(model.hidden, false) ? "1" : void 0);
			xmlStream.closeNode();
			if (isValid) xmlStream.commit();
			else xmlStream.rollback();
		}
		parseOpen(node) {
			const model = {
				locked: !(node.attributes.locked === "0"),
				hidden: node.attributes.hidden === "1"
			};
			const isSignificant = !model.locked || model.hidden;
			this.model = isSignificant ? model : null;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = ProtectionXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/style/style-xform.js
var require_style_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var AlignmentXform = require_alignment_xform();
	var ProtectionXform = require_protection_xform();
	var StyleXform = class extends BaseXform {
		constructor(options) {
			super();
			this.xfId = !!(options && options.xfId);
			this.map = {
				alignment: new AlignmentXform(),
				protection: new ProtectionXform()
			};
		}
		get tag() {
			return "xf";
		}
		render(xmlStream, model) {
			xmlStream.openNode("xf", {
				numFmtId: model.numFmtId || 0,
				fontId: model.fontId || 0,
				fillId: model.fillId || 0,
				borderId: model.borderId || 0
			});
			if (this.xfId) xmlStream.addAttribute("xfId", model.xfId || 0);
			if (model.numFmtId) xmlStream.addAttribute("applyNumberFormat", "1");
			if (model.fontId) xmlStream.addAttribute("applyFont", "1");
			if (model.fillId) xmlStream.addAttribute("applyFill", "1");
			if (model.borderId) xmlStream.addAttribute("applyBorder", "1");
			if (model.alignment) xmlStream.addAttribute("applyAlignment", "1");
			if (model.protection) xmlStream.addAttribute("applyProtection", "1");
			/**
			* Rendering tags causes close of XML stream.
			* Therefore adding attributes must be done before rendering tags.
			*/
			if (model.alignment) this.map.alignment.render(xmlStream, model.alignment);
			if (model.protection) this.map.protection.render(xmlStream, model.protection);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "xf":
					this.model = {
						numFmtId: parseInt(node.attributes.numFmtId, 10),
						fontId: parseInt(node.attributes.fontId, 10),
						fillId: parseInt(node.attributes.fillId, 10),
						borderId: parseInt(node.attributes.borderId, 10)
					};
					if (this.xfId) this.model.xfId = parseInt(node.attributes.xfId, 10);
					return true;
				case "alignment":
					this.parser = this.map.alignment;
					this.parser.parseOpen(node);
					return true;
				case "protection":
					this.parser = this.map.protection;
					this.parser.parseOpen(node);
					return true;
				default: return false;
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					if (this.map.protection === this.parser) this.model.protection = this.parser.model;
					else this.model.alignment = this.parser.model;
					this.parser = void 0;
				}
				return true;
			}
			return name !== "xf";
		}
	};
	module.exports = StyleXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/style/dxf-xform.js
var require_dxf_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var AlignmentXform = require_alignment_xform();
	var BorderXform = require_border_xform();
	var FillXform = require_fill_xform();
	var FontXform = require_font_xform();
	var NumFmtXform = require_numfmt_xform();
	var ProtectionXform = require_protection_xform();
	var DxfXform = class extends BaseXform {
		constructor() {
			super();
			this.map = {
				alignment: new AlignmentXform(),
				border: new BorderXform(),
				fill: new FillXform(),
				font: new FontXform(),
				numFmt: new NumFmtXform(),
				protection: new ProtectionXform()
			};
		}
		get tag() {
			return "dxf";
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag);
			if (model.font) this.map.font.render(xmlStream, model.font);
			if (model.numFmt && model.numFmtId) {
				const numFmtModel = {
					id: model.numFmtId,
					formatCode: model.numFmt
				};
				this.map.numFmt.render(xmlStream, numFmtModel);
			}
			if (model.fill) this.map.fill.render(xmlStream, model.fill);
			if (model.alignment) this.map.alignment.render(xmlStream, model.alignment);
			if (model.border) this.map.border.render(xmlStream, model.border);
			if (model.protection) this.map.protection.render(xmlStream, model.protection);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case this.tag:
					this.reset();
					return true;
				default:
					this.parser = this.map[node.name];
					if (this.parser) this.parser.parseOpen(node);
					return true;
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			if (name === this.tag) {
				this.model = {
					alignment: this.map.alignment.model,
					border: this.map.border.model,
					fill: this.map.fill.model,
					font: this.map.font.model,
					numFmt: this.map.numFmt.model,
					protection: this.map.protection.model
				};
				return false;
			}
			return true;
		}
	};
	module.exports = DxfXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/style/styles-xform.js
var require_styles_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Enums = require_enums();
	var XmlStream = require_xml_stream();
	var BaseXform = require_base_xform();
	var StaticXform = require_static_xform();
	var ListXform = require_list_xform();
	var FontXform = require_font_xform();
	var FillXform = require_fill_xform();
	var BorderXform = require_border_xform();
	var NumFmtXform = require_numfmt_xform();
	var StyleXform = require_style_xform();
	var DxfXform = require_dxf_xform();
	var NUMFMT_BASE = 164;
	var StylesXform = class StylesXform extends BaseXform {
		constructor(initialise) {
			super();
			this.map = {
				numFmts: new ListXform({
					tag: "numFmts",
					count: true,
					childXform: new NumFmtXform()
				}),
				fonts: new ListXform({
					tag: "fonts",
					count: true,
					childXform: new FontXform(),
					$: { "x14ac:knownFonts": 1 }
				}),
				fills: new ListXform({
					tag: "fills",
					count: true,
					childXform: new FillXform()
				}),
				borders: new ListXform({
					tag: "borders",
					count: true,
					childXform: new BorderXform()
				}),
				cellStyleXfs: new ListXform({
					tag: "cellStyleXfs",
					count: true,
					childXform: new StyleXform()
				}),
				cellXfs: new ListXform({
					tag: "cellXfs",
					count: true,
					childXform: new StyleXform({ xfId: true })
				}),
				dxfs: new ListXform({
					tag: "dxfs",
					always: true,
					count: true,
					childXform: new DxfXform()
				}),
				numFmt: new NumFmtXform(),
				font: new FontXform(),
				fill: new FillXform(),
				border: new BorderXform(),
				style: new StyleXform({ xfId: true }),
				cellStyles: StylesXform.STATIC_XFORMS.cellStyles,
				tableStyles: StylesXform.STATIC_XFORMS.tableStyles,
				extLst: StylesXform.STATIC_XFORMS.extLst
			};
			if (initialise) this.init();
		}
		initIndex() {
			this.index = {
				style: {},
				numFmt: {},
				numFmtNextId: 164,
				font: {},
				border: {},
				fill: {}
			};
		}
		init() {
			this.model = {
				styles: [],
				numFmts: [],
				fonts: [],
				borders: [],
				fills: [],
				dxfs: []
			};
			this.initIndex();
			this._addBorder({});
			this._addStyle({
				numFmtId: 0,
				fontId: 0,
				fillId: 0,
				borderId: 0,
				xfId: 0
			});
			this._addFill({
				type: "pattern",
				pattern: "none"
			});
			this._addFill({
				type: "pattern",
				pattern: "gray125"
			});
			this.weakMap = /* @__PURE__ */ new WeakMap();
		}
		render(xmlStream, model) {
			model = model || this.model;
			xmlStream.openXml(XmlStream.StdDocAttributes);
			xmlStream.openNode("styleSheet", StylesXform.STYLESHEET_ATTRIBUTES);
			if (this.index) {
				if (model.numFmts && model.numFmts.length) {
					xmlStream.openNode("numFmts", { count: model.numFmts.length });
					model.numFmts.forEach((numFmtXml) => {
						xmlStream.writeXml(numFmtXml);
					});
					xmlStream.closeNode();
				}
				if (!model.fonts.length) this._addFont({
					size: 11,
					color: { theme: 1 },
					name: "Calibri",
					family: 2,
					scheme: "minor"
				});
				xmlStream.openNode("fonts", {
					count: model.fonts.length,
					"x14ac:knownFonts": 1
				});
				model.fonts.forEach((fontXml) => {
					xmlStream.writeXml(fontXml);
				});
				xmlStream.closeNode();
				xmlStream.openNode("fills", { count: model.fills.length });
				model.fills.forEach((fillXml) => {
					xmlStream.writeXml(fillXml);
				});
				xmlStream.closeNode();
				xmlStream.openNode("borders", { count: model.borders.length });
				model.borders.forEach((borderXml) => {
					xmlStream.writeXml(borderXml);
				});
				xmlStream.closeNode();
				this.map.cellStyleXfs.render(xmlStream, [{
					numFmtId: 0,
					fontId: 0,
					fillId: 0,
					borderId: 0,
					xfId: 0
				}]);
				xmlStream.openNode("cellXfs", { count: model.styles.length });
				model.styles.forEach((styleXml) => {
					xmlStream.writeXml(styleXml);
				});
				xmlStream.closeNode();
			} else {
				this.map.numFmts.render(xmlStream, model.numFmts);
				this.map.fonts.render(xmlStream, model.fonts);
				this.map.fills.render(xmlStream, model.fills);
				this.map.borders.render(xmlStream, model.borders);
				this.map.cellStyleXfs.render(xmlStream, [{
					numFmtId: 0,
					fontId: 0,
					fillId: 0,
					borderId: 0,
					xfId: 0
				}]);
				this.map.cellXfs.render(xmlStream, model.styles);
			}
			StylesXform.STATIC_XFORMS.cellStyles.render(xmlStream);
			this.map.dxfs.render(xmlStream, model.dxfs);
			StylesXform.STATIC_XFORMS.tableStyles.render(xmlStream);
			StylesXform.STATIC_XFORMS.extLst.render(xmlStream);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "styleSheet":
					this.initIndex();
					return true;
				default:
					this.parser = this.map[node.name];
					if (this.parser) this.parser.parseOpen(node);
					return true;
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case "styleSheet": {
					this.model = {};
					const add = (propName, xform) => {
						if (xform.model && xform.model.length) this.model[propName] = xform.model;
					};
					add("numFmts", this.map.numFmts);
					add("fonts", this.map.fonts);
					add("fills", this.map.fills);
					add("borders", this.map.borders);
					add("styles", this.map.cellXfs);
					add("dxfs", this.map.dxfs);
					this.index = {
						model: [],
						numFmt: []
					};
					if (this.model.numFmts) {
						const numFmtIndex = this.index.numFmt;
						this.model.numFmts.forEach((numFmt) => {
							numFmtIndex[numFmt.id] = numFmt.formatCode;
						});
					}
					return false;
				}
				default: return true;
			}
		}
		addStyleModel(model, cellType) {
			if (!model) return 0;
			if (!this.model.fonts.length) this._addFont({
				size: 11,
				color: { theme: 1 },
				name: "Calibri",
				family: 2,
				scheme: "minor"
			});
			if (this.weakMap && this.weakMap.has(model)) return this.weakMap.get(model);
			const style = {};
			cellType = cellType || Enums.ValueType.Number;
			if (model.numFmt) style.numFmtId = this._addNumFmtStr(model.numFmt);
			else switch (cellType) {
				case Enums.ValueType.Number:
					style.numFmtId = this._addNumFmtStr("General");
					break;
				case Enums.ValueType.Date: style.numFmtId = this._addNumFmtStr("mm-dd-yy");
			}
			if (model.font) style.fontId = this._addFont(model.font);
			if (model.border) style.borderId = this._addBorder(model.border);
			if (model.fill) style.fillId = this._addFill(model.fill);
			if (model.alignment) style.alignment = model.alignment;
			if (model.protection) style.protection = model.protection;
			const styleId = this._addStyle(style);
			if (this.weakMap) this.weakMap.set(model, styleId);
			return styleId;
		}
		getStyleModel(id) {
			const style = this.model.styles[id];
			if (!style) return null;
			let model = this.index.model[id];
			if (model) return model;
			model = this.index.model[id] = {};
			if (style.numFmtId) {
				const numFmt = this.index.numFmt[style.numFmtId] || NumFmtXform.getDefaultFmtCode(style.numFmtId);
				if (numFmt) model.numFmt = numFmt;
			}
			function addStyle(name, group, styleId) {
				if (styleId || styleId === 0) {
					const part = group[styleId];
					if (part) model[name] = part;
				}
			}
			addStyle("font", this.model.fonts, style.fontId);
			addStyle("border", this.model.borders, style.borderId);
			addStyle("fill", this.model.fills, style.fillId);
			if (style.alignment) model.alignment = style.alignment;
			if (style.protection) model.protection = style.protection;
			return model;
		}
		addDxfStyle(style) {
			if (style.numFmt) style.numFmtId = this._addNumFmtStr(style.numFmt);
			this.model.dxfs.push(style);
			return this.model.dxfs.length - 1;
		}
		getDxfStyle(id) {
			return this.model.dxfs[id];
		}
		_addStyle(style) {
			const xml = this.map.style.toXml(style);
			let index = this.index.style[xml];
			if (index === void 0) {
				index = this.index.style[xml] = this.model.styles.length;
				this.model.styles.push(xml);
			}
			return index;
		}
		_addNumFmtStr(formatCode) {
			let index = NumFmtXform.getDefaultFmtId(formatCode);
			if (index !== void 0) return index;
			index = this.index.numFmt[formatCode];
			if (index !== void 0) return index;
			index = this.index.numFmt[formatCode] = NUMFMT_BASE + this.model.numFmts.length;
			const xml = this.map.numFmt.toXml({
				id: index,
				formatCode
			});
			this.model.numFmts.push(xml);
			return index;
		}
		_addFont(font) {
			const xml = this.map.font.toXml(font);
			let index = this.index.font[xml];
			if (index === void 0) {
				index = this.index.font[xml] = this.model.fonts.length;
				this.model.fonts.push(xml);
			}
			return index;
		}
		_addBorder(border) {
			const xml = this.map.border.toXml(border);
			let index = this.index.border[xml];
			if (index === void 0) {
				index = this.index.border[xml] = this.model.borders.length;
				this.model.borders.push(xml);
			}
			return index;
		}
		_addFill(fill) {
			const xml = this.map.fill.toXml(fill);
			let index = this.index.fill[xml];
			if (index === void 0) {
				index = this.index.fill[xml] = this.model.fills.length;
				this.model.fills.push(xml);
			}
			return index;
		}
	};
	StylesXform.STYLESHEET_ATTRIBUTES = {
		xmlns: "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
		"xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
		"mc:Ignorable": "x14ac x16r2",
		"xmlns:x14ac": "http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac",
		"xmlns:x16r2": "http://schemas.microsoft.com/office/spreadsheetml/2015/02/main"
	};
	StylesXform.STATIC_XFORMS = {
		cellStyles: new StaticXform({
			tag: "cellStyles",
			$: { count: 1 },
			c: [{
				tag: "cellStyle",
				$: {
					name: "Normal",
					xfId: 0,
					builtinId: 0
				}
			}]
		}),
		dxfs: new StaticXform({
			tag: "dxfs",
			$: { count: 0 }
		}),
		tableStyles: new StaticXform({
			tag: "tableStyles",
			$: {
				count: 0,
				defaultTableStyle: "TableStyleMedium2",
				defaultPivotStyle: "PivotStyleLight16"
			}
		}),
		extLst: new StaticXform({
			tag: "extLst",
			c: [{
				tag: "ext",
				$: {
					uri: "{EB79DEF2-80B8-43e5-95BD-54CBDDF9020C}",
					"xmlns:x14": "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main"
				},
				c: [{
					tag: "x14:slicerStyles",
					$: { defaultSlicerStyle: "SlicerStyleLight1" }
				}]
			}, {
				tag: "ext",
				$: {
					uri: "{9260A510-F301-46a8-8635-F512D64BE5F5}",
					"xmlns:x15": "http://schemas.microsoft.com/office/spreadsheetml/2010/11/main"
				},
				c: [{
					tag: "x15:timelineStyles",
					$: { defaultTimelineStyle: "TimeSlicerStyleLight1" }
				}]
			}]
		})
	};
	var StylesXformMock = class extends StylesXform {
		constructor() {
			super();
			this.model = {
				styles: [{
					numFmtId: 0,
					fontId: 0,
					fillId: 0,
					borderId: 0,
					xfId: 0
				}],
				numFmts: [],
				fonts: [{
					size: 11,
					color: { theme: 1 },
					name: "Calibri",
					family: 2,
					scheme: "minor"
				}],
				borders: [{}],
				fills: [{
					type: "pattern",
					pattern: "none"
				}, {
					type: "pattern",
					pattern: "gray125"
				}]
			};
		}
		parseStream(stream) {
			stream.autodrain();
			return Promise.resolve();
		}
		addStyleModel(model, cellType) {
			switch (cellType) {
				case Enums.ValueType.Date: return this.dateStyleId;
				default: return 0;
			}
		}
		get dateStyleId() {
			if (!this._dateStyleId) {
				const dateStyle = { numFmtId: NumFmtXform.getDefaultFmtId("mm-dd-yy") };
				this._dateStyleId = this.model.styles.length;
				this.model.styles.push(dateStyle);
			}
			return this._dateStyleId;
		}
		getStyleModel() {
			return {};
		}
	};
	StylesXform.Mock = StylesXformMock;
	module.exports = StylesXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/simple/date-xform.js
var require_date_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var DateXform = class extends BaseXform {
		constructor(options) {
			super();
			this.tag = options.tag;
			this.attr = options.attr;
			this.attrs = options.attrs;
			this._format = options.format || function(dt) {
				try {
					if (Number.isNaN(dt.getTime())) return "";
					return dt.toISOString();
				} catch (e) {
					return "";
				}
			};
			this._parse = options.parse || function(str) {
				return new Date(str);
			};
		}
		render(xmlStream, model) {
			if (model) {
				xmlStream.openNode(this.tag);
				if (this.attrs) xmlStream.addAttributes(this.attrs);
				if (this.attr) xmlStream.addAttribute(this.attr, this._format(model));
				else xmlStream.writeText(this._format(model));
				xmlStream.closeNode();
			}
		}
		parseOpen(node) {
			if (node.name === this.tag) if (this.attr) this.model = this._parse(node.attributes[this.attr]);
			else this.text = [];
		}
		parseText(text) {
			if (!this.attr) this.text.push(text);
		}
		parseClose() {
			if (!this.attr) this.model = this._parse(this.text.join(""));
			return false;
		}
	};
	module.exports = DateXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/core/core-xform.js
var require_core_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var XmlStream = require_xml_stream();
	var BaseXform = require_base_xform();
	var DateXform = require_date_xform();
	var StringXform = require_string_xform();
	var IntegerXform = require_integer_xform();
	var CoreXform = class CoreXform extends BaseXform {
		constructor() {
			super();
			this.map = {
				"dc:creator": new StringXform({ tag: "dc:creator" }),
				"dc:title": new StringXform({ tag: "dc:title" }),
				"dc:subject": new StringXform({ tag: "dc:subject" }),
				"dc:description": new StringXform({ tag: "dc:description" }),
				"dc:identifier": new StringXform({ tag: "dc:identifier" }),
				"dc:language": new StringXform({ tag: "dc:language" }),
				"cp:keywords": new StringXform({ tag: "cp:keywords" }),
				"cp:category": new StringXform({ tag: "cp:category" }),
				"cp:lastModifiedBy": new StringXform({ tag: "cp:lastModifiedBy" }),
				"cp:lastPrinted": new DateXform({
					tag: "cp:lastPrinted",
					format: CoreXform.DateFormat
				}),
				"cp:revision": new IntegerXform({ tag: "cp:revision" }),
				"cp:version": new StringXform({ tag: "cp:version" }),
				"cp:contentStatus": new StringXform({ tag: "cp:contentStatus" }),
				"cp:contentType": new StringXform({ tag: "cp:contentType" }),
				"dcterms:created": new DateXform({
					tag: "dcterms:created",
					attrs: CoreXform.DateAttrs,
					format: CoreXform.DateFormat
				}),
				"dcterms:modified": new DateXform({
					tag: "dcterms:modified",
					attrs: CoreXform.DateAttrs,
					format: CoreXform.DateFormat
				})
			};
		}
		render(xmlStream, model) {
			xmlStream.openXml(XmlStream.StdDocAttributes);
			xmlStream.openNode("cp:coreProperties", CoreXform.CORE_PROPERTY_ATTRIBUTES);
			this.map["dc:creator"].render(xmlStream, model.creator);
			this.map["dc:title"].render(xmlStream, model.title);
			this.map["dc:subject"].render(xmlStream, model.subject);
			this.map["dc:description"].render(xmlStream, model.description);
			this.map["dc:identifier"].render(xmlStream, model.identifier);
			this.map["dc:language"].render(xmlStream, model.language);
			this.map["cp:keywords"].render(xmlStream, model.keywords);
			this.map["cp:category"].render(xmlStream, model.category);
			this.map["cp:lastModifiedBy"].render(xmlStream, model.lastModifiedBy);
			this.map["cp:lastPrinted"].render(xmlStream, model.lastPrinted);
			this.map["cp:revision"].render(xmlStream, model.revision);
			this.map["cp:version"].render(xmlStream, model.version);
			this.map["cp:contentStatus"].render(xmlStream, model.contentStatus);
			this.map["cp:contentType"].render(xmlStream, model.contentType);
			this.map["dcterms:created"].render(xmlStream, model.created);
			this.map["dcterms:modified"].render(xmlStream, model.modified);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "cp:coreProperties":
				case "coreProperties": return true;
				default:
					this.parser = this.map[node.name];
					if (this.parser) {
						this.parser.parseOpen(node);
						return true;
					}
					throw new Error(`Unexpected xml node in parseOpen: ${JSON.stringify(node)}`);
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case "cp:coreProperties":
				case "coreProperties":
					this.model = {
						creator: this.map["dc:creator"].model,
						title: this.map["dc:title"].model,
						subject: this.map["dc:subject"].model,
						description: this.map["dc:description"].model,
						identifier: this.map["dc:identifier"].model,
						language: this.map["dc:language"].model,
						keywords: this.map["cp:keywords"].model,
						category: this.map["cp:category"].model,
						lastModifiedBy: this.map["cp:lastModifiedBy"].model,
						lastPrinted: this.map["cp:lastPrinted"].model,
						revision: this.map["cp:revision"].model,
						contentStatus: this.map["cp:contentStatus"].model,
						contentType: this.map["cp:contentType"].model,
						created: this.map["dcterms:created"].model,
						modified: this.map["dcterms:modified"].model
					};
					return false;
				default: throw new Error(`Unexpected xml node in parseClose: ${name}`);
			}
		}
	};
	CoreXform.DateFormat = function(dt) {
		return dt.toISOString().replace(/[.]\d{3}/, "");
	};
	CoreXform.DateAttrs = { "xsi:type": "dcterms:W3CDTF" };
	CoreXform.CORE_PROPERTY_ATTRIBUTES = {
		"xmlns:cp": "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
		"xmlns:dc": "http://purl.org/dc/elements/1.1/",
		"xmlns:dcterms": "http://purl.org/dc/terms/",
		"xmlns:dcmitype": "http://purl.org/dc/dcmitype/",
		"xmlns:xsi": "http://www.w3.org/2001/XMLSchema-instance"
	};
	module.exports = CoreXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/strings/text-xform.js
var require_text_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var TextXform = class extends BaseXform {
		get tag() {
			return "t";
		}
		render(xmlStream, model) {
			xmlStream.openNode("t");
			if (/^\s|\n|\s$/.test(model)) xmlStream.addAttribute("xml:space", "preserve");
			xmlStream.writeText(model);
			xmlStream.closeNode();
		}
		get model() {
			return this._text.join("").replace(/_x([0-9A-F]{4})_/g, ($0, $1) => String.fromCharCode(parseInt($1, 16)));
		}
		parseOpen(node) {
			switch (node.name) {
				case "t":
					this._text = [];
					return true;
				default: return false;
			}
		}
		parseText(text) {
			this._text.push(text);
		}
		parseClose() {
			return false;
		}
	};
	module.exports = TextXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/strings/rich-text-xform.js
var require_rich_text_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var TextXform = require_text_xform();
	var FontXform = require_font_xform();
	var BaseXform = require_base_xform();
	var RichTextXform = class RichTextXform extends BaseXform {
		constructor(model) {
			super();
			this.model = model;
		}
		get tag() {
			return "r";
		}
		get textXform() {
			return this._textXform || (this._textXform = new TextXform());
		}
		get fontXform() {
			return this._fontXform || (this._fontXform = new FontXform(RichTextXform.FONT_OPTIONS));
		}
		render(xmlStream, model) {
			model = model || this.model;
			xmlStream.openNode("r");
			if (model.font) this.fontXform.render(xmlStream, model.font);
			this.textXform.render(xmlStream, model.text);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "r":
					this.model = {};
					return true;
				case "t":
					this.parser = this.textXform;
					this.parser.parseOpen(node);
					return true;
				case "rPr":
					this.parser = this.fontXform;
					this.parser.parseOpen(node);
					return true;
				default: return false;
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			switch (name) {
				case "r": return false;
				case "t":
					this.model.text = this.parser.model;
					this.parser = void 0;
					return true;
				case "rPr":
					this.model.font = this.parser.model;
					this.parser = void 0;
					return true;
				default:
					if (this.parser) this.parser.parseClose(name);
					return true;
			}
		}
	};
	RichTextXform.FONT_OPTIONS = {
		tagName: "rPr",
		fontNameTag: "rFont"
	};
	module.exports = RichTextXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/strings/phonetic-text-xform.js
var require_phonetic_text_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var TextXform = require_text_xform();
	var RichTextXform = require_rich_text_xform();
	var BaseXform = require_base_xform();
	var PhoneticTextXform = class extends BaseXform {
		constructor() {
			super();
			this.map = {
				r: new RichTextXform(),
				t: new TextXform()
			};
		}
		get tag() {
			return "rPh";
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag, {
				sb: model.sb || 0,
				eb: model.eb || 0
			});
			if (model && model.hasOwnProperty("richText") && model.richText) {
				const { r } = this.map;
				model.richText.forEach((text) => {
					r.render(xmlStream, text);
				});
			} else if (model) this.map.t.render(xmlStream, model.text);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			const { name } = node;
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			if (name === this.tag) {
				this.model = {
					sb: parseInt(node.attributes.sb, 10),
					eb: parseInt(node.attributes.eb, 10)
				};
				return true;
			}
			this.parser = this.map[name];
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			return false;
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					switch (name) {
						case "r": {
							let rt = this.model.richText;
							if (!rt) rt = this.model.richText = [];
							rt.push(this.parser.model);
							break;
						}
						case "t": this.model.text = this.parser.model;
					}
					this.parser = void 0;
				}
				return true;
			}
			switch (name) {
				case this.tag: return false;
				default: return true;
			}
		}
	};
	module.exports = PhoneticTextXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/strings/shared-string-xform.js
var require_shared_string_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var TextXform = require_text_xform();
	var RichTextXform = require_rich_text_xform();
	var PhoneticTextXform = require_phonetic_text_xform();
	var BaseXform = require_base_xform();
	var SharedStringXform = class extends BaseXform {
		constructor(model) {
			super();
			this.model = model;
			this.map = {
				r: new RichTextXform(),
				t: new TextXform(),
				rPh: new PhoneticTextXform()
			};
		}
		get tag() {
			return "si";
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag);
			if (model && model.hasOwnProperty("richText") && model.richText) if (model.richText.length) model.richText.forEach((text) => {
				this.map.r.render(xmlStream, text);
			});
			else this.map.t.render(xmlStream, "");
			else if (model !== void 0 && model !== null) this.map.t.render(xmlStream, model);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			const { name } = node;
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			if (name === this.tag) {
				this.model = {};
				return true;
			}
			this.parser = this.map[name];
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			return false;
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					switch (name) {
						case "r": {
							let rt = this.model.richText;
							if (!rt) rt = this.model.richText = [];
							rt.push(this.parser.model);
							break;
						}
						case "t": this.model = this.parser.model;
					}
					this.parser = void 0;
				}
				return true;
			}
			switch (name) {
				case this.tag: return false;
				default: return true;
			}
		}
	};
	module.exports = SharedStringXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/strings/shared-strings-xform.js
var require_shared_strings_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var XmlStream = require_xml_stream();
	var BaseXform = require_base_xform();
	var SharedStringXform = require_shared_string_xform();
	var SharedStringsXform = class extends BaseXform {
		constructor(model) {
			super();
			this.model = model || {
				values: [],
				count: 0
			};
			this.hash = Object.create(null);
			this.rich = Object.create(null);
		}
		get sharedStringXform() {
			return this._sharedStringXform || (this._sharedStringXform = new SharedStringXform());
		}
		get values() {
			return this.model.values;
		}
		get uniqueCount() {
			return this.model.values.length;
		}
		get count() {
			return this.model.count;
		}
		getString(index) {
			return this.model.values[index];
		}
		add(value) {
			return value.richText ? this.addRichText(value) : this.addText(value);
		}
		addText(value) {
			let index = this.hash[value];
			if (index === void 0) {
				index = this.hash[value] = this.model.values.length;
				this.model.values.push(value);
			}
			this.model.count++;
			return index;
		}
		addRichText(value) {
			const xml = this.sharedStringXform.toXml(value);
			let index = this.rich[xml];
			if (index === void 0) {
				index = this.rich[xml] = this.model.values.length;
				this.model.values.push(value);
			}
			this.model.count++;
			return index;
		}
		render(xmlStream, model) {
			model = model || this._values;
			xmlStream.openXml(XmlStream.StdDocAttributes);
			xmlStream.openNode("sst", {
				xmlns: "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
				count: model.count,
				uniqueCount: model.values.length
			});
			const sx = this.sharedStringXform;
			model.values.forEach((sharedString) => {
				sx.render(xmlStream, sharedString);
			});
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "sst": return true;
				case "si":
					this.parser = this.sharedStringXform;
					this.parser.parseOpen(node);
					return true;
				default: throw new Error(`Unexpected xml node in parseOpen: ${JSON.stringify(node)}`);
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					this.model.values.push(this.parser.model);
					this.model.count++;
					this.parser = void 0;
				}
				return true;
			}
			switch (name) {
				case "sst": return false;
				default: throw new Error(`Unexpected xml node in parseClose: ${name}`);
			}
		}
	};
	module.exports = SharedStringsXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/core/relationship-xform.js
var require_relationship_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var RelationshipXform = class extends BaseXform {
		render(xmlStream, model) {
			xmlStream.leafNode("Relationship", model);
		}
		parseOpen(node) {
			switch (node.name) {
				case "Relationship":
					this.model = node.attributes;
					return true;
				default: return false;
			}
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = RelationshipXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/core/relationships-xform.js
var require_relationships_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var XmlStream = require_xml_stream();
	var BaseXform = require_base_xform();
	var RelationshipXform = require_relationship_xform();
	var RelationshipsXform = class RelationshipsXform extends BaseXform {
		constructor() {
			super();
			this.map = { Relationship: new RelationshipXform() };
		}
		render(xmlStream, model) {
			model = model || this._values;
			xmlStream.openXml(XmlStream.StdDocAttributes);
			xmlStream.openNode("Relationships", RelationshipsXform.RELATIONSHIPS_ATTRIBUTES);
			model.forEach((relationship) => {
				this.map.Relationship.render(xmlStream, relationship);
			});
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "Relationships":
					this.model = [];
					return true;
				default:
					this.parser = this.map[node.name];
					if (this.parser) {
						this.parser.parseOpen(node);
						return true;
					}
					throw new Error(`Unexpected xml node in parseOpen: ${JSON.stringify(node)}`);
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					this.model.push(this.parser.model);
					this.parser = void 0;
				}
				return true;
			}
			switch (name) {
				case "Relationships": return false;
				default: throw new Error(`Unexpected xml node in parseClose: ${name}`);
			}
		}
	};
	RelationshipsXform.RELATIONSHIPS_ATTRIBUTES = { xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" };
	module.exports = RelationshipsXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/core/content-types-xform.js
var require_content_types_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var XmlStream = require_xml_stream();
	var BaseXform = require_base_xform();
	var ContentTypesXform = class ContentTypesXform extends BaseXform {
		render(xmlStream, model) {
			xmlStream.openXml(XmlStream.StdDocAttributes);
			xmlStream.openNode("Types", ContentTypesXform.PROPERTY_ATTRIBUTES);
			const mediaHash = {};
			(model.media || []).forEach((medium) => {
				if (medium.type === "image") {
					const imageType = medium.extension;
					if (!mediaHash[imageType]) {
						mediaHash[imageType] = true;
						xmlStream.leafNode("Default", {
							Extension: imageType,
							ContentType: `image/${imageType}`
						});
					}
				}
			});
			xmlStream.leafNode("Default", {
				Extension: "rels",
				ContentType: "application/vnd.openxmlformats-package.relationships+xml"
			});
			xmlStream.leafNode("Default", {
				Extension: "xml",
				ContentType: "application/xml"
			});
			xmlStream.leafNode("Override", {
				PartName: "/xl/workbook.xml",
				ContentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"
			});
			model.worksheets.forEach((worksheet) => {
				const name = `/xl/worksheets/sheet${worksheet.id}.xml`;
				xmlStream.leafNode("Override", {
					PartName: name,
					ContentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"
				});
			});
			xmlStream.leafNode("Override", {
				PartName: "/xl/theme/theme1.xml",
				ContentType: "application/vnd.openxmlformats-officedocument.theme+xml"
			});
			xmlStream.leafNode("Override", {
				PartName: "/xl/styles.xml",
				ContentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"
			});
			if (model.sharedStrings && model.sharedStrings.count) xmlStream.leafNode("Override", {
				PartName: "/xl/sharedStrings.xml",
				ContentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"
			});
			if (model.tables) model.tables.forEach((table) => {
				xmlStream.leafNode("Override", {
					PartName: `/xl/tables/${table.target}`,
					ContentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml"
				});
			});
			if (model.drawings) model.drawings.forEach((drawing) => {
				xmlStream.leafNode("Override", {
					PartName: `/xl/drawings/${drawing.name}.xml`,
					ContentType: "application/vnd.openxmlformats-officedocument.drawing+xml"
				});
			});
			if (model.commentRefs) {
				xmlStream.leafNode("Default", {
					Extension: "vml",
					ContentType: "application/vnd.openxmlformats-officedocument.vmlDrawing"
				});
				model.commentRefs.forEach(({ commentName }) => {
					xmlStream.leafNode("Override", {
						PartName: `/xl/${commentName}.xml`,
						ContentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml"
					});
				});
			}
			xmlStream.leafNode("Override", {
				PartName: "/docProps/core.xml",
				ContentType: "application/vnd.openxmlformats-package.core-properties+xml"
			});
			xmlStream.leafNode("Override", {
				PartName: "/docProps/app.xml",
				ContentType: "application/vnd.openxmlformats-officedocument.extended-properties+xml"
			});
			xmlStream.closeNode();
		}
		parseOpen() {
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	ContentTypesXform.PROPERTY_ATTRIBUTES = { xmlns: "http://schemas.openxmlformats.org/package/2006/content-types" };
	module.exports = ContentTypesXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/core/app-heading-pairs-xform.js
var require_app_heading_pairs_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var AppHeadingPairsXform = class extends BaseXform {
		render(xmlStream, model) {
			xmlStream.openNode("HeadingPairs");
			xmlStream.openNode("vt:vector", {
				size: 2,
				baseType: "variant"
			});
			xmlStream.openNode("vt:variant");
			xmlStream.leafNode("vt:lpstr", void 0, "Worksheets");
			xmlStream.closeNode();
			xmlStream.openNode("vt:variant");
			xmlStream.leafNode("vt:i4", void 0, model.length);
			xmlStream.closeNode();
			xmlStream.closeNode();
			xmlStream.closeNode();
		}
		parseOpen(node) {
			return node.name === "HeadingPairs";
		}
		parseText() {}
		parseClose(name) {
			return name !== "HeadingPairs";
		}
	};
	module.exports = AppHeadingPairsXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/core/app-titles-of-parts-xform.js
var require_app_titles_of_parts_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var AppTitlesOfPartsXform = class extends BaseXform {
		render(xmlStream, model) {
			xmlStream.openNode("TitlesOfParts");
			xmlStream.openNode("vt:vector", {
				size: model.length,
				baseType: "lpstr"
			});
			model.forEach((sheet) => {
				xmlStream.leafNode("vt:lpstr", void 0, sheet.name);
			});
			xmlStream.closeNode();
			xmlStream.closeNode();
		}
		parseOpen(node) {
			return node.name === "TitlesOfParts";
		}
		parseText() {}
		parseClose(name) {
			return name !== "TitlesOfParts";
		}
	};
	module.exports = AppTitlesOfPartsXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/core/app-xform.js
var require_app_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var XmlStream = require_xml_stream();
	var BaseXform = require_base_xform();
	var StringXform = require_string_xform();
	var AppHeadingPairsXform = require_app_heading_pairs_xform();
	var AppTitleOfPartsXform = require_app_titles_of_parts_xform();
	var AppXform = class AppXform extends BaseXform {
		constructor() {
			super();
			this.map = {
				Company: new StringXform({ tag: "Company" }),
				Manager: new StringXform({ tag: "Manager" }),
				HeadingPairs: new AppHeadingPairsXform(),
				TitleOfParts: new AppTitleOfPartsXform()
			};
		}
		render(xmlStream, model) {
			xmlStream.openXml(XmlStream.StdDocAttributes);
			xmlStream.openNode("Properties", AppXform.PROPERTY_ATTRIBUTES);
			xmlStream.leafNode("Application", void 0, "Microsoft Excel");
			xmlStream.leafNode("DocSecurity", void 0, "0");
			xmlStream.leafNode("ScaleCrop", void 0, "false");
			this.map.HeadingPairs.render(xmlStream, model.worksheets);
			this.map.TitleOfParts.render(xmlStream, model.worksheets);
			this.map.Company.render(xmlStream, model.company || "");
			this.map.Manager.render(xmlStream, model.manager);
			xmlStream.leafNode("LinksUpToDate", void 0, "false");
			xmlStream.leafNode("SharedDoc", void 0, "false");
			xmlStream.leafNode("HyperlinksChanged", void 0, "false");
			xmlStream.leafNode("AppVersion", void 0, "16.0300");
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "Properties": return true;
				default:
					this.parser = this.map[node.name];
					if (this.parser) {
						this.parser.parseOpen(node);
						return true;
					}
					return false;
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case "Properties":
					this.model = {
						worksheets: this.map.TitleOfParts.model,
						company: this.map.Company.model,
						manager: this.map.Manager.model
					};
					return false;
				default: return true;
			}
		}
	};
	AppXform.DateFormat = function(dt) {
		return dt.toISOString().replace(/[.]\d{3,6}/, "");
	};
	AppXform.DateAttrs = { "xsi:type": "dcterms:W3CDTF" };
	AppXform.PROPERTY_ATTRIBUTES = {
		xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
		"xmlns:vt": "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
	};
	module.exports = AppXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/book/defined-name-xform.js
var require_defined_name_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var colCache = require_col_cache();
	var DefinedNamesXform = class extends BaseXform {
		render(xmlStream, model) {
			xmlStream.openNode("definedName", {
				name: model.name,
				localSheetId: model.localSheetId
			});
			xmlStream.writeText(model.ranges.join(","));
			xmlStream.closeNode();
		}
		parseOpen(node) {
			switch (node.name) {
				case "definedName":
					this._parsedName = node.attributes.name;
					this._parsedLocalSheetId = node.attributes.localSheetId;
					this._parsedText = [];
					return true;
				default: return false;
			}
		}
		parseText(text) {
			this._parsedText.push(text);
		}
		parseClose() {
			this.model = {
				name: this._parsedName,
				ranges: extractRanges(this._parsedText.join(""))
			};
			if (this._parsedLocalSheetId !== void 0) this.model.localSheetId = parseInt(this._parsedLocalSheetId, 10);
			return false;
		}
	};
	function isValidRange(range) {
		try {
			colCache.decodeEx(range);
			return true;
		} catch (err) {
			return false;
		}
	}
	function extractRanges(parsedText) {
		const ranges = [];
		let quotesOpened = false;
		let last = "";
		parsedText.split(",").forEach((item) => {
			if (!item) return;
			const quotes = (item.match(/'/g) || []).length;
			if (!quotes) {
				if (quotesOpened) last += `${item},`;
				else if (isValidRange(item)) ranges.push(item);
				return;
			}
			const quotesEven = quotes % 2 === 0;
			if (!quotesOpened && quotesEven && isValidRange(item)) ranges.push(item);
			else if (quotesOpened && !quotesEven) {
				quotesOpened = false;
				if (isValidRange(last + item)) ranges.push(last + item);
				last = "";
			} else {
				quotesOpened = true;
				last += `${item},`;
			}
		});
		return ranges;
	}
	module.exports = DefinedNamesXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/book/sheet-xform.js
var require_sheet_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utils = require_utils$2();
	var BaseXform = require_base_xform();
	var WorksheetXform = class extends BaseXform {
		render(xmlStream, model) {
			xmlStream.leafNode("sheet", {
				sheetId: model.id,
				name: model.name,
				state: model.state,
				"r:id": model.rId
			});
		}
		parseOpen(node) {
			if (node.name === "sheet") {
				this.model = {
					name: utils.xmlDecode(node.attributes.name),
					id: parseInt(node.attributes.sheetId, 10),
					state: node.attributes.state,
					rId: node.attributes["r:id"]
				};
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = WorksheetXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/book/workbook-view-xform.js
var require_workbook_view_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var WorkbookViewXform = class extends BaseXform {
		render(xmlStream, model) {
			const attributes = {
				xWindow: model.x || 0,
				yWindow: model.y || 0,
				windowWidth: model.width || 12e3,
				windowHeight: model.height || 24e3,
				firstSheet: model.firstSheet,
				activeTab: model.activeTab
			};
			if (model.visibility && model.visibility !== "visible") attributes.visibility = model.visibility;
			xmlStream.leafNode("workbookView", attributes);
		}
		parseOpen(node) {
			if (node.name === "workbookView") {
				const model = this.model = {};
				const addS = function(name, value, dflt) {
					const s = value !== void 0 ? model[name] = value : dflt;
					if (s !== void 0) model[name] = s;
				};
				const addN = function(name, value, dflt) {
					const n = value !== void 0 ? model[name] = parseInt(value, 10) : dflt;
					if (n !== void 0) model[name] = n;
				};
				addN("x", node.attributes.xWindow, 0);
				addN("y", node.attributes.yWindow, 0);
				addN("width", node.attributes.windowWidth, 25e3);
				addN("height", node.attributes.windowHeight, 1e4);
				addS("visibility", node.attributes.visibility, "visible");
				addN("activeTab", node.attributes.activeTab, void 0);
				addN("firstSheet", node.attributes.firstSheet, void 0);
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = WorkbookViewXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/book/workbook-properties-xform.js
var require_workbook_properties_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var WorksheetPropertiesXform = class extends BaseXform {
		render(xmlStream, model) {
			xmlStream.leafNode("workbookPr", {
				date1904: model.date1904 ? 1 : void 0,
				defaultThemeVersion: 164011,
				filterPrivacy: 1
			});
		}
		parseOpen(node) {
			if (node.name === "workbookPr") {
				this.model = { date1904: node.attributes.date1904 === "1" };
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = WorksheetPropertiesXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/book/workbook-calc-properties-xform.js
var require_workbook_calc_properties_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var WorkbookCalcPropertiesXform = class extends BaseXform {
		render(xmlStream, model) {
			xmlStream.leafNode("calcPr", {
				calcId: 171027,
				fullCalcOnLoad: model.fullCalcOnLoad ? 1 : void 0
			});
		}
		parseOpen(node) {
			if (node.name === "calcPr") {
				this.model = {};
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = WorkbookCalcPropertiesXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/book/workbook-xform.js
var require_workbook_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var colCache = require_col_cache();
	var XmlStream = require_xml_stream();
	var BaseXform = require_base_xform();
	var StaticXform = require_static_xform();
	var ListXform = require_list_xform();
	var DefinedNameXform = require_defined_name_xform();
	var SheetXform = require_sheet_xform();
	var WorkbookViewXform = require_workbook_view_xform();
	var WorkbookPropertiesXform = require_workbook_properties_xform();
	var WorkbookCalcPropertiesXform = require_workbook_calc_properties_xform();
	var WorkbookXform = class WorkbookXform extends BaseXform {
		constructor() {
			super();
			this.map = {
				fileVersion: WorkbookXform.STATIC_XFORMS.fileVersion,
				workbookPr: new WorkbookPropertiesXform(),
				bookViews: new ListXform({
					tag: "bookViews",
					count: false,
					childXform: new WorkbookViewXform()
				}),
				sheets: new ListXform({
					tag: "sheets",
					count: false,
					childXform: new SheetXform()
				}),
				definedNames: new ListXform({
					tag: "definedNames",
					count: false,
					childXform: new DefinedNameXform()
				}),
				calcPr: new WorkbookCalcPropertiesXform()
			};
		}
		prepare(model) {
			model.sheets = model.worksheets;
			const printAreas = [];
			let index = 0;
			model.sheets.forEach((sheet) => {
				if (sheet.pageSetup && sheet.pageSetup.printArea) sheet.pageSetup.printArea.split("&&").forEach((printArea) => {
					const printAreaComponents = printArea.split(":");
					const definedName = {
						name: "_xlnm.Print_Area",
						ranges: [`'${sheet.name}'!$${printAreaComponents[0]}:$${printAreaComponents[1]}`],
						localSheetId: index
					};
					printAreas.push(definedName);
				});
				if (sheet.pageSetup && (sheet.pageSetup.printTitlesRow || sheet.pageSetup.printTitlesColumn)) {
					const ranges = [];
					if (sheet.pageSetup.printTitlesColumn) {
						const titlesColumns = sheet.pageSetup.printTitlesColumn.split(":");
						ranges.push(`'${sheet.name}'!$${titlesColumns[0]}:$${titlesColumns[1]}`);
					}
					if (sheet.pageSetup.printTitlesRow) {
						const titlesRows = sheet.pageSetup.printTitlesRow.split(":");
						ranges.push(`'${sheet.name}'!$${titlesRows[0]}:$${titlesRows[1]}`);
					}
					const definedName = {
						name: "_xlnm.Print_Titles",
						ranges,
						localSheetId: index
					};
					printAreas.push(definedName);
				}
				index++;
			});
			if (printAreas.length) model.definedNames = model.definedNames.concat(printAreas);
			(model.media || []).forEach((medium, i) => {
				medium.name = medium.type + (i + 1);
			});
		}
		render(xmlStream, model) {
			xmlStream.openXml(XmlStream.StdDocAttributes);
			xmlStream.openNode("workbook", WorkbookXform.WORKBOOK_ATTRIBUTES);
			this.map.fileVersion.render(xmlStream);
			this.map.workbookPr.render(xmlStream, model.properties);
			this.map.bookViews.render(xmlStream, model.views);
			this.map.sheets.render(xmlStream, model.sheets);
			this.map.definedNames.render(xmlStream, model.definedNames);
			this.map.calcPr.render(xmlStream, model.calcProperties);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "workbook": return true;
				default:
					this.parser = this.map[node.name];
					if (this.parser) this.parser.parseOpen(node);
					return true;
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case "workbook":
					this.model = {
						sheets: this.map.sheets.model,
						properties: this.map.workbookPr.model || {},
						views: this.map.bookViews.model,
						calcProperties: {}
					};
					if (this.map.definedNames.model) this.model.definedNames = this.map.definedNames.model;
					return false;
				default: return true;
			}
		}
		reconcile(model) {
			const rels = (model.workbookRels || []).reduce((map, rel) => {
				map[rel.Id] = rel;
				return map;
			}, {});
			const worksheets = [];
			let worksheet;
			let index = 0;
			(model.sheets || []).forEach((sheet) => {
				const rel = rels[sheet.rId];
				if (!rel) return;
				worksheet = model.worksheetHash[`xl/${rel.Target.replace(/^(\s|\/xl\/)+/, "")}`];
				if (worksheet) {
					worksheet.name = sheet.name;
					worksheet.id = sheet.id;
					worksheet.state = sheet.state;
					worksheets[index++] = worksheet;
				}
			});
			const definedNames = [];
			_.each(model.definedNames, (definedName) => {
				if (definedName.name === "_xlnm.Print_Area") {
					worksheet = worksheets[definedName.localSheetId];
					if (worksheet) {
						if (!worksheet.pageSetup) worksheet.pageSetup = {};
						const range = colCache.decodeEx(definedName.ranges[0]);
						worksheet.pageSetup.printArea = worksheet.pageSetup.printArea ? `${worksheet.pageSetup.printArea}&&${range.dimensions}` : range.dimensions;
					}
				} else if (definedName.name === "_xlnm.Print_Titles") {
					worksheet = worksheets[definedName.localSheetId];
					if (worksheet) {
						if (!worksheet.pageSetup) worksheet.pageSetup = {};
						const rangeString = definedName.ranges.join(",");
						const dollarRegex = /\$/g;
						const rowRangeMatches = rangeString.match(/\$\d+:\$\d+/);
						if (rowRangeMatches && rowRangeMatches.length) {
							const range = rowRangeMatches[0];
							worksheet.pageSetup.printTitlesRow = range.replace(dollarRegex, "");
						}
						const columnRangeMatches = rangeString.match(/\$[A-Z]+:\$[A-Z]+/);
						if (columnRangeMatches && columnRangeMatches.length) {
							const range = columnRangeMatches[0];
							worksheet.pageSetup.printTitlesColumn = range.replace(dollarRegex, "");
						}
					}
				} else definedNames.push(definedName);
			});
			model.definedNames = definedNames;
			model.media.forEach((media, i) => {
				media.index = i;
			});
		}
	};
	WorkbookXform.WORKBOOK_ATTRIBUTES = {
		xmlns: "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
		"xmlns:r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
		"xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
		"mc:Ignorable": "x15",
		"xmlns:x15": "http://schemas.microsoft.com/office/spreadsheetml/2010/11/main"
	};
	WorkbookXform.STATIC_XFORMS = { fileVersion: new StaticXform({
		tag: "fileVersion",
		$: {
			appName: "xl",
			lastEdited: 5,
			lowestEdited: 5,
			rupBuild: 9303
		}
	}) };
	module.exports = WorkbookXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/rel-type.js
var require_rel_type = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		OfficeDocument: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument",
		Worksheet: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet",
		CalcChain: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/calcChain",
		SharedStrings: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings",
		Styles: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles",
		Theme: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme",
		Hyperlink: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
		Image: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image",
		CoreProperties: "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties",
		ExtenderProperties: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties",
		Comments: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments",
		VmlDrawing: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/vmlDrawing",
		Table: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/table"
	};
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/merges.js
var require_merges = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var Range = require_range();
	var colCache = require_col_cache();
	var Enums = require_enums();
	var Merges = class {
		constructor() {
			this.merges = {};
		}
		add(merge) {
			if (this.merges[merge.master]) this.merges[merge.master].expandToAddress(merge.address);
			else {
				const range = `${merge.master}:${merge.address}`;
				this.merges[merge.master] = new Range(range);
			}
		}
		get mergeCells() {
			return _.map(this.merges, (merge) => merge.range);
		}
		reconcile(mergeCells, rows) {
			_.each(mergeCells, (merge) => {
				const dimensions = colCache.decode(merge);
				for (let i = dimensions.top; i <= dimensions.bottom; i++) {
					const row = rows[i - 1];
					for (let j = dimensions.left; j <= dimensions.right; j++) {
						const cell = row.cells[j - 1];
						if (!cell) row.cells[j] = {
							type: Enums.ValueType.Null,
							address: colCache.encodeAddress(i, j)
						};
						else if (cell.type === Enums.ValueType.Merge) cell.master = dimensions.tl;
					}
				}
			});
		}
		getMasterAddress(address) {
			const range = this.hash[address];
			return range && range.tl;
		}
	};
	module.exports = Merges;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cell-xform.js
var require_cell_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utils = require_utils$2();
	var BaseXform = require_base_xform();
	var Range = require_range();
	var Enums = require_enums();
	var RichTextXform = require_rich_text_xform();
	function getValueType(v) {
		if (v === null || v === void 0) return Enums.ValueType.Null;
		if (v instanceof String || typeof v === "string") return Enums.ValueType.String;
		if (typeof v === "number") return Enums.ValueType.Number;
		if (typeof v === "boolean") return Enums.ValueType.Boolean;
		if (v instanceof Date) return Enums.ValueType.Date;
		if (v.text && v.hyperlink) return Enums.ValueType.Hyperlink;
		if (v.formula) return Enums.ValueType.Formula;
		if (v.error) return Enums.ValueType.Error;
		throw new Error("I could not understand type of value");
	}
	function getEffectiveCellType(cell) {
		switch (cell.type) {
			case Enums.ValueType.Formula: return getValueType(cell.result);
			default: return cell.type;
		}
	}
	var CellXform = class extends BaseXform {
		constructor() {
			super();
			this.richTextXForm = new RichTextXform();
		}
		get tag() {
			return "c";
		}
		prepare(model, options) {
			const styleId = options.styles.addStyleModel(model.style || {}, getEffectiveCellType(model));
			if (styleId) model.styleId = styleId;
			if (model.comment) options.comments.push({
				...model.comment,
				ref: model.address
			});
			switch (model.type) {
				case Enums.ValueType.String:
				case Enums.ValueType.RichText:
					if (options.sharedStrings) model.ssId = options.sharedStrings.add(model.value);
					break;
				case Enums.ValueType.Date:
					if (options.date1904) model.date1904 = true;
					break;
				case Enums.ValueType.Hyperlink:
					if (options.sharedStrings && model.text !== void 0 && model.text !== null) model.ssId = options.sharedStrings.add(model.text);
					options.hyperlinks.push({
						address: model.address,
						target: model.hyperlink,
						tooltip: model.tooltip
					});
					break;
				case Enums.ValueType.Merge:
					options.merges.add(model);
					break;
				case Enums.ValueType.Formula:
					if (options.date1904) model.date1904 = true;
					if (model.shareType === "shared") model.si = options.siFormulae++;
					if (model.formula) options.formulae[model.address] = model;
					else if (model.sharedFormula) {
						const master = options.formulae[model.sharedFormula];
						if (!master) throw new Error(`Shared Formula master must exist above and or left of clone for cell ${model.address}`);
						if (master.si === void 0) {
							master.shareType = "shared";
							master.si = options.siFormulae++;
							master.range = new Range(master.address, model.address);
						} else if (master.range) master.range.expandToAddress(model.address);
						model.si = master.si;
					}
			}
		}
		renderFormula(xmlStream, model) {
			let attrs = null;
			switch (model.shareType) {
				case "shared":
					attrs = {
						t: "shared",
						ref: model.ref || model.range.range,
						si: model.si
					};
					break;
				case "array":
					attrs = {
						t: "array",
						ref: model.ref
					};
					break;
				default: if (model.si !== void 0) attrs = {
					t: "shared",
					si: model.si
				};
			}
			switch (getValueType(model.result)) {
				case Enums.ValueType.Null:
					xmlStream.leafNode("f", attrs, model.formula);
					break;
				case Enums.ValueType.String:
					xmlStream.addAttribute("t", "str");
					xmlStream.leafNode("f", attrs, model.formula);
					xmlStream.leafNode("v", null, model.result);
					break;
				case Enums.ValueType.Number:
					xmlStream.leafNode("f", attrs, model.formula);
					xmlStream.leafNode("v", null, model.result);
					break;
				case Enums.ValueType.Boolean:
					xmlStream.addAttribute("t", "b");
					xmlStream.leafNode("f", attrs, model.formula);
					xmlStream.leafNode("v", null, model.result ? 1 : 0);
					break;
				case Enums.ValueType.Error:
					xmlStream.addAttribute("t", "e");
					xmlStream.leafNode("f", attrs, model.formula);
					xmlStream.leafNode("v", null, model.result.error);
					break;
				case Enums.ValueType.Date:
					xmlStream.leafNode("f", attrs, model.formula);
					xmlStream.leafNode("v", null, utils.dateToExcel(model.result, model.date1904));
					break;
				default: throw new Error("I could not understand type of value");
			}
		}
		render(xmlStream, model) {
			if (model.type === Enums.ValueType.Null && !model.styleId) return;
			xmlStream.openNode("c");
			xmlStream.addAttribute("r", model.address);
			if (model.styleId) xmlStream.addAttribute("s", model.styleId);
			switch (model.type) {
				case Enums.ValueType.Null: break;
				case Enums.ValueType.Number:
					xmlStream.leafNode("v", null, model.value);
					break;
				case Enums.ValueType.Boolean:
					xmlStream.addAttribute("t", "b");
					xmlStream.leafNode("v", null, model.value ? "1" : "0");
					break;
				case Enums.ValueType.Error:
					xmlStream.addAttribute("t", "e");
					xmlStream.leafNode("v", null, model.value.error);
					break;
				case Enums.ValueType.String:
				case Enums.ValueType.RichText:
					if (model.ssId !== void 0) {
						xmlStream.addAttribute("t", "s");
						xmlStream.leafNode("v", null, model.ssId);
					} else if (model.value && model.value.richText) {
						xmlStream.addAttribute("t", "inlineStr");
						xmlStream.openNode("is");
						model.value.richText.forEach((text) => {
							this.richTextXForm.render(xmlStream, text);
						});
						xmlStream.closeNode("is");
					} else {
						xmlStream.addAttribute("t", "str");
						xmlStream.leafNode("v", null, model.value);
					}
					break;
				case Enums.ValueType.Date:
					xmlStream.leafNode("v", null, utils.dateToExcel(model.value, model.date1904));
					break;
				case Enums.ValueType.Hyperlink:
					if (model.ssId !== void 0) {
						xmlStream.addAttribute("t", "s");
						xmlStream.leafNode("v", null, model.ssId);
					} else {
						xmlStream.addAttribute("t", "str");
						xmlStream.leafNode("v", null, model.text);
					}
					break;
				case Enums.ValueType.Formula:
					this.renderFormula(xmlStream, model);
					break;
				case Enums.ValueType.Merge:
			}
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "c":
					this.model = { address: node.attributes.r };
					this.t = node.attributes.t;
					if (node.attributes.s) this.model.styleId = parseInt(node.attributes.s, 10);
					return true;
				case "f":
					this.currentNode = "f";
					this.model.si = node.attributes.si;
					this.model.shareType = node.attributes.t;
					this.model.ref = node.attributes.ref;
					return true;
				case "v":
					this.currentNode = "v";
					return true;
				case "t":
					this.currentNode = "t";
					return true;
				case "r":
					this.parser = this.richTextXForm;
					this.parser.parseOpen(node);
					return true;
				default: return false;
			}
		}
		parseText(text) {
			if (this.parser) {
				this.parser.parseText(text);
				return;
			}
			switch (this.currentNode) {
				case "f":
					this.model.formula = this.model.formula ? this.model.formula + text : text;
					break;
				case "v":
				case "t": if (this.model.value && this.model.value.richText) this.model.value.richText.text = this.model.value.richText.text ? this.model.value.richText.text + text : text;
				else this.model.value = this.model.value ? this.model.value + text : text;
			}
		}
		parseClose(name) {
			switch (name) {
				case "c": {
					const { model } = this;
					if (model.formula || model.shareType) {
						model.type = Enums.ValueType.Formula;
						if (model.value) {
							if (this.t === "str") model.result = utils.xmlDecode(model.value);
							else if (this.t === "b") model.result = parseInt(model.value, 10) !== 0;
							else if (this.t === "e") model.result = { error: model.value };
							else model.result = parseFloat(model.value);
							model.value = void 0;
						}
					} else if (model.value !== void 0) switch (this.t) {
						case "s":
							model.type = Enums.ValueType.String;
							model.value = parseInt(model.value, 10);
							break;
						case "str":
							model.type = Enums.ValueType.String;
							model.value = utils.xmlDecode(model.value);
							break;
						case "inlineStr":
							model.type = Enums.ValueType.String;
							break;
						case "b":
							model.type = Enums.ValueType.Boolean;
							model.value = parseInt(model.value, 10) !== 0;
							break;
						case "e":
							model.type = Enums.ValueType.Error;
							model.value = { error: model.value };
							break;
						default:
							model.type = Enums.ValueType.Number;
							model.value = parseFloat(model.value);
					}
					else if (model.styleId) model.type = Enums.ValueType.Null;
					else model.type = Enums.ValueType.Merge;
					return false;
				}
				case "f":
				case "v":
				case "is":
					this.currentNode = void 0;
					return true;
				case "t":
					if (this.parser) {
						this.parser.parseClose(name);
						return true;
					}
					this.currentNode = void 0;
					return true;
				case "r":
					this.model.value = this.model.value || {};
					this.model.value.richText = this.model.value.richText || [];
					this.model.value.richText.push(this.parser.model);
					this.parser = void 0;
					this.currentNode = void 0;
					return true;
				default:
					if (this.parser) {
						this.parser.parseClose(name);
						return true;
					}
					return false;
			}
		}
		reconcile(model, options) {
			const style = model.styleId && options.styles && options.styles.getStyleModel(model.styleId);
			if (style) model.style = style;
			if (model.styleId !== void 0) model.styleId = void 0;
			switch (model.type) {
				case Enums.ValueType.String:
					if (typeof model.value === "number") {
						if (options.sharedStrings) model.value = options.sharedStrings.getString(model.value);
					}
					if (model.value.richText) model.type = Enums.ValueType.RichText;
					break;
				case Enums.ValueType.Number:
					if (style && utils.isDateFmt(style.numFmt)) {
						model.type = Enums.ValueType.Date;
						model.value = utils.excelToDate(model.value, options.date1904);
					}
					break;
				case Enums.ValueType.Formula:
					if (model.result !== void 0 && style && utils.isDateFmt(style.numFmt)) model.result = utils.excelToDate(model.result, options.date1904);
					if (model.shareType === "shared") {
						if (model.ref) options.formulae[model.si] = model.address;
						else {
							model.sharedFormula = options.formulae[model.si];
							delete model.shareType;
						}
						delete model.si;
					}
			}
			const hyperlink = options.hyperlinkMap[model.address];
			if (hyperlink) {
				if (model.type === Enums.ValueType.Formula) {
					model.text = model.result;
					model.result = void 0;
				} else {
					model.text = model.value;
					model.value = void 0;
				}
				model.type = Enums.ValueType.Hyperlink;
				model.hyperlink = hyperlink;
			}
			const comment = options.commentsMap && options.commentsMap[model.address];
			if (comment) model.comment = comment;
		}
	};
	module.exports = CellXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/row-xform.js
var require_row_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var utils = require_utils$2();
	var CellXform = require_cell_xform();
	var RowXform = class extends BaseXform {
		constructor(options) {
			super();
			this.maxItems = options && options.maxItems;
			this.map = { c: new CellXform() };
		}
		get tag() {
			return "row";
		}
		prepare(model, options) {
			const styleId = options.styles.addStyleModel(model.style);
			if (styleId) model.styleId = styleId;
			const cellXform = this.map.c;
			model.cells.forEach((cellModel) => {
				cellXform.prepare(cellModel, options);
			});
		}
		render(xmlStream, model, options) {
			xmlStream.openNode("row");
			xmlStream.addAttribute("r", model.number);
			if (model.height) {
				xmlStream.addAttribute("ht", model.height);
				xmlStream.addAttribute("customHeight", "1");
			}
			if (model.hidden) xmlStream.addAttribute("hidden", "1");
			if (model.min > 0 && model.max > 0 && model.min <= model.max) xmlStream.addAttribute("spans", `${model.min}:${model.max}`);
			if (model.styleId) {
				xmlStream.addAttribute("s", model.styleId);
				xmlStream.addAttribute("customFormat", "1");
			}
			xmlStream.addAttribute("x14ac:dyDescent", "0.25");
			if (model.outlineLevel) xmlStream.addAttribute("outlineLevel", model.outlineLevel);
			if (model.collapsed) xmlStream.addAttribute("collapsed", "1");
			const cellXform = this.map.c;
			model.cells.forEach((cellModel) => {
				cellXform.render(xmlStream, cellModel, options);
			});
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			if (node.name === "row") {
				this.numRowsSeen += 1;
				const spans = node.attributes.spans ? node.attributes.spans.split(":").map((span) => parseInt(span, 10)) : [void 0, void 0];
				const model = this.model = {
					number: parseInt(node.attributes.r, 10),
					min: spans[0],
					max: spans[1],
					cells: []
				};
				if (node.attributes.s) model.styleId = parseInt(node.attributes.s, 10);
				if (utils.parseBoolean(node.attributes.hidden)) model.hidden = true;
				if (utils.parseBoolean(node.attributes.bestFit)) model.bestFit = true;
				if (node.attributes.ht) model.height = parseFloat(node.attributes.ht);
				if (node.attributes.outlineLevel) model.outlineLevel = parseInt(node.attributes.outlineLevel, 10);
				if (utils.parseBoolean(node.attributes.collapsed)) model.collapsed = true;
				return true;
			}
			this.parser = this.map[node.name];
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			return false;
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					this.model.cells.push(this.parser.model);
					if (this.maxItems && this.model.cells.length > this.maxItems) throw new Error(`Max column count (${this.maxItems}) exceeded`);
					this.parser = void 0;
				}
				return true;
			}
			return false;
		}
		reconcile(model, options) {
			model.style = model.styleId ? options.styles.getStyleModel(model.styleId) : {};
			if (model.styleId !== void 0) model.styleId = void 0;
			const cellXform = this.map.c;
			model.cells.forEach((cellModel) => {
				cellXform.reconcile(cellModel, options);
			});
		}
	};
	module.exports = RowXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/col-xform.js
var require_col_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utils = require_utils$2();
	var BaseXform = require_base_xform();
	var ColXform = class extends BaseXform {
		get tag() {
			return "col";
		}
		prepare(model, options) {
			const styleId = options.styles.addStyleModel(model.style || {});
			if (styleId) model.styleId = styleId;
		}
		render(xmlStream, model) {
			xmlStream.openNode("col");
			xmlStream.addAttribute("min", model.min);
			xmlStream.addAttribute("max", model.max);
			if (model.width) xmlStream.addAttribute("width", model.width);
			if (model.styleId) xmlStream.addAttribute("style", model.styleId);
			if (model.hidden) xmlStream.addAttribute("hidden", "1");
			if (model.bestFit) xmlStream.addAttribute("bestFit", "1");
			if (model.outlineLevel) xmlStream.addAttribute("outlineLevel", model.outlineLevel);
			if (model.collapsed) xmlStream.addAttribute("collapsed", "1");
			xmlStream.addAttribute("customWidth", "1");
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (node.name === "col") {
				const model = this.model = {
					min: parseInt(node.attributes.min || "0", 10),
					max: parseInt(node.attributes.max || "0", 10),
					width: node.attributes.width === void 0 ? void 0 : parseFloat(node.attributes.width || "0")
				};
				if (node.attributes.style) model.styleId = parseInt(node.attributes.style, 10);
				if (utils.parseBoolean(node.attributes.hidden)) model.hidden = true;
				if (utils.parseBoolean(node.attributes.bestFit)) model.bestFit = true;
				if (node.attributes.outlineLevel) model.outlineLevel = parseInt(node.attributes.outlineLevel, 10);
				if (utils.parseBoolean(node.attributes.collapsed)) model.collapsed = true;
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
		reconcile(model, options) {
			if (model.styleId) model.style = options.styles.getStyleModel(model.styleId);
		}
	};
	module.exports = ColXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/dimension-xform.js
var require_dimension_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var DimensionXform = class extends BaseXform {
		get tag() {
			return "dimension";
		}
		render(xmlStream, model) {
			if (model) xmlStream.leafNode("dimension", { ref: model });
		}
		parseOpen(node) {
			if (node.name === "dimension") {
				this.model = node.attributes.ref;
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = DimensionXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/hyperlink-xform.js
var require_hyperlink_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var HyperlinkXform = class extends BaseXform {
		get tag() {
			return "hyperlink";
		}
		render(xmlStream, model) {
			if (this.isInternalLink(model)) xmlStream.leafNode("hyperlink", {
				ref: model.address,
				"r:id": model.rId,
				tooltip: model.tooltip,
				location: model.target
			});
			else xmlStream.leafNode("hyperlink", {
				ref: model.address,
				"r:id": model.rId,
				tooltip: model.tooltip
			});
		}
		parseOpen(node) {
			if (node.name === "hyperlink") {
				this.model = {
					address: node.attributes.ref,
					rId: node.attributes["r:id"],
					tooltip: node.attributes.tooltip
				};
				if (node.attributes.location) this.model.target = node.attributes.location;
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
		isInternalLink(model) {
			return model.target && /^[^!]+![a-zA-Z]+[\d]+$/.test(model.target);
		}
	};
	module.exports = HyperlinkXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/merge-cell-xform.js
var require_merge_cell_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var MergeCellXform = class extends BaseXform {
		get tag() {
			return "mergeCell";
		}
		render(xmlStream, model) {
			xmlStream.leafNode("mergeCell", { ref: model });
		}
		parseOpen(node) {
			if (node.name === "mergeCell") {
				this.model = node.attributes.ref;
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = MergeCellXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/data-validations-xform.js
var require_data_validations_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var utils = require_utils$2();
	var colCache = require_col_cache();
	var BaseXform = require_base_xform();
	var Range = require_range();
	function assign(definedName, attributes, name, defaultValue) {
		const value = attributes[name];
		if (value !== void 0) definedName[name] = value;
		else if (defaultValue !== void 0) definedName[name] = defaultValue;
	}
	function assignBool(definedName, attributes, name, defaultValue) {
		const value = attributes[name];
		if (value !== void 0) definedName[name] = utils.parseBoolean(value);
		else if (defaultValue !== void 0) definedName[name] = defaultValue;
	}
	function optimiseDataValidations(model) {
		const dvList = _.map(model, (dataValidation, address) => ({
			address,
			dataValidation,
			marked: false
		})).sort((a, b) => _.strcmp(a.address, b.address));
		const dvMap = _.keyBy(dvList, "address");
		const matchCol = (addr, height, col) => {
			for (let i = 0; i < height; i++) {
				const otherAddress = colCache.encodeAddress(addr.row + i, col);
				if (!model[otherAddress] || !_.isEqual(model[addr.address], model[otherAddress])) return false;
			}
			return true;
		};
		return dvList.map((dv) => {
			if (!dv.marked) {
				const addr = colCache.decodeEx(dv.address);
				if (addr.dimensions) {
					dvMap[addr.dimensions].marked = true;
					return {
						...dv.dataValidation,
						sqref: dv.address
					};
				}
				let height = 1;
				let otherAddress = colCache.encodeAddress(addr.row + height, addr.col);
				while (model[otherAddress] && _.isEqual(dv.dataValidation, model[otherAddress])) {
					height++;
					otherAddress = colCache.encodeAddress(addr.row + height, addr.col);
				}
				let width = 1;
				while (matchCol(addr, height, addr.col + width)) width++;
				for (let i = 0; i < height; i++) for (let j = 0; j < width; j++) {
					otherAddress = colCache.encodeAddress(addr.row + i, addr.col + j);
					dvMap[otherAddress].marked = true;
				}
				if (height > 1 || width > 1) {
					const bottom = addr.row + (height - 1);
					const right = addr.col + (width - 1);
					return {
						...dv.dataValidation,
						sqref: `${dv.address}:${colCache.encodeAddress(bottom, right)}`
					};
				}
				return {
					...dv.dataValidation,
					sqref: dv.address
				};
			}
			return null;
		}).filter(Boolean);
	}
	var DataValidationsXform = class extends BaseXform {
		get tag() {
			return "dataValidations";
		}
		render(xmlStream, model) {
			const optimizedModel = optimiseDataValidations(model);
			if (optimizedModel.length) {
				xmlStream.openNode("dataValidations", { count: optimizedModel.length });
				optimizedModel.forEach((value) => {
					xmlStream.openNode("dataValidation");
					if (value.type !== "any") {
						xmlStream.addAttribute("type", value.type);
						if (value.operator && value.type !== "list" && value.operator !== "between") xmlStream.addAttribute("operator", value.operator);
						if (value.allowBlank) xmlStream.addAttribute("allowBlank", "1");
					}
					if (value.showInputMessage) xmlStream.addAttribute("showInputMessage", "1");
					if (value.promptTitle) xmlStream.addAttribute("promptTitle", value.promptTitle);
					if (value.prompt) xmlStream.addAttribute("prompt", value.prompt);
					if (value.showErrorMessage) xmlStream.addAttribute("showErrorMessage", "1");
					if (value.errorStyle) xmlStream.addAttribute("errorStyle", value.errorStyle);
					if (value.errorTitle) xmlStream.addAttribute("errorTitle", value.errorTitle);
					if (value.error) xmlStream.addAttribute("error", value.error);
					xmlStream.addAttribute("sqref", value.sqref);
					(value.formulae || []).forEach((formula, index) => {
						xmlStream.openNode(`formula${index + 1}`);
						if (value.type === "date") xmlStream.writeText(utils.dateToExcel(new Date(formula)));
						else xmlStream.writeText(formula);
						xmlStream.closeNode();
					});
					xmlStream.closeNode();
				});
				xmlStream.closeNode();
			}
		}
		parseOpen(node) {
			switch (node.name) {
				case "dataValidations":
					this.model = {};
					return true;
				case "dataValidation": {
					this._address = node.attributes.sqref;
					const dataValidation = {
						type: node.attributes.type || "any",
						formulae: []
					};
					if (node.attributes.type) assignBool(dataValidation, node.attributes, "allowBlank");
					assignBool(dataValidation, node.attributes, "showInputMessage");
					assignBool(dataValidation, node.attributes, "showErrorMessage");
					switch (dataValidation.type) {
						case "any":
						case "list":
						case "custom": break;
						default: assign(dataValidation, node.attributes, "operator", "between");
					}
					assign(dataValidation, node.attributes, "promptTitle");
					assign(dataValidation, node.attributes, "prompt");
					assign(dataValidation, node.attributes, "errorStyle");
					assign(dataValidation, node.attributes, "errorTitle");
					assign(dataValidation, node.attributes, "error");
					this._dataValidation = dataValidation;
					return true;
				}
				case "formula1":
				case "formula2":
					this._formula = [];
					return true;
				default: return false;
			}
		}
		parseText(text) {
			if (this._formula) this._formula.push(text);
		}
		parseClose(name) {
			switch (name) {
				case "dataValidations": return false;
				case "dataValidation":
					if (!this._dataValidation.formulae || !this._dataValidation.formulae.length) {
						delete this._dataValidation.formulae;
						delete this._dataValidation.operator;
					}
					(this._address.split(/\s+/g) || []).forEach((addr) => {
						if (addr.includes(":")) new Range(addr).forEachAddress((address) => {
							this.model[address] = this._dataValidation;
						});
						else this.model[addr] = this._dataValidation;
					});
					return true;
				case "formula1":
				case "formula2": {
					let formula = this._formula.join("");
					switch (this._dataValidation.type) {
						case "whole":
						case "textLength":
							formula = parseInt(formula, 10);
							break;
						case "decimal":
							formula = parseFloat(formula);
							break;
						case "date": formula = utils.excelToDate(parseFloat(formula));
					}
					this._dataValidation.formulae.push(formula);
					this._formula = void 0;
					return true;
				}
				default: return true;
			}
		}
	};
	module.exports = DataValidationsXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/page-setup-properties-xform.js
var require_page_setup_properties_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var PageSetupPropertiesXform = class extends BaseXform {
		get tag() {
			return "pageSetUpPr";
		}
		render(xmlStream, model) {
			if (model && model.fitToPage) {
				xmlStream.leafNode(this.tag, { fitToPage: model.fitToPage ? "1" : void 0 });
				return true;
			}
			return false;
		}
		parseOpen(node) {
			if (node.name === this.tag) {
				this.model = { fitToPage: node.attributes.fitToPage === "1" };
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = PageSetupPropertiesXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/outline-properties-xform.js
var require_outline_properties_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var isDefined = (attr) => typeof attr !== "undefined";
	var OutlinePropertiesXform = class extends BaseXform {
		get tag() {
			return "outlinePr";
		}
		render(xmlStream, model) {
			if (model && (isDefined(model.summaryBelow) || isDefined(model.summaryRight))) {
				xmlStream.leafNode(this.tag, {
					summaryBelow: isDefined(model.summaryBelow) ? Number(model.summaryBelow) : void 0,
					summaryRight: isDefined(model.summaryRight) ? Number(model.summaryRight) : void 0
				});
				return true;
			}
			return false;
		}
		parseOpen(node) {
			if (node.name === this.tag) {
				this.model = {
					summaryBelow: isDefined(node.attributes.summaryBelow) ? Boolean(Number(node.attributes.summaryBelow)) : void 0,
					summaryRight: isDefined(node.attributes.summaryRight) ? Boolean(Number(node.attributes.summaryRight)) : void 0
				};
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = OutlinePropertiesXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/sheet-properties-xform.js
var require_sheet_properties_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var ColorXform = require_color_xform();
	var PageSetupPropertiesXform = require_page_setup_properties_xform();
	var OutlinePropertiesXform = require_outline_properties_xform();
	var SheetPropertiesXform = class extends BaseXform {
		constructor() {
			super();
			this.map = {
				tabColor: new ColorXform("tabColor"),
				pageSetUpPr: new PageSetupPropertiesXform(),
				outlinePr: new OutlinePropertiesXform()
			};
		}
		get tag() {
			return "sheetPr";
		}
		render(xmlStream, model) {
			if (model) {
				xmlStream.addRollback();
				xmlStream.openNode("sheetPr");
				let inner = false;
				inner = this.map.tabColor.render(xmlStream, model.tabColor) || inner;
				inner = this.map.pageSetUpPr.render(xmlStream, model.pageSetup) || inner;
				inner = this.map.outlinePr.render(xmlStream, model.outlineProperties) || inner;
				if (inner) {
					xmlStream.closeNode();
					xmlStream.commit();
				} else xmlStream.rollback();
			}
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			if (node.name === this.tag) {
				this.reset();
				return true;
			}
			if (this.map[node.name]) {
				this.parser = this.map[node.name];
				this.parser.parseOpen(node);
				return true;
			}
			return false;
		}
		parseText(text) {
			if (this.parser) {
				this.parser.parseText(text);
				return true;
			}
			return false;
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			if (this.map.tabColor.model || this.map.pageSetUpPr.model || this.map.outlinePr.model) {
				this.model = {};
				if (this.map.tabColor.model) this.model.tabColor = this.map.tabColor.model;
				if (this.map.pageSetUpPr.model) this.model.pageSetup = this.map.pageSetUpPr.model;
				if (this.map.outlinePr.model) this.model.outlineProperties = this.map.outlinePr.model;
			} else this.model = null;
			return false;
		}
	};
	module.exports = SheetPropertiesXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/sheet-format-properties-xform.js
var require_sheet_format_properties_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var BaseXform = require_base_xform();
	var SheetFormatPropertiesXform = class extends BaseXform {
		get tag() {
			return "sheetFormatPr";
		}
		render(xmlStream, model) {
			if (model) {
				const attributes = {
					defaultRowHeight: model.defaultRowHeight,
					outlineLevelRow: model.outlineLevelRow,
					outlineLevelCol: model.outlineLevelCol,
					"x14ac:dyDescent": model.dyDescent
				};
				if (model.defaultColWidth) attributes.defaultColWidth = model.defaultColWidth;
				if (!model.defaultRowHeight || model.defaultRowHeight !== 15) attributes.customHeight = "1";
				if (_.some(attributes, (value) => value !== void 0)) xmlStream.leafNode("sheetFormatPr", attributes);
			}
		}
		parseOpen(node) {
			if (node.name === "sheetFormatPr") {
				this.model = {
					defaultRowHeight: parseFloat(node.attributes.defaultRowHeight || "0"),
					dyDescent: parseFloat(node.attributes["x14ac:dyDescent"] || "0"),
					outlineLevelRow: parseInt(node.attributes.outlineLevelRow || "0", 10),
					outlineLevelCol: parseInt(node.attributes.outlineLevelCol || "0", 10)
				};
				if (node.attributes.defaultColWidth) this.model.defaultColWidth = parseFloat(node.attributes.defaultColWidth);
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = SheetFormatPropertiesXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/sheet-view-xform.js
var require_sheet_view_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var colCache = require_col_cache();
	var BaseXform = require_base_xform();
	var VIEW_STATES = {
		frozen: "frozen",
		frozenSplit: "frozen",
		split: "split"
	};
	var SheetViewXform = class extends BaseXform {
		get tag() {
			return "sheetView";
		}
		prepare(model) {
			switch (model.state) {
				case "frozen":
				case "split": break;
				default: model.state = "normal";
			}
		}
		render(xmlStream, model) {
			xmlStream.openNode("sheetView", { workbookViewId: model.workbookViewId || 0 });
			const add = function(name, value, included) {
				if (included) xmlStream.addAttribute(name, value);
			};
			add("rightToLeft", "1", model.rightToLeft === true);
			add("tabSelected", "1", model.tabSelected);
			add("showRuler", "0", model.showRuler === false);
			add("showRowColHeaders", "0", model.showRowColHeaders === false);
			add("showGridLines", "0", model.showGridLines === false);
			add("zoomScale", model.zoomScale, model.zoomScale);
			add("zoomScaleNormal", model.zoomScaleNormal, model.zoomScaleNormal);
			add("view", model.style, model.style);
			let topLeftCell;
			let xSplit;
			let ySplit;
			let activePane;
			switch (model.state) {
				case "frozen":
					xSplit = model.xSplit || 0;
					ySplit = model.ySplit || 0;
					topLeftCell = model.topLeftCell || colCache.getAddress(ySplit + 1, xSplit + 1).address;
					activePane = model.xSplit && model.ySplit && "bottomRight" || model.xSplit && "topRight" || "bottomLeft";
					xmlStream.leafNode("pane", {
						xSplit: model.xSplit || void 0,
						ySplit: model.ySplit || void 0,
						topLeftCell,
						activePane,
						state: "frozen"
					});
					xmlStream.leafNode("selection", {
						pane: activePane,
						activeCell: model.activeCell,
						sqref: model.activeCell
					});
					break;
				case "split":
					if (model.activePane === "topLeft") model.activePane = void 0;
					xmlStream.leafNode("pane", {
						xSplit: model.xSplit || void 0,
						ySplit: model.ySplit || void 0,
						topLeftCell: model.topLeftCell,
						activePane: model.activePane
					});
					xmlStream.leafNode("selection", {
						pane: model.activePane,
						activeCell: model.activeCell,
						sqref: model.activeCell
					});
					break;
				case "normal": if (model.activeCell) xmlStream.leafNode("selection", {
					activeCell: model.activeCell,
					sqref: model.activeCell
				});
			}
			xmlStream.closeNode();
		}
		parseOpen(node) {
			switch (node.name) {
				case "sheetView":
					this.sheetView = {
						workbookViewId: parseInt(node.attributes.workbookViewId, 10),
						rightToLeft: node.attributes.rightToLeft === "1",
						tabSelected: node.attributes.tabSelected === "1",
						showRuler: !(node.attributes.showRuler === "0"),
						showRowColHeaders: !(node.attributes.showRowColHeaders === "0"),
						showGridLines: !(node.attributes.showGridLines === "0"),
						zoomScale: parseInt(node.attributes.zoomScale || "100", 10),
						zoomScaleNormal: parseInt(node.attributes.zoomScaleNormal || "100", 10),
						style: node.attributes.view
					};
					this.pane = void 0;
					this.selections = {};
					return true;
				case "pane":
					this.pane = {
						xSplit: parseInt(node.attributes.xSplit || "0", 10),
						ySplit: parseInt(node.attributes.ySplit || "0", 10),
						topLeftCell: node.attributes.topLeftCell,
						activePane: node.attributes.activePane || "topLeft",
						state: node.attributes.state
					};
					return true;
				case "selection": {
					const name = node.attributes.pane || "topLeft";
					this.selections[name] = {
						pane: name,
						activeCell: node.attributes.activeCell
					};
					return true;
				}
				default: return false;
			}
		}
		parseText() {}
		parseClose(name) {
			let model;
			let selection;
			switch (name) {
				case "sheetView":
					if (this.sheetView && this.pane) {
						model = this.model = {
							workbookViewId: this.sheetView.workbookViewId,
							rightToLeft: this.sheetView.rightToLeft,
							state: VIEW_STATES[this.pane.state] || "split",
							xSplit: this.pane.xSplit,
							ySplit: this.pane.ySplit,
							topLeftCell: this.pane.topLeftCell,
							showRuler: this.sheetView.showRuler,
							showRowColHeaders: this.sheetView.showRowColHeaders,
							showGridLines: this.sheetView.showGridLines,
							zoomScale: this.sheetView.zoomScale,
							zoomScaleNormal: this.sheetView.zoomScaleNormal
						};
						if (this.model.state === "split") model.activePane = this.pane.activePane;
						selection = this.selections[this.pane.activePane];
						if (selection && selection.activeCell) model.activeCell = selection.activeCell;
						if (this.sheetView.style) model.style = this.sheetView.style;
					} else {
						model = this.model = {
							workbookViewId: this.sheetView.workbookViewId,
							rightToLeft: this.sheetView.rightToLeft,
							state: "normal",
							showRuler: this.sheetView.showRuler,
							showRowColHeaders: this.sheetView.showRowColHeaders,
							showGridLines: this.sheetView.showGridLines,
							zoomScale: this.sheetView.zoomScale,
							zoomScaleNormal: this.sheetView.zoomScaleNormal
						};
						selection = this.selections.topLeft;
						if (selection && selection.activeCell) model.activeCell = selection.activeCell;
						if (this.sheetView.style) model.style = this.sheetView.style;
					}
					return false;
				default: return true;
			}
		}
		reconcile() {}
	};
	module.exports = SheetViewXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/sheet-protection-xform.js
var require_sheet_protection_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var BaseXform = require_base_xform();
	function booleanToXml(model, value) {
		return model ? value : void 0;
	}
	function xmlToBoolean(value, equals) {
		return value === equals ? true : void 0;
	}
	var SheetProtectionXform = class extends BaseXform {
		get tag() {
			return "sheetProtection";
		}
		render(xmlStream, model) {
			if (model) {
				const attributes = {
					sheet: booleanToXml(model.sheet, "1"),
					selectLockedCells: model.selectLockedCells === false ? "1" : void 0,
					selectUnlockedCells: model.selectUnlockedCells === false ? "1" : void 0,
					formatCells: booleanToXml(model.formatCells, "0"),
					formatColumns: booleanToXml(model.formatColumns, "0"),
					formatRows: booleanToXml(model.formatRows, "0"),
					insertColumns: booleanToXml(model.insertColumns, "0"),
					insertRows: booleanToXml(model.insertRows, "0"),
					insertHyperlinks: booleanToXml(model.insertHyperlinks, "0"),
					deleteColumns: booleanToXml(model.deleteColumns, "0"),
					deleteRows: booleanToXml(model.deleteRows, "0"),
					sort: booleanToXml(model.sort, "0"),
					autoFilter: booleanToXml(model.autoFilter, "0"),
					pivotTables: booleanToXml(model.pivotTables, "0")
				};
				if (model.sheet) {
					attributes.algorithmName = model.algorithmName;
					attributes.hashValue = model.hashValue;
					attributes.saltValue = model.saltValue;
					attributes.spinCount = model.spinCount;
					attributes.objects = booleanToXml(model.objects === false, "1");
					attributes.scenarios = booleanToXml(model.scenarios === false, "1");
				}
				if (_.some(attributes, (value) => value !== void 0)) xmlStream.leafNode(this.tag, attributes);
			}
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag:
					this.model = {
						sheet: xmlToBoolean(node.attributes.sheet, "1"),
						objects: node.attributes.objects === "1" ? false : void 0,
						scenarios: node.attributes.scenarios === "1" ? false : void 0,
						selectLockedCells: node.attributes.selectLockedCells === "1" ? false : void 0,
						selectUnlockedCells: node.attributes.selectUnlockedCells === "1" ? false : void 0,
						formatCells: xmlToBoolean(node.attributes.formatCells, "0"),
						formatColumns: xmlToBoolean(node.attributes.formatColumns, "0"),
						formatRows: xmlToBoolean(node.attributes.formatRows, "0"),
						insertColumns: xmlToBoolean(node.attributes.insertColumns, "0"),
						insertRows: xmlToBoolean(node.attributes.insertRows, "0"),
						insertHyperlinks: xmlToBoolean(node.attributes.insertHyperlinks, "0"),
						deleteColumns: xmlToBoolean(node.attributes.deleteColumns, "0"),
						deleteRows: xmlToBoolean(node.attributes.deleteRows, "0"),
						sort: xmlToBoolean(node.attributes.sort, "0"),
						autoFilter: xmlToBoolean(node.attributes.autoFilter, "0"),
						pivotTables: xmlToBoolean(node.attributes.pivotTables, "0")
					};
					if (node.attributes.algorithmName) {
						this.model.algorithmName = node.attributes.algorithmName;
						this.model.hashValue = node.attributes.hashValue;
						this.model.saltValue = node.attributes.saltValue;
						this.model.spinCount = parseInt(node.attributes.spinCount, 10);
					}
					return true;
				default: return false;
			}
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = SheetProtectionXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/page-margins-xform.js
var require_page_margins_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var BaseXform = require_base_xform();
	var PageMarginsXform = class extends BaseXform {
		get tag() {
			return "pageMargins";
		}
		render(xmlStream, model) {
			if (model) {
				const attributes = {
					left: model.left,
					right: model.right,
					top: model.top,
					bottom: model.bottom,
					header: model.header,
					footer: model.footer
				};
				if (_.some(attributes, (value) => value !== void 0)) xmlStream.leafNode(this.tag, attributes);
			}
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag:
					this.model = {
						left: parseFloat(node.attributes.left || .7),
						right: parseFloat(node.attributes.right || .7),
						top: parseFloat(node.attributes.top || .75),
						bottom: parseFloat(node.attributes.bottom || .75),
						header: parseFloat(node.attributes.header || .3),
						footer: parseFloat(node.attributes.footer || .3)
					};
					return true;
				default: return false;
			}
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = PageMarginsXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/page-setup-xform.js
var require_page_setup_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var BaseXform = require_base_xform();
	function booleanToXml(model) {
		return model ? "1" : void 0;
	}
	function pageOrderToXml(model) {
		switch (model) {
			case "overThenDown": return model;
			default: return;
		}
	}
	function cellCommentsToXml(model) {
		switch (model) {
			case "atEnd":
			case "asDisplyed": return model;
			default: return;
		}
	}
	function errorsToXml(model) {
		switch (model) {
			case "dash":
			case "blank":
			case "NA": return model;
			default: return;
		}
	}
	function pageSizeToModel(value) {
		return value !== void 0 ? parseInt(value, 10) : void 0;
	}
	var PageSetupXform = class extends BaseXform {
		get tag() {
			return "pageSetup";
		}
		render(xmlStream, model) {
			if (model) {
				const attributes = {
					paperSize: model.paperSize,
					orientation: model.orientation,
					horizontalDpi: model.horizontalDpi,
					verticalDpi: model.verticalDpi,
					pageOrder: pageOrderToXml(model.pageOrder),
					blackAndWhite: booleanToXml(model.blackAndWhite),
					draft: booleanToXml(model.draft),
					cellComments: cellCommentsToXml(model.cellComments),
					errors: errorsToXml(model.errors),
					scale: model.scale,
					fitToWidth: model.fitToWidth,
					fitToHeight: model.fitToHeight,
					firstPageNumber: model.firstPageNumber,
					useFirstPageNumber: booleanToXml(model.firstPageNumber),
					usePrinterDefaults: booleanToXml(model.usePrinterDefaults),
					copies: model.copies
				};
				if (_.some(attributes, (value) => value !== void 0)) xmlStream.leafNode(this.tag, attributes);
			}
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag:
					this.model = {
						paperSize: pageSizeToModel(node.attributes.paperSize),
						orientation: node.attributes.orientation || "portrait",
						horizontalDpi: parseInt(node.attributes.horizontalDpi || "4294967295", 10),
						verticalDpi: parseInt(node.attributes.verticalDpi || "4294967295", 10),
						pageOrder: node.attributes.pageOrder || "downThenOver",
						blackAndWhite: node.attributes.blackAndWhite === "1",
						draft: node.attributes.draft === "1",
						cellComments: node.attributes.cellComments || "None",
						errors: node.attributes.errors || "displayed",
						scale: parseInt(node.attributes.scale || "100", 10),
						fitToWidth: parseInt(node.attributes.fitToWidth || "1", 10),
						fitToHeight: parseInt(node.attributes.fitToHeight || "1", 10),
						firstPageNumber: parseInt(node.attributes.firstPageNumber || "1", 10),
						useFirstPageNumber: node.attributes.useFirstPageNumber === "1",
						usePrinterDefaults: node.attributes.usePrinterDefaults === "1",
						copies: parseInt(node.attributes.copies || "1", 10)
					};
					return true;
				default: return false;
			}
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = PageSetupXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/print-options-xform.js
var require_print_options_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var BaseXform = require_base_xform();
	function booleanToXml(model) {
		return model ? "1" : void 0;
	}
	var PrintOptionsXform = class extends BaseXform {
		get tag() {
			return "printOptions";
		}
		render(xmlStream, model) {
			if (model) {
				const attributes = {
					headings: booleanToXml(model.showRowColHeaders),
					gridLines: booleanToXml(model.showGridLines),
					horizontalCentered: booleanToXml(model.horizontalCentered),
					verticalCentered: booleanToXml(model.verticalCentered)
				};
				if (_.some(attributes, (value) => value !== void 0)) xmlStream.leafNode(this.tag, attributes);
			}
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag:
					this.model = {
						showRowColHeaders: node.attributes.headings === "1",
						showGridLines: node.attributes.gridLines === "1",
						horizontalCentered: node.attributes.horizontalCentered === "1",
						verticalCentered: node.attributes.verticalCentered === "1"
					};
					return true;
				default: return false;
			}
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = PrintOptionsXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/auto-filter-xform.js
var require_auto_filter_xform$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var colCache = require_col_cache();
	var BaseXform = require_base_xform();
	var AutoFilterXform = class extends BaseXform {
		get tag() {
			return "autoFilter";
		}
		render(xmlStream, model) {
			if (model) if (typeof model === "string") xmlStream.leafNode("autoFilter", { ref: model });
			else {
				const getAddress = function(addr) {
					if (typeof addr === "string") return addr;
					return colCache.getAddress(addr.row, addr.column).address;
				};
				const firstAddress = getAddress(model.from);
				const secondAddress = getAddress(model.to);
				if (firstAddress && secondAddress) xmlStream.leafNode("autoFilter", { ref: `${firstAddress}:${secondAddress}` });
			}
		}
		parseOpen(node) {
			if (node.name === "autoFilter") this.model = node.attributes.ref;
		}
	};
	module.exports = AutoFilterXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/picture-xform.js
var require_picture_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var PictureXform = class extends BaseXform {
		get tag() {
			return "picture";
		}
		render(xmlStream, model) {
			if (model) xmlStream.leafNode(this.tag, { "r:id": model.rId });
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag:
					this.model = { rId: node.attributes["r:id"] };
					return true;
				default: return false;
			}
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = PictureXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/drawing-xform.js
var require_drawing_xform$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var DrawingXform = class extends BaseXform {
		get tag() {
			return "drawing";
		}
		render(xmlStream, model) {
			if (model) xmlStream.leafNode(this.tag, { "r:id": model.rId });
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag:
					this.model = { rId: node.attributes["r:id"] };
					return true;
				default: return false;
			}
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = DrawingXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/table-part-xform.js
var require_table_part_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var TablePartXform = class extends BaseXform {
		get tag() {
			return "tablePart";
		}
		render(xmlStream, model) {
			if (model) xmlStream.leafNode(this.tag, { "r:id": model.rId });
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag:
					this.model = { rId: node.attributes["r:id"] };
					return true;
				default: return false;
			}
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = TablePartXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/page-breaks-xform.js
var require_page_breaks_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var PageBreaksXform = class extends BaseXform {
		get tag() {
			return "brk";
		}
		render(xmlStream, model) {
			xmlStream.leafNode("brk", model);
		}
		parseOpen(node) {
			if (node.name === "brk") {
				this.model = node.attributes.ref;
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = PageBreaksXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/row-breaks-xform.js
var require_row_breaks_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var PageBreaksXform = require_page_breaks_xform();
	var ListXform = require_list_xform();
	var RowBreaksXform = class extends ListXform {
		constructor() {
			const options = {
				tag: "rowBreaks",
				count: true,
				childXform: new PageBreaksXform()
			};
			super(options);
		}
		render(xmlStream, model) {
			if (model && model.length) {
				xmlStream.openNode(this.tag, this.$);
				if (this.count) {
					xmlStream.addAttribute(this.$count, model.length);
					xmlStream.addAttribute("manualBreakCount", model.length);
				}
				const { childXform } = this;
				model.forEach((childModel) => {
					childXform.render(xmlStream, childModel);
				});
				xmlStream.closeNode();
			} else if (this.empty) xmlStream.leafNode(this.tag);
		}
	};
	module.exports = RowBreaksXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/header-footer-xform.js
var require_header_footer_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var HeaderFooterXform = class extends BaseXform {
		get tag() {
			return "headerFooter";
		}
		render(xmlStream, model) {
			if (model) {
				xmlStream.addRollback();
				let createTag = false;
				xmlStream.openNode("headerFooter");
				if (model.differentFirst) {
					xmlStream.addAttribute("differentFirst", "1");
					createTag = true;
				}
				if (model.differentOddEven) {
					xmlStream.addAttribute("differentOddEven", "1");
					createTag = true;
				}
				if (model.oddHeader && typeof model.oddHeader === "string") {
					xmlStream.leafNode("oddHeader", null, model.oddHeader);
					createTag = true;
				}
				if (model.oddFooter && typeof model.oddFooter === "string") {
					xmlStream.leafNode("oddFooter", null, model.oddFooter);
					createTag = true;
				}
				if (model.evenHeader && typeof model.evenHeader === "string") {
					xmlStream.leafNode("evenHeader", null, model.evenHeader);
					createTag = true;
				}
				if (model.evenFooter && typeof model.evenFooter === "string") {
					xmlStream.leafNode("evenFooter", null, model.evenFooter);
					createTag = true;
				}
				if (model.firstHeader && typeof model.firstHeader === "string") {
					xmlStream.leafNode("firstHeader", null, model.firstHeader);
					createTag = true;
				}
				if (model.firstFooter && typeof model.firstFooter === "string") {
					xmlStream.leafNode("firstFooter", null, model.firstFooter);
					createTag = true;
				}
				if (createTag) {
					xmlStream.closeNode();
					xmlStream.commit();
				} else xmlStream.rollback();
			}
		}
		parseOpen(node) {
			switch (node.name) {
				case "headerFooter":
					this.model = {};
					if (node.attributes.differentFirst) this.model.differentFirst = parseInt(node.attributes.differentFirst, 0) === 1;
					if (node.attributes.differentOddEven) this.model.differentOddEven = parseInt(node.attributes.differentOddEven, 0) === 1;
					return true;
				case "oddHeader":
					this.currentNode = "oddHeader";
					return true;
				case "oddFooter":
					this.currentNode = "oddFooter";
					return true;
				case "evenHeader":
					this.currentNode = "evenHeader";
					return true;
				case "evenFooter":
					this.currentNode = "evenFooter";
					return true;
				case "firstHeader":
					this.currentNode = "firstHeader";
					return true;
				case "firstFooter":
					this.currentNode = "firstFooter";
					return true;
				default: return false;
			}
		}
		parseText(text) {
			switch (this.currentNode) {
				case "oddHeader":
					this.model.oddHeader = text;
					break;
				case "oddFooter":
					this.model.oddFooter = text;
					break;
				case "evenHeader":
					this.model.evenHeader = text;
					break;
				case "evenFooter":
					this.model.evenFooter = text;
					break;
				case "firstHeader":
					this.model.firstHeader = text;
					break;
				case "firstFooter": this.model.firstFooter = text;
			}
		}
		parseClose() {
			switch (this.currentNode) {
				case "oddHeader":
				case "oddFooter":
				case "evenHeader":
				case "evenFooter":
				case "firstHeader":
				case "firstFooter":
					this.currentNode = void 0;
					return true;
				default: return false;
			}
		}
	};
	module.exports = HeaderFooterXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/composite-xform.js
var require_composite_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var CompositeXform = class extends BaseXform {
		createNewModel(node) {
			return {};
		}
		parseOpen(node) {
			this.parser = this.parser || this.map[node.name];
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			if (node.name === this.tag) {
				this.model = this.createNewModel(node);
				return true;
			}
			return false;
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		onParserClose(name, parser) {
			this.model[name] = parser.model;
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					this.onParserClose(name, this.parser);
					this.parser = void 0;
				}
				return true;
			}
			return name !== this.tag;
		}
	};
	module.exports = CompositeXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf/cfvo-xform.js
var require_cfvo_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var CfvoXform = class extends BaseXform {
		get tag() {
			return "cfvo";
		}
		render(xmlStream, model) {
			xmlStream.leafNode(this.tag, {
				type: model.type,
				val: model.value
			});
		}
		parseOpen(node) {
			this.model = {
				type: node.attributes.type,
				value: BaseXform.toFloatValue(node.attributes.val)
			};
		}
		parseClose(name) {
			return name !== this.tag;
		}
	};
	module.exports = CfvoXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf/databar-xform.js
var require_databar_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var CompositeXform = require_composite_xform();
	var ColorXform = require_color_xform();
	var CfvoXform = require_cfvo_xform();
	var DatabarXform = class extends CompositeXform {
		constructor() {
			super();
			this.map = {
				cfvo: this.cfvoXform = new CfvoXform(),
				color: this.colorXform = new ColorXform()
			};
		}
		get tag() {
			return "dataBar";
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag);
			model.cfvo.forEach((cfvo) => {
				this.cfvoXform.render(xmlStream, cfvo);
			});
			this.colorXform.render(xmlStream, model.color);
			xmlStream.closeNode();
		}
		createNewModel() {
			return { cfvo: [] };
		}
		onParserClose(name, parser) {
			switch (name) {
				case "cfvo":
					this.model.cfvo.push(parser.model);
					break;
				case "color": this.model.color = parser.model;
			}
		}
	};
	module.exports = DatabarXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf/ext-lst-ref-xform.js
var require_ext_lst_ref_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var CompositeXform = require_composite_xform();
	var X14IdXform = class extends BaseXform {
		get tag() {
			return "x14:id";
		}
		render(xmlStream, model) {
			xmlStream.leafNode(this.tag, null, model);
		}
		parseOpen() {
			this.model = "";
		}
		parseText(text) {
			this.model += text;
		}
		parseClose(name) {
			return name !== this.tag;
		}
	};
	var ExtXform = class extends CompositeXform {
		constructor() {
			super();
			this.map = { "x14:id": this.idXform = new X14IdXform() };
		}
		get tag() {
			return "ext";
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag, {
				uri: "{B025F937-C7B1-47D3-B67F-A62EFF666E3E}",
				"xmlns:x14": "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main"
			});
			this.idXform.render(xmlStream, model.x14Id);
			xmlStream.closeNode();
		}
		createNewModel() {
			return {};
		}
		onParserClose(name, parser) {
			this.model.x14Id = parser.model;
		}
	};
	var ExtLstRefXform = class extends CompositeXform {
		constructor() {
			super();
			this.map = { ext: new ExtXform() };
		}
		get tag() {
			return "extLst";
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag);
			this.map.ext.render(xmlStream, model);
			xmlStream.closeNode();
		}
		createNewModel() {
			return {};
		}
		onParserClose(name, parser) {
			Object.assign(this.model, parser.model);
		}
	};
	module.exports = ExtLstRefXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf/formula-xform.js
var require_formula_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var FormulaXform = class extends BaseXform {
		get tag() {
			return "formula";
		}
		render(xmlStream, model) {
			xmlStream.leafNode(this.tag, null, model);
		}
		parseOpen() {
			this.model = "";
		}
		parseText(text) {
			this.model += text;
		}
		parseClose(name) {
			return name !== this.tag;
		}
	};
	module.exports = FormulaXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf/color-scale-xform.js
var require_color_scale_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var CompositeXform = require_composite_xform();
	var ColorXform = require_color_xform();
	var CfvoXform = require_cfvo_xform();
	var ColorScaleXform = class extends CompositeXform {
		constructor() {
			super();
			this.map = {
				cfvo: this.cfvoXform = new CfvoXform(),
				color: this.colorXform = new ColorXform()
			};
		}
		get tag() {
			return "colorScale";
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag);
			model.cfvo.forEach((cfvo) => {
				this.cfvoXform.render(xmlStream, cfvo);
			});
			model.color.forEach((color) => {
				this.colorXform.render(xmlStream, color);
			});
			xmlStream.closeNode();
		}
		createNewModel(node) {
			return {
				cfvo: [],
				color: []
			};
		}
		onParserClose(name, parser) {
			this.model[name].push(parser.model);
		}
	};
	module.exports = ColorScaleXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf/icon-set-xform.js
var require_icon_set_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var CompositeXform = require_composite_xform();
	var CfvoXform = require_cfvo_xform();
	var IconSetXform = class extends CompositeXform {
		constructor() {
			super();
			this.map = { cfvo: this.cfvoXform = new CfvoXform() };
		}
		get tag() {
			return "iconSet";
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag, {
				iconSet: BaseXform.toStringAttribute(model.iconSet, "3TrafficLights"),
				reverse: BaseXform.toBoolAttribute(model.reverse, false),
				showValue: BaseXform.toBoolAttribute(model.showValue, true)
			});
			model.cfvo.forEach((cfvo) => {
				this.cfvoXform.render(xmlStream, cfvo);
			});
			xmlStream.closeNode();
		}
		createNewModel({ attributes }) {
			return {
				iconSet: BaseXform.toStringValue(attributes.iconSet, "3TrafficLights"),
				reverse: BaseXform.toBoolValue(attributes.reverse),
				showValue: BaseXform.toBoolValue(attributes.showValue),
				cfvo: []
			};
		}
		onParserClose(name, parser) {
			this.model[name].push(parser.model);
		}
	};
	module.exports = IconSetXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf/cf-rule-xform.js
var require_cf_rule_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var CompositeXform = require_composite_xform();
	var Range = require_range();
	var DatabarXform = require_databar_xform();
	var ExtLstRefXform = require_ext_lst_ref_xform();
	var FormulaXform = require_formula_xform();
	var ColorScaleXform = require_color_scale_xform();
	var IconSetXform = require_icon_set_xform();
	var extIcons = {
		"3Triangles": true,
		"3Stars": true,
		"5Boxes": true
	};
	var getTextFormula = (model) => {
		if (model.formulae && model.formulae[0]) return model.formulae[0];
		const { tl } = new Range(model.ref);
		switch (model.operator) {
			case "containsText": return `NOT(ISERROR(SEARCH("${model.text}",${tl})))`;
			case "containsBlanks": return `LEN(TRIM(${tl}))=0`;
			case "notContainsBlanks": return `LEN(TRIM(${tl}))>0`;
			case "containsErrors": return `ISERROR(${tl})`;
			case "notContainsErrors": return `NOT(ISERROR(${tl}))`;
			default: return;
		}
	};
	var getTimePeriodFormula = (model) => {
		if (model.formulae && model.formulae[0]) return model.formulae[0];
		const { tl } = new Range(model.ref);
		switch (model.timePeriod) {
			case "thisWeek": return `AND(TODAY()-ROUNDDOWN(${tl},0)<=WEEKDAY(TODAY())-1,ROUNDDOWN(${tl},0)-TODAY()<=7-WEEKDAY(TODAY()))`;
			case "lastWeek": return `AND(TODAY()-ROUNDDOWN(${tl},0)>=(WEEKDAY(TODAY())),TODAY()-ROUNDDOWN(${tl},0)<(WEEKDAY(TODAY())+7))`;
			case "nextWeek": return `AND(ROUNDDOWN(${tl},0)-TODAY()>(7-WEEKDAY(TODAY())),ROUNDDOWN(${tl},0)-TODAY()<(15-WEEKDAY(TODAY())))`;
			case "yesterday": return `FLOOR(${tl},1)=TODAY()-1`;
			case "today": return `FLOOR(${tl},1)=TODAY()`;
			case "tomorrow": return `FLOOR(${tl},1)=TODAY()+1`;
			case "last7Days": return `AND(TODAY()-FLOOR(${tl},1)<=6,FLOOR(${tl},1)<=TODAY())`;
			case "lastMonth": return `AND(MONTH(${tl})=MONTH(EDATE(TODAY(),0-1)),YEAR(${tl})=YEAR(EDATE(TODAY(),0-1)))`;
			case "thisMonth": return `AND(MONTH(${tl})=MONTH(TODAY()),YEAR(${tl})=YEAR(TODAY()))`;
			case "nextMonth": return `AND(MONTH(${tl})=MONTH(EDATE(TODAY(),0+1)),YEAR(${tl})=YEAR(EDATE(TODAY(),0+1)))`;
			default: return;
		}
	};
	var opType = (attributes) => {
		const { type, operator } = attributes;
		switch (type) {
			case "containsText":
			case "containsBlanks":
			case "notContainsBlanks":
			case "containsErrors":
			case "notContainsErrors": return {
				type: "containsText",
				operator: type
			};
			default: return {
				type,
				operator
			};
		}
	};
	module.exports = class CfRuleXform extends CompositeXform {
		constructor() {
			super();
			this.map = {
				dataBar: this.databarXform = new DatabarXform(),
				extLst: this.extLstRefXform = new ExtLstRefXform(),
				formula: this.formulaXform = new FormulaXform(),
				colorScale: this.colorScaleXform = new ColorScaleXform(),
				iconSet: this.iconSetXform = new IconSetXform()
			};
		}
		get tag() {
			return "cfRule";
		}
		static isPrimitive(rule) {
			if (rule.type === "iconSet") {
				if (rule.custom || extIcons[rule.iconSet]) return false;
			}
			return true;
		}
		render(xmlStream, model) {
			switch (model.type) {
				case "expression":
					this.renderExpression(xmlStream, model);
					break;
				case "cellIs":
					this.renderCellIs(xmlStream, model);
					break;
				case "top10":
					this.renderTop10(xmlStream, model);
					break;
				case "aboveAverage":
					this.renderAboveAverage(xmlStream, model);
					break;
				case "dataBar":
					this.renderDataBar(xmlStream, model);
					break;
				case "colorScale":
					this.renderColorScale(xmlStream, model);
					break;
				case "iconSet":
					this.renderIconSet(xmlStream, model);
					break;
				case "containsText":
					this.renderText(xmlStream, model);
					break;
				case "timePeriod": this.renderTimePeriod(xmlStream, model);
			}
		}
		renderExpression(xmlStream, model) {
			xmlStream.openNode(this.tag, {
				type: "expression",
				dxfId: model.dxfId,
				priority: model.priority
			});
			this.formulaXform.render(xmlStream, model.formulae[0]);
			xmlStream.closeNode();
		}
		renderCellIs(xmlStream, model) {
			xmlStream.openNode(this.tag, {
				type: "cellIs",
				dxfId: model.dxfId,
				priority: model.priority,
				operator: model.operator
			});
			model.formulae.forEach((formula) => {
				this.formulaXform.render(xmlStream, formula);
			});
			xmlStream.closeNode();
		}
		renderTop10(xmlStream, model) {
			xmlStream.leafNode(this.tag, {
				type: "top10",
				dxfId: model.dxfId,
				priority: model.priority,
				percent: BaseXform.toBoolAttribute(model.percent, false),
				bottom: BaseXform.toBoolAttribute(model.bottom, false),
				rank: BaseXform.toIntValue(model.rank, 10, true)
			});
		}
		renderAboveAverage(xmlStream, model) {
			xmlStream.leafNode(this.tag, {
				type: "aboveAverage",
				dxfId: model.dxfId,
				priority: model.priority,
				aboveAverage: BaseXform.toBoolAttribute(model.aboveAverage, true)
			});
		}
		renderDataBar(xmlStream, model) {
			xmlStream.openNode(this.tag, {
				type: "dataBar",
				priority: model.priority
			});
			this.databarXform.render(xmlStream, model);
			this.extLstRefXform.render(xmlStream, model);
			xmlStream.closeNode();
		}
		renderColorScale(xmlStream, model) {
			xmlStream.openNode(this.tag, {
				type: "colorScale",
				priority: model.priority
			});
			this.colorScaleXform.render(xmlStream, model);
			xmlStream.closeNode();
		}
		renderIconSet(xmlStream, model) {
			if (!CfRuleXform.isPrimitive(model)) return;
			xmlStream.openNode(this.tag, {
				type: "iconSet",
				priority: model.priority
			});
			this.iconSetXform.render(xmlStream, model);
			xmlStream.closeNode();
		}
		renderText(xmlStream, model) {
			xmlStream.openNode(this.tag, {
				type: model.operator,
				dxfId: model.dxfId,
				priority: model.priority,
				operator: BaseXform.toStringAttribute(model.operator, "containsText")
			});
			const formula = getTextFormula(model);
			if (formula) this.formulaXform.render(xmlStream, formula);
			xmlStream.closeNode();
		}
		renderTimePeriod(xmlStream, model) {
			xmlStream.openNode(this.tag, {
				type: "timePeriod",
				dxfId: model.dxfId,
				priority: model.priority,
				timePeriod: model.timePeriod
			});
			const formula = getTimePeriodFormula(model);
			if (formula) this.formulaXform.render(xmlStream, formula);
			xmlStream.closeNode();
		}
		createNewModel({ attributes }) {
			return {
				...opType(attributes),
				dxfId: BaseXform.toIntValue(attributes.dxfId),
				priority: BaseXform.toIntValue(attributes.priority),
				timePeriod: attributes.timePeriod,
				percent: BaseXform.toBoolValue(attributes.percent),
				bottom: BaseXform.toBoolValue(attributes.bottom),
				rank: BaseXform.toIntValue(attributes.rank),
				aboveAverage: BaseXform.toBoolValue(attributes.aboveAverage)
			};
		}
		onParserClose(name, parser) {
			switch (name) {
				case "dataBar":
				case "extLst":
				case "colorScale":
				case "iconSet":
					Object.assign(this.model, parser.model);
					break;
				case "formula":
					this.model.formulae = this.model.formulae || [];
					this.model.formulae.push(parser.model);
			}
		}
	};
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf/conditional-formatting-xform.js
var require_conditional_formatting_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var CompositeXform = require_composite_xform();
	var CfRuleXform = require_cf_rule_xform();
	var ConditionalFormattingXform = class extends CompositeXform {
		constructor() {
			super();
			this.map = { cfRule: new CfRuleXform() };
		}
		get tag() {
			return "conditionalFormatting";
		}
		render(xmlStream, model) {
			if (!model.rules.some(CfRuleXform.isPrimitive)) return;
			xmlStream.openNode(this.tag, { sqref: model.ref });
			model.rules.forEach((rule) => {
				if (CfRuleXform.isPrimitive(rule)) {
					rule.ref = model.ref;
					this.map.cfRule.render(xmlStream, rule);
				}
			});
			xmlStream.closeNode();
		}
		createNewModel({ attributes }) {
			return {
				ref: attributes.sqref,
				rules: []
			};
		}
		onParserClose(name, parser) {
			this.model.rules.push(parser.model);
		}
	};
	module.exports = ConditionalFormattingXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf/conditional-formattings-xform.js
var require_conditional_formattings_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var ConditionalFormattingXform = require_conditional_formatting_xform();
	var ConditionalFormattingsXform = class extends BaseXform {
		constructor() {
			super();
			this.cfXform = new ConditionalFormattingXform();
		}
		get tag() {
			return "conditionalFormatting";
		}
		reset() {
			this.model = [];
		}
		prepare(model, options) {
			let nextPriority = model.reduce((p, cf) => Math.max(p, ...cf.rules.map((rule) => rule.priority || 0)), 1);
			model.forEach((cf) => {
				cf.rules.forEach((rule) => {
					if (!rule.priority) rule.priority = nextPriority++;
					if (rule.style) rule.dxfId = options.styles.addDxfStyle(rule.style);
				});
			});
		}
		render(xmlStream, model) {
			model.forEach((cf) => {
				this.cfXform.render(xmlStream, cf);
			});
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "conditionalFormatting":
					this.parser = this.cfXform;
					this.parser.parseOpen(node);
					return true;
				default: return false;
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					this.model.push(this.parser.model);
					this.parser = void 0;
					return false;
				}
				return true;
			}
			return false;
		}
		reconcile(model, options) {
			model.forEach((cf) => {
				cf.rules.forEach((rule) => {
					if (rule.dxfId !== void 0) {
						rule.style = options.styles.getDxfStyle(rule.dxfId);
						delete rule.dxfId;
					}
				});
			});
		}
	};
	module.exports = ConditionalFormattingsXform;
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/max.js
var max_default;
var init_max = __esmMin((() => {
	max_default = "ffffffff-ffff-ffff-ffff-ffffffffffff";
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/nil.js
var nil_default;
var init_nil = __esmMin((() => {
	nil_default = "00000000-0000-0000-0000-000000000000";
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/regex.js
var regex_default;
var init_regex = __esmMin((() => {
	regex_default = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/i;
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/validate.js
function validate(uuid) {
	return typeof uuid === "string" && regex_default.test(uuid);
}
var init_validate = __esmMin((() => {
	init_regex();
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/parse.js
function parse(uuid) {
	if (!validate(uuid)) throw TypeError("Invalid UUID");
	let v;
	return Uint8Array.of((v = parseInt(uuid.slice(0, 8), 16)) >>> 24, v >>> 16 & 255, v >>> 8 & 255, v & 255, (v = parseInt(uuid.slice(9, 13), 16)) >>> 8, v & 255, (v = parseInt(uuid.slice(14, 18), 16)) >>> 8, v & 255, (v = parseInt(uuid.slice(19, 23), 16)) >>> 8, v & 255, (v = parseInt(uuid.slice(24, 36), 16)) / 1099511627776 & 255, v / 4294967296 & 255, v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, v & 255);
}
var init_parse = __esmMin((() => {
	init_validate();
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/stringify.js
function unsafeStringify(arr, offset = 0) {
	return (byteToHex[arr[offset + 0]] + byteToHex[arr[offset + 1]] + byteToHex[arr[offset + 2]] + byteToHex[arr[offset + 3]] + "-" + byteToHex[arr[offset + 4]] + byteToHex[arr[offset + 5]] + "-" + byteToHex[arr[offset + 6]] + byteToHex[arr[offset + 7]] + "-" + byteToHex[arr[offset + 8]] + byteToHex[arr[offset + 9]] + "-" + byteToHex[arr[offset + 10]] + byteToHex[arr[offset + 11]] + byteToHex[arr[offset + 12]] + byteToHex[arr[offset + 13]] + byteToHex[arr[offset + 14]] + byteToHex[arr[offset + 15]]).toLowerCase();
}
function stringify(arr, offset = 0) {
	const uuid = unsafeStringify(arr, offset);
	if (!validate(uuid)) throw TypeError("Stringified UUID is invalid");
	return uuid;
}
var byteToHex;
var init_stringify = __esmMin((() => {
	init_validate();
	byteToHex = [];
	for (let i = 0; i < 256; ++i) byteToHex.push((i + 256).toString(16).slice(1));
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/rng.js
function rng() {
	if (!getRandomValues) {
		if (typeof crypto === "undefined" || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
		getRandomValues = crypto.getRandomValues.bind(crypto);
	}
	return getRandomValues(rnds8);
}
var getRandomValues, rnds8;
var init_rng = __esmMin((() => {
	rnds8 = /* @__PURE__ */ new Uint8Array(16);
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/v1.js
function v1(options, buf, offset) {
	let bytes;
	const isV6 = options?._v6 ?? false;
	if (options) {
		const optionsKeys = Object.keys(options);
		if (optionsKeys.length === 1 && optionsKeys[0] === "_v6") options = void 0;
	}
	if (options) bytes = v1Bytes(options.random ?? options.rng?.() ?? rng(), options.msecs, options.nsecs, options.clockseq, options.node, buf, offset);
	else {
		const now = Date.now();
		const rnds = rng();
		updateV1State(_state$1, now, rnds);
		bytes = v1Bytes(rnds, _state$1.msecs, _state$1.nsecs, isV6 ? void 0 : _state$1.clockseq, isV6 ? void 0 : _state$1.node, buf, offset);
	}
	return buf ?? unsafeStringify(bytes);
}
function updateV1State(state, now, rnds) {
	state.msecs ??= -Infinity;
	state.nsecs ??= 0;
	if (now === state.msecs) {
		state.nsecs++;
		if (state.nsecs >= 1e4) {
			state.node = void 0;
			state.nsecs = 0;
		}
	} else if (now > state.msecs) state.nsecs = 0;
	else if (now < state.msecs) state.node = void 0;
	if (!state.node) {
		state.node = rnds.slice(10, 16);
		state.node[0] |= 1;
		state.clockseq = (rnds[8] << 8 | rnds[9]) & 16383;
	}
	state.msecs = now;
	return state;
}
function v1Bytes(rnds, msecs, nsecs, clockseq, node, buf, offset = 0) {
	if (rnds.length < 16) throw new Error("Random bytes length must be >= 16");
	if (!buf) {
		buf = /* @__PURE__ */ new Uint8Array(16);
		offset = 0;
	} else if (offset < 0 || offset + 16 > buf.length) throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
	msecs ??= Date.now();
	nsecs ??= 0;
	clockseq ??= (rnds[8] << 8 | rnds[9]) & 16383;
	node ??= rnds.slice(10, 16);
	msecs += 0xb1d069b5400;
	const tl = ((msecs & 268435455) * 1e4 + nsecs) % 4294967296;
	buf[offset++] = tl >>> 24 & 255;
	buf[offset++] = tl >>> 16 & 255;
	buf[offset++] = tl >>> 8 & 255;
	buf[offset++] = tl & 255;
	const tmh = msecs / 4294967296 * 1e4 & 268435455;
	buf[offset++] = tmh >>> 8 & 255;
	buf[offset++] = tmh & 255;
	buf[offset++] = tmh >>> 24 & 15 | 16;
	buf[offset++] = tmh >>> 16 & 255;
	buf[offset++] = clockseq >>> 8 | 128;
	buf[offset++] = clockseq & 255;
	for (let n = 0; n < 6; ++n) buf[offset++] = node[n];
	return buf;
}
var _state$1;
var init_v1 = __esmMin((() => {
	init_rng();
	init_stringify();
	_state$1 = {};
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/v1ToV6.js
function v1ToV6(uuid) {
	const v6Bytes = _v1ToV6(typeof uuid === "string" ? parse(uuid) : uuid);
	return typeof uuid === "string" ? unsafeStringify(v6Bytes) : v6Bytes;
}
function _v1ToV6(v1Bytes) {
	return Uint8Array.of((v1Bytes[6] & 15) << 4 | v1Bytes[7] >> 4 & 15, (v1Bytes[7] & 15) << 4 | (v1Bytes[4] & 240) >> 4, (v1Bytes[4] & 15) << 4 | (v1Bytes[5] & 240) >> 4, (v1Bytes[5] & 15) << 4 | (v1Bytes[0] & 240) >> 4, (v1Bytes[0] & 15) << 4 | (v1Bytes[1] & 240) >> 4, (v1Bytes[1] & 15) << 4 | (v1Bytes[2] & 240) >> 4, 96 | v1Bytes[2] & 15, v1Bytes[3], v1Bytes[8], v1Bytes[9], v1Bytes[10], v1Bytes[11], v1Bytes[12], v1Bytes[13], v1Bytes[14], v1Bytes[15]);
}
var init_v1ToV6 = __esmMin((() => {
	init_parse();
	init_stringify();
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/md5.js
function md5(bytes) {
	return uint32ToUint8(wordsToMd5(uint8ToUint32(bytes), bytes.length * 8));
}
function uint32ToUint8(input) {
	const bytes = new Uint8Array(input.length * 4);
	for (let i = 0; i < input.length * 4; i++) bytes[i] = input[i >> 2] >>> i % 4 * 8 & 255;
	return bytes;
}
function getOutputLength(inputLength8) {
	return (inputLength8 + 64 >>> 9 << 4) + 14 + 1;
}
function wordsToMd5(x, len) {
	const xpad = new Uint32Array(getOutputLength(len)).fill(0);
	xpad.set(x);
	xpad[len >> 5] |= 128 << len % 32;
	xpad[xpad.length - 1] = len;
	x = xpad;
	let a = 1732584193;
	let b = -271733879;
	let c = -1732584194;
	let d = 271733878;
	for (let i = 0; i < x.length; i += 16) {
		const olda = a;
		const oldb = b;
		const oldc = c;
		const oldd = d;
		a = md5ff(a, b, c, d, x[i], 7, -680876936);
		d = md5ff(d, a, b, c, x[i + 1], 12, -389564586);
		c = md5ff(c, d, a, b, x[i + 2], 17, 606105819);
		b = md5ff(b, c, d, a, x[i + 3], 22, -1044525330);
		a = md5ff(a, b, c, d, x[i + 4], 7, -176418897);
		d = md5ff(d, a, b, c, x[i + 5], 12, 1200080426);
		c = md5ff(c, d, a, b, x[i + 6], 17, -1473231341);
		b = md5ff(b, c, d, a, x[i + 7], 22, -45705983);
		a = md5ff(a, b, c, d, x[i + 8], 7, 1770035416);
		d = md5ff(d, a, b, c, x[i + 9], 12, -1958414417);
		c = md5ff(c, d, a, b, x[i + 10], 17, -42063);
		b = md5ff(b, c, d, a, x[i + 11], 22, -1990404162);
		a = md5ff(a, b, c, d, x[i + 12], 7, 1804603682);
		d = md5ff(d, a, b, c, x[i + 13], 12, -40341101);
		c = md5ff(c, d, a, b, x[i + 14], 17, -1502002290);
		b = md5ff(b, c, d, a, x[i + 15], 22, 1236535329);
		a = md5gg(a, b, c, d, x[i + 1], 5, -165796510);
		d = md5gg(d, a, b, c, x[i + 6], 9, -1069501632);
		c = md5gg(c, d, a, b, x[i + 11], 14, 643717713);
		b = md5gg(b, c, d, a, x[i], 20, -373897302);
		a = md5gg(a, b, c, d, x[i + 5], 5, -701558691);
		d = md5gg(d, a, b, c, x[i + 10], 9, 38016083);
		c = md5gg(c, d, a, b, x[i + 15], 14, -660478335);
		b = md5gg(b, c, d, a, x[i + 4], 20, -405537848);
		a = md5gg(a, b, c, d, x[i + 9], 5, 568446438);
		d = md5gg(d, a, b, c, x[i + 14], 9, -1019803690);
		c = md5gg(c, d, a, b, x[i + 3], 14, -187363961);
		b = md5gg(b, c, d, a, x[i + 8], 20, 1163531501);
		a = md5gg(a, b, c, d, x[i + 13], 5, -1444681467);
		d = md5gg(d, a, b, c, x[i + 2], 9, -51403784);
		c = md5gg(c, d, a, b, x[i + 7], 14, 1735328473);
		b = md5gg(b, c, d, a, x[i + 12], 20, -1926607734);
		a = md5hh(a, b, c, d, x[i + 5], 4, -378558);
		d = md5hh(d, a, b, c, x[i + 8], 11, -2022574463);
		c = md5hh(c, d, a, b, x[i + 11], 16, 1839030562);
		b = md5hh(b, c, d, a, x[i + 14], 23, -35309556);
		a = md5hh(a, b, c, d, x[i + 1], 4, -1530992060);
		d = md5hh(d, a, b, c, x[i + 4], 11, 1272893353);
		c = md5hh(c, d, a, b, x[i + 7], 16, -155497632);
		b = md5hh(b, c, d, a, x[i + 10], 23, -1094730640);
		a = md5hh(a, b, c, d, x[i + 13], 4, 681279174);
		d = md5hh(d, a, b, c, x[i], 11, -358537222);
		c = md5hh(c, d, a, b, x[i + 3], 16, -722521979);
		b = md5hh(b, c, d, a, x[i + 6], 23, 76029189);
		a = md5hh(a, b, c, d, x[i + 9], 4, -640364487);
		d = md5hh(d, a, b, c, x[i + 12], 11, -421815835);
		c = md5hh(c, d, a, b, x[i + 15], 16, 530742520);
		b = md5hh(b, c, d, a, x[i + 2], 23, -995338651);
		a = md5ii(a, b, c, d, x[i], 6, -198630844);
		d = md5ii(d, a, b, c, x[i + 7], 10, 1126891415);
		c = md5ii(c, d, a, b, x[i + 14], 15, -1416354905);
		b = md5ii(b, c, d, a, x[i + 5], 21, -57434055);
		a = md5ii(a, b, c, d, x[i + 12], 6, 1700485571);
		d = md5ii(d, a, b, c, x[i + 3], 10, -1894986606);
		c = md5ii(c, d, a, b, x[i + 10], 15, -1051523);
		b = md5ii(b, c, d, a, x[i + 1], 21, -2054922799);
		a = md5ii(a, b, c, d, x[i + 8], 6, 1873313359);
		d = md5ii(d, a, b, c, x[i + 15], 10, -30611744);
		c = md5ii(c, d, a, b, x[i + 6], 15, -1560198380);
		b = md5ii(b, c, d, a, x[i + 13], 21, 1309151649);
		a = md5ii(a, b, c, d, x[i + 4], 6, -145523070);
		d = md5ii(d, a, b, c, x[i + 11], 10, -1120210379);
		c = md5ii(c, d, a, b, x[i + 2], 15, 718787259);
		b = md5ii(b, c, d, a, x[i + 9], 21, -343485551);
		a = safeAdd(a, olda);
		b = safeAdd(b, oldb);
		c = safeAdd(c, oldc);
		d = safeAdd(d, oldd);
	}
	return Uint32Array.of(a, b, c, d);
}
function uint8ToUint32(input) {
	if (input.length === 0) return /* @__PURE__ */ new Uint32Array();
	const output = new Uint32Array(getOutputLength(input.length * 8)).fill(0);
	for (let i = 0; i < input.length; i++) output[i >> 2] |= (input[i] & 255) << i % 4 * 8;
	return output;
}
function safeAdd(x, y) {
	const lsw = (x & 65535) + (y & 65535);
	return (x >> 16) + (y >> 16) + (lsw >> 16) << 16 | lsw & 65535;
}
function bitRotateLeft(num, cnt) {
	return num << cnt | num >>> 32 - cnt;
}
function md5cmn(q, a, b, x, s, t) {
	return safeAdd(bitRotateLeft(safeAdd(safeAdd(a, q), safeAdd(x, t)), s), b);
}
function md5ff(a, b, c, d, x, s, t) {
	return md5cmn(b & c | ~b & d, a, b, x, s, t);
}
function md5gg(a, b, c, d, x, s, t) {
	return md5cmn(b & d | c & ~d, a, b, x, s, t);
}
function md5hh(a, b, c, d, x, s, t) {
	return md5cmn(b ^ c ^ d, a, b, x, s, t);
}
function md5ii(a, b, c, d, x, s, t) {
	return md5cmn(c ^ (b | ~d), a, b, x, s, t);
}
var init_md5 = __esmMin((() => {}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/v35.js
function stringToBytes(str) {
	str = unescape(encodeURIComponent(str));
	const bytes = new Uint8Array(str.length);
	for (let i = 0; i < str.length; ++i) bytes[i] = str.charCodeAt(i);
	return bytes;
}
function v35(version, hash, value, namespace, buf, offset) {
	const valueBytes = typeof value === "string" ? stringToBytes(value) : value;
	const namespaceBytes = typeof namespace === "string" ? parse(namespace) : namespace;
	if (typeof namespace === "string") namespace = parse(namespace);
	if (namespace?.length !== 16) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
	let bytes = new Uint8Array(16 + valueBytes.length);
	bytes.set(namespaceBytes);
	bytes.set(valueBytes, namespaceBytes.length);
	bytes = hash(bytes);
	bytes[6] = bytes[6] & 15 | version;
	bytes[8] = bytes[8] & 63 | 128;
	if (buf) {
		offset = offset || 0;
		if (offset < 0 || offset + 16 > buf.length) throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
		for (let i = 0; i < 16; ++i) buf[offset + i] = bytes[i];
		return buf;
	}
	return unsafeStringify(bytes);
}
var DNS, URL;
var init_v35 = __esmMin((() => {
	init_parse();
	init_stringify();
	DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8";
	URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8";
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/v3.js
function v3(value, namespace, buf, offset) {
	return v35(48, md5, value, namespace, buf, offset);
}
var init_v3 = __esmMin((() => {
	init_md5();
	init_v35();
	v3.DNS = DNS;
	v3.URL = URL;
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/native.js
var randomUUID, native_default;
var init_native = __esmMin((() => {
	randomUUID = typeof crypto !== "undefined" && crypto.randomUUID && crypto.randomUUID.bind(crypto);
	native_default = { randomUUID };
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/v4.js
function v4(options, buf, offset) {
	if (native_default.randomUUID && !buf && !options) return native_default.randomUUID();
	options = options || {};
	const rnds = options.random ?? options.rng?.() ?? rng();
	if (rnds.length < 16) throw new Error("Random bytes length must be >= 16");
	rnds[6] = rnds[6] & 15 | 64;
	rnds[8] = rnds[8] & 63 | 128;
	if (buf) {
		offset = offset || 0;
		if (offset < 0 || offset + 16 > buf.length) throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
		for (let i = 0; i < 16; ++i) buf[offset + i] = rnds[i];
		return buf;
	}
	return unsafeStringify(rnds);
}
var init_v4 = __esmMin((() => {
	init_native();
	init_rng();
	init_stringify();
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/sha1.js
function f(s, x, y, z) {
	switch (s) {
		case 0: return x & y ^ ~x & z;
		case 1: return x ^ y ^ z;
		case 2: return x & y ^ x & z ^ y & z;
		case 3: return x ^ y ^ z;
	}
}
function ROTL(x, n) {
	return x << n | x >>> 32 - n;
}
function sha1(bytes) {
	const K = [
		1518500249,
		1859775393,
		2400959708,
		3395469782
	];
	const H = [
		1732584193,
		4023233417,
		2562383102,
		271733878,
		3285377520
	];
	const newBytes = new Uint8Array(bytes.length + 1);
	newBytes.set(bytes);
	newBytes[bytes.length] = 128;
	bytes = newBytes;
	const l = bytes.length / 4 + 2;
	const N = Math.ceil(l / 16);
	const M = new Array(N);
	for (let i = 0; i < N; ++i) {
		const arr = /* @__PURE__ */ new Uint32Array(16);
		for (let j = 0; j < 16; ++j) arr[j] = bytes[i * 64 + j * 4] << 24 | bytes[i * 64 + j * 4 + 1] << 16 | bytes[i * 64 + j * 4 + 2] << 8 | bytes[i * 64 + j * 4 + 3];
		M[i] = arr;
	}
	M[N - 1][14] = (bytes.length - 1) * 8 / Math.pow(2, 32);
	M[N - 1][14] = Math.floor(M[N - 1][14]);
	M[N - 1][15] = (bytes.length - 1) * 8 & 4294967295;
	for (let i = 0; i < N; ++i) {
		const W = /* @__PURE__ */ new Uint32Array(80);
		for (let t = 0; t < 16; ++t) W[t] = M[i][t];
		for (let t = 16; t < 80; ++t) W[t] = ROTL(W[t - 3] ^ W[t - 8] ^ W[t - 14] ^ W[t - 16], 1);
		let a = H[0];
		let b = H[1];
		let c = H[2];
		let d = H[3];
		let e = H[4];
		for (let t = 0; t < 80; ++t) {
			const s = Math.floor(t / 20);
			const T = ROTL(a, 5) + f(s, b, c, d) + e + K[s] + W[t] >>> 0;
			e = d;
			d = c;
			c = ROTL(b, 30) >>> 0;
			b = a;
			a = T;
		}
		H[0] = H[0] + a >>> 0;
		H[1] = H[1] + b >>> 0;
		H[2] = H[2] + c >>> 0;
		H[3] = H[3] + d >>> 0;
		H[4] = H[4] + e >>> 0;
	}
	return Uint8Array.of(H[0] >> 24, H[0] >> 16, H[0] >> 8, H[0], H[1] >> 24, H[1] >> 16, H[1] >> 8, H[1], H[2] >> 24, H[2] >> 16, H[2] >> 8, H[2], H[3] >> 24, H[3] >> 16, H[3] >> 8, H[3], H[4] >> 24, H[4] >> 16, H[4] >> 8, H[4]);
}
var init_sha1 = __esmMin((() => {}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/v5.js
function v5(value, namespace, buf, offset) {
	return v35(80, sha1, value, namespace, buf, offset);
}
var init_v5 = __esmMin((() => {
	init_sha1();
	init_v35();
	v5.DNS = DNS;
	v5.URL = URL;
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/v6.js
function v6(options, buf, offset) {
	options ??= {};
	offset ??= 0;
	let bytes = v1({
		...options,
		_v6: true
	}, /* @__PURE__ */ new Uint8Array(16));
	bytes = v1ToV6(bytes);
	if (buf) {
		if (offset < 0 || offset + 16 > buf.length) throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
		for (let i = 0; i < 16; i++) buf[offset + i] = bytes[i];
		return buf;
	}
	return unsafeStringify(bytes);
}
var init_v6 = __esmMin((() => {
	init_stringify();
	init_v1();
	init_v1ToV6();
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/v6ToV1.js
function v6ToV1(uuid) {
	const v1Bytes = _v6ToV1(typeof uuid === "string" ? parse(uuid) : uuid);
	return typeof uuid === "string" ? unsafeStringify(v1Bytes) : v1Bytes;
}
function _v6ToV1(v6Bytes) {
	return Uint8Array.of((v6Bytes[3] & 15) << 4 | v6Bytes[4] >> 4 & 15, (v6Bytes[4] & 15) << 4 | (v6Bytes[5] & 240) >> 4, (v6Bytes[5] & 15) << 4 | v6Bytes[6] & 15, v6Bytes[7], (v6Bytes[1] & 15) << 4 | (v6Bytes[2] & 240) >> 4, (v6Bytes[2] & 15) << 4 | (v6Bytes[3] & 240) >> 4, 16 | (v6Bytes[0] & 240) >> 4, (v6Bytes[0] & 15) << 4 | (v6Bytes[1] & 240) >> 4, v6Bytes[8], v6Bytes[9], v6Bytes[10], v6Bytes[11], v6Bytes[12], v6Bytes[13], v6Bytes[14], v6Bytes[15]);
}
var init_v6ToV1 = __esmMin((() => {
	init_parse();
	init_stringify();
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/v7.js
function v7(options, buf, offset) {
	let bytes;
	if (options) bytes = v7Bytes(options.random ?? options.rng?.() ?? rng(), options.msecs, options.seq, buf, offset);
	else {
		const now = Date.now();
		const rnds = rng();
		updateV7State(_state, now, rnds);
		bytes = v7Bytes(rnds, _state.msecs, _state.seq, buf, offset);
	}
	return buf ?? unsafeStringify(bytes);
}
function updateV7State(state, now, rnds) {
	state.msecs ??= -Infinity;
	state.seq ??= 0;
	if (now > state.msecs) {
		state.seq = rnds[6] << 23 | rnds[7] << 16 | rnds[8] << 8 | rnds[9];
		state.msecs = now;
	} else {
		state.seq = state.seq + 1 | 0;
		if (state.seq === 0) state.msecs++;
	}
	return state;
}
function v7Bytes(rnds, msecs, seq, buf, offset = 0) {
	if (rnds.length < 16) throw new Error("Random bytes length must be >= 16");
	if (!buf) {
		buf = /* @__PURE__ */ new Uint8Array(16);
		offset = 0;
	} else if (offset < 0 || offset + 16 > buf.length) throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
	msecs ??= Date.now();
	seq ??= rnds[6] * 127 << 24 | rnds[7] << 16 | rnds[8] << 8 | rnds[9];
	buf[offset++] = msecs / 1099511627776 & 255;
	buf[offset++] = msecs / 4294967296 & 255;
	buf[offset++] = msecs / 16777216 & 255;
	buf[offset++] = msecs / 65536 & 255;
	buf[offset++] = msecs / 256 & 255;
	buf[offset++] = msecs & 255;
	buf[offset++] = 112 | seq >>> 28 & 15;
	buf[offset++] = seq >>> 20 & 255;
	buf[offset++] = 128 | seq >>> 14 & 63;
	buf[offset++] = seq >>> 6 & 255;
	buf[offset++] = seq << 2 & 255 | rnds[10] & 3;
	buf[offset++] = rnds[11];
	buf[offset++] = rnds[12];
	buf[offset++] = rnds[13];
	buf[offset++] = rnds[14];
	buf[offset++] = rnds[15];
	return buf;
}
var _state;
var init_v7 = __esmMin((() => {
	init_rng();
	init_stringify();
	_state = {};
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/version.js
function version(uuid) {
	if (!validate(uuid)) throw TypeError("Invalid UUID");
	return parseInt(uuid.slice(14, 15), 16);
}
var init_version = __esmMin((() => {
	init_validate();
}));
//#endregion
//#region node_modules/uuid/dist/esm-browser/index.js
var esm_browser_exports = /* @__PURE__ */ __exportAll({
	MAX: () => max_default,
	NIL: () => nil_default,
	parse: () => parse,
	stringify: () => stringify,
	v1: () => v1,
	v1ToV6: () => v1ToV6,
	v3: () => v3,
	v4: () => v4,
	v5: () => v5,
	v6: () => v6,
	v6ToV1: () => v6ToV1,
	v7: () => v7,
	validate: () => validate,
	version: () => version
});
var init_esm_browser = __esmMin((() => {
	init_max();
	init_nil();
	init_parse();
	init_stringify();
	init_v1();
	init_v1ToV6();
	init_v3();
	init_v4();
	init_v5();
	init_v6();
	init_v6ToV1();
	init_v7();
	init_validate();
	init_version();
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf-ext/f-ext-xform.js
var require_f_ext_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var FExtXform = class extends BaseXform {
		get tag() {
			return "xm:f";
		}
		render(xmlStream, model) {
			xmlStream.leafNode(this.tag, null, model);
		}
		parseOpen() {
			this.model = "";
		}
		parseText(text) {
			this.model += text;
		}
		parseClose(name) {
			return name !== this.tag;
		}
	};
	module.exports = FExtXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf-ext/cfvo-ext-xform.js
var require_cfvo_ext_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var CompositeXform = require_composite_xform();
	var FExtXform = require_f_ext_xform();
	var CfvoExtXform = class extends CompositeXform {
		constructor() {
			super();
			this.map = { "xm:f": this.fExtXform = new FExtXform() };
		}
		get tag() {
			return "x14:cfvo";
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag, { type: model.type });
			if (model.value !== void 0) this.fExtXform.render(xmlStream, model.value);
			xmlStream.closeNode();
		}
		createNewModel(node) {
			return { type: node.attributes.type };
		}
		onParserClose(name, parser) {
			switch (name) {
				case "xm:f": this.model.value = parser.model ? parseFloat(parser.model) : 0;
			}
		}
	};
	module.exports = CfvoExtXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf-ext/databar-ext-xform.js
var require_databar_ext_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var CompositeXform = require_composite_xform();
	var ColorXform = require_color_xform();
	var CfvoExtXform = require_cfvo_ext_xform();
	var DatabarExtXform = class extends CompositeXform {
		constructor() {
			super();
			this.map = {
				"x14:cfvo": this.cfvoXform = new CfvoExtXform(),
				"x14:borderColor": this.borderColorXform = new ColorXform("x14:borderColor"),
				"x14:negativeBorderColor": this.negativeBorderColorXform = new ColorXform("x14:negativeBorderColor"),
				"x14:negativeFillColor": this.negativeFillColorXform = new ColorXform("x14:negativeFillColor"),
				"x14:axisColor": this.axisColorXform = new ColorXform("x14:axisColor")
			};
		}
		static isExt(rule) {
			return !rule.gradient;
		}
		get tag() {
			return "x14:dataBar";
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag, {
				minLength: BaseXform.toIntAttribute(model.minLength, 0, true),
				maxLength: BaseXform.toIntAttribute(model.maxLength, 100, true),
				border: BaseXform.toBoolAttribute(model.border, false),
				gradient: BaseXform.toBoolAttribute(model.gradient, true),
				negativeBarColorSameAsPositive: BaseXform.toBoolAttribute(model.negativeBarColorSameAsPositive, true),
				negativeBarBorderColorSameAsPositive: BaseXform.toBoolAttribute(model.negativeBarBorderColorSameAsPositive, true),
				axisPosition: BaseXform.toAttribute(model.axisPosition, "auto"),
				direction: BaseXform.toAttribute(model.direction, "leftToRight")
			});
			model.cfvo.forEach((cfvo) => {
				this.cfvoXform.render(xmlStream, cfvo);
			});
			this.borderColorXform.render(xmlStream, model.borderColor);
			this.negativeBorderColorXform.render(xmlStream, model.negativeBorderColor);
			this.negativeFillColorXform.render(xmlStream, model.negativeFillColor);
			this.axisColorXform.render(xmlStream, model.axisColor);
			xmlStream.closeNode();
		}
		createNewModel({ attributes }) {
			return {
				cfvo: [],
				minLength: BaseXform.toIntValue(attributes.minLength, 0),
				maxLength: BaseXform.toIntValue(attributes.maxLength, 100),
				border: BaseXform.toBoolValue(attributes.border, false),
				gradient: BaseXform.toBoolValue(attributes.gradient, true),
				negativeBarColorSameAsPositive: BaseXform.toBoolValue(attributes.negativeBarColorSameAsPositive, true),
				negativeBarBorderColorSameAsPositive: BaseXform.toBoolValue(attributes.negativeBarBorderColorSameAsPositive, true),
				axisPosition: BaseXform.toStringValue(attributes.axisPosition, "auto"),
				direction: BaseXform.toStringValue(attributes.direction, "leftToRight")
			};
		}
		onParserClose(name, parser) {
			const [, prop] = name.split(":");
			switch (prop) {
				case "cfvo":
					this.model.cfvo.push(parser.model);
					break;
				default: this.model[prop] = parser.model;
			}
		}
	};
	module.exports = DatabarExtXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf-ext/cf-icon-ext-xform.js
var require_cf_icon_ext_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var CfIconExtXform = class extends BaseXform {
		get tag() {
			return "x14:cfIcon";
		}
		render(xmlStream, model) {
			xmlStream.leafNode(this.tag, {
				iconSet: model.iconSet,
				iconId: model.iconId
			});
		}
		parseOpen({ attributes }) {
			this.model = {
				iconSet: attributes.iconSet,
				iconId: BaseXform.toIntValue(attributes.iconId)
			};
		}
		parseClose(name) {
			return name !== this.tag;
		}
	};
	module.exports = CfIconExtXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf-ext/icon-set-ext-xform.js
var require_icon_set_ext_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var CompositeXform = require_composite_xform();
	var CfvoExtXform = require_cfvo_ext_xform();
	var CfIconExtXform = require_cf_icon_ext_xform();
	var IconSetExtXform = class extends CompositeXform {
		constructor() {
			super();
			this.map = {
				"x14:cfvo": this.cfvoXform = new CfvoExtXform(),
				"x14:cfIcon": this.cfIconXform = new CfIconExtXform()
			};
		}
		get tag() {
			return "x14:iconSet";
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag, {
				iconSet: BaseXform.toStringAttribute(model.iconSet),
				reverse: BaseXform.toBoolAttribute(model.reverse, false),
				showValue: BaseXform.toBoolAttribute(model.showValue, true),
				custom: BaseXform.toBoolAttribute(model.icons, false)
			});
			model.cfvo.forEach((cfvo) => {
				this.cfvoXform.render(xmlStream, cfvo);
			});
			if (model.icons) model.icons.forEach((icon, i) => {
				icon.iconId = i;
				this.cfIconXform.render(xmlStream, icon);
			});
			xmlStream.closeNode();
		}
		createNewModel({ attributes }) {
			return {
				cfvo: [],
				iconSet: BaseXform.toStringValue(attributes.iconSet, "3TrafficLights"),
				reverse: BaseXform.toBoolValue(attributes.reverse, false),
				showValue: BaseXform.toBoolValue(attributes.showValue, true)
			};
		}
		onParserClose(name, parser) {
			const [, prop] = name.split(":");
			switch (prop) {
				case "cfvo":
					this.model.cfvo.push(parser.model);
					break;
				case "cfIcon":
					if (!this.model.icons) this.model.icons = [];
					this.model.icons.push(parser.model);
					break;
				default: this.model[prop] = parser.model;
			}
		}
	};
	module.exports = IconSetExtXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf-ext/cf-rule-ext-xform.js
var require_cf_rule_ext_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { v4: uuidv4 } = (init_esm_browser(), __toCommonJS(esm_browser_exports));
	var BaseXform = require_base_xform();
	var CompositeXform = require_composite_xform();
	var DatabarExtXform = require_databar_ext_xform();
	var IconSetExtXform = require_icon_set_ext_xform();
	var extIcons = {
		"3Triangles": true,
		"3Stars": true,
		"5Boxes": true
	};
	module.exports = class CfRuleExtXform extends CompositeXform {
		constructor() {
			super();
			this.map = {
				"x14:dataBar": this.databarXform = new DatabarExtXform(),
				"x14:iconSet": this.iconSetXform = new IconSetExtXform()
			};
		}
		get tag() {
			return "x14:cfRule";
		}
		static isExt(rule) {
			if (rule.type === "dataBar") return DatabarExtXform.isExt(rule);
			if (rule.type === "iconSet") {
				if (rule.custom || extIcons[rule.iconSet]) return true;
			}
			return false;
		}
		prepare(model) {
			if (CfRuleExtXform.isExt(model)) model.x14Id = `{${uuidv4()}}`.toUpperCase();
		}
		render(xmlStream, model) {
			if (!CfRuleExtXform.isExt(model)) return;
			switch (model.type) {
				case "dataBar":
					this.renderDataBar(xmlStream, model);
					break;
				case "iconSet": this.renderIconSet(xmlStream, model);
			}
		}
		renderDataBar(xmlStream, model) {
			xmlStream.openNode(this.tag, {
				type: "dataBar",
				id: model.x14Id
			});
			this.databarXform.render(xmlStream, model);
			xmlStream.closeNode();
		}
		renderIconSet(xmlStream, model) {
			xmlStream.openNode(this.tag, {
				type: "iconSet",
				priority: model.priority,
				id: model.x14Id || `{${uuidv4()}}`
			});
			this.iconSetXform.render(xmlStream, model);
			xmlStream.closeNode();
		}
		createNewModel({ attributes }) {
			return {
				type: attributes.type,
				x14Id: attributes.id,
				priority: BaseXform.toIntValue(attributes.priority)
			};
		}
		onParserClose(name, parser) {
			Object.assign(this.model, parser.model);
		}
	};
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf-ext/sqref-ext-xform.js
var require_sqref_ext_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var SqrefExtXform = class extends BaseXform {
		get tag() {
			return "xm:sqref";
		}
		render(xmlStream, model) {
			xmlStream.leafNode(this.tag, null, model);
		}
		parseOpen() {
			this.model = "";
		}
		parseText(text) {
			this.model += text;
		}
		parseClose(name) {
			return name !== this.tag;
		}
	};
	module.exports = SqrefExtXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf-ext/conditional-formatting-ext-xform.js
var require_conditional_formatting_ext_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var CompositeXform = require_composite_xform();
	var SqRefExtXform = require_sqref_ext_xform();
	var CfRuleExtXform = require_cf_rule_ext_xform();
	var ConditionalFormattingExtXform = class extends CompositeXform {
		constructor() {
			super();
			this.map = {
				"xm:sqref": this.sqRef = new SqRefExtXform(),
				"x14:cfRule": this.cfRule = new CfRuleExtXform()
			};
		}
		get tag() {
			return "x14:conditionalFormatting";
		}
		prepare(model, options) {
			model.rules.forEach((rule) => {
				this.cfRule.prepare(rule, options);
			});
		}
		render(xmlStream, model) {
			if (!model.rules.some(CfRuleExtXform.isExt)) return;
			xmlStream.openNode(this.tag, { "xmlns:xm": "http://schemas.microsoft.com/office/excel/2006/main" });
			model.rules.filter(CfRuleExtXform.isExt).forEach((rule) => this.cfRule.render(xmlStream, rule));
			this.sqRef.render(xmlStream, model.ref);
			xmlStream.closeNode();
		}
		createNewModel() {
			return { rules: [] };
		}
		onParserClose(name, parser) {
			switch (name) {
				case "xm:sqref":
					this.model.ref = parser.model;
					break;
				case "x14:cfRule": this.model.rules.push(parser.model);
			}
		}
	};
	module.exports = ConditionalFormattingExtXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/cf-ext/conditional-formattings-ext-xform.js
var require_conditional_formattings_ext_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var CompositeXform = require_composite_xform();
	var CfRuleExtXform = require_cf_rule_ext_xform();
	var ConditionalFormattingExtXform = require_conditional_formatting_ext_xform();
	var ConditionalFormattingsExtXform = class extends CompositeXform {
		constructor() {
			super();
			this.map = { "x14:conditionalFormatting": this.cfXform = new ConditionalFormattingExtXform() };
		}
		get tag() {
			return "x14:conditionalFormattings";
		}
		hasContent(model) {
			if (model.hasExtContent === void 0) model.hasExtContent = model.some((cf) => cf.rules.some(CfRuleExtXform.isExt));
			return model.hasExtContent;
		}
		prepare(model, options) {
			model.forEach((cf) => {
				this.cfXform.prepare(cf, options);
			});
		}
		render(xmlStream, model) {
			if (this.hasContent(model)) {
				xmlStream.openNode(this.tag);
				model.forEach((cf) => this.cfXform.render(xmlStream, cf));
				xmlStream.closeNode();
			}
		}
		createNewModel() {
			return [];
		}
		onParserClose(name, parser) {
			this.model.push(parser.model);
		}
	};
	module.exports = ConditionalFormattingsExtXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/ext-lst-xform.js
var require_ext_lst_xform$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var CompositeXform = require_composite_xform();
	var ConditionalFormattingsExt = require_conditional_formattings_ext_xform();
	var ExtXform = class extends CompositeXform {
		constructor() {
			super();
			this.map = { "x14:conditionalFormattings": this.conditionalFormattings = new ConditionalFormattingsExt() };
		}
		get tag() {
			return "ext";
		}
		hasContent(model) {
			return this.conditionalFormattings.hasContent(model.conditionalFormattings);
		}
		prepare(model, options) {
			this.conditionalFormattings.prepare(model.conditionalFormattings, options);
		}
		render(xmlStream, model) {
			xmlStream.openNode("ext", {
				uri: "{78C0D931-6437-407d-A8EE-F0AAD7539E65}",
				"xmlns:x14": "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main"
			});
			this.conditionalFormattings.render(xmlStream, model.conditionalFormattings);
			xmlStream.closeNode();
		}
		createNewModel() {
			return {};
		}
		onParserClose(name, parser) {
			this.model[name] = parser.model;
		}
	};
	var ExtLstXform = class extends CompositeXform {
		constructor() {
			super();
			this.map = { ext: this.ext = new ExtXform() };
		}
		get tag() {
			return "extLst";
		}
		prepare(model, options) {
			this.ext.prepare(model, options);
		}
		hasContent(model) {
			return this.ext.hasContent(model);
		}
		render(xmlStream, model) {
			if (!this.hasContent(model)) return;
			xmlStream.openNode("extLst");
			this.ext.render(xmlStream, model);
			xmlStream.closeNode();
		}
		createNewModel() {
			return {};
		}
		onParserClose(name, parser) {
			Object.assign(this.model, parser.model);
		}
	};
	module.exports = ExtLstXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/sheet/worksheet-xform.js
var require_worksheet_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var colCache = require_col_cache();
	var XmlStream = require_xml_stream();
	var RelType = require_rel_type();
	var Merges = require_merges();
	var BaseXform = require_base_xform();
	var ListXform = require_list_xform();
	var RowXform = require_row_xform();
	var ColXform = require_col_xform();
	var DimensionXform = require_dimension_xform();
	var HyperlinkXform = require_hyperlink_xform();
	var MergeCellXform = require_merge_cell_xform();
	var DataValidationsXform = require_data_validations_xform();
	var SheetPropertiesXform = require_sheet_properties_xform();
	var SheetFormatPropertiesXform = require_sheet_format_properties_xform();
	var SheetViewXform = require_sheet_view_xform();
	var SheetProtectionXform = require_sheet_protection_xform();
	var PageMarginsXform = require_page_margins_xform();
	var PageSetupXform = require_page_setup_xform();
	var PrintOptionsXform = require_print_options_xform();
	var AutoFilterXform = require_auto_filter_xform$1();
	var PictureXform = require_picture_xform();
	var DrawingXform = require_drawing_xform$1();
	var TablePartXform = require_table_part_xform();
	var RowBreaksXform = require_row_breaks_xform();
	var HeaderFooterXform = require_header_footer_xform();
	var ConditionalFormattingsXform = require_conditional_formattings_xform();
	var ExtListXform = require_ext_lst_xform$1();
	var mergeRule = (rule, extRule) => {
		Object.keys(extRule).forEach((key) => {
			const value = rule[key];
			const extValue = extRule[key];
			if (value === void 0 && extValue !== void 0) rule[key] = extValue;
		});
	};
	var mergeConditionalFormattings = (model, extModel) => {
		if (!extModel || !extModel.length) return model;
		if (!model || !model.length) return extModel;
		const cfMap = {};
		const ruleMap = {};
		model.forEach((cf) => {
			cfMap[cf.ref] = cf;
			cf.rules.forEach((rule) => {
				const { x14Id } = rule;
				if (x14Id) ruleMap[x14Id] = rule;
			});
		});
		extModel.forEach((extCf) => {
			extCf.rules.forEach((extRule) => {
				const rule = ruleMap[extRule.x14Id];
				if (rule) mergeRule(rule, extRule);
				else if (cfMap[extCf.ref]) cfMap[extCf.ref].rules.push(extRule);
				else model.push({
					ref: extCf.ref,
					rules: [extRule]
				});
			});
		});
		return model;
	};
	var WorkSheetXform = class WorkSheetXform extends BaseXform {
		constructor(options) {
			super();
			const { maxRows, maxCols, ignoreNodes } = options || {};
			this.ignoreNodes = ignoreNodes || [];
			this.map = {
				sheetPr: new SheetPropertiesXform(),
				dimension: new DimensionXform(),
				sheetViews: new ListXform({
					tag: "sheetViews",
					count: false,
					childXform: new SheetViewXform()
				}),
				sheetFormatPr: new SheetFormatPropertiesXform(),
				cols: new ListXform({
					tag: "cols",
					count: false,
					childXform: new ColXform()
				}),
				sheetData: new ListXform({
					tag: "sheetData",
					count: false,
					empty: true,
					childXform: new RowXform({ maxItems: maxCols }),
					maxItems: maxRows
				}),
				autoFilter: new AutoFilterXform(),
				mergeCells: new ListXform({
					tag: "mergeCells",
					count: true,
					childXform: new MergeCellXform()
				}),
				rowBreaks: new RowBreaksXform(),
				hyperlinks: new ListXform({
					tag: "hyperlinks",
					count: false,
					childXform: new HyperlinkXform()
				}),
				pageMargins: new PageMarginsXform(),
				dataValidations: new DataValidationsXform(),
				pageSetup: new PageSetupXform(),
				headerFooter: new HeaderFooterXform(),
				printOptions: new PrintOptionsXform(),
				picture: new PictureXform(),
				drawing: new DrawingXform(),
				sheetProtection: new SheetProtectionXform(),
				tableParts: new ListXform({
					tag: "tableParts",
					count: true,
					childXform: new TablePartXform()
				}),
				conditionalFormatting: new ConditionalFormattingsXform(),
				extLst: new ExtListXform()
			};
		}
		prepare(model, options) {
			options.merges = new Merges();
			model.hyperlinks = options.hyperlinks = [];
			model.comments = options.comments = [];
			options.formulae = {};
			options.siFormulae = 0;
			this.map.cols.prepare(model.cols, options);
			this.map.sheetData.prepare(model.rows, options);
			this.map.conditionalFormatting.prepare(model.conditionalFormattings, options);
			model.mergeCells = options.merges.mergeCells;
			const rels = model.rels = [];
			function nextRid(r) {
				return `rId${r.length + 1}`;
			}
			model.hyperlinks.forEach((hyperlink) => {
				const rId = nextRid(rels);
				hyperlink.rId = rId;
				rels.push({
					Id: rId,
					Type: RelType.Hyperlink,
					Target: hyperlink.target,
					TargetMode: "External"
				});
			});
			if (model.comments.length > 0) {
				const comment = {
					Id: nextRid(rels),
					Type: RelType.Comments,
					Target: `../comments${model.id}.xml`
				};
				rels.push(comment);
				const vmlDrawing = {
					Id: nextRid(rels),
					Type: RelType.VmlDrawing,
					Target: `../drawings/vmlDrawing${model.id}.vml`
				};
				rels.push(vmlDrawing);
				model.comments.forEach((item) => {
					item.refAddress = colCache.decodeAddress(item.ref);
				});
				options.commentRefs.push({
					commentName: `comments${model.id}`,
					vmlDrawing: `vmlDrawing${model.id}`
				});
			}
			const drawingRelsHash = [];
			let bookImage;
			model.media.forEach((medium) => {
				if (medium.type === "background") {
					const rId = nextRid(rels);
					bookImage = options.media[medium.imageId];
					rels.push({
						Id: rId,
						Type: RelType.Image,
						Target: `../media/${bookImage.name}.${bookImage.extension}`
					});
					model.background = { rId };
					model.image = options.media[medium.imageId];
				} else if (medium.type === "image") {
					let { drawing } = model;
					bookImage = options.media[medium.imageId];
					if (!drawing) {
						drawing = model.drawing = {
							rId: nextRid(rels),
							name: `drawing${++options.drawingsCount}`,
							anchors: [],
							rels: []
						};
						options.drawings.push(drawing);
						rels.push({
							Id: drawing.rId,
							Type: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing",
							Target: `../drawings/${drawing.name}.xml`
						});
					}
					let rIdImage = this.preImageId === medium.imageId ? drawingRelsHash[medium.imageId] : drawingRelsHash[drawing.rels.length];
					if (!rIdImage) {
						rIdImage = nextRid(drawing.rels);
						drawingRelsHash[drawing.rels.length] = rIdImage;
						drawing.rels.push({
							Id: rIdImage,
							Type: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image",
							Target: `../media/${bookImage.name}.${bookImage.extension}`
						});
					}
					const anchor = {
						picture: { rId: rIdImage },
						range: medium.range
					};
					if (medium.hyperlinks && medium.hyperlinks.hyperlink) {
						const rIdHyperLink = nextRid(drawing.rels);
						drawingRelsHash[drawing.rels.length] = rIdHyperLink;
						anchor.picture.hyperlinks = {
							tooltip: medium.hyperlinks.tooltip,
							rId: rIdHyperLink
						};
						drawing.rels.push({
							Id: rIdHyperLink,
							Type: RelType.Hyperlink,
							Target: medium.hyperlinks.hyperlink,
							TargetMode: "External"
						});
					}
					this.preImageId = medium.imageId;
					drawing.anchors.push(anchor);
				}
			});
			model.tables.forEach((table) => {
				const rId = nextRid(rels);
				table.rId = rId;
				rels.push({
					Id: rId,
					Type: RelType.Table,
					Target: `../tables/${table.target}`
				});
				table.columns.forEach((column) => {
					const { style } = column;
					if (style) column.dxfId = options.styles.addDxfStyle(style);
				});
			});
			this.map.extLst.prepare(model, options);
		}
		render(xmlStream, model) {
			xmlStream.openXml(XmlStream.StdDocAttributes);
			xmlStream.openNode("worksheet", WorkSheetXform.WORKSHEET_ATTRIBUTES);
			const sheetFormatPropertiesModel = model.properties ? {
				defaultRowHeight: model.properties.defaultRowHeight,
				dyDescent: model.properties.dyDescent,
				outlineLevelCol: model.properties.outlineLevelCol,
				outlineLevelRow: model.properties.outlineLevelRow
			} : void 0;
			if (model.properties && model.properties.defaultColWidth) sheetFormatPropertiesModel.defaultColWidth = model.properties.defaultColWidth;
			const sheetPropertiesModel = {
				outlineProperties: model.properties && model.properties.outlineProperties,
				tabColor: model.properties && model.properties.tabColor,
				pageSetup: model.pageSetup && model.pageSetup.fitToPage ? { fitToPage: model.pageSetup.fitToPage } : void 0
			};
			const pageMarginsModel = model.pageSetup && model.pageSetup.margins;
			const printOptionsModel = {
				showRowColHeaders: model.pageSetup && model.pageSetup.showRowColHeaders,
				showGridLines: model.pageSetup && model.pageSetup.showGridLines,
				horizontalCentered: model.pageSetup && model.pageSetup.horizontalCentered,
				verticalCentered: model.pageSetup && model.pageSetup.verticalCentered
			};
			const sheetProtectionModel = model.sheetProtection;
			this.map.sheetPr.render(xmlStream, sheetPropertiesModel);
			this.map.dimension.render(xmlStream, model.dimensions);
			this.map.sheetViews.render(xmlStream, model.views);
			this.map.sheetFormatPr.render(xmlStream, sheetFormatPropertiesModel);
			this.map.cols.render(xmlStream, model.cols);
			this.map.sheetData.render(xmlStream, model.rows);
			this.map.sheetProtection.render(xmlStream, sheetProtectionModel);
			this.map.autoFilter.render(xmlStream, model.autoFilter);
			this.map.mergeCells.render(xmlStream, model.mergeCells);
			this.map.conditionalFormatting.render(xmlStream, model.conditionalFormattings);
			this.map.dataValidations.render(xmlStream, model.dataValidations);
			this.map.hyperlinks.render(xmlStream, model.hyperlinks);
			this.map.printOptions.render(xmlStream, printOptionsModel);
			this.map.pageMargins.render(xmlStream, pageMarginsModel);
			this.map.pageSetup.render(xmlStream, model.pageSetup);
			this.map.headerFooter.render(xmlStream, model.headerFooter);
			this.map.rowBreaks.render(xmlStream, model.rowBreaks);
			this.map.drawing.render(xmlStream, model.drawing);
			this.map.picture.render(xmlStream, model.background);
			this.map.tableParts.render(xmlStream, model.tables);
			this.map.extLst.render(xmlStream, model);
			if (model.rels) model.rels.forEach((rel) => {
				if (rel.Type === RelType.VmlDrawing) xmlStream.leafNode("legacyDrawing", { "r:id": rel.Id });
			});
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			if (node.name === "worksheet") {
				_.each(this.map, (xform) => {
					xform.reset();
				});
				return true;
			}
			if (this.map[node.name] && !this.ignoreNodes.includes(node.name)) {
				this.parser = this.map[node.name];
				this.parser.parseOpen(node);
			}
			return true;
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case "worksheet": {
					const properties = this.map.sheetFormatPr.model || {};
					if (this.map.sheetPr.model && this.map.sheetPr.model.tabColor) properties.tabColor = this.map.sheetPr.model.tabColor;
					if (this.map.sheetPr.model && this.map.sheetPr.model.outlineProperties) properties.outlineProperties = this.map.sheetPr.model.outlineProperties;
					const sheetProperties = {
						fitToPage: this.map.sheetPr.model && this.map.sheetPr.model.pageSetup && this.map.sheetPr.model.pageSetup.fitToPage || false,
						margins: this.map.pageMargins.model
					};
					const pageSetup = Object.assign(sheetProperties, this.map.pageSetup.model, this.map.printOptions.model);
					const conditionalFormattings = mergeConditionalFormattings(this.map.conditionalFormatting.model, this.map.extLst.model && this.map.extLst.model["x14:conditionalFormattings"]);
					this.model = {
						dimensions: this.map.dimension.model,
						cols: this.map.cols.model,
						rows: this.map.sheetData.model,
						mergeCells: this.map.mergeCells.model,
						hyperlinks: this.map.hyperlinks.model,
						dataValidations: this.map.dataValidations.model,
						properties,
						views: this.map.sheetViews.model,
						pageSetup,
						headerFooter: this.map.headerFooter.model,
						background: this.map.picture.model,
						drawing: this.map.drawing.model,
						tables: this.map.tableParts.model,
						conditionalFormattings
					};
					if (this.map.autoFilter.model) this.model.autoFilter = this.map.autoFilter.model;
					if (this.map.sheetProtection.model) this.model.sheetProtection = this.map.sheetProtection.model;
					return false;
				}
				default: return true;
			}
		}
		reconcile(model, options) {
			const rels = (model.relationships || []).reduce((h, rel) => {
				h[rel.Id] = rel;
				if (rel.Type === RelType.Comments) model.comments = options.comments[rel.Target].comments;
				if (rel.Type === RelType.VmlDrawing && model.comments && model.comments.length) {
					const vmlComment = options.vmlDrawings[rel.Target].comments;
					model.comments.forEach((comment, index) => {
						comment.note = Object.assign({}, comment.note, vmlComment[index]);
					});
				}
				return h;
			}, {});
			options.commentsMap = (model.comments || []).reduce((h, comment) => {
				if (comment.ref) h[comment.ref] = comment;
				return h;
			}, {});
			options.hyperlinkMap = (model.hyperlinks || []).reduce((h, hyperlink) => {
				if (hyperlink.rId) h[hyperlink.address] = rels[hyperlink.rId].Target;
				return h;
			}, {});
			options.formulae = {};
			model.rows = model.rows && model.rows.filter(Boolean) || [];
			model.rows.forEach((row) => {
				row.cells = row.cells && row.cells.filter(Boolean) || [];
			});
			this.map.cols.reconcile(model.cols, options);
			this.map.sheetData.reconcile(model.rows, options);
			this.map.conditionalFormatting.reconcile(model.conditionalFormattings, options);
			model.media = [];
			if (model.drawing) {
				const match = rels[model.drawing.rId].Target.match(/\/drawings\/([a-zA-Z0-9]+)[.][a-zA-Z]{3,4}$/);
				if (match) {
					const drawingName = match[1];
					options.drawings[drawingName].anchors.forEach((anchor) => {
						if (anchor.medium) {
							const image = {
								type: "image",
								imageId: anchor.medium.index,
								range: anchor.range,
								hyperlinks: anchor.picture.hyperlinks
							};
							model.media.push(image);
						}
					});
				}
			}
			const backgroundRel = model.background && rels[model.background.rId];
			if (backgroundRel) {
				const target = backgroundRel.Target.split("/media/")[1];
				const imageId = options.mediaIndex && options.mediaIndex[target];
				if (imageId !== void 0) model.media.push({
					type: "background",
					imageId
				});
			}
			model.tables = (model.tables || []).map((tablePart) => {
				const rel = rels[tablePart.rId];
				return options.tables[rel.Target];
			});
			delete model.relationships;
			delete model.hyperlinks;
			delete model.comments;
		}
	};
	WorkSheetXform.WORKSHEET_ATTRIBUTES = {
		xmlns: "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
		"xmlns:r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
		"xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
		"mc:Ignorable": "x14ac",
		"xmlns:x14ac": "http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac"
	};
	module.exports = WorkSheetXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/base-cell-anchor-xform.js
var require_base_cell_anchor_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var BaseCellAnchorXform = class extends BaseXform {
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case this.tag:
					this.reset();
					this.model = { range: { editAs: node.attributes.editAs || "oneCell" } };
					break;
				default:
					this.parser = this.map[node.name];
					if (this.parser) this.parser.parseOpen(node);
			}
			return true;
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		reconcilePicture(model, options) {
			if (model && model.rId) {
				const match = options.rels[model.rId].Target.match(/.*\/media\/(.+[.][a-zA-Z]{3,4})/);
				if (match) {
					const name = match[1];
					const mediaId = options.mediaIndex[name];
					return options.media[mediaId];
				}
			}
		}
	};
	module.exports = BaseCellAnchorXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/cell-position-xform.js
var require_cell_position_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var IntegerXform = require_integer_xform();
	var CellPositionXform = class extends BaseXform {
		constructor(options) {
			super();
			this.tag = options.tag;
			this.map = {
				"xdr:col": new IntegerXform({
					tag: "xdr:col",
					zero: true
				}),
				"xdr:colOff": new IntegerXform({
					tag: "xdr:colOff",
					zero: true
				}),
				"xdr:row": new IntegerXform({
					tag: "xdr:row",
					zero: true
				}),
				"xdr:rowOff": new IntegerXform({
					tag: "xdr:rowOff",
					zero: true
				})
			};
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag);
			this.map["xdr:col"].render(xmlStream, model.nativeCol);
			this.map["xdr:colOff"].render(xmlStream, model.nativeColOff);
			this.map["xdr:row"].render(xmlStream, model.nativeRow);
			this.map["xdr:rowOff"].render(xmlStream, model.nativeRowOff);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case this.tag:
					this.reset();
					break;
				default:
					this.parser = this.map[node.name];
					if (this.parser) this.parser.parseOpen(node);
			}
			return true;
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case this.tag:
					this.model = {
						nativeCol: this.map["xdr:col"].model,
						nativeColOff: this.map["xdr:colOff"].model,
						nativeRow: this.map["xdr:row"].model,
						nativeRowOff: this.map["xdr:rowOff"].model
					};
					return false;
				default: return true;
			}
		}
	};
	module.exports = CellPositionXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/blip-xform.js
var require_blip_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var BlipXform = class extends BaseXform {
		get tag() {
			return "a:blip";
		}
		render(xmlStream, model) {
			xmlStream.leafNode(this.tag, {
				"xmlns:r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
				"r:embed": model.rId,
				cstate: "print"
			});
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag:
					this.model = { rId: node.attributes["r:embed"] };
					return true;
				default: return true;
			}
		}
		parseText() {}
		parseClose(name) {
			switch (name) {
				case this.tag: return false;
				default: return true;
			}
		}
	};
	module.exports = BlipXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/blip-fill-xform.js
var require_blip_fill_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var BlipXform = require_blip_xform();
	var BlipFillXform = class extends BaseXform {
		constructor() {
			super();
			this.map = { "a:blip": new BlipXform() };
		}
		get tag() {
			return "xdr:blipFill";
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag);
			this.map["a:blip"].render(xmlStream, model);
			xmlStream.openNode("a:stretch");
			xmlStream.leafNode("a:fillRect");
			xmlStream.closeNode();
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case this.tag:
					this.reset();
					break;
				default:
					this.parser = this.map[node.name];
					if (this.parser) this.parser.parseOpen(node);
			}
			return true;
		}
		parseText() {}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case this.tag:
					this.model = this.map["a:blip"].model;
					return false;
				default: return true;
			}
		}
	};
	module.exports = BlipFillXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/hlink-click-xform.js
var require_hlink_click_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var HLinkClickXform = class extends BaseXform {
		get tag() {
			return "a:hlinkClick";
		}
		render(xmlStream, model) {
			if (!(model.hyperlinks && model.hyperlinks.rId)) return;
			xmlStream.leafNode(this.tag, {
				"xmlns:r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
				"r:id": model.hyperlinks.rId,
				tooltip: model.hyperlinks.tooltip
			});
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag:
					this.model = { hyperlinks: {
						rId: node.attributes["r:id"],
						tooltip: node.attributes.tooltip
					} };
					return true;
				default: return true;
			}
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = HLinkClickXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/ext-lst-xform.js
var require_ext_lst_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var ExtLstXform = class extends BaseXform {
		get tag() {
			return "a:extLst";
		}
		render(xmlStream) {
			xmlStream.openNode(this.tag);
			xmlStream.openNode("a:ext", { uri: "{FF2B5EF4-FFF2-40B4-BE49-F238E27FC236}" });
			xmlStream.leafNode("a16:creationId", {
				"xmlns:a16": "http://schemas.microsoft.com/office/drawing/2014/main",
				id: "{00000000-0008-0000-0000-000002000000}"
			});
			xmlStream.closeNode();
			xmlStream.closeNode();
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag: return true;
				default: return true;
			}
		}
		parseText() {}
		parseClose(name) {
			switch (name) {
				case this.tag: return false;
				default: return true;
			}
		}
	};
	module.exports = ExtLstXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/c-nv-pr-xform.js
var require_c_nv_pr_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var HlickClickXform = require_hlink_click_xform();
	var ExtLstXform = require_ext_lst_xform();
	var CNvPrXform = class extends BaseXform {
		constructor() {
			super();
			this.map = {
				"a:hlinkClick": new HlickClickXform(),
				"a:extLst": new ExtLstXform()
			};
		}
		get tag() {
			return "xdr:cNvPr";
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag, {
				id: model.index,
				name: `Picture ${model.index}`
			});
			this.map["a:hlinkClick"].render(xmlStream, model);
			this.map["a:extLst"].render(xmlStream, model);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case this.tag:
					this.reset();
					break;
				default:
					this.parser = this.map[node.name];
					if (this.parser) this.parser.parseOpen(node);
			}
			return true;
		}
		parseText() {}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case this.tag:
					this.model = this.map["a:hlinkClick"].model;
					return false;
				default: return true;
			}
		}
	};
	module.exports = CNvPrXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/c-nv-pic-pr-xform.js
var require_c_nv_pic_pr_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var CNvPicPrXform = class extends BaseXform {
		get tag() {
			return "xdr:cNvPicPr";
		}
		render(xmlStream) {
			xmlStream.openNode(this.tag);
			xmlStream.leafNode("a:picLocks", { noChangeAspect: "1" });
			xmlStream.closeNode();
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag: return true;
				default: return true;
			}
		}
		parseText() {}
		parseClose(name) {
			switch (name) {
				case this.tag: return false;
				default: return true;
			}
		}
	};
	module.exports = CNvPicPrXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/nv-pic-pr-xform.js
var require_nv_pic_pr_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var CNvPrXform = require_c_nv_pr_xform();
	var CNvPicPrXform = require_c_nv_pic_pr_xform();
	var NvPicPrXform = class extends BaseXform {
		constructor() {
			super();
			this.map = {
				"xdr:cNvPr": new CNvPrXform(),
				"xdr:cNvPicPr": new CNvPicPrXform()
			};
		}
		get tag() {
			return "xdr:nvPicPr";
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag);
			this.map["xdr:cNvPr"].render(xmlStream, model);
			this.map["xdr:cNvPicPr"].render(xmlStream, model);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case this.tag:
					this.reset();
					break;
				default:
					this.parser = this.map[node.name];
					if (this.parser) this.parser.parseOpen(node);
			}
			return true;
		}
		parseText() {}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case this.tag:
					this.model = this.map["xdr:cNvPr"].model;
					return false;
				default: return true;
			}
		}
	};
	module.exports = NvPicPrXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/sp-pr.js
var require_sp_pr = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		tag: "xdr:spPr",
		c: [{
			tag: "a:xfrm",
			c: [{
				tag: "a:off",
				$: {
					x: "0",
					y: "0"
				}
			}, {
				tag: "a:ext",
				$: {
					cx: "0",
					cy: "0"
				}
			}]
		}, {
			tag: "a:prstGeom",
			$: { prst: "rect" },
			c: [{ tag: "a:avLst" }]
		}]
	};
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/pic-xform.js
var require_pic_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var StaticXform = require_static_xform();
	var BlipFillXform = require_blip_fill_xform();
	var NvPicPrXform = require_nv_pic_pr_xform();
	var spPrJSON = require_sp_pr();
	var PicXform = class extends BaseXform {
		constructor() {
			super();
			this.map = {
				"xdr:nvPicPr": new NvPicPrXform(),
				"xdr:blipFill": new BlipFillXform(),
				"xdr:spPr": new StaticXform(spPrJSON)
			};
		}
		get tag() {
			return "xdr:pic";
		}
		prepare(model, options) {
			model.index = options.index + 1;
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag);
			this.map["xdr:nvPicPr"].render(xmlStream, model);
			this.map["xdr:blipFill"].render(xmlStream, model);
			this.map["xdr:spPr"].render(xmlStream, model);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case this.tag:
					this.reset();
					break;
				default:
					this.parser = this.map[node.name];
					if (this.parser) this.parser.parseOpen(node);
			}
			return true;
		}
		parseText() {}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					this.mergeModel(this.parser.model);
					this.parser = void 0;
				}
				return true;
			}
			switch (name) {
				case this.tag: return false;
				default: return true;
			}
		}
	};
	module.exports = PicXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/two-cell-anchor-xform.js
var require_two_cell_anchor_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseCellAnchorXform = require_base_cell_anchor_xform();
	var StaticXform = require_static_xform();
	var CellPositionXform = require_cell_position_xform();
	var PicXform = require_pic_xform();
	var TwoCellAnchorXform = class extends BaseCellAnchorXform {
		constructor() {
			super();
			this.map = {
				"xdr:from": new CellPositionXform({ tag: "xdr:from" }),
				"xdr:to": new CellPositionXform({ tag: "xdr:to" }),
				"xdr:pic": new PicXform(),
				"xdr:clientData": new StaticXform({ tag: "xdr:clientData" })
			};
		}
		get tag() {
			return "xdr:twoCellAnchor";
		}
		prepare(model, options) {
			this.map["xdr:pic"].prepare(model.picture, options);
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag, { editAs: model.range.editAs || "oneCell" });
			this.map["xdr:from"].render(xmlStream, model.range.tl);
			this.map["xdr:to"].render(xmlStream, model.range.br);
			this.map["xdr:pic"].render(xmlStream, model.picture);
			this.map["xdr:clientData"].render(xmlStream, {});
			xmlStream.closeNode();
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case this.tag:
					this.model.range.tl = this.map["xdr:from"].model;
					this.model.range.br = this.map["xdr:to"].model;
					this.model.picture = this.map["xdr:pic"].model;
					return false;
				default: return true;
			}
		}
		reconcile(model, options) {
			model.medium = this.reconcilePicture(model.picture, options);
		}
	};
	module.exports = TwoCellAnchorXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/ext-xform.js
var require_ext_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	/** https://en.wikipedia.org/wiki/Office_Open_XML_file_formats#DrawingML */
	var EMU_PER_PIXEL_AT_96_DPI = 9525;
	var ExtXform = class extends BaseXform {
		constructor(options) {
			super();
			this.tag = options.tag;
			this.map = {};
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag);
			const width = Math.floor(model.width * EMU_PER_PIXEL_AT_96_DPI);
			const height = Math.floor(model.height * EMU_PER_PIXEL_AT_96_DPI);
			xmlStream.addAttribute("cx", width);
			xmlStream.addAttribute("cy", height);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (node.name === this.tag) {
				this.model = {
					width: parseInt(node.attributes.cx || "0", 10) / EMU_PER_PIXEL_AT_96_DPI,
					height: parseInt(node.attributes.cy || "0", 10) / EMU_PER_PIXEL_AT_96_DPI
				};
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = ExtXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/one-cell-anchor-xform.js
var require_one_cell_anchor_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseCellAnchorXform = require_base_cell_anchor_xform();
	var StaticXform = require_static_xform();
	var CellPositionXform = require_cell_position_xform();
	var ExtXform = require_ext_xform();
	var PicXform = require_pic_xform();
	var OneCellAnchorXform = class extends BaseCellAnchorXform {
		constructor() {
			super();
			this.map = {
				"xdr:from": new CellPositionXform({ tag: "xdr:from" }),
				"xdr:ext": new ExtXform({ tag: "xdr:ext" }),
				"xdr:pic": new PicXform(),
				"xdr:clientData": new StaticXform({ tag: "xdr:clientData" })
			};
		}
		get tag() {
			return "xdr:oneCellAnchor";
		}
		prepare(model, options) {
			this.map["xdr:pic"].prepare(model.picture, options);
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag, { editAs: model.range.editAs || "oneCell" });
			this.map["xdr:from"].render(xmlStream, model.range.tl);
			this.map["xdr:ext"].render(xmlStream, model.range.ext);
			this.map["xdr:pic"].render(xmlStream, model.picture);
			this.map["xdr:clientData"].render(xmlStream, {});
			xmlStream.closeNode();
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case this.tag:
					this.model.range.tl = this.map["xdr:from"].model;
					this.model.range.ext = this.map["xdr:ext"].model;
					this.model.picture = this.map["xdr:pic"].model;
					return false;
				default: return true;
			}
		}
		reconcile(model, options) {
			model.medium = this.reconcilePicture(model.picture, options);
		}
	};
	module.exports = OneCellAnchorXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/drawing/drawing-xform.js
var require_drawing_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var colCache = require_col_cache();
	var XmlStream = require_xml_stream();
	var BaseXform = require_base_xform();
	var TwoCellAnchorXform = require_two_cell_anchor_xform();
	var OneCellAnchorXform = require_one_cell_anchor_xform();
	function getAnchorType(model) {
		return (typeof model.range === "string" ? colCache.decode(model.range) : model.range).br ? "xdr:twoCellAnchor" : "xdr:oneCellAnchor";
	}
	var DrawingXform = class DrawingXform extends BaseXform {
		constructor() {
			super();
			this.map = {
				"xdr:twoCellAnchor": new TwoCellAnchorXform(),
				"xdr:oneCellAnchor": new OneCellAnchorXform()
			};
		}
		prepare(model) {
			model.anchors.forEach((item, index) => {
				item.anchorType = getAnchorType(item);
				this.map[item.anchorType].prepare(item, { index });
			});
		}
		get tag() {
			return "xdr:wsDr";
		}
		render(xmlStream, model) {
			xmlStream.openXml(XmlStream.StdDocAttributes);
			xmlStream.openNode(this.tag, DrawingXform.DRAWING_ATTRIBUTES);
			model.anchors.forEach((item) => {
				this.map[item.anchorType].render(xmlStream, item);
			});
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case this.tag:
					this.reset();
					this.model = { anchors: [] };
					break;
				default:
					this.parser = this.map[node.name];
					if (this.parser) this.parser.parseOpen(node);
			}
			return true;
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					this.model.anchors.push(this.parser.model);
					this.parser = void 0;
				}
				return true;
			}
			switch (name) {
				case this.tag: return false;
				default: return true;
			}
		}
		reconcile(model, options) {
			model.anchors.forEach((anchor) => {
				if (anchor.br) this.map["xdr:twoCellAnchor"].reconcile(anchor, options);
				else this.map["xdr:oneCellAnchor"].reconcile(anchor, options);
			});
		}
	};
	DrawingXform.DRAWING_ATTRIBUTES = {
		"xmlns:xdr": "http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing",
		"xmlns:a": "http://schemas.openxmlformats.org/drawingml/2006/main"
	};
	module.exports = DrawingXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/table/custom-filter-xform.js
var require_custom_filter_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var CustomFilterXform = class extends BaseXform {
		get tag() {
			return "customFilter";
		}
		render(xmlStream, model) {
			xmlStream.leafNode(this.tag, {
				val: model.val,
				operator: model.operator
			});
		}
		parseOpen(node) {
			if (node.name === this.tag) {
				this.model = {
					val: node.attributes.val,
					operator: node.attributes.operator
				};
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = CustomFilterXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/table/filter-xform.js
var require_filter_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var FilterXform = class extends BaseXform {
		get tag() {
			return "filter";
		}
		render(xmlStream, model) {
			xmlStream.leafNode(this.tag, { val: model.val });
		}
		parseOpen(node) {
			if (node.name === this.tag) {
				this.model = { val: node.attributes.val };
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = FilterXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/table/filter-column-xform.js
var require_filter_column_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var ListXform = require_list_xform();
	var CustomFilterXform = require_custom_filter_xform();
	var FilterXform = require_filter_xform();
	var FilterColumnXform = class extends BaseXform {
		constructor() {
			super();
			this.map = {
				customFilters: new ListXform({
					tag: "customFilters",
					count: false,
					empty: true,
					childXform: new CustomFilterXform()
				}),
				filters: new ListXform({
					tag: "filters",
					count: false,
					empty: true,
					childXform: new FilterXform()
				})
			};
		}
		get tag() {
			return "filterColumn";
		}
		prepare(model, options) {
			model.colId = options.index.toString();
		}
		render(xmlStream, model) {
			if (model.customFilters) {
				xmlStream.openNode(this.tag, {
					colId: model.colId,
					hiddenButton: model.filterButton ? "0" : "1"
				});
				this.map.customFilters.render(xmlStream, model.customFilters);
				xmlStream.closeNode();
				return true;
			}
			xmlStream.leafNode(this.tag, {
				colId: model.colId,
				hiddenButton: model.filterButton ? "0" : "1"
			});
			return true;
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			const { attributes } = node;
			switch (node.name) {
				case this.tag:
					this.model = { filterButton: attributes.hiddenButton === "0" };
					return true;
				default:
					this.parser = this.map[node.name];
					if (this.parser) {
						this.parseOpen(node);
						return true;
					}
					throw new Error(`Unexpected xml node in parseOpen: ${JSON.stringify(node)}`);
			}
		}
		parseText() {}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case this.tag:
					this.model.customFilters = this.map.customFilters.model;
					return false;
				default: return true;
			}
		}
	};
	module.exports = FilterColumnXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/table/auto-filter-xform.js
var require_auto_filter_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var FilterColumnXform = require_filter_column_xform();
	var AutoFilterXform = class extends BaseXform {
		constructor() {
			super();
			this.map = { filterColumn: new FilterColumnXform() };
		}
		get tag() {
			return "autoFilter";
		}
		prepare(model) {
			model.columns.forEach((column, index) => {
				this.map.filterColumn.prepare(column, { index });
			});
		}
		render(xmlStream, model) {
			xmlStream.openNode(this.tag, { ref: model.autoFilterRef });
			model.columns.forEach((column) => {
				this.map.filterColumn.render(xmlStream, column);
			});
			xmlStream.closeNode();
			return true;
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case this.tag:
					this.model = {
						autoFilterRef: node.attributes.ref,
						columns: []
					};
					return true;
				default:
					this.parser = this.map[node.name];
					if (this.parser) {
						this.parseOpen(node);
						return true;
					}
					throw new Error(`Unexpected xml node in parseOpen: ${JSON.stringify(node)}`);
			}
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					this.model.columns.push(this.parser.model);
					this.parser = void 0;
				}
				return true;
			}
			switch (name) {
				case this.tag: return false;
				default: throw new Error(`Unexpected xml node in parseClose: ${name}`);
			}
		}
	};
	module.exports = AutoFilterXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/table/table-column-xform.js
var require_table_column_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var TableColumnXform = class extends BaseXform {
		get tag() {
			return "tableColumn";
		}
		prepare(model, options) {
			model.id = options.index + 1;
		}
		render(xmlStream, model) {
			xmlStream.leafNode(this.tag, {
				id: model.id.toString(),
				name: model.name,
				totalsRowLabel: model.totalsRowLabel,
				totalsRowFunction: model.totalsRowFunction,
				dxfId: model.dxfId
			});
			return true;
		}
		parseOpen(node) {
			if (node.name === this.tag) {
				const { attributes } = node;
				this.model = {
					name: attributes.name,
					totalsRowLabel: attributes.totalsRowLabel,
					totalsRowFunction: attributes.totalsRowFunction,
					dxfId: attributes.dxfId
				};
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = TableColumnXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/table/table-style-info-xform.js
var require_table_style_info_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var TableStyleInfoXform = class extends BaseXform {
		get tag() {
			return "tableStyleInfo";
		}
		render(xmlStream, model) {
			xmlStream.leafNode(this.tag, {
				name: model.theme ? model.theme : void 0,
				showFirstColumn: model.showFirstColumn ? "1" : "0",
				showLastColumn: model.showLastColumn ? "1" : "0",
				showRowStripes: model.showRowStripes ? "1" : "0",
				showColumnStripes: model.showColumnStripes ? "1" : "0"
			});
			return true;
		}
		parseOpen(node) {
			if (node.name === this.tag) {
				const { attributes } = node;
				this.model = {
					theme: attributes.name ? attributes.name : null,
					showFirstColumn: attributes.showFirstColumn === "1",
					showLastColumn: attributes.showLastColumn === "1",
					showRowStripes: attributes.showRowStripes === "1",
					showColumnStripes: attributes.showColumnStripes === "1"
				};
				return true;
			}
			return false;
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = TableStyleInfoXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/table/table-xform.js
var require_table_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var XmlStream = require_xml_stream();
	var BaseXform = require_base_xform();
	var ListXform = require_list_xform();
	var AutoFilterXform = require_auto_filter_xform();
	var TableColumnXform = require_table_column_xform();
	var TableStyleInfoXform = require_table_style_info_xform();
	var TableXform = class TableXform extends BaseXform {
		constructor() {
			super();
			this.map = {
				autoFilter: new AutoFilterXform(),
				tableColumns: new ListXform({
					tag: "tableColumns",
					count: true,
					empty: true,
					childXform: new TableColumnXform()
				}),
				tableStyleInfo: new TableStyleInfoXform()
			};
		}
		prepare(model, options) {
			this.map.autoFilter.prepare(model);
			this.map.tableColumns.prepare(model.columns, options);
		}
		get tag() {
			return "table";
		}
		render(xmlStream, model) {
			xmlStream.openXml(XmlStream.StdDocAttributes);
			xmlStream.openNode(this.tag, {
				...TableXform.TABLE_ATTRIBUTES,
				id: model.id,
				name: model.name,
				displayName: model.displayName || model.name,
				ref: model.tableRef,
				totalsRowCount: model.totalsRow ? "1" : void 0,
				totalsRowShown: model.totalsRow ? void 0 : "1",
				headerRowCount: model.headerRow ? "1" : "0"
			});
			this.map.autoFilter.render(xmlStream, model);
			this.map.tableColumns.render(xmlStream, model.columns);
			this.map.tableStyleInfo.render(xmlStream, model.style);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			const { name, attributes } = node;
			switch (name) {
				case this.tag:
					this.reset();
					this.model = {
						name: attributes.name,
						displayName: attributes.displayName || attributes.name,
						tableRef: attributes.ref,
						totalsRow: attributes.totalsRowCount === "1",
						headerRow: attributes.headerRowCount === "1"
					};
					break;
				default:
					this.parser = this.map[node.name];
					if (this.parser) this.parser.parseOpen(node);
			}
			return true;
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case this.tag:
					this.model.columns = this.map.tableColumns.model;
					if (this.map.autoFilter.model) {
						this.model.autoFilterRef = this.map.autoFilter.model.autoFilterRef;
						this.map.autoFilter.model.columns.forEach((column, index) => {
							this.model.columns[index].filterButton = column.filterButton;
						});
					}
					this.model.style = this.map.tableStyleInfo.model;
					return false;
				default: return true;
			}
		}
		reconcile(model, options) {
			model.columns.forEach((column) => {
				if (column.dxfId !== void 0) column.style = options.styles.getDxfStyle(column.dxfId);
			});
		}
	};
	TableXform.TABLE_ATTRIBUTES = {
		xmlns: "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
		"xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
		"mc:Ignorable": "xr xr3",
		"xmlns:xr": "http://schemas.microsoft.com/office/spreadsheetml/2014/revision",
		"xmlns:xr3": "http://schemas.microsoft.com/office/spreadsheetml/2016/revision3"
	};
	module.exports = TableXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/comment/comment-xform.js
var require_comment_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var RichTextXform = require_rich_text_xform();
	var utils = require_utils$2();
	var BaseXform = require_base_xform();
	/**
	<comment ref="B1" authorId="0">
	<text>
	<r>
	<rPr>
	<b/>
	<sz val="9"/>
	<rFont val="宋体"/>
	<charset val="134"/>
	</rPr>
	<t>51422:</t>
	</r>
	<r>
	<rPr>
	<sz val="9"/>
	<rFont val="宋体"/>
	<charset val="134"/>
	</rPr>
	<t xml:space="preserve">&#10;test</t>
	</r>
	</text>
	</comment>
	*/
	var CommentXform = module.exports = function(model) {
		this.model = model;
	};
	utils.inherits(CommentXform, BaseXform, {
		get tag() {
			return "r";
		},
		get richTextXform() {
			if (!this._richTextXform) this._richTextXform = new RichTextXform();
			return this._richTextXform;
		},
		render(xmlStream, model) {
			model = model || this.model;
			xmlStream.openNode("comment", {
				ref: model.ref,
				authorId: 0
			});
			xmlStream.openNode("text");
			if (model && model.note && model.note.texts) model.note.texts.forEach((text) => {
				this.richTextXform.render(xmlStream, text);
			});
			xmlStream.closeNode();
			xmlStream.closeNode();
		},
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "comment":
					this.model = {
						type: "note",
						note: { texts: [] },
						...node.attributes
					};
					return true;
				case "r":
					this.parser = this.richTextXform;
					this.parser.parseOpen(node);
					return true;
				default: return false;
			}
		},
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		},
		parseClose(name) {
			switch (name) {
				case "comment": return false;
				case "r":
					this.model.note.texts.push(this.parser.model);
					this.parser = void 0;
					return true;
				default:
					if (this.parser) this.parser.parseClose(name);
					return true;
			}
		}
	});
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/comment/comments-xform.js
var require_comments_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var XmlStream = require_xml_stream();
	var utils = require_utils$2();
	var BaseXform = require_base_xform();
	var CommentXform = require_comment_xform();
	var CommentsXform = module.exports = function() {
		this.map = { comment: new CommentXform() };
	};
	utils.inherits(CommentsXform, BaseXform, { COMMENTS_ATTRIBUTES: { xmlns: "http://schemas.openxmlformats.org/spreadsheetml/2006/main" } }, {
		render(xmlStream, model) {
			model = model || this.model;
			xmlStream.openXml(XmlStream.StdDocAttributes);
			xmlStream.openNode("comments", CommentsXform.COMMENTS_ATTRIBUTES);
			xmlStream.openNode("authors");
			xmlStream.leafNode("author", null, "Author");
			xmlStream.closeNode();
			xmlStream.openNode("commentList");
			model.comments.forEach((comment) => {
				this.map.comment.render(xmlStream, comment);
			});
			xmlStream.closeNode();
			xmlStream.closeNode();
		},
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case "commentList":
					this.model = { comments: [] };
					return true;
				case "comment":
					this.parser = this.map.comment;
					this.parser.parseOpen(node);
					return true;
				default: return false;
			}
		},
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		},
		parseClose(name) {
			switch (name) {
				case "commentList": return false;
				case "comment":
					this.model.comments.push(this.parser.model);
					this.parser = void 0;
					return true;
				default:
					if (this.parser) this.parser.parseClose(name);
					return true;
			}
		}
	});
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/comment/vml-textbox-xform.js
var require_vml_textbox_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var VmlTextboxXform = class extends BaseXform {
		get tag() {
			return "v:textbox";
		}
		conversionUnit(value, multiple, unit) {
			return `${parseFloat(value) * multiple.toFixed(2)}${unit}`;
		}
		reverseConversionUnit(inset) {
			return (inset || "").split(",").map((margin) => {
				return Number(parseFloat(this.conversionUnit(parseFloat(margin), .1, "")).toFixed(2));
			});
		}
		render(xmlStream, model) {
			const attributes = { style: "mso-direction-alt:auto" };
			if (model && model.note) {
				let { inset } = model.note && model.note.margins;
				if (Array.isArray(inset)) inset = inset.map((margin) => {
					return this.conversionUnit(margin, 10, "mm");
				}).join(",");
				if (inset) attributes.inset = inset;
			}
			xmlStream.openNode("v:textbox", attributes);
			xmlStream.leafNode("div", { style: "text-align:left" });
			xmlStream.closeNode();
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag:
					this.model = { inset: this.reverseConversionUnit(node.attributes.inset) };
					return true;
				default: return true;
			}
		}
		parseText() {}
		parseClose(name) {
			switch (name) {
				case this.tag: return false;
				default: return true;
			}
		}
	};
	module.exports = VmlTextboxXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/comment/vml-anchor-xform.js
var require_vml_anchor_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var VmlAnchorXform = class extends BaseXform {
		get tag() {
			return "x:Anchor";
		}
		getAnchorRect(anchor) {
			const l = Math.floor(anchor.left);
			const lf = Math.floor((anchor.left - l) * 68);
			const t = Math.floor(anchor.top);
			const tf = Math.floor((anchor.top - t) * 18);
			const r = Math.floor(anchor.right);
			const rf = Math.floor((anchor.right - r) * 68);
			const b = Math.floor(anchor.bottom);
			return [
				l,
				lf,
				t,
				tf,
				r,
				rf,
				b,
				Math.floor((anchor.bottom - b) * 18)
			];
		}
		getDefaultRect(ref) {
			const l = ref.col;
			const lf = 6;
			const t = Math.max(ref.row - 2, 0);
			return [
				l,
				lf,
				t,
				14,
				l + 2,
				2,
				t + 4,
				16
			];
		}
		render(xmlStream, model) {
			const rect = model.anchor ? this.getAnchorRect(model.anchor) : this.getDefaultRect(model.refAddress);
			xmlStream.leafNode("x:Anchor", null, rect.join(", "));
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag:
					this.text = "";
					return true;
				default: return false;
			}
		}
		parseText(text) {
			this.text = text;
		}
		parseClose() {
			return false;
		}
	};
	module.exports = VmlAnchorXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/comment/style/vml-protection-xform.js
var require_vml_protection_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var VmlProtectionXform = class extends BaseXform {
		constructor(model) {
			super();
			this._model = model;
		}
		get tag() {
			return this._model && this._model.tag;
		}
		render(xmlStream, model) {
			xmlStream.leafNode(this.tag, null, model);
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag:
					this.text = "";
					return true;
				default: return false;
			}
		}
		parseText(text) {
			this.text = text;
		}
		parseClose() {
			return false;
		}
	};
	module.exports = VmlProtectionXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/comment/style/vml-position-xform.js
var require_vml_position_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var VmlPositionXform = class extends BaseXform {
		constructor(model) {
			super();
			this._model = model;
		}
		get tag() {
			return this._model && this._model.tag;
		}
		render(xmlStream, model, type) {
			if (model === type[2]) xmlStream.leafNode(this.tag);
			else if (this.tag === "x:SizeWithCells" && model === type[1]) xmlStream.leafNode(this.tag);
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag:
					this.model = {};
					this.model[this.tag] = true;
					return true;
				default: return false;
			}
		}
		parseText() {}
		parseClose() {
			return false;
		}
	};
	module.exports = VmlPositionXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/comment/vml-client-data-xform.js
var require_vml_client_data_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var VmlAnchorXform = require_vml_anchor_xform();
	var VmlProtectionXform = require_vml_protection_xform();
	var VmlPositionXform = require_vml_position_xform();
	var POSITION_TYPE = [
		"twoCells",
		"oneCells",
		"absolute"
	];
	var VmlClientDataXform = class extends BaseXform {
		constructor() {
			super();
			this.map = {
				"x:Anchor": new VmlAnchorXform(),
				"x:Locked": new VmlProtectionXform({ tag: "x:Locked" }),
				"x:LockText": new VmlProtectionXform({ tag: "x:LockText" }),
				"x:SizeWithCells": new VmlPositionXform({ tag: "x:SizeWithCells" }),
				"x:MoveWithCells": new VmlPositionXform({ tag: "x:MoveWithCells" })
			};
		}
		get tag() {
			return "x:ClientData";
		}
		render(xmlStream, model) {
			const { protection, editAs } = model.note;
			xmlStream.openNode(this.tag, { ObjectType: "Note" });
			this.map["x:MoveWithCells"].render(xmlStream, editAs, POSITION_TYPE);
			this.map["x:SizeWithCells"].render(xmlStream, editAs, POSITION_TYPE);
			this.map["x:Anchor"].render(xmlStream, model);
			this.map["x:Locked"].render(xmlStream, protection.locked);
			xmlStream.leafNode("x:AutoFill", null, "False");
			this.map["x:LockText"].render(xmlStream, protection.lockText);
			xmlStream.leafNode("x:Row", null, model.refAddress.row - 1);
			xmlStream.leafNode("x:Column", null, model.refAddress.col - 1);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			switch (node.name) {
				case this.tag:
					this.reset();
					this.model = {
						anchor: [],
						protection: {},
						editAs: ""
					};
					break;
				default:
					this.parser = this.map[node.name];
					if (this.parser) this.parser.parseOpen(node);
			}
			return true;
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case this.tag:
					this.normalizeModel();
					return false;
				default: return true;
			}
		}
		normalizeModel() {
			const position = Object.assign({}, this.map["x:MoveWithCells"].model, this.map["x:SizeWithCells"].model);
			const len = Object.keys(position).length;
			this.model.editAs = POSITION_TYPE[len];
			this.model.anchor = this.map["x:Anchor"].text;
			this.model.protection.locked = this.map["x:Locked"].text;
			this.model.protection.lockText = this.map["x:LockText"].text;
		}
	};
	module.exports = VmlClientDataXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/comment/vml-shape-xform.js
var require_vml_shape_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BaseXform = require_base_xform();
	var VmlTextboxXform = require_vml_textbox_xform();
	var VmlClientDataXform = require_vml_client_data_xform();
	var VmlShapeXform = class VmlShapeXform extends BaseXform {
		constructor() {
			super();
			this.map = {
				"v:textbox": new VmlTextboxXform(),
				"x:ClientData": new VmlClientDataXform()
			};
		}
		get tag() {
			return "v:shape";
		}
		render(xmlStream, model, index) {
			xmlStream.openNode("v:shape", VmlShapeXform.V_SHAPE_ATTRIBUTES(model, index));
			xmlStream.leafNode("v:fill", { color2: "infoBackground [80]" });
			xmlStream.leafNode("v:shadow", {
				color: "none [81]",
				obscured: "t"
			});
			xmlStream.leafNode("v:path", { "o:connecttype": "none" });
			this.map["v:textbox"].render(xmlStream, model);
			this.map["x:ClientData"].render(xmlStream, model);
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case this.tag:
					this.reset();
					this.model = {
						margins: { insetmode: node.attributes["o:insetmode"] },
						anchor: "",
						editAs: "",
						protection: {}
					};
					break;
				default:
					this.parser = this.map[node.name];
					if (this.parser) this.parser.parseOpen(node);
			}
			return true;
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) this.parser = void 0;
				return true;
			}
			switch (name) {
				case this.tag:
					this.model.margins.inset = this.map["v:textbox"].model && this.map["v:textbox"].model.inset;
					this.model.protection = this.map["x:ClientData"].model && this.map["x:ClientData"].model.protection;
					this.model.anchor = this.map["x:ClientData"].model && this.map["x:ClientData"].model.anchor;
					this.model.editAs = this.map["x:ClientData"].model && this.map["x:ClientData"].model.editAs;
					return false;
				default: return true;
			}
		}
	};
	VmlShapeXform.V_SHAPE_ATTRIBUTES = (model, index) => ({
		id: `_x0000_s${1025 + index}`,
		type: "#_x0000_t202",
		style: "position:absolute; margin-left:105.3pt;margin-top:10.5pt;width:97.8pt;height:59.1pt;z-index:1;visibility:hidden",
		fillcolor: "infoBackground [80]",
		strokecolor: "none [81]",
		"o:insetmode": model.note.margins && model.note.margins.insetmode
	});
	module.exports = VmlShapeXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xform/comment/vml-notes-xform.js
var require_vml_notes_xform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var XmlStream = require_xml_stream();
	var BaseXform = require_base_xform();
	var VmlShapeXform = require_vml_shape_xform();
	var VmlNotesXform = class VmlNotesXform extends BaseXform {
		constructor() {
			super();
			this.map = { "v:shape": new VmlShapeXform() };
		}
		get tag() {
			return "xml";
		}
		render(xmlStream, model) {
			xmlStream.openXml(XmlStream.StdDocAttributes);
			xmlStream.openNode(this.tag, VmlNotesXform.DRAWING_ATTRIBUTES);
			xmlStream.openNode("o:shapelayout", { "v:ext": "edit" });
			xmlStream.leafNode("o:idmap", {
				"v:ext": "edit",
				data: 1
			});
			xmlStream.closeNode();
			xmlStream.openNode("v:shapetype", {
				id: "_x0000_t202",
				coordsize: "21600,21600",
				"o:spt": 202,
				path: "m,l,21600r21600,l21600,xe"
			});
			xmlStream.leafNode("v:stroke", { joinstyle: "miter" });
			xmlStream.leafNode("v:path", {
				gradientshapeok: "t",
				"o:connecttype": "rect"
			});
			xmlStream.closeNode();
			model.comments.forEach((item, index) => {
				this.map["v:shape"].render(xmlStream, item, index);
			});
			xmlStream.closeNode();
		}
		parseOpen(node) {
			if (this.parser) {
				this.parser.parseOpen(node);
				return true;
			}
			switch (node.name) {
				case this.tag:
					this.reset();
					this.model = { comments: [] };
					break;
				default:
					this.parser = this.map[node.name];
					if (this.parser) this.parser.parseOpen(node);
			}
			return true;
		}
		parseText(text) {
			if (this.parser) this.parser.parseText(text);
		}
		parseClose(name) {
			if (this.parser) {
				if (!this.parser.parseClose(name)) {
					this.model.comments.push(this.parser.model);
					this.parser = void 0;
				}
				return true;
			}
			switch (name) {
				case this.tag: return false;
				default: return true;
			}
		}
		reconcile(model, options) {
			model.anchors.forEach((anchor) => {
				if (anchor.br) this.map["xdr:twoCellAnchor"].reconcile(anchor, options);
				else this.map["xdr:oneCellAnchor"].reconcile(anchor, options);
			});
		}
	};
	VmlNotesXform.DRAWING_ATTRIBUTES = {
		"xmlns:v": "urn:schemas-microsoft-com:vml",
		"xmlns:o": "urn:schemas-microsoft-com:office:office",
		"xmlns:x": "urn:schemas-microsoft-com:office:excel"
	};
	module.exports = VmlNotesXform;
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xml/theme1.js
var require_theme1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<a:theme xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" name=\"Office Theme\"> <a:themeElements> <a:clrScheme name=\"Office\"> <a:dk1> <a:sysClr val=\"windowText\" lastClr=\"000000\"/> </a:dk1> <a:lt1> <a:sysClr val=\"window\" lastClr=\"FFFFFF\"/> </a:lt1> <a:dk2> <a:srgbClr val=\"1F497D\"/> </a:dk2> <a:lt2> <a:srgbClr val=\"EEECE1\"/> </a:lt2> <a:accent1> <a:srgbClr val=\"4F81BD\"/> </a:accent1> <a:accent2> <a:srgbClr val=\"C0504D\"/> </a:accent2> <a:accent3> <a:srgbClr val=\"9BBB59\"/> </a:accent3> <a:accent4> <a:srgbClr val=\"8064A2\"/> </a:accent4> <a:accent5> <a:srgbClr val=\"4BACC6\"/> </a:accent5> <a:accent6> <a:srgbClr val=\"F79646\"/> </a:accent6> <a:hlink> <a:srgbClr val=\"0000FF\"/> </a:hlink> <a:folHlink> <a:srgbClr val=\"800080\"/> </a:folHlink> </a:clrScheme> <a:fontScheme name=\"Office\"> <a:majorFont> <a:latin typeface=\"Cambria\"/> <a:ea typeface=\"\"/> <a:cs typeface=\"\"/> <a:font script=\"Jpan\" typeface=\"ＭＳ Ｐゴシック\"/> <a:font script=\"Hang\" typeface=\"맑은 고딕\"/> <a:font script=\"Hans\" typeface=\"宋体\"/> <a:font script=\"Hant\" typeface=\"新細明體\"/> <a:font script=\"Arab\" typeface=\"Times New Roman\"/> <a:font script=\"Hebr\" typeface=\"Times New Roman\"/> <a:font script=\"Thai\" typeface=\"Tahoma\"/> <a:font script=\"Ethi\" typeface=\"Nyala\"/> <a:font script=\"Beng\" typeface=\"Vrinda\"/> <a:font script=\"Gujr\" typeface=\"Shruti\"/> <a:font script=\"Khmr\" typeface=\"MoolBoran\"/> <a:font script=\"Knda\" typeface=\"Tunga\"/> <a:font script=\"Guru\" typeface=\"Raavi\"/> <a:font script=\"Cans\" typeface=\"Euphemia\"/> <a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/> <a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/> <a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/> <a:font script=\"Thaa\" typeface=\"MV Boli\"/> <a:font script=\"Deva\" typeface=\"Mangal\"/> <a:font script=\"Telu\" typeface=\"Gautami\"/> <a:font script=\"Taml\" typeface=\"Latha\"/> <a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/> <a:font script=\"Orya\" typeface=\"Kalinga\"/> <a:font script=\"Mlym\" typeface=\"Kartika\"/> <a:font script=\"Laoo\" typeface=\"DokChampa\"/> <a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/> <a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/> <a:font script=\"Viet\" typeface=\"Times New Roman\"/> <a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/> <a:font script=\"Geor\" typeface=\"Sylfaen\"/> </a:majorFont> <a:minorFont> <a:latin typeface=\"Calibri\"/> <a:ea typeface=\"\"/> <a:cs typeface=\"\"/> <a:font script=\"Jpan\" typeface=\"ＭＳ Ｐゴシック\"/> <a:font script=\"Hang\" typeface=\"맑은 고딕\"/> <a:font script=\"Hans\" typeface=\"宋体\"/> <a:font script=\"Hant\" typeface=\"新細明體\"/> <a:font script=\"Arab\" typeface=\"Arial\"/> <a:font script=\"Hebr\" typeface=\"Arial\"/> <a:font script=\"Thai\" typeface=\"Tahoma\"/> <a:font script=\"Ethi\" typeface=\"Nyala\"/> <a:font script=\"Beng\" typeface=\"Vrinda\"/> <a:font script=\"Gujr\" typeface=\"Shruti\"/> <a:font script=\"Khmr\" typeface=\"DaunPenh\"/> <a:font script=\"Knda\" typeface=\"Tunga\"/> <a:font script=\"Guru\" typeface=\"Raavi\"/> <a:font script=\"Cans\" typeface=\"Euphemia\"/> <a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/> <a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/> <a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/> <a:font script=\"Thaa\" typeface=\"MV Boli\"/> <a:font script=\"Deva\" typeface=\"Mangal\"/> <a:font script=\"Telu\" typeface=\"Gautami\"/> <a:font script=\"Taml\" typeface=\"Latha\"/> <a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/> <a:font script=\"Orya\" typeface=\"Kalinga\"/> <a:font script=\"Mlym\" typeface=\"Kartika\"/> <a:font script=\"Laoo\" typeface=\"DokChampa\"/> <a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/> <a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/> <a:font script=\"Viet\" typeface=\"Arial\"/> <a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/> <a:font script=\"Geor\" typeface=\"Sylfaen\"/> </a:minorFont> </a:fontScheme> <a:fmtScheme name=\"Office\"> <a:fillStyleLst> <a:solidFill> <a:schemeClr val=\"phClr\"/> </a:solidFill> <a:gradFill rotWithShape=\"1\"> <a:gsLst> <a:gs pos=\"0\"> <a:schemeClr val=\"phClr\"> <a:tint val=\"50000\"/> <a:satMod val=\"300000\"/> </a:schemeClr> </a:gs> <a:gs pos=\"35000\"> <a:schemeClr val=\"phClr\"> <a:tint val=\"37000\"/> <a:satMod val=\"300000\"/> </a:schemeClr> </a:gs> <a:gs pos=\"100000\"> <a:schemeClr val=\"phClr\"> <a:tint val=\"15000\"/> <a:satMod val=\"350000\"/> </a:schemeClr> </a:gs> </a:gsLst> <a:lin ang=\"16200000\" scaled=\"1\"/> </a:gradFill> <a:gradFill rotWithShape=\"1\"> <a:gsLst> <a:gs pos=\"0\"> <a:schemeClr val=\"phClr\"> <a:tint val=\"100000\"/> <a:shade val=\"100000\"/> <a:satMod val=\"130000\"/> </a:schemeClr> </a:gs> <a:gs pos=\"100000\"> <a:schemeClr val=\"phClr\"> <a:tint val=\"50000\"/> <a:shade val=\"100000\"/> <a:satMod val=\"350000\"/> </a:schemeClr> </a:gs> </a:gsLst> <a:lin ang=\"16200000\" scaled=\"0\"/> </a:gradFill> </a:fillStyleLst> <a:lnStyleLst> <a:ln w=\"9525\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"> <a:solidFill> <a:schemeClr val=\"phClr\"> <a:shade val=\"95000\"/> <a:satMod val=\"105000\"/> </a:schemeClr> </a:solidFill> <a:prstDash val=\"solid\"/> </a:ln> <a:ln w=\"25400\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"> <a:solidFill> <a:schemeClr val=\"phClr\"/> </a:solidFill> <a:prstDash val=\"solid\"/> </a:ln> <a:ln w=\"38100\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"> <a:solidFill> <a:schemeClr val=\"phClr\"/> </a:solidFill> <a:prstDash val=\"solid\"/> </a:ln> </a:lnStyleLst> <a:effectStyleLst> <a:effectStyle> <a:effectLst> <a:outerShdw blurRad=\"40000\" dist=\"20000\" dir=\"5400000\" rotWithShape=\"0\"> <a:srgbClr val=\"000000\"> <a:alpha val=\"38000\"/> </a:srgbClr> </a:outerShdw> </a:effectLst> </a:effectStyle> <a:effectStyle> <a:effectLst> <a:outerShdw blurRad=\"40000\" dist=\"23000\" dir=\"5400000\" rotWithShape=\"0\"> <a:srgbClr val=\"000000\"> <a:alpha val=\"35000\"/> </a:srgbClr> </a:outerShdw> </a:effectLst> </a:effectStyle> <a:effectStyle> <a:effectLst> <a:outerShdw blurRad=\"40000\" dist=\"23000\" dir=\"5400000\" rotWithShape=\"0\"> <a:srgbClr val=\"000000\"> <a:alpha val=\"35000\"/> </a:srgbClr> </a:outerShdw> </a:effectLst> <a:scene3d> <a:camera prst=\"orthographicFront\"> <a:rot lat=\"0\" lon=\"0\" rev=\"0\"/> </a:camera> <a:lightRig rig=\"threePt\" dir=\"t\"> <a:rot lat=\"0\" lon=\"0\" rev=\"1200000\"/> </a:lightRig> </a:scene3d> <a:sp3d> <a:bevelT w=\"63500\" h=\"25400\"/> </a:sp3d> </a:effectStyle> </a:effectStyleLst> <a:bgFillStyleLst> <a:solidFill> <a:schemeClr val=\"phClr\"/> </a:solidFill> <a:gradFill rotWithShape=\"1\"> <a:gsLst> <a:gs pos=\"0\"> <a:schemeClr val=\"phClr\"> <a:tint val=\"40000\"/> <a:satMod val=\"350000\"/> </a:schemeClr> </a:gs> <a:gs pos=\"40000\"> <a:schemeClr val=\"phClr\"> <a:tint val=\"45000\"/> <a:shade val=\"99000\"/> <a:satMod val=\"350000\"/> </a:schemeClr> </a:gs> <a:gs pos=\"100000\"> <a:schemeClr val=\"phClr\"> <a:shade val=\"20000\"/> <a:satMod val=\"255000\"/> </a:schemeClr> </a:gs> </a:gsLst> <a:path path=\"circle\"> <a:fillToRect l=\"50000\" t=\"-80000\" r=\"50000\" b=\"180000\"/> </a:path> </a:gradFill> <a:gradFill rotWithShape=\"1\"> <a:gsLst> <a:gs pos=\"0\"> <a:schemeClr val=\"phClr\"> <a:tint val=\"80000\"/> <a:satMod val=\"300000\"/> </a:schemeClr> </a:gs> <a:gs pos=\"100000\"> <a:schemeClr val=\"phClr\"> <a:shade val=\"30000\"/> <a:satMod val=\"200000\"/> </a:schemeClr> </a:gs> </a:gsLst> <a:path path=\"circle\"> <a:fillToRect l=\"50000\" t=\"50000\" r=\"50000\" b=\"50000\"/> </a:path> </a:gradFill> </a:bgFillStyleLst> </a:fmtScheme> </a:themeElements> <a:objectDefaults> <a:spDef> <a:spPr/> <a:bodyPr/> <a:lstStyle/> <a:style> <a:lnRef idx=\"1\"> <a:schemeClr val=\"accent1\"/> </a:lnRef> <a:fillRef idx=\"3\"> <a:schemeClr val=\"accent1\"/> </a:fillRef> <a:effectRef idx=\"2\"> <a:schemeClr val=\"accent1\"/> </a:effectRef> <a:fontRef idx=\"minor\"> <a:schemeClr val=\"lt1\"/> </a:fontRef> </a:style> </a:spDef> <a:lnDef> <a:spPr/> <a:bodyPr/> <a:lstStyle/> <a:style> <a:lnRef idx=\"2\"> <a:schemeClr val=\"accent1\"/> </a:lnRef> <a:fillRef idx=\"0\"> <a:schemeClr val=\"accent1\"/> </a:fillRef> <a:effectRef idx=\"1\"> <a:schemeClr val=\"accent1\"/> </a:effectRef> <a:fontRef idx=\"minor\"> <a:schemeClr val=\"tx1\"/> </a:fontRef> </a:style> </a:lnDef> </a:objectDefaults> <a:extraClrSchemeLst/> </a:theme>";
}));
//#endregion
//#region node_modules/exceljs/lib/xlsx/xlsx.js
var require_xlsx = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fs$4 = __require("node:fs");
	var JSZip = require_lib$1();
	var { PassThrough } = require_readable();
	var ZipStream = require_zip_stream();
	var StreamBuf = require_stream_buf();
	var utils = require_utils$2();
	var XmlStream = require_xml_stream();
	var { bufferToString } = require_browser_buffer_decode();
	var StylesXform = require_styles_xform();
	var CoreXform = require_core_xform();
	var SharedStringsXform = require_shared_strings_xform();
	var RelationshipsXform = require_relationships_xform();
	var ContentTypesXform = require_content_types_xform();
	var AppXform = require_app_xform();
	var WorkbookXform = require_workbook_xform();
	var WorksheetXform = require_worksheet_xform();
	var DrawingXform = require_drawing_xform();
	var TableXform = require_table_xform();
	var CommentsXform = require_comments_xform();
	var VmlNotesXform = require_vml_notes_xform();
	var theme1Xml = require_theme1();
	function fsReadFileAsync(filename, options) {
		return new Promise((resolve, reject) => {
			fs$4.readFile(filename, options, (error, data) => {
				if (error) reject(error);
				else resolve(data);
			});
		});
	}
	var XLSX = class XLSX {
		constructor(workbook) {
			this.workbook = workbook;
		}
		async readFile(filename, options) {
			if (!await utils.fs.exists(filename)) throw new Error(`File not found: ${filename}`);
			const stream = fs$4.createReadStream(filename);
			try {
				const workbook = await this.read(stream, options);
				stream.close();
				return workbook;
			} catch (error) {
				stream.close();
				throw error;
			}
		}
		parseRels(stream) {
			return new RelationshipsXform().parseStream(stream);
		}
		parseWorkbook(stream) {
			return new WorkbookXform().parseStream(stream);
		}
		parseSharedStrings(stream) {
			return new SharedStringsXform().parseStream(stream);
		}
		reconcile(model, options) {
			const workbookXform = new WorkbookXform();
			const worksheetXform = new WorksheetXform(options);
			const drawingXform = new DrawingXform();
			const tableXform = new TableXform();
			workbookXform.reconcile(model);
			const drawingOptions = {
				media: model.media,
				mediaIndex: model.mediaIndex
			};
			Object.keys(model.drawings).forEach((name) => {
				const drawing = model.drawings[name];
				const drawingRel = model.drawingRels[name];
				if (drawingRel) {
					drawingOptions.rels = drawingRel.reduce((o, rel) => {
						o[rel.Id] = rel;
						return o;
					}, {});
					(drawing.anchors || []).forEach((anchor) => {
						const hyperlinks = anchor.picture && anchor.picture.hyperlinks;
						if (hyperlinks && drawingOptions.rels[hyperlinks.rId]) {
							hyperlinks.hyperlink = drawingOptions.rels[hyperlinks.rId].Target;
							delete hyperlinks.rId;
						}
					});
					drawingXform.reconcile(drawing, drawingOptions);
				}
			});
			const tableOptions = { styles: model.styles };
			Object.values(model.tables).forEach((table) => {
				tableXform.reconcile(table, tableOptions);
			});
			const sheetOptions = {
				styles: model.styles,
				sharedStrings: model.sharedStrings,
				media: model.media,
				mediaIndex: model.mediaIndex,
				date1904: model.properties && model.properties.date1904,
				drawings: model.drawings,
				comments: model.comments,
				tables: model.tables,
				vmlDrawings: model.vmlDrawings
			};
			model.worksheets.forEach((worksheet) => {
				worksheet.relationships = model.worksheetRels[worksheet.sheetNo];
				worksheetXform.reconcile(worksheet, sheetOptions);
			});
			delete model.worksheetHash;
			delete model.worksheetRels;
			delete model.globalRels;
			delete model.sharedStrings;
			delete model.workbookRels;
			delete model.sheetDefs;
			delete model.styles;
			delete model.mediaIndex;
			delete model.drawings;
			delete model.drawingRels;
			delete model.vmlDrawings;
		}
		async _processWorksheetEntry(stream, model, sheetNo, options, path) {
			const worksheet = await new WorksheetXform(options).parseStream(stream);
			worksheet.sheetNo = sheetNo;
			model.worksheetHash[path] = worksheet;
			model.worksheets.push(worksheet);
		}
		async _processCommentEntry(stream, model, name) {
			const comments = await new CommentsXform().parseStream(stream);
			model.comments[`../${name}.xml`] = comments;
		}
		async _processTableEntry(stream, model, name) {
			const table = await new TableXform().parseStream(stream);
			model.tables[`../tables/${name}.xml`] = table;
		}
		async _processWorksheetRelsEntry(stream, model, sheetNo) {
			const relationships = await new RelationshipsXform().parseStream(stream);
			model.worksheetRels[sheetNo] = relationships;
		}
		async _processMediaEntry(entry, model, filename) {
			const lastDot = filename.lastIndexOf(".");
			if (lastDot >= 1) {
				const extension = filename.substr(lastDot + 1);
				const name = filename.substr(0, lastDot);
				await new Promise((resolve, reject) => {
					const streamBuf = new StreamBuf();
					streamBuf.on("finish", () => {
						model.mediaIndex[filename] = model.media.length;
						model.mediaIndex[name] = model.media.length;
						const medium = {
							type: "image",
							name,
							extension,
							buffer: streamBuf.toBuffer()
						};
						model.media.push(medium);
						resolve();
					});
					entry.on("error", (error) => {
						reject(error);
					});
					entry.pipe(streamBuf);
				});
			}
		}
		async _processDrawingEntry(entry, model, name) {
			const drawing = await new DrawingXform().parseStream(entry);
			model.drawings[name] = drawing;
		}
		async _processDrawingRelsEntry(entry, model, name) {
			const relationships = await new RelationshipsXform().parseStream(entry);
			model.drawingRels[name] = relationships;
		}
		async _processVmlDrawingEntry(entry, model, name) {
			const vmlDrawing = await new VmlNotesXform().parseStream(entry);
			model.vmlDrawings[`../drawings/${name}.vml`] = vmlDrawing;
		}
		async _processThemeEntry(entry, model, name) {
			await new Promise((resolve, reject) => {
				const stream = new StreamBuf();
				entry.on("error", reject);
				stream.on("error", reject);
				stream.on("finish", () => {
					model.themes[name] = stream.read().toString();
					resolve();
				});
				entry.pipe(stream);
			});
		}
		/**
		* @deprecated since version 4.0. You should use `#read` instead. Please follow upgrade instruction: https://github.com/exceljs/exceljs/blob/master/UPGRADE-4.0.md
		*/
		createInputStream() {
			throw new Error("`XLSX#createInputStream` is deprecated. You should use `XLSX#read` instead. This method will be removed in version 5.0. Please follow upgrade instruction: https://github.com/exceljs/exceljs/blob/master/UPGRADE-4.0.md");
		}
		async read(stream, options) {
			if (!stream[Symbol.asyncIterator] && stream.pipe) stream = stream.pipe(new PassThrough());
			const chunks = [];
			for await (const chunk of stream) chunks.push(chunk);
			return this.load(Buffer.concat(chunks), options);
		}
		async load(data, options) {
			let buffer;
			if (options && options.base64) buffer = Buffer.from(data.toString(), "base64");
			else buffer = data;
			const model = {
				worksheets: [],
				worksheetHash: {},
				worksheetRels: [],
				themes: {},
				media: [],
				mediaIndex: {},
				drawings: {},
				drawingRels: {},
				comments: {},
				tables: {},
				vmlDrawings: {}
			};
			const zip = await JSZip.loadAsync(buffer);
			for (const entry of Object.values(zip.files)) if (!entry.dir) {
				let entryName = entry.name;
				if (entryName[0] === "/") entryName = entryName.substr(1);
				let stream;
				if (entryName.match(/xl\/media\//) || entryName.match(/xl\/theme\/([a-zA-Z0-9]+)[.]xml/)) {
					stream = new PassThrough();
					stream.write(await entry.async("nodebuffer"));
				} else {
					stream = new PassThrough({
						writableObjectMode: true,
						readableObjectMode: true
					});
					let content;
					if (processModule.browser) content = bufferToString(await entry.async("nodebuffer"));
					else content = await entry.async("string");
					const chunkSize = 16384;
					for (let i = 0; i < content.length; i += chunkSize) stream.write(content.substring(i, i + chunkSize));
				}
				stream.end();
				switch (entryName) {
					case "_rels/.rels":
						model.globalRels = await this.parseRels(stream);
						break;
					case "xl/workbook.xml": {
						const workbook = await this.parseWorkbook(stream);
						model.sheets = workbook.sheets;
						model.definedNames = workbook.definedNames;
						model.views = workbook.views;
						model.properties = workbook.properties;
						model.calcProperties = workbook.calcProperties;
						break;
					}
					case "xl/_rels/workbook.xml.rels":
						model.workbookRels = await this.parseRels(stream);
						break;
					case "xl/sharedStrings.xml":
						model.sharedStrings = new SharedStringsXform();
						await model.sharedStrings.parseStream(stream);
						break;
					case "xl/styles.xml":
						model.styles = new StylesXform();
						await model.styles.parseStream(stream);
						break;
					case "docProps/app.xml": {
						const appProperties = await new AppXform().parseStream(stream);
						model.company = appProperties.company;
						model.manager = appProperties.manager;
						break;
					}
					case "docProps/core.xml": {
						const coreProperties = await new CoreXform().parseStream(stream);
						Object.assign(model, coreProperties);
						break;
					}
					default: {
						let match = entryName.match(/xl\/worksheets\/sheet(\d+)[.]xml/);
						if (match) {
							await this._processWorksheetEntry(stream, model, match[1], options, entryName);
							break;
						}
						match = entryName.match(/xl\/worksheets\/_rels\/sheet(\d+)[.]xml.rels/);
						if (match) {
							await this._processWorksheetRelsEntry(stream, model, match[1]);
							break;
						}
						match = entryName.match(/xl\/theme\/([a-zA-Z0-9]+)[.]xml/);
						if (match) {
							await this._processThemeEntry(stream, model, match[1]);
							break;
						}
						match = entryName.match(/xl\/media\/([a-zA-Z0-9]+[.][a-zA-Z0-9]{3,4})$/);
						if (match) {
							await this._processMediaEntry(stream, model, match[1]);
							break;
						}
						match = entryName.match(/xl\/drawings\/([a-zA-Z0-9]+)[.]xml/);
						if (match) {
							await this._processDrawingEntry(stream, model, match[1]);
							break;
						}
						match = entryName.match(/xl\/(comments\d+)[.]xml/);
						if (match) {
							await this._processCommentEntry(stream, model, match[1]);
							break;
						}
						match = entryName.match(/xl\/tables\/(table\d+)[.]xml/);
						if (match) {
							await this._processTableEntry(stream, model, match[1]);
							break;
						}
						match = entryName.match(/xl\/drawings\/_rels\/([a-zA-Z0-9]+)[.]xml[.]rels/);
						if (match) {
							await this._processDrawingRelsEntry(stream, model, match[1]);
							break;
						}
						match = entryName.match(/xl\/drawings\/(vmlDrawing\d+)[.]vml/);
						if (match) {
							await this._processVmlDrawingEntry(stream, model, match[1]);
							break;
						}
					}
				}
			}
			this.reconcile(model, options);
			this.workbook.model = model;
			return this.workbook;
		}
		async addMedia(zip, model) {
			await Promise.all(model.media.map(async (medium) => {
				if (medium.type === "image") {
					const filename = `xl/media/${medium.name}.${medium.extension}`;
					if (medium.filename) {
						const data = await fsReadFileAsync(medium.filename);
						return zip.append(data, { name: filename });
					}
					if (medium.buffer) return zip.append(medium.buffer, { name: filename });
					if (medium.base64) {
						const dataimg64 = medium.base64;
						const content = dataimg64.substring(dataimg64.indexOf(",") + 1);
						return zip.append(content, {
							name: filename,
							base64: true
						});
					}
				}
				throw new Error("Unsupported media");
			}));
		}
		addDrawings(zip, model) {
			const drawingXform = new DrawingXform();
			const relsXform = new RelationshipsXform();
			model.worksheets.forEach((worksheet) => {
				const { drawing } = worksheet;
				if (drawing) {
					drawingXform.prepare(drawing, {});
					let xml = drawingXform.toXml(drawing);
					zip.append(xml, { name: `xl/drawings/${drawing.name}.xml` });
					xml = relsXform.toXml(drawing.rels);
					zip.append(xml, { name: `xl/drawings/_rels/${drawing.name}.xml.rels` });
				}
			});
		}
		addTables(zip, model) {
			const tableXform = new TableXform();
			model.worksheets.forEach((worksheet) => {
				const { tables } = worksheet;
				tables.forEach((table) => {
					tableXform.prepare(table, {});
					const tableXml = tableXform.toXml(table);
					zip.append(tableXml, { name: `xl/tables/${table.target}` });
				});
			});
		}
		async addContentTypes(zip, model) {
			const xml = new ContentTypesXform().toXml(model);
			zip.append(xml, { name: "[Content_Types].xml" });
		}
		async addApp(zip, model) {
			const xml = new AppXform().toXml(model);
			zip.append(xml, { name: "docProps/app.xml" });
		}
		async addCore(zip, model) {
			const coreXform = new CoreXform();
			zip.append(coreXform.toXml(model), { name: "docProps/core.xml" });
		}
		async addThemes(zip, model) {
			const themes = model.themes || { theme1: theme1Xml };
			Object.keys(themes).forEach((name) => {
				const xml = themes[name];
				const path = `xl/theme/${name}.xml`;
				zip.append(xml, { name: path });
			});
		}
		async addOfficeRels(zip) {
			const xml = new RelationshipsXform().toXml([
				{
					Id: "rId1",
					Type: XLSX.RelType.OfficeDocument,
					Target: "xl/workbook.xml"
				},
				{
					Id: "rId2",
					Type: XLSX.RelType.CoreProperties,
					Target: "docProps/core.xml"
				},
				{
					Id: "rId3",
					Type: XLSX.RelType.ExtenderProperties,
					Target: "docProps/app.xml"
				}
			]);
			zip.append(xml, { name: "_rels/.rels" });
		}
		async addWorkbookRels(zip, model) {
			let count = 1;
			const relationships = [{
				Id: `rId${count++}`,
				Type: XLSX.RelType.Styles,
				Target: "styles.xml"
			}, {
				Id: `rId${count++}`,
				Type: XLSX.RelType.Theme,
				Target: "theme/theme1.xml"
			}];
			if (model.sharedStrings.count) relationships.push({
				Id: `rId${count++}`,
				Type: XLSX.RelType.SharedStrings,
				Target: "sharedStrings.xml"
			});
			model.worksheets.forEach((worksheet) => {
				worksheet.rId = `rId${count++}`;
				relationships.push({
					Id: worksheet.rId,
					Type: XLSX.RelType.Worksheet,
					Target: `worksheets/sheet${worksheet.id}.xml`
				});
			});
			const xml = new RelationshipsXform().toXml(relationships);
			zip.append(xml, { name: "xl/_rels/workbook.xml.rels" });
		}
		async addSharedStrings(zip, model) {
			if (model.sharedStrings && model.sharedStrings.count) zip.append(model.sharedStrings.xml, { name: "xl/sharedStrings.xml" });
		}
		async addStyles(zip, model) {
			const { xml } = model.styles;
			if (xml) zip.append(xml, { name: "xl/styles.xml" });
		}
		async addWorkbook(zip, model) {
			const xform = new WorkbookXform();
			zip.append(xform.toXml(model), { name: "xl/workbook.xml" });
		}
		async addWorksheets(zip, model) {
			const worksheetXform = new WorksheetXform();
			const relationshipsXform = new RelationshipsXform();
			const commentsXform = new CommentsXform();
			const vmlNotesXform = new VmlNotesXform();
			model.worksheets.forEach((worksheet) => {
				let xmlStream = new XmlStream();
				worksheetXform.render(xmlStream, worksheet);
				zip.append(xmlStream.xml, { name: `xl/worksheets/sheet${worksheet.id}.xml` });
				if (worksheet.rels && worksheet.rels.length) {
					xmlStream = new XmlStream();
					relationshipsXform.render(xmlStream, worksheet.rels);
					zip.append(xmlStream.xml, { name: `xl/worksheets/_rels/sheet${worksheet.id}.xml.rels` });
				}
				if (worksheet.comments.length > 0) {
					xmlStream = new XmlStream();
					commentsXform.render(xmlStream, worksheet);
					zip.append(xmlStream.xml, { name: `xl/comments${worksheet.id}.xml` });
					xmlStream = new XmlStream();
					vmlNotesXform.render(xmlStream, worksheet);
					zip.append(xmlStream.xml, { name: `xl/drawings/vmlDrawing${worksheet.id}.vml` });
				}
			});
		}
		_finalize(zip) {
			return new Promise((resolve, reject) => {
				zip.on("finish", () => {
					resolve(this);
				});
				zip.on("error", reject);
				zip.finalize();
			});
		}
		prepareModel(model, options) {
			model.creator = model.creator || "ExcelJS";
			model.lastModifiedBy = model.lastModifiedBy || "ExcelJS";
			model.created = model.created || /* @__PURE__ */ new Date();
			model.modified = model.modified || /* @__PURE__ */ new Date();
			model.useSharedStrings = options.useSharedStrings !== void 0 ? options.useSharedStrings : true;
			model.useStyles = options.useStyles !== void 0 ? options.useStyles : true;
			model.sharedStrings = new SharedStringsXform();
			model.styles = model.useStyles ? new StylesXform(true) : new StylesXform.Mock();
			const workbookXform = new WorkbookXform();
			const worksheetXform = new WorksheetXform();
			workbookXform.prepare(model);
			const worksheetOptions = {
				sharedStrings: model.sharedStrings,
				styles: model.styles,
				date1904: model.properties.date1904,
				drawingsCount: 0,
				media: model.media
			};
			worksheetOptions.drawings = model.drawings = [];
			worksheetOptions.commentRefs = model.commentRefs = [];
			let tableCount = 0;
			model.tables = [];
			model.worksheets.forEach((worksheet) => {
				worksheet.tables.forEach((table) => {
					tableCount++;
					table.target = `table${tableCount}.xml`;
					table.id = tableCount;
					model.tables.push(table);
				});
				worksheetXform.prepare(worksheet, worksheetOptions);
			});
		}
		async write(stream, options) {
			options = options || {};
			const { model } = this.workbook;
			const zip = new ZipStream.ZipWriter(options.zip);
			zip.pipe(stream);
			this.prepareModel(model, options);
			await this.addContentTypes(zip, model);
			await this.addOfficeRels(zip, model);
			await this.addWorkbookRels(zip, model);
			await this.addWorksheets(zip, model);
			await this.addSharedStrings(zip, model);
			await this.addDrawings(zip, model);
			await this.addTables(zip, model);
			await Promise.all([this.addThemes(zip, model), this.addStyles(zip, model)]);
			await this.addMedia(zip, model);
			await Promise.all([this.addApp(zip, model), this.addCore(zip, model)]);
			await this.addWorkbook(zip, model);
			return this._finalize(zip);
		}
		writeFile(filename, options) {
			const stream = fs$4.createWriteStream(filename);
			return new Promise((resolve, reject) => {
				stream.on("finish", () => {
					resolve();
				});
				stream.on("error", (error) => {
					reject(error);
				});
				this.write(stream, options).then(() => {
					stream.end();
				}).catch((err) => {
					reject(err);
				});
			});
		}
		async writeBuffer(options) {
			const stream = new StreamBuf();
			await this.write(stream, options);
			return stream.read();
		}
	};
	XLSX.RelType = require_rel_type();
	module.exports = XLSX;
}));
//#endregion
//#region node_modules/fast-csv/build/src/index.js
var require_src = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.CsvParserStream = exports.ParserOptions = exports.parseFile = exports.parseStream = exports.parseString = exports.parse = exports.FormatterOptions = exports.CsvFormatterStream = exports.writeToPath = exports.writeToString = exports.writeToBuffer = exports.writeToStream = exports.write = exports.format = void 0;
	var format_1 = require_src$1();
	Object.defineProperty(exports, "format", {
		enumerable: true,
		get: function() {
			return format_1.format;
		}
	});
	Object.defineProperty(exports, "write", {
		enumerable: true,
		get: function() {
			return format_1.write;
		}
	});
	Object.defineProperty(exports, "writeToStream", {
		enumerable: true,
		get: function() {
			return format_1.writeToStream;
		}
	});
	Object.defineProperty(exports, "writeToBuffer", {
		enumerable: true,
		get: function() {
			return format_1.writeToBuffer;
		}
	});
	Object.defineProperty(exports, "writeToString", {
		enumerable: true,
		get: function() {
			return format_1.writeToString;
		}
	});
	Object.defineProperty(exports, "writeToPath", {
		enumerable: true,
		get: function() {
			return format_1.writeToPath;
		}
	});
	Object.defineProperty(exports, "CsvFormatterStream", {
		enumerable: true,
		get: function() {
			return format_1.CsvFormatterStream;
		}
	});
	Object.defineProperty(exports, "FormatterOptions", {
		enumerable: true,
		get: function() {
			return format_1.FormatterOptions;
		}
	});
	var parse_1 = require_src$2();
	Object.defineProperty(exports, "parse", {
		enumerable: true,
		get: function() {
			return parse_1.parse;
		}
	});
	Object.defineProperty(exports, "parseString", {
		enumerable: true,
		get: function() {
			return parse_1.parseString;
		}
	});
	Object.defineProperty(exports, "parseStream", {
		enumerable: true,
		get: function() {
			return parse_1.parseStream;
		}
	});
	Object.defineProperty(exports, "parseFile", {
		enumerable: true,
		get: function() {
			return parse_1.parseFile;
		}
	});
	Object.defineProperty(exports, "ParserOptions", {
		enumerable: true,
		get: function() {
			return parse_1.ParserOptions;
		}
	});
	Object.defineProperty(exports, "CsvParserStream", {
		enumerable: true,
		get: function() {
			return parse_1.CsvParserStream;
		}
	});
}));
//#endregion
//#region node_modules/exceljs/lib/csv/csv.js
var require_csv = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fs$3 = __require("node:fs");
	var fastCsv = require_src();
	var customParseFormat = require_customParseFormat();
	var utc = require_utc();
	var dayjs = require_dayjs_min().extend(customParseFormat).extend(utc);
	var StreamBuf = require_stream_buf();
	var { fs: { exists } } = require_utils$2();
	var SpecialValues = {
		true: true,
		false: false,
		"#N/A": { error: "#N/A" },
		"#REF!": { error: "#REF!" },
		"#NAME?": { error: "#NAME?" },
		"#DIV/0!": { error: "#DIV/0!" },
		"#NULL!": { error: "#NULL!" },
		"#VALUE!": { error: "#VALUE!" },
		"#NUM!": { error: "#NUM!" }
	};
	var CSV = class {
		constructor(workbook) {
			this.workbook = workbook;
			this.worksheet = null;
		}
		async readFile(filename, options) {
			options = options || {};
			if (!await exists(filename)) throw new Error(`File not found: ${filename}`);
			const stream = fs$3.createReadStream(filename);
			const worksheet = await this.read(stream, options);
			stream.close();
			return worksheet;
		}
		read(stream, options) {
			options = options || {};
			return new Promise((resolve, reject) => {
				const worksheet = this.workbook.addWorksheet(options.sheetName);
				const dateFormats = options.dateFormats || [
					"YYYY-MM-DD[T]HH:mm:ssZ",
					"YYYY-MM-DD[T]HH:mm:ss",
					"MM-DD-YYYY",
					"YYYY-MM-DD"
				];
				const map = options.map || function(datum) {
					if (datum === "") return null;
					const datumNumber = Number(datum);
					if (!Number.isNaN(datumNumber) && datumNumber !== Infinity) return datumNumber;
					const dt = dateFormats.reduce((matchingDate, currentDateFormat) => {
						if (matchingDate) return matchingDate;
						const dayjsObj = dayjs(datum, currentDateFormat, true);
						if (dayjsObj.isValid()) return dayjsObj;
						return null;
					}, null);
					if (dt) return new Date(dt.valueOf());
					const special = SpecialValues[datum];
					if (special !== void 0) return special;
					return datum;
				};
				const csvStream = fastCsv.parse(options.parserOptions).on("data", (data) => {
					worksheet.addRow(data.map(map));
				}).on("end", () => {
					csvStream.emit("worksheet", worksheet);
				});
				csvStream.on("worksheet", resolve).on("error", reject);
				stream.pipe(csvStream);
			});
		}
		/**
		* @deprecated since version 4.0. You should use `CSV#read` instead. Please follow upgrade instruction: https://github.com/exceljs/exceljs/blob/master/UPGRADE-4.0.md
		*/
		createInputStream() {
			throw new Error("`CSV#createInputStream` is deprecated. You should use `CSV#read` instead. This method will be removed in version 5.0. Please follow upgrade instruction: https://github.com/exceljs/exceljs/blob/master/UPGRADE-4.0.md");
		}
		write(stream, options) {
			return new Promise((resolve, reject) => {
				options = options || {};
				const worksheet = this.workbook.getWorksheet(options.sheetName || options.sheetId);
				const csvStream = fastCsv.format(options.formatterOptions);
				stream.on("finish", () => {
					resolve();
				});
				csvStream.on("error", reject);
				csvStream.pipe(stream);
				const { dateFormat, dateUTC } = options;
				const map = options.map || ((value) => {
					if (value) {
						if (value.text || value.hyperlink) return value.hyperlink || value.text || "";
						if (value.formula || value.result) return value.result || "";
						if (value instanceof Date) {
							if (dateFormat) return dateUTC ? dayjs.utc(value).format(dateFormat) : dayjs(value).format(dateFormat);
							return dateUTC ? dayjs.utc(value).format() : dayjs(value).format();
						}
						if (value.error) return value.error;
						if (typeof value === "object") return JSON.stringify(value);
					}
					return value;
				});
				const includeEmptyRows = options.includeEmptyRows === void 0 || options.includeEmptyRows;
				let lastRow = 1;
				if (worksheet) worksheet.eachRow((row, rowNumber) => {
					if (includeEmptyRows) while (lastRow++ < rowNumber - 1) csvStream.write([]);
					const { values } = row;
					values.shift();
					csvStream.write(values.map(map));
					lastRow = rowNumber;
				});
				csvStream.end();
			});
		}
		writeFile(filename, options) {
			options = options || {};
			const streamOptions = { encoding: options.encoding || "utf8" };
			const stream = fs$3.createWriteStream(filename, streamOptions);
			return this.write(stream, options);
		}
		async writeBuffer(options) {
			const stream = new StreamBuf();
			await this.write(stream, options);
			return stream.read();
		}
	};
	module.exports = CSV;
}));
//#endregion
//#region node_modules/exceljs/lib/doc/workbook.js
var require_workbook = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Worksheet = require_worksheet();
	var DefinedNames = require_defined_names();
	var XLSX = require_xlsx();
	var CSV = require_csv();
	var Workbook = class {
		constructor() {
			this.category = "";
			this.company = "";
			this.created = /* @__PURE__ */ new Date();
			this.description = "";
			this.keywords = "";
			this.manager = "";
			this.modified = this.created;
			this.properties = {};
			this.calcProperties = {};
			this._worksheets = [];
			this.subject = "";
			this.title = "";
			this.views = [];
			this.media = [];
			this._definedNames = new DefinedNames();
		}
		get xlsx() {
			if (!this._xlsx) this._xlsx = new XLSX(this);
			return this._xlsx;
		}
		get csv() {
			if (!this._csv) this._csv = new CSV(this);
			return this._csv;
		}
		get nextId() {
			for (let i = 1; i < this._worksheets.length; i++) if (!this._worksheets[i]) return i;
			return this._worksheets.length || 1;
		}
		addWorksheet(name, options) {
			const id = this.nextId;
			if (options) {
				if (typeof options === "string") {
					console.trace("tabColor argument is now deprecated. Please use workbook.addWorksheet(name, {properties: { tabColor: { argb: \"rbg value\" } }");
					options = { properties: { tabColor: { argb: options } } };
				} else if (options.argb || options.theme || options.indexed) {
					console.trace("tabColor argument is now deprecated. Please use workbook.addWorksheet(name, {properties: { tabColor: { ... } }");
					options = { properties: { tabColor: options } };
				}
			}
			const lastOrderNo = this._worksheets.reduce((acc, ws) => (ws && ws.orderNo) > acc ? ws.orderNo : acc, 0);
			const worksheet = new Worksheet(Object.assign({}, options, {
				id,
				name,
				orderNo: lastOrderNo + 1,
				workbook: this
			}));
			this._worksheets[id] = worksheet;
			return worksheet;
		}
		removeWorksheetEx(worksheet) {
			delete this._worksheets[worksheet.id];
		}
		removeWorksheet(id) {
			const worksheet = this.getWorksheet(id);
			if (worksheet) worksheet.destroy();
		}
		getWorksheet(id) {
			if (id === void 0) return this._worksheets.find(Boolean);
			if (typeof id === "number") return this._worksheets[id];
			if (typeof id === "string") return this._worksheets.find((worksheet) => worksheet && worksheet.name === id);
		}
		get worksheets() {
			return this._worksheets.slice(1).sort((a, b) => a.orderNo - b.orderNo).filter(Boolean);
		}
		eachSheet(iteratee) {
			this.worksheets.forEach((sheet) => {
				iteratee(sheet, sheet.id);
			});
		}
		get definedNames() {
			return this._definedNames;
		}
		clearThemes() {
			this._themes = void 0;
		}
		addImage(image) {
			const id = this.media.length;
			this.media.push(Object.assign({}, image, { type: "image" }));
			return id;
		}
		getImage(id) {
			return this.media[id];
		}
		get model() {
			return {
				creator: this.creator || "Unknown",
				lastModifiedBy: this.lastModifiedBy || "Unknown",
				lastPrinted: this.lastPrinted,
				created: this.created,
				modified: this.modified,
				properties: this.properties,
				worksheets: this.worksheets.map((worksheet) => worksheet.model),
				sheets: this.worksheets.map((ws) => ws.model).filter(Boolean),
				definedNames: this._definedNames.model,
				views: this.views,
				company: this.company,
				manager: this.manager,
				title: this.title,
				subject: this.subject,
				keywords: this.keywords,
				category: this.category,
				description: this.description,
				language: this.language,
				revision: this.revision,
				contentStatus: this.contentStatus,
				themes: this._themes,
				media: this.media,
				calcProperties: this.calcProperties
			};
		}
		set model(value) {
			this.creator = value.creator;
			this.lastModifiedBy = value.lastModifiedBy;
			this.lastPrinted = value.lastPrinted;
			this.created = value.created;
			this.modified = value.modified;
			this.company = value.company;
			this.manager = value.manager;
			this.title = value.title;
			this.subject = value.subject;
			this.keywords = value.keywords;
			this.category = value.category;
			this.description = value.description;
			this.language = value.language;
			this.revision = value.revision;
			this.contentStatus = value.contentStatus;
			this.properties = value.properties;
			this.calcProperties = value.calcProperties;
			this._worksheets = [];
			value.worksheets.forEach((worksheetModel) => {
				const { id, name, state } = worksheetModel;
				const orderNo = value.sheets && value.sheets.findIndex((ws) => ws.id === id);
				const worksheet = this._worksheets[id] = new Worksheet({
					id,
					name,
					orderNo,
					state,
					workbook: this
				});
				worksheet.model = worksheetModel;
			});
			this._definedNames.model = value.definedNames;
			this.views = value.views;
			this._themes = value.themes;
			this.media = value.media || [];
		}
	};
	module.exports = Workbook;
}));
//#endregion
//#region node_modules/exceljs/lib/doc/modelcontainer.js
var require_modelcontainer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var XLSX = require_xlsx();
	var ModelContainer = class {
		constructor(model) {
			this.model = model;
		}
		get xlsx() {
			if (!this._xlsx) this._xlsx = new XLSX(this);
			return this._xlsx;
		}
	};
	module.exports = ModelContainer;
}));
//#endregion
//#region node_modules/exceljs/lib/utils/shared-strings.js
var require_shared_strings = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var SharedStrings = class {
		constructor() {
			this._values = [];
			this._totalRefs = 0;
			this._hash = Object.create(null);
		}
		get count() {
			return this._values.length;
		}
		get values() {
			return this._values;
		}
		get totalRefs() {
			return this._totalRefs;
		}
		getString(index) {
			return this._values[index];
		}
		add(value) {
			let index = this._hash[value];
			if (index === void 0) {
				index = this._hash[value] = this._values.length;
				this._values.push(value);
			}
			this._totalRefs++;
			return index;
		}
	};
	module.exports = SharedStrings;
}));
//#endregion
//#region node_modules/exceljs/lib/stream/xlsx/sheet-rels-writer.js
var require_sheet_rels_writer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utils = require_utils$2();
	var RelType = require_rel_type();
	var HyperlinksProxy = class {
		constructor(sheetRelsWriter) {
			this.writer = sheetRelsWriter;
		}
		push(hyperlink) {
			this.writer.addHyperlink(hyperlink);
		}
	};
	var SheetRelsWriter = class {
		constructor(options) {
			this.id = options.id;
			this.count = 0;
			this._hyperlinks = [];
			this._workbook = options.workbook;
		}
		get stream() {
			if (!this._stream) this._stream = this._workbook._openStream(`/xl/worksheets/_rels/sheet${this.id}.xml.rels`);
			return this._stream;
		}
		get length() {
			return this._hyperlinks.length;
		}
		each(fn) {
			return this._hyperlinks.forEach(fn);
		}
		get hyperlinksProxy() {
			return this._hyperlinksProxy || (this._hyperlinksProxy = new HyperlinksProxy(this));
		}
		addHyperlink(hyperlink) {
			const relationship = {
				Target: hyperlink.target,
				Type: RelType.Hyperlink,
				TargetMode: "External"
			};
			const rId = this._writeRelationship(relationship);
			this._hyperlinks.push({
				rId,
				address: hyperlink.address
			});
		}
		addMedia(media) {
			return this._writeRelationship(media);
		}
		addRelationship(rel) {
			return this._writeRelationship(rel);
		}
		commit() {
			if (this.count) {
				this._writeClose();
				this.stream.end();
			}
		}
		_writeOpen() {
			this.stream.write(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
       <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">`);
		}
		_writeRelationship(relationship) {
			if (!this.count) this._writeOpen();
			const rId = `rId${++this.count}`;
			if (relationship.TargetMode) this.stream.write(`<Relationship Id="${rId}" Type="${relationship.Type}" Target="${utils.xmlEncode(relationship.Target)}" TargetMode="${relationship.TargetMode}"/>`);
			else this.stream.write(`<Relationship Id="${rId}" Type="${relationship.Type}" Target="${relationship.Target}"/>`);
			return rId;
		}
		_writeClose() {
			this.stream.write("</Relationships>");
		}
	};
	module.exports = SheetRelsWriter;
}));
//#endregion
//#region node_modules/exceljs/lib/stream/xlsx/sheet-comments-writer.js
var require_sheet_comments_writer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var XmlStream = require_xml_stream();
	var RelType = require_rel_type();
	var colCache = require_col_cache();
	var CommentXform = require_comment_xform();
	var VmlShapeXform = require_vml_shape_xform();
	var SheetCommentsWriter = class {
		constructor(worksheet, sheetRelsWriter, options) {
			this.id = options.id;
			this.count = 0;
			this._worksheet = worksheet;
			this._workbook = options.workbook;
			this._sheetRelsWriter = sheetRelsWriter;
		}
		get commentsStream() {
			if (!this._commentsStream) this._commentsStream = this._workbook._openStream(`/xl/comments${this.id}.xml`);
			return this._commentsStream;
		}
		get vmlStream() {
			if (!this._vmlStream) this._vmlStream = this._workbook._openStream(`xl/drawings/vmlDrawing${this.id}.vml`);
			return this._vmlStream;
		}
		_addRelationships() {
			const commentRel = {
				Type: RelType.Comments,
				Target: `../comments${this.id}.xml`
			};
			this._sheetRelsWriter.addRelationship(commentRel);
			const vmlDrawingRel = {
				Type: RelType.VmlDrawing,
				Target: `../drawings/vmlDrawing${this.id}.vml`
			};
			this.vmlRelId = this._sheetRelsWriter.addRelationship(vmlDrawingRel);
		}
		_addCommentRefs() {
			this._workbook.commentRefs.push({
				commentName: `comments${this.id}`,
				vmlDrawing: `vmlDrawing${this.id}`
			});
		}
		_writeOpen() {
			this.commentsStream.write("<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?><comments xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><authors><author>Author</author></authors><commentList>");
			this.vmlStream.write("<?xml version=\"1.0\" encoding=\"UTF-8\"?><xml xmlns:o=\"urn:schemas-microsoft-com:office:office\" xmlns:v=\"urn:schemas-microsoft-com:vml\" xmlns:x=\"urn:schemas-microsoft-com:office:excel\"><o:shapelayout v:ext=\"edit\"><o:idmap v:ext=\"edit\" data=\"1\" /></o:shapelayout><v:shapetype id=\"_x0000_t202\" coordsize=\"21600,21600\" o:spt=\"202\" path=\"m,l,21600r21600,l21600,xe\"><v:stroke joinstyle=\"miter\" /><v:path gradientshapeok=\"t\" o:connecttype=\"rect\" /></v:shapetype>");
		}
		_writeComment(comment, index) {
			const commentXform = new CommentXform();
			const commentsXmlStream = new XmlStream();
			commentXform.render(commentsXmlStream, comment);
			this.commentsStream.write(commentsXmlStream.xml);
			const vmlShapeXform = new VmlShapeXform();
			const vmlXmlStream = new XmlStream();
			vmlShapeXform.render(vmlXmlStream, comment, index);
			this.vmlStream.write(vmlXmlStream.xml);
		}
		_writeClose() {
			this.commentsStream.write("</commentList></comments>");
			this.vmlStream.write("</xml>");
		}
		addComments(comments) {
			if (comments && comments.length) {
				if (!this.startedData) {
					this._worksheet.comments = [];
					this._writeOpen();
					this._addRelationships();
					this._addCommentRefs();
					this.startedData = true;
				}
				comments.forEach((item) => {
					item.refAddress = colCache.decodeAddress(item.ref);
				});
				comments.forEach((comment) => {
					this._writeComment(comment, this.count);
					this.count += 1;
				});
			}
		}
		commit() {
			if (this.count) {
				this._writeClose();
				this.commentsStream.end();
				this.vmlStream.end();
			}
		}
	};
	module.exports = SheetCommentsWriter;
}));
//#endregion
//#region node_modules/exceljs/lib/stream/xlsx/worksheet-writer.js
var require_worksheet_writer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _ = require_under_dash();
	var RelType = require_rel_type();
	var colCache = require_col_cache();
	var Encryptor = require_encryptor();
	var Dimensions = require_range();
	var StringBuf = require_string_buf();
	var Row = require_row();
	var Column = require_column();
	var SheetRelsWriter = require_sheet_rels_writer();
	var SheetCommentsWriter = require_sheet_comments_writer();
	var DataValidations = require_data_validations();
	var xmlBuffer = new StringBuf();
	var ListXform = require_list_xform();
	var DataValidationsXform = require_data_validations_xform();
	var SheetPropertiesXform = require_sheet_properties_xform();
	var SheetFormatPropertiesXform = require_sheet_format_properties_xform();
	var ColXform = require_col_xform();
	var RowXform = require_row_xform();
	var HyperlinkXform = require_hyperlink_xform();
	var SheetViewXform = require_sheet_view_xform();
	var SheetProtectionXform = require_sheet_protection_xform();
	var PageMarginsXform = require_page_margins_xform();
	var PageSetupXform = require_page_setup_xform();
	var AutoFilterXform = require_auto_filter_xform$1();
	var PictureXform = require_picture_xform();
	var ConditionalFormattingsXform = require_conditional_formattings_xform();
	var HeaderFooterXform = require_header_footer_xform();
	var RowBreaksXform = require_row_breaks_xform();
	var xform = {
		dataValidations: new DataValidationsXform(),
		sheetProperties: new SheetPropertiesXform(),
		sheetFormatProperties: new SheetFormatPropertiesXform(),
		columns: new ListXform({
			tag: "cols",
			length: false,
			childXform: new ColXform()
		}),
		row: new RowXform(),
		hyperlinks: new ListXform({
			tag: "hyperlinks",
			length: false,
			childXform: new HyperlinkXform()
		}),
		sheetViews: new ListXform({
			tag: "sheetViews",
			length: false,
			childXform: new SheetViewXform()
		}),
		sheetProtection: new SheetProtectionXform(),
		pageMargins: new PageMarginsXform(),
		pageSeteup: new PageSetupXform(),
		autoFilter: new AutoFilterXform(),
		picture: new PictureXform(),
		conditionalFormattings: new ConditionalFormattingsXform(),
		headerFooter: new HeaderFooterXform(),
		rowBreaks: new RowBreaksXform()
	};
	var WorksheetWriter = class {
		constructor(options) {
			this.id = options.id;
			this.name = options.name || `Sheet${this.id}`;
			this.state = options.state || "visible";
			this._rows = [];
			this._columns = null;
			this._keys = {};
			this._merges = [];
			this._merges.add = function() {};
			this._sheetRelsWriter = new SheetRelsWriter(options);
			this._sheetCommentsWriter = new SheetCommentsWriter(this, this._sheetRelsWriter, options);
			this._dimensions = new Dimensions();
			this._rowZero = 1;
			this.committed = false;
			this.dataValidations = new DataValidations();
			this._formulae = {};
			this._siFormulae = 0;
			this.conditionalFormatting = [];
			this.rowBreaks = [];
			this.properties = Object.assign({}, {
				defaultRowHeight: 15,
				dyDescent: 55,
				outlineLevelCol: 0,
				outlineLevelRow: 0
			}, options.properties);
			this.headerFooter = Object.assign({}, {
				differentFirst: false,
				differentOddEven: false,
				oddHeader: null,
				oddFooter: null,
				evenHeader: null,
				evenFooter: null,
				firstHeader: null,
				firstFooter: null
			}, options.headerFooter);
			this.pageSetup = Object.assign({}, {
				margins: {
					left: .7,
					right: .7,
					top: .75,
					bottom: .75,
					header: .3,
					footer: .3
				},
				orientation: "portrait",
				horizontalDpi: 4294967295,
				verticalDpi: 4294967295,
				fitToPage: !!(options.pageSetup && (options.pageSetup.fitToWidth || options.pageSetup.fitToHeight) && !options.pageSetup.scale),
				pageOrder: "downThenOver",
				blackAndWhite: false,
				draft: false,
				cellComments: "None",
				errors: "displayed",
				scale: 100,
				fitToWidth: 1,
				fitToHeight: 1,
				paperSize: void 0,
				showRowColHeaders: false,
				showGridLines: false,
				horizontalCentered: false,
				verticalCentered: false,
				rowBreaks: null,
				colBreaks: null
			}, options.pageSetup);
			this.useSharedStrings = options.useSharedStrings || false;
			this._workbook = options.workbook;
			this.hasComments = false;
			this._views = options.views || [];
			this.autoFilter = options.autoFilter || null;
			this._media = [];
			this.sheetProtection = null;
			this._writeOpenWorksheet();
			this.startedData = false;
		}
		get workbook() {
			return this._workbook;
		}
		get stream() {
			if (!this._stream) {
				this._stream = this._workbook._openStream(`/xl/worksheets/sheet${this.id}.xml`);
				this._stream.pause();
			}
			return this._stream;
		}
		destroy() {
			throw new Error("Invalid Operation: destroy");
		}
		commit() {
			if (this.committed) return;
			this._rows.forEach((cRow) => {
				if (cRow) this._writeRow(cRow);
			});
			this._rows = null;
			if (!this.startedData) this._writeOpenSheetData();
			this._writeCloseSheetData();
			this._writeAutoFilter();
			this._writeMergeCells();
			this._writeHyperlinks();
			this._writeConditionalFormatting();
			this._writeDataValidations();
			this._writeSheetProtection();
			this._writePageMargins();
			this._writePageSetup();
			this._writeBackground();
			this._writeHeaderFooter();
			this._writeRowBreaks();
			this._writeLegacyData();
			this._writeCloseWorksheet();
			this.stream.end();
			this._sheetCommentsWriter.commit();
			this._sheetRelsWriter.commit();
			this.committed = true;
		}
		get dimensions() {
			return this._dimensions;
		}
		get views() {
			return this._views;
		}
		get columns() {
			return this._columns;
		}
		set columns(value) {
			this._headerRowCount = value.reduce((pv, cv) => {
				const headerCount = cv.header && 1 || cv.headers && cv.headers.length || 0;
				return Math.max(pv, headerCount);
			}, 0);
			let count = 1;
			const columns = this._columns = [];
			value.forEach((defn) => {
				const column = new Column(this, count++, false);
				columns.push(column);
				column.defn = defn;
			});
		}
		getColumnKey(key) {
			return this._keys[key];
		}
		setColumnKey(key, value) {
			this._keys[key] = value;
		}
		deleteColumnKey(key) {
			delete this._keys[key];
		}
		eachColumnKey(f) {
			_.each(this._keys, f);
		}
		getColumn(c) {
			if (typeof c === "string") {
				const col = this._keys[c];
				if (col) return col;
				c = colCache.l2n(c);
			}
			if (!this._columns) this._columns = [];
			if (c > this._columns.length) {
				let n = this._columns.length + 1;
				while (n <= c) this._columns.push(new Column(this, n++));
			}
			return this._columns[c - 1];
		}
		get _nextRow() {
			return this._rowZero + this._rows.length;
		}
		eachRow(options, iteratee) {
			if (!iteratee) {
				iteratee = options;
				options = void 0;
			}
			if (options && options.includeEmpty) {
				const n = this._nextRow;
				for (let i = this._rowZero; i < n; i++) iteratee(this.getRow(i), i);
			} else this._rows.forEach((row) => {
				if (row.hasValues) iteratee(row, row.number);
			});
		}
		_commitRow(cRow) {
			let found = false;
			while (this._rows.length && !found) {
				const row = this._rows.shift();
				this._rowZero++;
				if (row) {
					this._writeRow(row);
					found = row.number === cRow.number;
					this._rowZero = row.number + 1;
				}
			}
		}
		get lastRow() {
			if (this._rows.length) return this._rows[this._rows.length - 1];
		}
		findRow(rowNumber) {
			const index = rowNumber - this._rowZero;
			return this._rows[index];
		}
		getRow(rowNumber) {
			const index = rowNumber - this._rowZero;
			if (index < 0) throw new Error("Out of bounds: this row has been committed");
			let row = this._rows[index];
			if (!row) this._rows[index] = row = new Row(this, rowNumber);
			return row;
		}
		addRow(value) {
			const row = new Row(this, this._nextRow);
			this._rows[row.number - this._rowZero] = row;
			row.values = value;
			return row;
		}
		findCell(r, c) {
			const address = colCache.getAddress(r, c);
			const row = this.findRow(address.row);
			return row ? row.findCell(address.column) : void 0;
		}
		getCell(r, c) {
			const address = colCache.getAddress(r, c);
			return this.getRow(address.row).getCellEx(address);
		}
		mergeCells(...cells) {
			const dimensions = new Dimensions(cells);
			this._merges.forEach((merge) => {
				if (merge.intersects(dimensions)) throw new Error("Cannot merge already merged cells");
			});
			const master = this.getCell(dimensions.top, dimensions.left);
			for (let i = dimensions.top; i <= dimensions.bottom; i++) for (let j = dimensions.left; j <= dimensions.right; j++) if (i > dimensions.top || j > dimensions.left) this.getCell(i, j).merge(master);
			this._merges.push(dimensions);
		}
		addConditionalFormatting(cf) {
			this.conditionalFormatting.push(cf);
		}
		removeConditionalFormatting(filter) {
			if (typeof filter === "number") this.conditionalFormatting.splice(filter, 1);
			else if (filter instanceof Function) this.conditionalFormatting = this.conditionalFormatting.filter(filter);
			else this.conditionalFormatting = [];
		}
		addBackgroundImage(imageId) {
			this._background = { imageId };
		}
		getBackgroundImageId() {
			return this._background && this._background.imageId;
		}
		protect(password, options) {
			return new Promise((resolve) => {
				this.sheetProtection = { sheet: true };
				if (options && "spinCount" in options) options.spinCount = Number.isFinite(options.spinCount) ? Math.round(Math.max(0, options.spinCount)) : 1e5;
				if (password) {
					this.sheetProtection.algorithmName = "SHA-512";
					this.sheetProtection.saltValue = Encryptor.randomBytes(16).toString("base64");
					this.sheetProtection.spinCount = options && "spinCount" in options ? options.spinCount : 1e5;
					this.sheetProtection.hashValue = Encryptor.convertPasswordToHash(password, "SHA512", this.sheetProtection.saltValue, this.sheetProtection.spinCount);
				}
				if (options) {
					this.sheetProtection = Object.assign(this.sheetProtection, options);
					if (!password && "spinCount" in options) delete this.sheetProtection.spinCount;
				}
				resolve();
			});
		}
		unprotect() {
			this.sheetProtection = null;
		}
		_write(text) {
			xmlBuffer.reset();
			xmlBuffer.addText(text);
			this.stream.write(xmlBuffer);
		}
		_writeSheetProperties(xmlBuf, properties, pageSetup) {
			const sheetPropertiesModel = {
				outlineProperties: properties && properties.outlineProperties,
				tabColor: properties && properties.tabColor,
				pageSetup: pageSetup && pageSetup.fitToPage ? { fitToPage: pageSetup.fitToPage } : void 0
			};
			xmlBuf.addText(xform.sheetProperties.toXml(sheetPropertiesModel));
		}
		_writeSheetFormatProperties(xmlBuf, properties) {
			const sheetFormatPropertiesModel = properties ? {
				defaultRowHeight: properties.defaultRowHeight,
				dyDescent: properties.dyDescent,
				outlineLevelCol: properties.outlineLevelCol,
				outlineLevelRow: properties.outlineLevelRow
			} : void 0;
			if (properties.defaultColWidth) sheetFormatPropertiesModel.defaultColWidth = properties.defaultColWidth;
			xmlBuf.addText(xform.sheetFormatProperties.toXml(sheetFormatPropertiesModel));
		}
		_writeOpenWorksheet() {
			xmlBuffer.reset();
			xmlBuffer.addText("<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>");
			xmlBuffer.addText("<worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\" mc:Ignorable=\"x14ac\" xmlns:x14ac=\"http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac\">");
			this._writeSheetProperties(xmlBuffer, this.properties, this.pageSetup);
			xmlBuffer.addText(xform.sheetViews.toXml(this.views));
			this._writeSheetFormatProperties(xmlBuffer, this.properties);
			this.stream.write(xmlBuffer);
		}
		_writeColumns() {
			const cols = Column.toModel(this.columns);
			if (cols) {
				xform.columns.prepare(cols, { styles: this._workbook.styles });
				this.stream.write(xform.columns.toXml(cols));
			}
		}
		_writeOpenSheetData() {
			this._write("<sheetData>");
		}
		_writeRow(row) {
			if (!this.startedData) {
				this._writeColumns();
				this._writeOpenSheetData();
				this.startedData = true;
			}
			if (row.hasValues || row.height) {
				const { model } = row;
				const options = {
					styles: this._workbook.styles,
					sharedStrings: this.useSharedStrings ? this._workbook.sharedStrings : void 0,
					hyperlinks: this._sheetRelsWriter.hyperlinksProxy,
					merges: this._merges,
					formulae: this._formulae,
					siFormulae: this._siFormulae,
					comments: []
				};
				xform.row.prepare(model, options);
				this.stream.write(xform.row.toXml(model));
				if (options.comments.length) {
					this.hasComments = true;
					this._sheetCommentsWriter.addComments(options.comments);
				}
			}
		}
		_writeCloseSheetData() {
			this._write("</sheetData>");
		}
		_writeMergeCells() {
			if (this._merges.length) {
				xmlBuffer.reset();
				xmlBuffer.addText(`<mergeCells count="${this._merges.length}">`);
				this._merges.forEach((merge) => {
					xmlBuffer.addText(`<mergeCell ref="${merge}"/>`);
				});
				xmlBuffer.addText("</mergeCells>");
				this.stream.write(xmlBuffer);
			}
		}
		_writeHyperlinks() {
			this.stream.write(xform.hyperlinks.toXml(this._sheetRelsWriter._hyperlinks));
		}
		_writeConditionalFormatting() {
			const options = { styles: this._workbook.styles };
			xform.conditionalFormattings.prepare(this.conditionalFormatting, options);
			this.stream.write(xform.conditionalFormattings.toXml(this.conditionalFormatting));
		}
		_writeRowBreaks() {
			this.stream.write(xform.rowBreaks.toXml(this.rowBreaks));
		}
		_writeDataValidations() {
			this.stream.write(xform.dataValidations.toXml(this.dataValidations.model));
		}
		_writeSheetProtection() {
			this.stream.write(xform.sheetProtection.toXml(this.sheetProtection));
		}
		_writePageMargins() {
			this.stream.write(xform.pageMargins.toXml(this.pageSetup.margins));
		}
		_writePageSetup() {
			this.stream.write(xform.pageSeteup.toXml(this.pageSetup));
		}
		_writeHeaderFooter() {
			this.stream.write(xform.headerFooter.toXml(this.headerFooter));
		}
		_writeAutoFilter() {
			this.stream.write(xform.autoFilter.toXml(this.autoFilter));
		}
		_writeBackground() {
			if (this._background) {
				if (this._background.imageId !== void 0) {
					const image = this._workbook.getImage(this._background.imageId);
					const pictureId = this._sheetRelsWriter.addMedia({
						Target: `../media/${image.name}`,
						Type: RelType.Image
					});
					this._background = {
						...this._background,
						rId: pictureId
					};
				}
				this.stream.write(xform.picture.toXml({ rId: this._background.rId }));
			}
		}
		_writeLegacyData() {
			if (this.hasComments) {
				xmlBuffer.reset();
				xmlBuffer.addText(`<legacyDrawing r:id="${this._sheetCommentsWriter.vmlRelId}"/>`);
				this.stream.write(xmlBuffer);
			}
		}
		_writeDimensions() {}
		_writeCloseWorksheet() {
			this._write("</worksheet>");
		}
	};
	module.exports = WorksheetWriter;
}));
//#endregion
//#region node_modules/exceljs/lib/stream/xlsx/workbook-writer.js
var require_workbook_writer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fs$2 = __require("node:fs");
	var Archiver = require_archiver();
	var StreamBuf = require_stream_buf();
	var RelType = require_rel_type();
	var StylesXform = require_styles_xform();
	var SharedStrings = require_shared_strings();
	var DefinedNames = require_defined_names();
	var CoreXform = require_core_xform();
	var RelationshipsXform = require_relationships_xform();
	var ContentTypesXform = require_content_types_xform();
	var AppXform = require_app_xform();
	var WorkbookXform = require_workbook_xform();
	var SharedStringsXform = require_shared_strings_xform();
	var WorksheetWriter = require_worksheet_writer();
	var theme1Xml = require_theme1();
	var WorkbookWriter = class {
		constructor(options) {
			options = options || {};
			this.created = options.created || /* @__PURE__ */ new Date();
			this.modified = options.modified || this.created;
			this.creator = options.creator || "ExcelJS";
			this.lastModifiedBy = options.lastModifiedBy || "ExcelJS";
			this.lastPrinted = options.lastPrinted;
			this.useSharedStrings = options.useSharedStrings || false;
			this.sharedStrings = new SharedStrings();
			this.styles = options.useStyles ? new StylesXform(true) : new StylesXform.Mock(true);
			this._definedNames = new DefinedNames();
			this._worksheets = [];
			this.views = [];
			this.zipOptions = options.zip;
			this.media = [];
			this.commentRefs = [];
			this.zip = Archiver("zip", this.zipOptions);
			if (options.stream) this.stream = options.stream;
			else if (options.filename) this.stream = fs$2.createWriteStream(options.filename);
			else this.stream = new StreamBuf();
			this.zip.pipe(this.stream);
			this.promise = Promise.all([this.addThemes(), this.addOfficeRels()]);
		}
		get definedNames() {
			return this._definedNames;
		}
		_openStream(path) {
			const stream = new StreamBuf({
				bufSize: 65536,
				batch: true
			});
			this.zip.append(stream, { name: path });
			stream.on("finish", () => {
				stream.emit("zipped");
			});
			return stream;
		}
		_commitWorksheets() {
			const commitWorksheet = function(worksheet) {
				if (!worksheet.committed) return new Promise((resolve) => {
					worksheet.stream.on("zipped", () => {
						resolve();
					});
					worksheet.commit();
				});
				return Promise.resolve();
			};
			const promises = this._worksheets.map(commitWorksheet);
			if (promises.length) return Promise.all(promises);
			return Promise.resolve();
		}
		async commit() {
			await this.promise;
			await this.addMedia();
			await this._commitWorksheets();
			await Promise.all([
				this.addContentTypes(),
				this.addApp(),
				this.addCore(),
				this.addSharedStrings(),
				this.addStyles(),
				this.addWorkbookRels()
			]);
			await this.addWorkbook();
			return this._finalize();
		}
		get nextId() {
			let i;
			for (i = 1; i < this._worksheets.length; i++) if (!this._worksheets[i]) return i;
			return this._worksheets.length || 1;
		}
		addImage(image) {
			const id = this.media.length;
			const medium = Object.assign({}, image, {
				type: "image",
				name: `image${id}.${image.extension}`
			});
			this.media.push(medium);
			return id;
		}
		getImage(id) {
			return this.media[id];
		}
		addWorksheet(name, options) {
			options = options || {};
			const useSharedStrings = options.useSharedStrings !== void 0 ? options.useSharedStrings : this.useSharedStrings;
			if (options.tabColor) {
				console.trace("tabColor option has moved to { properties: tabColor: {...} }");
				options.properties = Object.assign({ tabColor: options.tabColor }, options.properties);
			}
			const id = this.nextId;
			name = name || `sheet${id}`;
			const worksheet = new WorksheetWriter({
				id,
				name,
				workbook: this,
				useSharedStrings,
				properties: options.properties,
				state: options.state,
				pageSetup: options.pageSetup,
				views: options.views,
				autoFilter: options.autoFilter,
				headerFooter: options.headerFooter
			});
			this._worksheets[id] = worksheet;
			return worksheet;
		}
		getWorksheet(id) {
			if (id === void 0) return this._worksheets.find(() => true);
			if (typeof id === "number") return this._worksheets[id];
			if (typeof id === "string") return this._worksheets.find((worksheet) => worksheet && worksheet.name === id);
		}
		addStyles() {
			return new Promise((resolve) => {
				this.zip.append(this.styles.xml, { name: "xl/styles.xml" });
				resolve();
			});
		}
		addThemes() {
			return new Promise((resolve) => {
				this.zip.append(theme1Xml, { name: "xl/theme/theme1.xml" });
				resolve();
			});
		}
		addOfficeRels() {
			return new Promise((resolve) => {
				const xml = new RelationshipsXform().toXml([
					{
						Id: "rId1",
						Type: RelType.OfficeDocument,
						Target: "xl/workbook.xml"
					},
					{
						Id: "rId2",
						Type: RelType.CoreProperties,
						Target: "docProps/core.xml"
					},
					{
						Id: "rId3",
						Type: RelType.ExtenderProperties,
						Target: "docProps/app.xml"
					}
				]);
				this.zip.append(xml, { name: "/_rels/.rels" });
				resolve();
			});
		}
		addContentTypes() {
			return new Promise((resolve) => {
				const model = {
					worksheets: this._worksheets.filter(Boolean),
					sharedStrings: this.sharedStrings,
					commentRefs: this.commentRefs,
					media: this.media
				};
				const xml = new ContentTypesXform().toXml(model);
				this.zip.append(xml, { name: "[Content_Types].xml" });
				resolve();
			});
		}
		addMedia() {
			return Promise.all(this.media.map((medium) => {
				if (medium.type === "image") {
					const filename = `xl/media/${medium.name}`;
					if (medium.filename) return this.zip.file(medium.filename, { name: filename });
					if (medium.buffer) return this.zip.append(medium.buffer, { name: filename });
					if (medium.base64) {
						const dataimg64 = medium.base64;
						const content = dataimg64.substring(dataimg64.indexOf(",") + 1);
						return this.zip.append(content, {
							name: filename,
							base64: true
						});
					}
				}
				throw new Error("Unsupported media");
			}));
		}
		addApp() {
			return new Promise((resolve) => {
				const model = { worksheets: this._worksheets.filter(Boolean) };
				const xml = new AppXform().toXml(model);
				this.zip.append(xml, { name: "docProps/app.xml" });
				resolve();
			});
		}
		addCore() {
			return new Promise((resolve) => {
				const xml = new CoreXform().toXml(this);
				this.zip.append(xml, { name: "docProps/core.xml" });
				resolve();
			});
		}
		addSharedStrings() {
			if (this.sharedStrings.count) return new Promise((resolve) => {
				const xml = new SharedStringsXform().toXml(this.sharedStrings);
				this.zip.append(xml, { name: "/xl/sharedStrings.xml" });
				resolve();
			});
			return Promise.resolve();
		}
		addWorkbookRels() {
			let count = 1;
			const relationships = [{
				Id: `rId${count++}`,
				Type: RelType.Styles,
				Target: "styles.xml"
			}, {
				Id: `rId${count++}`,
				Type: RelType.Theme,
				Target: "theme/theme1.xml"
			}];
			if (this.sharedStrings.count) relationships.push({
				Id: `rId${count++}`,
				Type: RelType.SharedStrings,
				Target: "sharedStrings.xml"
			});
			this._worksheets.forEach((worksheet) => {
				if (worksheet) {
					worksheet.rId = `rId${count++}`;
					relationships.push({
						Id: worksheet.rId,
						Type: RelType.Worksheet,
						Target: `worksheets/sheet${worksheet.id}.xml`
					});
				}
			});
			return new Promise((resolve) => {
				const xml = new RelationshipsXform().toXml(relationships);
				this.zip.append(xml, { name: "/xl/_rels/workbook.xml.rels" });
				resolve();
			});
		}
		addWorkbook() {
			const { zip } = this;
			const model = {
				worksheets: this._worksheets.filter(Boolean),
				definedNames: this._definedNames.model,
				views: this.views,
				properties: {},
				calcProperties: {}
			};
			return new Promise((resolve) => {
				const xform = new WorkbookXform();
				xform.prepare(model);
				zip.append(xform.toXml(model), { name: "/xl/workbook.xml" });
				resolve();
			});
		}
		_finalize() {
			return new Promise((resolve, reject) => {
				this.stream.on("error", reject);
				this.stream.on("finish", () => {
					resolve(this);
				});
				this.zip.on("error", reject);
				this.zip.finalize();
			});
		}
	};
	module.exports = WorkbookWriter;
}));
//#endregion
//#region node_modules/unzipper/lib/PullStream.js
var require_PullStream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Stream$7 = __require("node:stream");
	var util$2 = __require("node:util");
	var strFunction = "function";
	function PullStream() {
		if (!(this instanceof PullStream)) return new PullStream();
		Stream$7.Duplex.call(this, {
			decodeStrings: false,
			objectMode: true
		});
		this.buffer = Buffer.from("");
		const self = this;
		self.on("finish", function() {
			self.finished = true;
			self.emit("chunk", false);
		});
	}
	util$2.inherits(PullStream, Stream$7.Duplex);
	PullStream.prototype._write = function(chunk, e, cb) {
		this.buffer = Buffer.concat([this.buffer, chunk]);
		this.cb = cb;
		this.emit("chunk");
	};
	PullStream.prototype.stream = function(eof, includeEof) {
		const p = Stream$7.PassThrough();
		let done;
		const self = this;
		function cb() {
			if (typeof self.cb === strFunction) {
				const callback = self.cb;
				self.cb = void 0;
				return callback();
			}
		}
		function pull() {
			let packet;
			if (self.buffer && self.buffer.length) {
				if (typeof eof === "number") {
					packet = self.buffer.slice(0, eof);
					self.buffer = self.buffer.slice(eof);
					eof -= packet.length;
					done = done || !eof;
				} else {
					let match = self.buffer.indexOf(eof);
					if (match !== -1) {
						self.match = match;
						if (includeEof) match = match + eof.length;
						packet = self.buffer.slice(0, match);
						self.buffer = self.buffer.slice(match);
						done = true;
					} else {
						const len = self.buffer.length - eof.length;
						if (len <= 0) cb();
						else {
							packet = self.buffer.slice(0, len);
							self.buffer = self.buffer.slice(len);
						}
					}
				}
				if (packet) p.write(packet, function() {
					if (self.buffer.length === 0 || eof.length && self.buffer.length <= eof.length) cb();
				});
			}
			if (!done) {
				if (self.finished) {
					self.removeListener("chunk", pull);
					self.emit("error", /* @__PURE__ */ new Error("FILE_ENDED"));
					return;
				}
			} else {
				self.removeListener("chunk", pull);
				p.end();
			}
		}
		self.on("chunk", pull);
		pull();
		return p;
	};
	PullStream.prototype.pull = function(eof, includeEof) {
		if (eof === 0) return Promise.resolve("");
		if (!isNaN(eof) && this.buffer.length > eof) {
			const data = this.buffer.slice(0, eof);
			this.buffer = this.buffer.slice(eof);
			return Promise.resolve(data);
		}
		let buffer = Buffer.from("");
		const self = this;
		const concatStream = new Stream$7.Transform();
		concatStream._transform = function(d, e, cb) {
			buffer = Buffer.concat([buffer, d]);
			cb();
		};
		let rejectHandler;
		let pullStreamRejectHandler;
		return new Promise(function(resolve, reject) {
			rejectHandler = reject;
			pullStreamRejectHandler = function(e) {
				self.__emittedError = e;
				reject(e);
			};
			if (self.finished) return reject(/* @__PURE__ */ new Error("FILE_ENDED"));
			self.once("error", pullStreamRejectHandler);
			self.stream(eof, includeEof).on("error", reject).pipe(concatStream).on("finish", function() {
				resolve(buffer);
			}).on("error", reject);
		}).finally(function() {
			self.removeListener("error", rejectHandler);
			self.removeListener("error", pullStreamRejectHandler);
		});
	};
	PullStream.prototype._read = function() {};
	module.exports = PullStream;
}));
//#endregion
//#region node_modules/unzipper/lib/NoopStream.js
var require_NoopStream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Stream$6 = __require("node:stream");
	var util$1 = __require("node:util");
	function NoopStream() {
		if (!(this instanceof NoopStream)) return new NoopStream();
		Stream$6.Transform.call(this);
	}
	util$1.inherits(NoopStream, Stream$6.Transform);
	NoopStream.prototype._transform = function(d, e, cb) {
		cb();
	};
	module.exports = NoopStream;
}));
//#endregion
//#region node_modules/unzipper/lib/BufferStream.js
var require_BufferStream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Stream$5 = __require("node:stream");
	module.exports = function(entry) {
		return new Promise(function(resolve, reject) {
			const chunks = [];
			const bufferStream = Stream$5.Transform().on("finish", function() {
				resolve(Buffer.concat(chunks));
			}).on("error", reject);
			bufferStream._transform = function(d, e, cb) {
				chunks.push(d);
				cb();
			};
			entry.on("error", reject).pipe(bufferStream);
		});
	};
}));
//#endregion
//#region node_modules/unzipper/lib/parseBuffer.js
var require_parseBuffer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var parseUIntLE = function(buffer, offset, size) {
		let result;
		switch (size) {
			case 1:
				result = buffer.readUInt8(offset);
				break;
			case 2:
				result = buffer.readUInt16LE(offset);
				break;
			case 4:
				result = buffer.readUInt32LE(offset);
				break;
			case 8:
				result = Number(buffer.readBigUInt64LE(offset));
				break;
			default: throw new Error("Unsupported UInt LE size!");
		}
		return result;
	};
	/**
	* Parses sequential unsigned little endian numbers from the head of the passed buffer according to
	* the specified format passed.  If the buffer is not large enough to satisfy the full format,
	* null values will be assigned to the remaining keys.
	* @param {*} buffer The buffer to sequentially extract numbers from.
	* @param {*} format Expected format to follow when extrcting values from the buffer.  A list of list entries
	* with the following structure:
	* [
	*   [
	*     <key>,  // Name of the key to assign the extracted number to.
	*     <size>  // The size in bytes of the number to extract. possible values are 1, 2, 4, 8.
	*   ],
	*   ...
	* ]
	* @returns An object with keys set to their associated extracted values.
	*/
	var parse = function(buffer, format) {
		const result = {};
		let offset = 0;
		for (const [key, size] of format) {
			if (buffer.length >= offset + size) result[key] = parseUIntLE(buffer, offset, size);
			else result[key] = null;
			offset += size;
		}
		return result;
	};
	module.exports = { parse };
}));
//#endregion
//#region node_modules/unzipper/lib/parseExtraField.js
var require_parseExtraField = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var parseBuffer = require_parseBuffer();
	module.exports = function(extraField, vars) {
		let extra;
		while (!extra && extraField && extraField.length) {
			const candidateExtra = parseBuffer.parse(extraField, [["signature", 2], ["partSize", 2]]);
			if (candidateExtra.signature === 1) {
				const fieldsToExpect = [];
				if (vars.uncompressedSize === 4294967295) fieldsToExpect.push(["uncompressedSize", 8]);
				if (vars.compressedSize === 4294967295) fieldsToExpect.push(["compressedSize", 8]);
				if (vars.offsetToLocalFileHeader === 4294967295) fieldsToExpect.push(["offsetToLocalFileHeader", 8]);
				extra = parseBuffer.parse(extraField.slice(4), fieldsToExpect);
			} else extraField = extraField.slice(candidateExtra.partSize + 4);
		}
		extra = extra || {};
		if (vars.compressedSize === 4294967295) vars.compressedSize = extra.compressedSize;
		if (vars.uncompressedSize === 4294967295) vars.uncompressedSize = extra.uncompressedSize;
		if (vars.offsetToLocalFileHeader === 4294967295) vars.offsetToLocalFileHeader = extra.offsetToLocalFileHeader;
		return extra;
	};
}));
//#endregion
//#region node_modules/unzipper/lib/parseDateTime.js
var require_parseDateTime = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = function parseDateTime(date, time) {
		const day = date & 31;
		const month = date >> 5 & 15;
		const year = (date >> 9 & 127) + 1980;
		const seconds = time ? (time & 31) * 2 : 0;
		const minutes = time ? time >> 5 & 63 : 0;
		const hours = time ? time >> 11 : 0;
		return new Date(Date.UTC(year, month - 1, day, hours, minutes, seconds));
	};
}));
//#endregion
//#region node_modules/unzipper/lib/parse.js
var require_parse = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var util = __require("node:util");
	var zlib$1 = __require("node:zlib");
	var Stream$4 = __require("node:stream");
	var PullStream = require_PullStream();
	var NoopStream = require_NoopStream();
	var BufferStream = require_BufferStream();
	var parseExtraField = require_parseExtraField();
	var parseDateTime = require_parseDateTime();
	var pipeline = Stream$4.pipeline;
	var parseBuffer = require_parseBuffer();
	var endDirectorySignature = Buffer.alloc(4);
	endDirectorySignature.writeUInt32LE(101010256, 0);
	function Parse(opts) {
		if (!(this instanceof Parse)) return new Parse(opts);
		const self = this;
		self._opts = opts || { verbose: false };
		PullStream.call(self, self._opts);
		self.on("finish", function() {
			self.emit("end");
			self.emit("close");
		});
		self._readRecord().catch(function(e) {
			if (!self.__emittedError || self.__emittedError !== e) self.emit("error", e);
		});
	}
	util.inherits(Parse, PullStream);
	Parse.prototype._readRecord = function() {
		const self = this;
		return self.pull(4).then(function(data) {
			if (data.length === 0) return;
			const signature = data.readUInt32LE(0);
			if (signature === 875721283) return self._readCrxHeader();
			if (signature === 67324752) return self._readFile();
			else if (signature === 33639248) {
				self.reachedCD = true;
				return self._readCentralDirectoryFileHeader();
			} else if (signature === 101010256) return self._readEndOfCentralDirectoryRecord();
			else if (self.reachedCD) return self.pull(endDirectorySignature, true).then(function() {
				return self._readEndOfCentralDirectoryRecord();
			});
			else self.emit("error", /* @__PURE__ */ new Error("invalid signature: 0x" + signature.toString(16)));
		}).then((function(loop) {
			if (loop) return self._readRecord();
		}));
	};
	Parse.prototype._readCrxHeader = function() {
		const self = this;
		return self.pull(12).then(function(data) {
			self.crxHeader = parseBuffer.parse(data, [
				["version", 4],
				["pubKeyLength", 4],
				["signatureLength", 4]
			]);
			return self.pull(self.crxHeader.pubKeyLength + self.crxHeader.signatureLength);
		}).then(function(data) {
			self.crxHeader.publicKey = data.slice(0, self.crxHeader.pubKeyLength);
			self.crxHeader.signature = data.slice(self.crxHeader.pubKeyLength);
			self.emit("crx-header", self.crxHeader);
			return true;
		});
	};
	Parse.prototype._readFile = function() {
		const self = this;
		return self.pull(26).then(function(data) {
			const vars = parseBuffer.parse(data, [
				["versionsNeededToExtract", 2],
				["flags", 2],
				["compressionMethod", 2],
				["lastModifiedTime", 2],
				["lastModifiedDate", 2],
				["crc32", 4],
				["compressedSize", 4],
				["uncompressedSize", 4],
				["fileNameLength", 2],
				["extraFieldLength", 2]
			]);
			vars.lastModifiedDateTime = parseDateTime(vars.lastModifiedDate, vars.lastModifiedTime);
			if (self.crxHeader) vars.crxHeader = self.crxHeader;
			return self.pull(vars.fileNameLength).then(function(fileNameBuffer) {
				const fileName = fileNameBuffer.toString("utf8");
				const entry = Stream$4.PassThrough();
				let __autodraining = false;
				entry.autodrain = function() {
					__autodraining = true;
					const draining = entry.pipe(NoopStream());
					draining.promise = function() {
						return new Promise(function(resolve, reject) {
							draining.on("finish", resolve);
							draining.on("error", reject);
						});
					};
					return draining;
				};
				entry.buffer = function() {
					return BufferStream(entry);
				};
				entry.path = fileName;
				entry.props = {};
				entry.props.path = fileName;
				entry.props.pathBuffer = fileNameBuffer;
				entry.props.flags = { "isUnicode": (vars.flags & 2048) != 0 };
				entry.type = vars.uncompressedSize === 0 && /[/\\]$/.test(fileName) ? "Directory" : "File";
				if (self._opts.verbose) {
					if (entry.type === "Directory") console.log("   creating:", fileName);
					else if (entry.type === "File") if (vars.compressionMethod === 0) console.log(" extracting:", fileName);
					else console.log("  inflating:", fileName);
				}
				return self.pull(vars.extraFieldLength).then(function(extraField) {
					const extra = parseExtraField(extraField, vars);
					entry.vars = vars;
					entry.extra = extra;
					if (self._opts.forceStream) self.push(entry);
					else {
						self.emit("entry", entry);
						if (self._readableState.pipesCount || self._readableState.pipes && self._readableState.pipes.length) self.push(entry);
					}
					if (self._opts.verbose) console.log({
						filename: fileName,
						vars,
						extra
					});
					const fileSizeKnown = !(vars.flags & 8) || vars.compressedSize > 0;
					let eof;
					entry.__autodraining = __autodraining;
					const inflater = vars.compressionMethod && !__autodraining ? zlib$1.createInflateRaw() : Stream$4.PassThrough();
					if (fileSizeKnown) {
						entry.size = vars.uncompressedSize;
						eof = vars.compressedSize;
					} else {
						eof = Buffer.alloc(4);
						eof.writeUInt32LE(134695760, 0);
					}
					return new Promise(function(resolve, reject) {
						pipeline(self.stream(eof), inflater, entry, function(err) {
							if (err) return reject(err);
							return fileSizeKnown ? resolve(fileSizeKnown) : self._processDataDescriptor(entry).then(resolve).catch(reject);
						});
					});
				});
			});
		});
	};
	Parse.prototype._processDataDescriptor = function(entry) {
		return this.pull(16).then(function(data) {
			entry.size = parseBuffer.parse(data, [
				["dataDescriptorSignature", 4],
				["crc32", 4],
				["compressedSize", 4],
				["uncompressedSize", 4]
			]).uncompressedSize;
			return true;
		});
	};
	Parse.prototype._readCentralDirectoryFileHeader = function() {
		const self = this;
		return self.pull(42).then(function(data) {
			const vars = parseBuffer.parse(data, [
				["versionMadeBy", 2],
				["versionsNeededToExtract", 2],
				["flags", 2],
				["compressionMethod", 2],
				["lastModifiedTime", 2],
				["lastModifiedDate", 2],
				["crc32", 4],
				["compressedSize", 4],
				["uncompressedSize", 4],
				["fileNameLength", 2],
				["extraFieldLength", 2],
				["fileCommentLength", 2],
				["diskNumber", 2],
				["internalFileAttributes", 2],
				["externalFileAttributes", 4],
				["offsetToLocalFileHeader", 4]
			]);
			return self.pull(vars.fileNameLength).then(function(fileName) {
				vars.fileName = fileName.toString("utf8");
				return self.pull(vars.extraFieldLength);
			}).then(function() {
				return self.pull(vars.fileCommentLength);
			}).then(function() {
				return true;
			});
		});
	};
	Parse.prototype._readEndOfCentralDirectoryRecord = function() {
		const self = this;
		return self.pull(18).then(function(data) {
			const vars = parseBuffer.parse(data, [
				["diskNumber", 2],
				["diskStart", 2],
				["numberOfRecordsOnDisk", 2],
				["numberOfRecords", 2],
				["sizeOfCentralDirectory", 4],
				["offsetToStartOfCentralDirectory", 4],
				["commentLength", 2]
			]);
			return self.pull(vars.commentLength).then(function() {
				self.end();
				self.push(null);
			});
		});
	};
	Parse.prototype.promise = function() {
		const self = this;
		return new Promise(function(resolve, reject) {
			self.on("finish", resolve);
			self.on("error", reject);
		});
	};
	module.exports = Parse;
}));
//#endregion
//#region node_modules/unzipper/lib/parseOne.js
var require_parseOne = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Stream$3 = __require("node:stream");
	var Parse = require_parse();
	var duplexer2 = require_duplexer2();
	var BufferStream = require_BufferStream();
	function parseOne(match, opts) {
		const inStream = Stream$3.PassThrough({ objectMode: true });
		const outStream = Stream$3.PassThrough();
		const transform = Stream$3.Transform({ objectMode: true });
		const re = match instanceof RegExp ? match : match && new RegExp(match);
		let found;
		transform._transform = function(entry, e, cb) {
			if (found || re && !re.exec(entry.path)) {
				entry.autodrain();
				return cb();
			} else {
				found = true;
				out.emit("entry", entry);
				entry.on("error", function(e) {
					outStream.emit("error", e);
				});
				entry.pipe(outStream).on("error", function(err) {
					cb(err);
				}).on("finish", function(d) {
					cb(null, d);
				});
			}
		};
		inStream.pipe(Parse(opts)).on("error", function(err) {
			outStream.emit("error", err);
		}).pipe(transform).on("error", Object).on("finish", function() {
			if (!found) outStream.emit("error", /* @__PURE__ */ new Error("PATTERN_NOT_FOUND"));
			else outStream.end();
		});
		const out = duplexer2(inStream, outStream);
		out.buffer = function() {
			return BufferStream(outStream);
		};
		return out;
	}
	module.exports = parseOne;
}));
//#endregion
//#region node_modules/universalify/index.js
var require_universalify = /* @__PURE__ */ __commonJSMin(((exports) => {
	exports.fromCallback = function(fn) {
		return Object.defineProperty(function(...args) {
			if (typeof args[args.length - 1] === "function") fn.apply(this, args);
			else return new Promise((resolve, reject) => {
				args.push((err, res) => err != null ? reject(err) : resolve(res));
				fn.apply(this, args);
			});
		}, "name", { value: fn.name });
	};
	exports.fromPromise = function(fn) {
		return Object.defineProperty(function(...args) {
			const cb = args[args.length - 1];
			if (typeof cb !== "function") return fn.apply(this, args);
			else {
				args.pop();
				fn.apply(this, args).then((r) => cb(null, r), cb);
			}
		}, "name", { value: fn.name });
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/fs/index.js
var require_fs = /* @__PURE__ */ __commonJSMin(((exports) => {
	var u = require_universalify().fromCallback;
	var fs = require_graceful_fs();
	var api = [
		"access",
		"appendFile",
		"chmod",
		"chown",
		"close",
		"copyFile",
		"cp",
		"fchmod",
		"fchown",
		"fdatasync",
		"fstat",
		"fsync",
		"ftruncate",
		"futimes",
		"glob",
		"lchmod",
		"lchown",
		"lutimes",
		"link",
		"lstat",
		"mkdir",
		"mkdtemp",
		"open",
		"opendir",
		"readdir",
		"readFile",
		"readlink",
		"realpath",
		"rename",
		"rm",
		"rmdir",
		"stat",
		"statfs",
		"symlink",
		"truncate",
		"unlink",
		"utimes",
		"writeFile"
	].filter((key) => {
		return typeof fs[key] === "function";
	});
	Object.assign(exports, fs);
	api.forEach((method) => {
		exports[method] = u(fs[method]);
	});
	exports.exists = function(filename, callback) {
		if (typeof callback === "function") return fs.exists(filename, callback);
		return new Promise((resolve) => {
			return fs.exists(filename, resolve);
		});
	};
	exports.read = function(fd, buffer, offset, length, position, callback) {
		if (typeof callback === "function") return fs.read(fd, buffer, offset, length, position, callback);
		return new Promise((resolve, reject) => {
			fs.read(fd, buffer, offset, length, position, (err, bytesRead, buffer) => {
				if (err) return reject(err);
				resolve({
					bytesRead,
					buffer
				});
			});
		});
	};
	exports.write = function(fd, buffer, ...args) {
		if (typeof args[args.length - 1] === "function") return fs.write(fd, buffer, ...args);
		return new Promise((resolve, reject) => {
			fs.write(fd, buffer, ...args, (err, bytesWritten, buffer) => {
				if (err) return reject(err);
				resolve({
					bytesWritten,
					buffer
				});
			});
		});
	};
	exports.readv = function(fd, buffers, ...args) {
		if (typeof args[args.length - 1] === "function") return fs.readv(fd, buffers, ...args);
		return new Promise((resolve, reject) => {
			fs.readv(fd, buffers, ...args, (err, bytesRead, buffers) => {
				if (err) return reject(err);
				resolve({
					bytesRead,
					buffers
				});
			});
		});
	};
	exports.writev = function(fd, buffers, ...args) {
		if (typeof args[args.length - 1] === "function") return fs.writev(fd, buffers, ...args);
		return new Promise((resolve, reject) => {
			fs.writev(fd, buffers, ...args, (err, bytesWritten, buffers) => {
				if (err) return reject(err);
				resolve({
					bytesWritten,
					buffers
				});
			});
		});
	};
	if (typeof fs.realpath.native === "function") exports.realpath.native = u(fs.realpath.native);
	else processModule.emitWarning("fs.realpath.native is not a function. Is fs being monkey-patched?", "Warning", "fs-extra-WARN0003");
}));
//#endregion
//#region node_modules/fs-extra/lib/mkdirs/utils.js
var require_utils$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var path$14 = __require("node:path");
	module.exports.checkPath = function checkPath(pth) {
		if (processModule.platform === "win32") {
			if (/[<>:"|?*]/.test(pth.replace(path$14.parse(pth).root, ""))) {
				const error = /* @__PURE__ */ new Error(`Path contains invalid characters: ${pth}`);
				error.code = "EINVAL";
				throw error;
			}
		}
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/mkdirs/make-dir.js
var require_make_dir = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fs = require_fs();
	var { checkPath } = require_utils$1();
	var getMode = (options) => {
		const defaults = { mode: 511 };
		if (typeof options === "number") return options;
		return {
			...defaults,
			...options
		}.mode;
	};
	module.exports.makeDir = async (dir, options) => {
		checkPath(dir);
		return fs.mkdir(dir, {
			mode: getMode(options),
			recursive: true
		});
	};
	module.exports.makeDirSync = (dir, options) => {
		checkPath(dir);
		return fs.mkdirSync(dir, {
			mode: getMode(options),
			recursive: true
		});
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/mkdirs/index.js
var require_mkdirs = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var u = require_universalify().fromPromise;
	var { makeDir: _makeDir, makeDirSync } = require_make_dir();
	var makeDir = u(_makeDir);
	module.exports = {
		mkdirs: makeDir,
		mkdirsSync: makeDirSync,
		mkdirp: makeDir,
		mkdirpSync: makeDirSync,
		ensureDir: makeDir,
		ensureDirSync: makeDirSync
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/path-exists/index.js
var require_path_exists = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var u = require_universalify().fromPromise;
	var fs = require_fs();
	function pathExists(path) {
		return fs.access(path).then(() => true).catch(() => false);
	}
	module.exports = {
		pathExists: u(pathExists),
		pathExistsSync: fs.existsSync
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/util/utimes.js
var require_utimes = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fs = require_fs();
	var u = require_universalify().fromPromise;
	async function utimesMillis(path, atime, mtime) {
		const fd = await fs.open(path, "r+");
		let closeErr = null;
		try {
			await fs.futimes(fd, atime, mtime);
		} finally {
			try {
				await fs.close(fd);
			} catch (e) {
				closeErr = e;
			}
		}
		if (closeErr) throw closeErr;
	}
	function utimesMillisSync(path, atime, mtime) {
		const fd = fs.openSync(path, "r+");
		fs.futimesSync(fd, atime, mtime);
		return fs.closeSync(fd);
	}
	module.exports = {
		utimesMillis: u(utimesMillis),
		utimesMillisSync
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/util/stat.js
var require_stat = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fs = require_fs();
	var path$13 = __require("node:path");
	var u = require_universalify().fromPromise;
	function getStats(src, dest, opts) {
		const statFunc = opts.dereference ? (file) => fs.stat(file, { bigint: true }) : (file) => fs.lstat(file, { bigint: true });
		return Promise.all([statFunc(src), statFunc(dest).catch((err) => {
			if (err.code === "ENOENT") return null;
			throw err;
		})]).then(([srcStat, destStat]) => ({
			srcStat,
			destStat
		}));
	}
	function getStatsSync(src, dest, opts) {
		let destStat;
		const statFunc = opts.dereference ? (file) => fs.statSync(file, { bigint: true }) : (file) => fs.lstatSync(file, { bigint: true });
		const srcStat = statFunc(src);
		try {
			destStat = statFunc(dest);
		} catch (err) {
			if (err.code === "ENOENT") return {
				srcStat,
				destStat: null
			};
			throw err;
		}
		return {
			srcStat,
			destStat
		};
	}
	async function checkPaths(src, dest, funcName, opts) {
		const { srcStat, destStat } = await getStats(src, dest, opts);
		if (destStat) {
			if (areIdentical(srcStat, destStat)) {
				const srcBaseName = path$13.basename(src);
				const destBaseName = path$13.basename(dest);
				if (funcName === "move" && srcBaseName !== destBaseName && srcBaseName.toLowerCase() === destBaseName.toLowerCase()) return {
					srcStat,
					destStat,
					isChangingCase: true
				};
				throw new Error("Source and destination must not be the same.");
			}
			if (srcStat.isDirectory() && !destStat.isDirectory()) throw new Error(`Cannot overwrite non-directory '${dest}' with directory '${src}'.`);
			if (!srcStat.isDirectory() && destStat.isDirectory()) throw new Error(`Cannot overwrite directory '${dest}' with non-directory '${src}'.`);
		}
		if (srcStat.isDirectory() && isSrcSubdir(src, dest)) throw new Error(errMsg(src, dest, funcName));
		return {
			srcStat,
			destStat
		};
	}
	function checkPathsSync(src, dest, funcName, opts) {
		const { srcStat, destStat } = getStatsSync(src, dest, opts);
		if (destStat) {
			if (areIdentical(srcStat, destStat)) {
				const srcBaseName = path$13.basename(src);
				const destBaseName = path$13.basename(dest);
				if (funcName === "move" && srcBaseName !== destBaseName && srcBaseName.toLowerCase() === destBaseName.toLowerCase()) return {
					srcStat,
					destStat,
					isChangingCase: true
				};
				throw new Error("Source and destination must not be the same.");
			}
			if (srcStat.isDirectory() && !destStat.isDirectory()) throw new Error(`Cannot overwrite non-directory '${dest}' with directory '${src}'.`);
			if (!srcStat.isDirectory() && destStat.isDirectory()) throw new Error(`Cannot overwrite directory '${dest}' with non-directory '${src}'.`);
		}
		if (srcStat.isDirectory() && isSrcSubdir(src, dest)) throw new Error(errMsg(src, dest, funcName));
		return {
			srcStat,
			destStat
		};
	}
	async function checkParentPaths(src, srcStat, dest, funcName) {
		const srcParent = path$13.resolve(path$13.dirname(src));
		const destParent = path$13.resolve(path$13.dirname(dest));
		if (destParent === srcParent || destParent === path$13.parse(destParent).root) return;
		let destStat;
		try {
			destStat = await fs.stat(destParent, { bigint: true });
		} catch (err) {
			if (err.code === "ENOENT") return;
			throw err;
		}
		if (areIdentical(srcStat, destStat)) throw new Error(errMsg(src, dest, funcName));
		return checkParentPaths(src, srcStat, destParent, funcName);
	}
	function checkParentPathsSync(src, srcStat, dest, funcName) {
		const srcParent = path$13.resolve(path$13.dirname(src));
		const destParent = path$13.resolve(path$13.dirname(dest));
		if (destParent === srcParent || destParent === path$13.parse(destParent).root) return;
		let destStat;
		try {
			destStat = fs.statSync(destParent, { bigint: true });
		} catch (err) {
			if (err.code === "ENOENT") return;
			throw err;
		}
		if (areIdentical(srcStat, destStat)) throw new Error(errMsg(src, dest, funcName));
		return checkParentPathsSync(src, srcStat, destParent, funcName);
	}
	function areIdentical(srcStat, destStat) {
		return destStat.ino !== void 0 && destStat.dev !== void 0 && destStat.ino === srcStat.ino && destStat.dev === srcStat.dev;
	}
	function isSrcSubdir(src, dest) {
		const srcArr = path$13.resolve(src).split(path$13.sep).filter((i) => i);
		const destArr = path$13.resolve(dest).split(path$13.sep).filter((i) => i);
		return srcArr.every((cur, i) => destArr[i] === cur);
	}
	function errMsg(src, dest, funcName) {
		return `Cannot ${funcName} '${src}' to a subdirectory of itself, '${dest}'.`;
	}
	module.exports = {
		checkPaths: u(checkPaths),
		checkPathsSync,
		checkParentPaths: u(checkParentPaths),
		checkParentPathsSync,
		isSrcSubdir,
		areIdentical
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/copy/copy.js
var require_copy$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fs = require_fs();
	var path$12 = __require("node:path");
	var { mkdirs } = require_mkdirs();
	var { pathExists } = require_path_exists();
	var { utimesMillis } = require_utimes();
	var stat = require_stat();
	async function copy(src, dest, opts = {}) {
		if (typeof opts === "function") opts = { filter: opts };
		opts.clobber = "clobber" in opts ? !!opts.clobber : true;
		opts.overwrite = "overwrite" in opts ? !!opts.overwrite : opts.clobber;
		if (opts.preserveTimestamps && processModule.arch === "ia32") processModule.emitWarning("Using the preserveTimestamps option in 32-bit node is not recommended;\n\n	see https://github.com/jprichardson/node-fs-extra/issues/269", "Warning", "fs-extra-WARN0001");
		const { srcStat, destStat } = await stat.checkPaths(src, dest, "copy", opts);
		await stat.checkParentPaths(src, srcStat, dest, "copy");
		if (!await runFilter(src, dest, opts)) return;
		const destParent = path$12.dirname(dest);
		if (!await pathExists(destParent)) await mkdirs(destParent);
		await getStatsAndPerformCopy(destStat, src, dest, opts);
	}
	async function runFilter(src, dest, opts) {
		if (!opts.filter) return true;
		return opts.filter(src, dest);
	}
	async function getStatsAndPerformCopy(destStat, src, dest, opts) {
		const srcStat = await (opts.dereference ? fs.stat : fs.lstat)(src);
		if (srcStat.isDirectory()) return onDir(srcStat, destStat, src, dest, opts);
		if (srcStat.isFile() || srcStat.isCharacterDevice() || srcStat.isBlockDevice()) return onFile(srcStat, destStat, src, dest, opts);
		if (srcStat.isSymbolicLink()) return onLink(destStat, src, dest, opts);
		if (srcStat.isSocket()) throw new Error(`Cannot copy a socket file: ${src}`);
		if (srcStat.isFIFO()) throw new Error(`Cannot copy a FIFO pipe: ${src}`);
		throw new Error(`Unknown file: ${src}`);
	}
	async function onFile(srcStat, destStat, src, dest, opts) {
		if (!destStat) return copyFile(srcStat, src, dest, opts);
		if (opts.overwrite) {
			await fs.unlink(dest);
			return copyFile(srcStat, src, dest, opts);
		}
		if (opts.errorOnExist) throw new Error(`'${dest}' already exists`);
	}
	async function copyFile(srcStat, src, dest, opts) {
		await fs.copyFile(src, dest);
		if (opts.preserveTimestamps) {
			if (fileIsNotWritable(srcStat.mode)) await makeFileWritable(dest, srcStat.mode);
			const updatedSrcStat = await fs.stat(src);
			await utimesMillis(dest, updatedSrcStat.atime, updatedSrcStat.mtime);
		}
		return fs.chmod(dest, srcStat.mode);
	}
	function fileIsNotWritable(srcMode) {
		return (srcMode & 128) === 0;
	}
	function makeFileWritable(dest, srcMode) {
		return fs.chmod(dest, srcMode | 128);
	}
	async function onDir(srcStat, destStat, src, dest, opts) {
		if (!destStat) await fs.mkdir(dest);
		const promises = [];
		for await (const item of await fs.opendir(src)) {
			const srcItem = path$12.join(src, item.name);
			const destItem = path$12.join(dest, item.name);
			promises.push(runFilter(srcItem, destItem, opts).then((include) => {
				if (include) return stat.checkPaths(srcItem, destItem, "copy", opts).then(({ destStat }) => {
					return getStatsAndPerformCopy(destStat, srcItem, destItem, opts);
				});
			}));
		}
		await Promise.all(promises);
		if (!destStat) await fs.chmod(dest, srcStat.mode);
	}
	async function onLink(destStat, src, dest, opts) {
		let resolvedSrc = await fs.readlink(src);
		if (opts.dereference) resolvedSrc = path$12.resolve(processModule.cwd(), resolvedSrc);
		if (!destStat) return fs.symlink(resolvedSrc, dest);
		let resolvedDest = null;
		try {
			resolvedDest = await fs.readlink(dest);
		} catch (e) {
			if (e.code === "EINVAL" || e.code === "UNKNOWN") return fs.symlink(resolvedSrc, dest);
			throw e;
		}
		if (opts.dereference) resolvedDest = path$12.resolve(processModule.cwd(), resolvedDest);
		if (stat.isSrcSubdir(resolvedSrc, resolvedDest)) throw new Error(`Cannot copy '${resolvedSrc}' to a subdirectory of itself, '${resolvedDest}'.`);
		if (stat.isSrcSubdir(resolvedDest, resolvedSrc)) throw new Error(`Cannot overwrite '${resolvedDest}' with '${resolvedSrc}'.`);
		await fs.unlink(dest);
		return fs.symlink(resolvedSrc, dest);
	}
	module.exports = copy;
}));
//#endregion
//#region node_modules/fs-extra/lib/copy/copy-sync.js
var require_copy_sync = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fs = require_graceful_fs();
	var path$11 = __require("node:path");
	var mkdirsSync = require_mkdirs().mkdirsSync;
	var utimesMillisSync = require_utimes().utimesMillisSync;
	var stat = require_stat();
	function copySync(src, dest, opts) {
		if (typeof opts === "function") opts = { filter: opts };
		opts = opts || {};
		opts.clobber = "clobber" in opts ? !!opts.clobber : true;
		opts.overwrite = "overwrite" in opts ? !!opts.overwrite : opts.clobber;
		if (opts.preserveTimestamps && processModule.arch === "ia32") processModule.emitWarning("Using the preserveTimestamps option in 32-bit node is not recommended;\n\n	see https://github.com/jprichardson/node-fs-extra/issues/269", "Warning", "fs-extra-WARN0002");
		const { srcStat, destStat } = stat.checkPathsSync(src, dest, "copy", opts);
		stat.checkParentPathsSync(src, srcStat, dest, "copy");
		if (opts.filter && !opts.filter(src, dest)) return;
		const destParent = path$11.dirname(dest);
		if (!fs.existsSync(destParent)) mkdirsSync(destParent);
		return getStats(destStat, src, dest, opts);
	}
	function getStats(destStat, src, dest, opts) {
		const srcStat = (opts.dereference ? fs.statSync : fs.lstatSync)(src);
		if (srcStat.isDirectory()) return onDir(srcStat, destStat, src, dest, opts);
		else if (srcStat.isFile() || srcStat.isCharacterDevice() || srcStat.isBlockDevice()) return onFile(srcStat, destStat, src, dest, opts);
		else if (srcStat.isSymbolicLink()) return onLink(destStat, src, dest, opts);
		else if (srcStat.isSocket()) throw new Error(`Cannot copy a socket file: ${src}`);
		else if (srcStat.isFIFO()) throw new Error(`Cannot copy a FIFO pipe: ${src}`);
		throw new Error(`Unknown file: ${src}`);
	}
	function onFile(srcStat, destStat, src, dest, opts) {
		if (!destStat) return copyFile(srcStat, src, dest, opts);
		return mayCopyFile(srcStat, src, dest, opts);
	}
	function mayCopyFile(srcStat, src, dest, opts) {
		if (opts.overwrite) {
			fs.unlinkSync(dest);
			return copyFile(srcStat, src, dest, opts);
		} else if (opts.errorOnExist) throw new Error(`'${dest}' already exists`);
	}
	function copyFile(srcStat, src, dest, opts) {
		fs.copyFileSync(src, dest);
		if (opts.preserveTimestamps) handleTimestamps(srcStat.mode, src, dest);
		return setDestMode(dest, srcStat.mode);
	}
	function handleTimestamps(srcMode, src, dest) {
		if (fileIsNotWritable(srcMode)) makeFileWritable(dest, srcMode);
		return setDestTimestamps(src, dest);
	}
	function fileIsNotWritable(srcMode) {
		return (srcMode & 128) === 0;
	}
	function makeFileWritable(dest, srcMode) {
		return setDestMode(dest, srcMode | 128);
	}
	function setDestMode(dest, srcMode) {
		return fs.chmodSync(dest, srcMode);
	}
	function setDestTimestamps(src, dest) {
		const updatedSrcStat = fs.statSync(src);
		return utimesMillisSync(dest, updatedSrcStat.atime, updatedSrcStat.mtime);
	}
	function onDir(srcStat, destStat, src, dest, opts) {
		if (!destStat) return mkDirAndCopy(srcStat.mode, src, dest, opts);
		return copyDir(src, dest, opts);
	}
	function mkDirAndCopy(srcMode, src, dest, opts) {
		fs.mkdirSync(dest);
		copyDir(src, dest, opts);
		return setDestMode(dest, srcMode);
	}
	function copyDir(src, dest, opts) {
		const dir = fs.opendirSync(src);
		try {
			let dirent;
			while ((dirent = dir.readSync()) !== null) copyDirItem(dirent.name, src, dest, opts);
		} finally {
			dir.closeSync();
		}
	}
	function copyDirItem(item, src, dest, opts) {
		const srcItem = path$11.join(src, item);
		const destItem = path$11.join(dest, item);
		if (opts.filter && !opts.filter(srcItem, destItem)) return;
		const { destStat } = stat.checkPathsSync(srcItem, destItem, "copy", opts);
		return getStats(destStat, srcItem, destItem, opts);
	}
	function onLink(destStat, src, dest, opts) {
		let resolvedSrc = fs.readlinkSync(src);
		if (opts.dereference) resolvedSrc = path$11.resolve(processModule.cwd(), resolvedSrc);
		if (!destStat) return fs.symlinkSync(resolvedSrc, dest);
		else {
			let resolvedDest;
			try {
				resolvedDest = fs.readlinkSync(dest);
			} catch (err) {
				if (err.code === "EINVAL" || err.code === "UNKNOWN") return fs.symlinkSync(resolvedSrc, dest);
				throw err;
			}
			if (opts.dereference) resolvedDest = path$11.resolve(processModule.cwd(), resolvedDest);
			if (stat.isSrcSubdir(resolvedSrc, resolvedDest)) throw new Error(`Cannot copy '${resolvedSrc}' to a subdirectory of itself, '${resolvedDest}'.`);
			if (stat.isSrcSubdir(resolvedDest, resolvedSrc)) throw new Error(`Cannot overwrite '${resolvedDest}' with '${resolvedSrc}'.`);
			return copyLink(resolvedSrc, dest);
		}
	}
	function copyLink(resolvedSrc, dest) {
		fs.unlinkSync(dest);
		return fs.symlinkSync(resolvedSrc, dest);
	}
	module.exports = copySync;
}));
//#endregion
//#region node_modules/fs-extra/lib/copy/index.js
var require_copy = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var u = require_universalify().fromPromise;
	module.exports = {
		copy: u(require_copy$1()),
		copySync: require_copy_sync()
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/remove/index.js
var require_remove = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fs = require_graceful_fs();
	var u = require_universalify().fromCallback;
	function remove(path, callback) {
		fs.rm(path, {
			recursive: true,
			force: true
		}, callback);
	}
	function removeSync(path) {
		fs.rmSync(path, {
			recursive: true,
			force: true
		});
	}
	module.exports = {
		remove: u(remove),
		removeSync
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/empty/index.js
var require_empty = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var u = require_universalify().fromPromise;
	var fs = require_fs();
	var path$10 = __require("node:path");
	var mkdir = require_mkdirs();
	var remove = require_remove();
	var emptyDir = u(async function emptyDir(dir) {
		let items;
		try {
			items = await fs.readdir(dir);
		} catch {
			return mkdir.mkdirs(dir);
		}
		return Promise.all(items.map((item) => remove.remove(path$10.join(dir, item))));
	});
	function emptyDirSync(dir) {
		let items;
		try {
			items = fs.readdirSync(dir);
		} catch {
			return mkdir.mkdirsSync(dir);
		}
		items.forEach((item) => {
			item = path$10.join(dir, item);
			remove.removeSync(item);
		});
	}
	module.exports = {
		emptyDirSync,
		emptydirSync: emptyDirSync,
		emptyDir,
		emptydir: emptyDir
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/ensure/file.js
var require_file = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var u = require_universalify().fromPromise;
	var path$9 = __require("node:path");
	var fs = require_fs();
	var mkdir = require_mkdirs();
	async function createFile(file) {
		let stats;
		try {
			stats = await fs.stat(file);
		} catch {}
		if (stats && stats.isFile()) return;
		const dir = path$9.dirname(file);
		let dirStats = null;
		try {
			dirStats = await fs.stat(dir);
		} catch (err) {
			if (err.code === "ENOENT") {
				await mkdir.mkdirs(dir);
				await fs.writeFile(file, "");
				return;
			} else throw err;
		}
		if (dirStats.isDirectory()) await fs.writeFile(file, "");
		else await fs.readdir(dir);
	}
	function createFileSync(file) {
		let stats;
		try {
			stats = fs.statSync(file);
		} catch {}
		if (stats && stats.isFile()) return;
		const dir = path$9.dirname(file);
		try {
			if (!fs.statSync(dir).isDirectory()) fs.readdirSync(dir);
		} catch (err) {
			if (err && err.code === "ENOENT") mkdir.mkdirsSync(dir);
			else throw err;
		}
		fs.writeFileSync(file, "");
	}
	module.exports = {
		createFile: u(createFile),
		createFileSync
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/ensure/link.js
var require_link = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var u = require_universalify().fromPromise;
	var path$8 = __require("node:path");
	var fs = require_fs();
	var mkdir = require_mkdirs();
	var { pathExists } = require_path_exists();
	var { areIdentical } = require_stat();
	async function createLink(srcpath, dstpath) {
		let dstStat;
		try {
			dstStat = await fs.lstat(dstpath);
		} catch {}
		let srcStat;
		try {
			srcStat = await fs.lstat(srcpath);
		} catch (err) {
			err.message = err.message.replace("lstat", "ensureLink");
			throw err;
		}
		if (dstStat && areIdentical(srcStat, dstStat)) return;
		const dir = path$8.dirname(dstpath);
		if (!await pathExists(dir)) await mkdir.mkdirs(dir);
		await fs.link(srcpath, dstpath);
	}
	function createLinkSync(srcpath, dstpath) {
		let dstStat;
		try {
			dstStat = fs.lstatSync(dstpath);
		} catch {}
		try {
			const srcStat = fs.lstatSync(srcpath);
			if (dstStat && areIdentical(srcStat, dstStat)) return;
		} catch (err) {
			err.message = err.message.replace("lstat", "ensureLink");
			throw err;
		}
		const dir = path$8.dirname(dstpath);
		if (fs.existsSync(dir)) return fs.linkSync(srcpath, dstpath);
		mkdir.mkdirsSync(dir);
		return fs.linkSync(srcpath, dstpath);
	}
	module.exports = {
		createLink: u(createLink),
		createLinkSync
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/ensure/symlink-paths.js
var require_symlink_paths = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var path$7 = __require("node:path");
	var fs = require_fs();
	var { pathExists } = require_path_exists();
	var u = require_universalify().fromPromise;
	/**
	* Function that returns two types of paths, one relative to symlink, and one
	* relative to the current working directory. Checks if path is absolute or
	* relative. If the path is relative, this function checks if the path is
	* relative to symlink or relative to current working directory. This is an
	* initiative to find a smarter `srcpath` to supply when building symlinks.
	* This allows you to determine which path to use out of one of three possible
	* types of source paths. The first is an absolute path. This is detected by
	* `path.isAbsolute()`. When an absolute path is provided, it is checked to
	* see if it exists. If it does it's used, if not an error is returned
	* (callback)/ thrown (sync). The other two options for `srcpath` are a
	* relative url. By default Node's `fs.symlink` works by creating a symlink
	* using `dstpath` and expects the `srcpath` to be relative to the newly
	* created symlink. If you provide a `srcpath` that does not exist on the file
	* system it results in a broken symlink. To minimize this, the function
	* checks to see if the 'relative to symlink' source file exists, and if it
	* does it will use it. If it does not, it checks if there's a file that
	* exists that is relative to the current working directory, if does its used.
	* This preserves the expectations of the original fs.symlink spec and adds
	* the ability to pass in `relative to current working direcotry` paths.
	*/
	async function symlinkPaths(srcpath, dstpath) {
		if (path$7.isAbsolute(srcpath)) {
			try {
				await fs.lstat(srcpath);
			} catch (err) {
				err.message = err.message.replace("lstat", "ensureSymlink");
				throw err;
			}
			return {
				toCwd: srcpath,
				toDst: srcpath
			};
		}
		const dstdir = path$7.dirname(dstpath);
		const relativeToDst = path$7.join(dstdir, srcpath);
		if (await pathExists(relativeToDst)) return {
			toCwd: relativeToDst,
			toDst: srcpath
		};
		try {
			await fs.lstat(srcpath);
		} catch (err) {
			err.message = err.message.replace("lstat", "ensureSymlink");
			throw err;
		}
		return {
			toCwd: srcpath,
			toDst: path$7.relative(dstdir, srcpath)
		};
	}
	function symlinkPathsSync(srcpath, dstpath) {
		if (path$7.isAbsolute(srcpath)) {
			if (!fs.existsSync(srcpath)) throw new Error("absolute srcpath does not exist");
			return {
				toCwd: srcpath,
				toDst: srcpath
			};
		}
		const dstdir = path$7.dirname(dstpath);
		const relativeToDst = path$7.join(dstdir, srcpath);
		if (fs.existsSync(relativeToDst)) return {
			toCwd: relativeToDst,
			toDst: srcpath
		};
		if (!fs.existsSync(srcpath)) throw new Error("relative srcpath does not exist");
		return {
			toCwd: srcpath,
			toDst: path$7.relative(dstdir, srcpath)
		};
	}
	module.exports = {
		symlinkPaths: u(symlinkPaths),
		symlinkPathsSync
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/ensure/symlink-type.js
var require_symlink_type = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fs = require_fs();
	var u = require_universalify().fromPromise;
	async function symlinkType(srcpath, type) {
		if (type) return type;
		let stats;
		try {
			stats = await fs.lstat(srcpath);
		} catch {
			return "file";
		}
		return stats && stats.isDirectory() ? "dir" : "file";
	}
	function symlinkTypeSync(srcpath, type) {
		if (type) return type;
		let stats;
		try {
			stats = fs.lstatSync(srcpath);
		} catch {
			return "file";
		}
		return stats && stats.isDirectory() ? "dir" : "file";
	}
	module.exports = {
		symlinkType: u(symlinkType),
		symlinkTypeSync
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/ensure/symlink.js
var require_symlink = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var u = require_universalify().fromPromise;
	var path$6 = __require("node:path");
	var fs = require_fs();
	var { mkdirs, mkdirsSync } = require_mkdirs();
	var { symlinkPaths, symlinkPathsSync } = require_symlink_paths();
	var { symlinkType, symlinkTypeSync } = require_symlink_type();
	var { pathExists } = require_path_exists();
	var { areIdentical } = require_stat();
	async function createSymlink(srcpath, dstpath, type) {
		let stats;
		try {
			stats = await fs.lstat(dstpath);
		} catch {}
		if (stats && stats.isSymbolicLink()) {
			const [srcStat, dstStat] = await Promise.all([fs.stat(srcpath), fs.stat(dstpath)]);
			if (areIdentical(srcStat, dstStat)) return;
		}
		const relative = await symlinkPaths(srcpath, dstpath);
		srcpath = relative.toDst;
		const toType = await symlinkType(relative.toCwd, type);
		const dir = path$6.dirname(dstpath);
		if (!await pathExists(dir)) await mkdirs(dir);
		return fs.symlink(srcpath, dstpath, toType);
	}
	function createSymlinkSync(srcpath, dstpath, type) {
		let stats;
		try {
			stats = fs.lstatSync(dstpath);
		} catch {}
		if (stats && stats.isSymbolicLink()) {
			if (areIdentical(fs.statSync(srcpath), fs.statSync(dstpath))) return;
		}
		const relative = symlinkPathsSync(srcpath, dstpath);
		srcpath = relative.toDst;
		type = symlinkTypeSync(relative.toCwd, type);
		const dir = path$6.dirname(dstpath);
		if (fs.existsSync(dir)) return fs.symlinkSync(srcpath, dstpath, type);
		mkdirsSync(dir);
		return fs.symlinkSync(srcpath, dstpath, type);
	}
	module.exports = {
		createSymlink: u(createSymlink),
		createSymlinkSync
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/ensure/index.js
var require_ensure = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { createFile, createFileSync } = require_file();
	var { createLink, createLinkSync } = require_link();
	var { createSymlink, createSymlinkSync } = require_symlink();
	module.exports = {
		createFile,
		createFileSync,
		ensureFile: createFile,
		ensureFileSync: createFileSync,
		createLink,
		createLinkSync,
		ensureLink: createLink,
		ensureLinkSync: createLinkSync,
		createSymlink,
		createSymlinkSync,
		ensureSymlink: createSymlink,
		ensureSymlinkSync: createSymlinkSync
	};
}));
//#endregion
//#region node_modules/jsonfile/utils.js
var require_utils = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function stringify(obj, { EOL = "\n", finalEOL = true, replacer = null, spaces } = {}) {
		const EOF = finalEOL ? EOL : "";
		const str = JSON.stringify(obj, replacer, spaces);
		if (str === void 0) throw new TypeError(`Converting ${typeof obj} value to JSON is not supported`);
		return str.replace(/\n/g, EOL) + EOF;
	}
	function stripBom(content) {
		if (Buffer.isBuffer(content)) content = content.toString("utf8");
		return content.replace(/^\uFEFF/, "");
	}
	module.exports = {
		stringify,
		stripBom
	};
}));
//#endregion
//#region node_modules/jsonfile/index.js
var require_jsonfile$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _fs;
	try {
		_fs = require_graceful_fs();
	} catch (_) {
		_fs = __require("node:fs");
	}
	var universalify = require_universalify();
	var { stringify, stripBom } = require_utils();
	async function _readFile(file, options = {}) {
		if (typeof options === "string") options = { encoding: options };
		const fs = options.fs || _fs;
		const shouldThrow = "throws" in options ? options.throws : true;
		let data = await universalify.fromCallback(fs.readFile)(file, options);
		data = stripBom(data);
		let obj;
		try {
			obj = JSON.parse(data, options ? options.reviver : null);
		} catch (err) {
			if (shouldThrow) {
				err.message = `${file}: ${err.message}`;
				throw err;
			} else return null;
		}
		return obj;
	}
	var readFile = universalify.fromPromise(_readFile);
	function readFileSync(file, options = {}) {
		if (typeof options === "string") options = { encoding: options };
		const fs = options.fs || _fs;
		const shouldThrow = "throws" in options ? options.throws : true;
		try {
			let content = fs.readFileSync(file, options);
			content = stripBom(content);
			return JSON.parse(content, options.reviver);
		} catch (err) {
			if (shouldThrow) {
				err.message = `${file}: ${err.message}`;
				throw err;
			} else return null;
		}
	}
	async function _writeFile(file, obj, options = {}) {
		const fs = options.fs || _fs;
		const str = stringify(obj, options);
		await universalify.fromCallback(fs.writeFile)(file, str, options);
	}
	var writeFile = universalify.fromPromise(_writeFile);
	function writeFileSync(file, obj, options = {}) {
		const fs = options.fs || _fs;
		const str = stringify(obj, options);
		return fs.writeFileSync(file, str, options);
	}
	module.exports = {
		readFile,
		readFileSync,
		writeFile,
		writeFileSync
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/json/jsonfile.js
var require_jsonfile = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var jsonFile = require_jsonfile$1();
	module.exports = {
		readJson: jsonFile.readFile,
		readJsonSync: jsonFile.readFileSync,
		writeJson: jsonFile.writeFile,
		writeJsonSync: jsonFile.writeFileSync
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/output-file/index.js
var require_output_file = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var u = require_universalify().fromPromise;
	var fs = require_fs();
	var path$5 = __require("node:path");
	var mkdir = require_mkdirs();
	var pathExists = require_path_exists().pathExists;
	async function outputFile(file, data, encoding = "utf-8") {
		const dir = path$5.dirname(file);
		if (!await pathExists(dir)) await mkdir.mkdirs(dir);
		return fs.writeFile(file, data, encoding);
	}
	function outputFileSync(file, ...args) {
		const dir = path$5.dirname(file);
		if (!fs.existsSync(dir)) mkdir.mkdirsSync(dir);
		fs.writeFileSync(file, ...args);
	}
	module.exports = {
		outputFile: u(outputFile),
		outputFileSync
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/json/output-json.js
var require_output_json = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { stringify } = require_utils();
	var { outputFile } = require_output_file();
	async function outputJson(file, data, options = {}) {
		await outputFile(file, stringify(data, options), options);
	}
	module.exports = outputJson;
}));
//#endregion
//#region node_modules/fs-extra/lib/json/output-json-sync.js
var require_output_json_sync = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { stringify } = require_utils();
	var { outputFileSync } = require_output_file();
	function outputJsonSync(file, data, options) {
		outputFileSync(file, stringify(data, options), options);
	}
	module.exports = outputJsonSync;
}));
//#endregion
//#region node_modules/fs-extra/lib/json/index.js
var require_json = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var u = require_universalify().fromPromise;
	var jsonFile = require_jsonfile();
	jsonFile.outputJson = u(require_output_json());
	jsonFile.outputJsonSync = require_output_json_sync();
	jsonFile.outputJSON = jsonFile.outputJson;
	jsonFile.outputJSONSync = jsonFile.outputJsonSync;
	jsonFile.writeJSON = jsonFile.writeJson;
	jsonFile.writeJSONSync = jsonFile.writeJsonSync;
	jsonFile.readJSON = jsonFile.readJson;
	jsonFile.readJSONSync = jsonFile.readJsonSync;
	module.exports = jsonFile;
}));
//#endregion
//#region node_modules/fs-extra/lib/move/move.js
var require_move$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fs = require_fs();
	var path$4 = __require("node:path");
	var { copy } = require_copy();
	var { remove } = require_remove();
	var { mkdirp } = require_mkdirs();
	var { pathExists } = require_path_exists();
	var stat = require_stat();
	async function move(src, dest, opts = {}) {
		const overwrite = opts.overwrite || opts.clobber || false;
		const { srcStat, isChangingCase = false } = await stat.checkPaths(src, dest, "move", opts);
		await stat.checkParentPaths(src, srcStat, dest, "move");
		const destParent = path$4.dirname(dest);
		if (path$4.parse(destParent).root !== destParent) await mkdirp(destParent);
		return doRename(src, dest, overwrite, isChangingCase);
	}
	async function doRename(src, dest, overwrite, isChangingCase) {
		if (!isChangingCase) {
			if (overwrite) await remove(dest);
			else if (await pathExists(dest)) throw new Error("dest already exists.");
		}
		try {
			await fs.rename(src, dest);
		} catch (err) {
			if (err.code !== "EXDEV") throw err;
			await moveAcrossDevice(src, dest, overwrite);
		}
	}
	async function moveAcrossDevice(src, dest, overwrite) {
		await copy(src, dest, {
			overwrite,
			errorOnExist: true,
			preserveTimestamps: true
		});
		return remove(src);
	}
	module.exports = move;
}));
//#endregion
//#region node_modules/fs-extra/lib/move/move-sync.js
var require_move_sync = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fs = require_graceful_fs();
	var path$3 = __require("node:path");
	var copySync = require_copy().copySync;
	var removeSync = require_remove().removeSync;
	var mkdirpSync = require_mkdirs().mkdirpSync;
	var stat = require_stat();
	function moveSync(src, dest, opts) {
		opts = opts || {};
		const overwrite = opts.overwrite || opts.clobber || false;
		const { srcStat, isChangingCase = false } = stat.checkPathsSync(src, dest, "move", opts);
		stat.checkParentPathsSync(src, srcStat, dest, "move");
		if (!isParentRoot(dest)) mkdirpSync(path$3.dirname(dest));
		return doRename(src, dest, overwrite, isChangingCase);
	}
	function isParentRoot(dest) {
		const parent = path$3.dirname(dest);
		return path$3.parse(parent).root === parent;
	}
	function doRename(src, dest, overwrite, isChangingCase) {
		if (isChangingCase) return rename(src, dest, overwrite);
		if (overwrite) {
			removeSync(dest);
			return rename(src, dest, overwrite);
		}
		if (fs.existsSync(dest)) throw new Error("dest already exists.");
		return rename(src, dest, overwrite);
	}
	function rename(src, dest, overwrite) {
		try {
			fs.renameSync(src, dest);
		} catch (err) {
			if (err.code !== "EXDEV") throw err;
			return moveAcrossDevice(src, dest, overwrite);
		}
	}
	function moveAcrossDevice(src, dest, overwrite) {
		copySync(src, dest, {
			overwrite,
			errorOnExist: true,
			preserveTimestamps: true
		});
		return removeSync(src);
	}
	module.exports = moveSync;
}));
//#endregion
//#region node_modules/fs-extra/lib/move/index.js
var require_move = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var u = require_universalify().fromPromise;
	module.exports = {
		move: u(require_move$1()),
		moveSync: require_move_sync()
	};
}));
//#endregion
//#region node_modules/fs-extra/lib/index.js
var require_lib = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		...require_fs(),
		...require_copy(),
		...require_empty(),
		...require_ensure(),
		...require_json(),
		...require_mkdirs(),
		...require_move(),
		...require_output_file(),
		...require_path_exists(),
		...require_remove()
	};
}));
//#endregion
//#region node_modules/unzipper/lib/extract.js
var require_extract = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = Extract;
	var Parse = require_parse();
	var fs = require_lib();
	var path$2 = __require("node:path");
	var stream = __require("node:stream");
	var duplexer2 = require_duplexer2();
	function Extract(opts) {
		opts.path = path$2.resolve(path$2.normalize(opts.path));
		const parser = new Parse(opts);
		const outStream = new stream.Writable({ objectMode: true });
		outStream._write = async function(entry, encoding, cb) {
			const extractPath = path$2.join(opts.path, entry.path.replace(/\\/g, "/"));
			const rel = path$2.relative(opts.path, extractPath);
			if (rel === "" || rel.startsWith("..") || path$2.isAbsolute(rel)) return cb();
			if (entry.type == "Directory") {
				await fs.ensureDir(extractPath);
				return cb();
			}
			await fs.ensureDir(path$2.dirname(extractPath));
			const writer = opts.getWriter ? opts.getWriter({ path: extractPath }) : fs.createWriteStream(extractPath);
			entry.pipe(writer).on("error", cb).on("close", cb);
		};
		const extract = duplexer2(parser, outStream);
		parser.once("crx-header", function(crxHeader) {
			extract.crxHeader = crxHeader;
		});
		parser.pipe(outStream).on("finish", function() {
			extract.emit("close");
		});
		extract.promise = function() {
			return new Promise(function(resolve, reject) {
				extract.on("close", resolve);
				extract.on("error", reject);
			});
		};
		return extract;
	}
}));
//#endregion
//#region node_modules/node-int64/Int64.js
var require_Int64 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var VAL32 = 4294967296;
	var _HEX = [];
	for (var i = 0; i < 256; i++) _HEX[i] = (i > 15 ? "" : "0") + i.toString(16);
	/**
	* Constructor accepts any of the following argument types:
	*
	* new Int64(buffer[, offset=0]) - Existing Buffer with byte offset
	* new Int64(Uint8Array[, offset=0]) - Existing Uint8Array with a byte offset
	* new Int64(string)             - Hex string (throws if n is outside int64 range)
	* new Int64(number)             - Number (throws if n is outside int64 range)
	* new Int64(hi, lo)             - Raw bits as two 32-bit values
	*/
	var Int64 = module.exports = function(a1, a2) {
		if (a1 instanceof Buffer) {
			this.buffer = a1;
			this.offset = a2 || 0;
		} else if (Object.prototype.toString.call(a1) == "[object Uint8Array]") {
			this.buffer = new Buffer(a1);
			this.offset = a2 || 0;
		} else {
			this.buffer = this.buffer || new Buffer(8);
			this.offset = 0;
			this.setValue.apply(this, arguments);
		}
	};
	Int64.MAX_INT = Math.pow(2, 53);
	Int64.MIN_INT = -Math.pow(2, 53);
	Int64.prototype = {
		constructor: Int64,
		/**
		* Do in-place 2's compliment.  See
		* http://en.wikipedia.org/wiki/Two's_complement
		*/
		_2scomp: function() {
			var b = this.buffer, o = this.offset, carry = 1;
			for (var i = o + 7; i >= o; i--) {
				var v = (b[i] ^ 255) + carry;
				b[i] = v & 255;
				carry = v >> 8;
			}
		},
		/**
		* Set the value. Takes any of the following arguments:
		*
		* setValue(string) - A hexidecimal string
		* setValue(number) - Number (throws if n is outside int64 range)
		* setValue(hi, lo) - Raw bits as two 32-bit values
		*/
		setValue: function(hi, lo) {
			var negate = false;
			if (arguments.length == 1) if (typeof hi == "number") {
				negate = hi < 0;
				hi = Math.abs(hi);
				lo = hi % VAL32;
				hi = hi / VAL32;
				if (hi > VAL32) throw new RangeError(hi + " is outside Int64 range");
				hi = hi | 0;
			} else if (typeof hi == "string") {
				hi = (hi + "").replace(/^0x/, "");
				lo = hi.substr(-8);
				hi = hi.length > 8 ? hi.substr(0, hi.length - 8) : "";
				hi = parseInt(hi, 16);
				lo = parseInt(lo, 16);
			} else throw new Error(hi + " must be a Number or String");
			var b = this.buffer, o = this.offset;
			for (var i = 7; i >= 0; i--) {
				b[o + i] = lo & 255;
				lo = i == 4 ? hi : lo >>> 8;
			}
			if (negate) this._2scomp();
		},
		/**
		* Convert to a native JS number.
		*
		* WARNING: Do not expect this value to be accurate to integer precision for
		* large (positive or negative) numbers!
		*
		* @param allowImprecise If true, no check is performed to verify the
		* returned value is accurate to integer precision.  If false, imprecise
		* numbers (very large positive or negative numbers) will be forced to +/-
		* Infinity.
		*/
		toNumber: function(allowImprecise) {
			var b = this.buffer, o = this.offset;
			var negate = b[o] & 128, x = 0, carry = 1;
			for (var i = 7, m = 1; i >= 0; i--, m *= 256) {
				var v = b[o + i];
				if (negate) {
					v = (v ^ 255) + carry;
					carry = v >> 8;
					v = v & 255;
				}
				x += v * m;
			}
			if (!allowImprecise && x >= Int64.MAX_INT) return negate ? -Infinity : Infinity;
			return negate ? -x : x;
		},
		/**
		* Convert to a JS Number. Returns +/-Infinity for values that can't be
		* represented to integer precision.
		*/
		valueOf: function() {
			return this.toNumber(false);
		},
		/**
		* Return string value
		*
		* @param radix Just like Number#toString()'s radix
		*/
		toString: function(radix) {
			return this.valueOf().toString(radix || 10);
		},
		/**
		* Return a string showing the buffer octets, with MSB on the left.
		*
		* @param sep separator string. default is '' (empty string)
		*/
		toOctetString: function(sep) {
			var out = new Array(8);
			var b = this.buffer, o = this.offset;
			for (var i = 0; i < 8; i++) out[i] = _HEX[b[o + i]];
			return out.join(sep || "");
		},
		/**
		* Returns the int64's 8 bytes in a buffer.
		*
		* @param {bool} [rawBuffer=false]  If no offset and this is true, return the internal buffer.  Should only be used if
		*                                  you're discarding the Int64 afterwards, as it breaks encapsulation.
		*/
		toBuffer: function(rawBuffer) {
			if (rawBuffer && this.offset === 0) return this.buffer;
			var out = new Buffer(8);
			this.buffer.copy(out, 0, this.offset, this.offset + 8);
			return out;
		},
		/**
		* Copy 8 bytes of int64 into target buffer at target offset.
		*
		* @param {Buffer} targetBuffer       Buffer to copy into.
		* @param {number} [targetOffset=0]   Offset into target buffer.
		*/
		copy: function(targetBuffer, targetOffset) {
			this.buffer.copy(targetBuffer, targetOffset || 0, this.offset, this.offset + 8);
		},
		/**
		* Returns a number indicating whether this comes before or after or is the
		* same as the other in sort order.
		*
		* @param {Int64} other  Other Int64 to compare.
		*/
		compare: function(other) {
			if ((this.buffer[this.offset] & 128) != (other.buffer[other.offset] & 128)) return other.buffer[other.offset] - this.buffer[this.offset];
			for (var i = 0; i < 8; i++) if (this.buffer[this.offset + i] !== other.buffer[other.offset + i]) return this.buffer[this.offset + i] - other.buffer[other.offset + i];
			return 0;
		},
		/**
		* Returns a boolean indicating if this integer is equal to other.
		*
		* @param {Int64} other  Other Int64 to compare.
		*/
		equals: function(other) {
			return this.compare(other) === 0;
		},
		/**
		* Pretty output in console.log
		*/
		inspect: function() {
			return "[Int64 value:" + this + " octets:" + this.toOctetString(" ") + "]";
		}
	};
}));
//#endregion
//#region node_modules/unzipper/lib/Decrypt.js
var require_Decrypt = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Int64 = require_Int64();
	var Stream$2 = __require("node:stream");
	if (!Stream$2.Writable || !Stream$2.Writable.prototype.destroy) Stream$2 = require_readable();
	var table;
	function generateTable() {
		const poly = 3988292384;
		let c, n, k;
		table = [];
		for (n = 0; n < 256; n++) {
			c = n;
			for (k = 0; k < 8; k++) c = c & 1 ? poly ^ c >>> 1 : c = c >>> 1;
			table[n] = c >>> 0;
		}
	}
	function crc(ch, crc) {
		if (!table) generateTable();
		if (ch.charCodeAt) ch = ch.charCodeAt(0);
		return (crc.readUInt32BE() >> 8 & 16777215 ^ table[(crc.readUInt32BE() ^ ch >>> 0) & 255]) >>> 0;
	}
	function multiply(a, b) {
		const ah = a >> 16 & 65535;
		const al = a & 65535;
		const bh = b >> 16 & 65535;
		const bl = b & 65535;
		return ((ah * bl + al * bh & 65535) << 16 >>> 0) + al * bl;
	}
	function Decrypt() {
		if (!(this instanceof Decrypt)) return new Decrypt();
		this.key0 = Buffer.allocUnsafe(4);
		this.key1 = Buffer.allocUnsafe(4);
		this.key2 = Buffer.allocUnsafe(4);
		this.key0.writeUInt32BE(305419896, 0);
		this.key1.writeUInt32BE(591751049, 0);
		this.key2.writeUInt32BE(878082192, 0);
	}
	Decrypt.prototype.update = function(h) {
		this.key0.writeUInt32BE(crc(h, this.key0));
		this.key1.writeUInt32BE((this.key0.readUInt32BE() & 255) + this.key1.readUInt32BE() >>> 0);
		const x = new Int64(multiply(this.key1.readUInt32BE(), 134775813) + 1 & 4294967295);
		const b = Buffer.alloc(8);
		x.copy(b, 0);
		b.copy(this.key1, 0, 4, 8);
		this.key2.writeUInt32BE(crc((this.key1.readUInt32BE() >> 24 & 255) >>> 0, this.key2));
	};
	Decrypt.prototype.decryptByte = function(c) {
		const k = (this.key2.readUInt32BE() | 2) >>> 0;
		c = c ^ multiply(k, k ^ 1) >> 8 & 255;
		this.update(c);
		return c;
	};
	Decrypt.prototype.stream = function() {
		const stream = Stream$2.Transform(), self = this;
		stream._transform = function(d, e, cb) {
			for (let i = 0; i < d.length; i++) d[i] = self.decryptByte(d[i]);
			this.push(d);
			cb();
		};
		return stream;
	};
	module.exports = Decrypt;
}));
//#endregion
//#region node_modules/unzipper/lib/Open/unzip.js
var require_unzip$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Decrypt = require_Decrypt();
	var PullStream = require_PullStream();
	var Stream$1 = __require("node:stream");
	var zlib = __require("node:zlib");
	var parseExtraField = require_parseExtraField();
	var parseDateTime = require_parseDateTime();
	var parseBuffer = require_parseBuffer();
	module.exports = function unzip(source, offset, _password, directoryVars, length) {
		const file = PullStream(), entry = Stream$1.PassThrough();
		const req = source.stream(offset, length);
		req.pipe(file).on("error", function(e) {
			entry.emit("error", e);
		});
		entry.vars = file.pull(30).then(function(data) {
			let vars = parseBuffer.parse(data, [
				["signature", 4],
				["versionsNeededToExtract", 2],
				["flags", 2],
				["compressionMethod", 2],
				["lastModifiedTime", 2],
				["lastModifiedDate", 2],
				["crc32", 4],
				["compressedSize", 4],
				["uncompressedSize", 4],
				["fileNameLength", 2],
				["extraFieldLength", 2]
			]);
			vars.lastModifiedDateTime = parseDateTime(vars.lastModifiedDate, vars.lastModifiedTime);
			return file.pull(vars.fileNameLength).then(function(fileName) {
				vars.fileName = fileName.toString("utf8");
				return file.pull(vars.extraFieldLength);
			}).then(function(extraField) {
				let checkEncryption;
				vars.extra = parseExtraField(extraField, vars);
				if (directoryVars && directoryVars.compressedSize) vars = directoryVars;
				if (vars.flags & 1) checkEncryption = file.pull(12).then(function(header) {
					if (!_password) throw new Error("MISSING_PASSWORD");
					const decrypt = Decrypt();
					String(_password).split("").forEach(function(d) {
						decrypt.update(d);
					});
					for (let i = 0; i < header.length; i++) header[i] = decrypt.decryptByte(header[i]);
					vars.decrypt = decrypt;
					vars.compressedSize -= 12;
					const check = vars.flags & 8 ? vars.lastModifiedTime >> 8 & 255 : vars.crc32 >> 24 & 255;
					if (header[11] !== check) throw new Error("BAD_PASSWORD");
					return vars;
				});
				return Promise.resolve(checkEncryption).then(function() {
					entry.emit("vars", vars);
					return vars;
				});
			});
		});
		entry.vars.then(function(vars) {
			const fileSizeKnown = !(vars.flags & 8) || vars.compressedSize > 0;
			let eof;
			const inflater = vars.compressionMethod ? zlib.createInflateRaw() : Stream$1.PassThrough();
			if (fileSizeKnown) {
				entry.size = vars.uncompressedSize;
				eof = vars.compressedSize;
			} else {
				eof = Buffer.alloc(4);
				eof.writeUInt32LE(134695760, 0);
			}
			let stream = file.stream(eof);
			if (vars.decrypt) stream = stream.pipe(vars.decrypt.stream());
			stream.pipe(inflater).on("error", function(err) {
				entry.emit("error", err);
			}).pipe(entry).on("finish", function() {
				if (req.destroy) req.destroy();
				else if (req.abort) req.abort();
				else if (req.close) req.close();
				else if (req.push) req.push();
				else console.log("warning - unable to close stream");
			});
		}).catch(function(e) {
			entry.emit("error", e);
		});
		return entry;
	};
}));
//#endregion
//#region node_modules/unzipper/lib/Open/directory.js
var require_directory = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var PullStream = require_PullStream();
	var unzip = require_unzip$1();
	var BufferStream = require_BufferStream();
	var parseExtraField = require_parseExtraField();
	var path$1 = __require("node:path");
	var fs = require_lib();
	var parseDateTime = require_parseDateTime();
	var parseBuffer = require_parseBuffer();
	var Bluebird = require_bluebird();
	var signature = Buffer.alloc(4);
	signature.writeUInt32LE(101010256, 0);
	function getCrxHeader(source) {
		const sourceStream = source.stream(0).pipe(PullStream());
		return sourceStream.pull(4).then(function(data) {
			if (data.readUInt32LE(0) === 875721283) {
				let crxHeader;
				return sourceStream.pull(12).then(function(data) {
					crxHeader = parseBuffer.parse(data, [
						["version", 4],
						["pubKeyLength", 4],
						["signatureLength", 4]
					]);
				}).then(function() {
					return sourceStream.pull(crxHeader.pubKeyLength + crxHeader.signatureLength);
				}).then(function(data) {
					crxHeader.publicKey = data.slice(0, crxHeader.pubKeyLength);
					crxHeader.signature = data.slice(crxHeader.pubKeyLength);
					crxHeader.size = 16 + crxHeader.pubKeyLength + crxHeader.signatureLength;
					return crxHeader;
				});
			}
		});
	}
	function getZip64CentralDirectory(source, zip64CDL) {
		const d64loc = parseBuffer.parse(zip64CDL, [
			["signature", 4],
			["diskNumber", 4],
			["offsetToStartOfCentralDirectory", 8],
			["numberOfDisks", 4]
		]);
		if (d64loc.signature != 117853008) throw new Error("invalid zip64 end of central dir locator signature (0x07064b50): 0x" + d64loc.signature.toString(16));
		const dir64 = PullStream();
		source.stream(d64loc.offsetToStartOfCentralDirectory).pipe(dir64);
		return dir64.pull(56);
	}
	function parseZip64DirRecord(dir64record) {
		const vars = parseBuffer.parse(dir64record, [
			["signature", 4],
			["sizeOfCentralDirectory", 8],
			["version", 2],
			["versionsNeededToExtract", 2],
			["diskNumber", 4],
			["diskStart", 4],
			["numberOfRecordsOnDisk", 8],
			["numberOfRecords", 8],
			["sizeOfCentralDirectory", 8],
			["offsetToStartOfCentralDirectory", 8]
		]);
		if (vars.signature != 101075792) throw new Error("invalid zip64 end of central dir locator signature (0x06064b50): 0x0" + vars.signature.toString(16));
		return vars;
	}
	module.exports = function centralDirectory(source, options) {
		const endDir = PullStream();
		const records = PullStream();
		const tailSize = options && options.tailSize || 80;
		let sourceSize, crxHeader, startOffset, vars;
		if (options && options.crx) crxHeader = getCrxHeader(source);
		return source.size().then(function(size) {
			sourceSize = size;
			source.stream(Math.max(0, size - tailSize)).on("error", function(error) {
				endDir.emit("error", error);
			}).pipe(endDir);
			return endDir.pull(signature);
		}).then(function() {
			return Bluebird.props({
				directory: endDir.pull(22),
				crxHeader
			});
		}).then(function(d) {
			const data = d.directory;
			startOffset = d.crxHeader && d.crxHeader.size || 0;
			vars = parseBuffer.parse(data, [
				["signature", 4],
				["diskNumber", 2],
				["diskStart", 2],
				["numberOfRecordsOnDisk", 2],
				["numberOfRecords", 2],
				["sizeOfCentralDirectory", 4],
				["offsetToStartOfCentralDirectory", 4],
				["commentLength", 2]
			]);
			if (vars.diskNumber == 65535 || vars.numberOfRecords == 65535 || vars.offsetToStartOfCentralDirectory == 4294967295) {
				const zip64CDLSize = 20;
				const zip64CDLOffset = sourceSize - (tailSize - endDir.match + zip64CDLSize);
				const zip64CDLStream = PullStream();
				source.stream(zip64CDLOffset).pipe(zip64CDLStream);
				return zip64CDLStream.pull(zip64CDLSize).then(function(d) {
					return getZip64CentralDirectory(source, d);
				}).then(function(dir64record) {
					vars = parseZip64DirRecord(dir64record);
				});
			} else vars.offsetToStartOfCentralDirectory += startOffset;
		}).then(function() {
			if (vars.commentLength) return endDir.pull(vars.commentLength).then(function(comment) {
				vars.comment = comment.toString("utf8");
			});
		}).then(function() {
			source.stream(vars.offsetToStartOfCentralDirectory).pipe(records);
			vars.extract = function(opts) {
				if (!opts || !opts.path) throw new Error("PATH_MISSING");
				opts.path = path$1.resolve(path$1.normalize(opts.path));
				return vars.files.then(function(files) {
					return Bluebird.map(files, async function(entry) {
						const extractPath = path$1.join(opts.path, entry.path.replace(/\\/g, "/"));
						const rel = path$1.relative(opts.path, extractPath);
						if (rel === "" || rel.startsWith("..") || path$1.isAbsolute(rel)) return;
						if (entry.type == "Directory") {
							await fs.ensureDir(extractPath);
							return;
						}
						await fs.ensureDir(path$1.dirname(extractPath));
						const writer = opts.getWriter ? opts.getWriter({ path: extractPath }) : fs.createWriteStream(extractPath);
						return new Promise(function(resolve, reject) {
							entry.stream(opts.password).on("error", reject).pipe(writer).on("close", resolve).on("error", reject);
						});
					}, { concurrency: opts.concurrency > 1 ? opts.concurrency : 1 });
				});
			};
			vars.files = Bluebird.mapSeries(Array(vars.numberOfRecords), function() {
				return records.pull(46).then(function(data) {
					const vars = parseBuffer.parse(data, [
						["signature", 4],
						["versionMadeBy", 2],
						["versionsNeededToExtract", 2],
						["flags", 2],
						["compressionMethod", 2],
						["lastModifiedTime", 2],
						["lastModifiedDate", 2],
						["crc32", 4],
						["compressedSize", 4],
						["uncompressedSize", 4],
						["fileNameLength", 2],
						["extraFieldLength", 2],
						["fileCommentLength", 2],
						["diskNumber", 2],
						["internalFileAttributes", 2],
						["externalFileAttributes", 4],
						["offsetToLocalFileHeader", 4]
					]);
					vars.offsetToLocalFileHeader += startOffset;
					vars.lastModifiedDateTime = parseDateTime(vars.lastModifiedDate, vars.lastModifiedTime);
					return records.pull(vars.fileNameLength).then(function(fileNameBuffer) {
						vars.pathBuffer = fileNameBuffer;
						vars.path = fileNameBuffer.toString("utf8");
						vars.isUnicode = (vars.flags & 2048) != 0;
						return records.pull(vars.extraFieldLength);
					}).then(function(extraField) {
						vars.extra = parseExtraField(extraField, vars);
						return records.pull(vars.fileCommentLength);
					}).then(function(comment) {
						vars.comment = comment;
						vars.type = vars.uncompressedSize === 0 && /[/\\]$/.test(vars.path) ? "Directory" : "File";
						const padding = options && options.padding || 1e3;
						vars.stream = function(_password) {
							const totalSize = 30 + padding + (vars.extraFieldLength || 0) + (vars.fileNameLength || 0) + vars.compressedSize;
							return unzip(source, vars.offsetToLocalFileHeader, _password, vars, totalSize);
						};
						vars.buffer = function(_password) {
							return BufferStream(vars.stream(_password));
						};
						return vars;
					});
				});
			});
			return Bluebird.props(vars);
		});
	};
}));
//#endregion
//#region stubs/aws-sdk-client-s3/index.js
var aws_sdk_client_s3_exports = /* @__PURE__ */ __exportAll({
	GetObjectCommand: () => GetObjectCommand,
	HeadObjectCommand: () => HeadObjectCommand
});
var GetObjectCommand, HeadObjectCommand;
var init_aws_sdk_client_s3 = __esmMin((() => {
	GetObjectCommand = class {};
	HeadObjectCommand = class {};
}));
//#endregion
//#region node_modules/unzipper/lib/Open/index.js
var require_Open = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fs = require_graceful_fs();
	var directory = require_directory();
	var Stream = __require("node:stream");
	module.exports = {
		buffer: function(buffer, options) {
			return directory({
				stream: function(offset, length) {
					const stream = Stream.PassThrough();
					const end = length ? offset + length : void 0;
					stream.end(buffer.slice(offset, end));
					return stream;
				},
				size: function() {
					return Promise.resolve(buffer.length);
				}
			}, options);
		},
		file: function(filename, options) {
			return directory({
				stream: function(start, length) {
					const end = length ? start + length : void 0;
					return fs.createReadStream(filename, {
						start,
						end
					});
				},
				size: function() {
					return new Promise(function(resolve, reject) {
						fs.stat(filename, function(err, d) {
							if (err) reject(err);
							else resolve(d.size);
						});
					});
				}
			}, options);
		},
		url: function(request, params, options) {
			if (typeof params === "string") params = { url: params };
			if (!params.url) throw "URL missing";
			params.headers = params.headers || {};
			return directory({
				stream: function(offset, length) {
					const options = Object.create(params);
					const end = length ? offset + length : "";
					options.headers = Object.create(params.headers);
					options.headers.range = "bytes=" + offset + "-" + end;
					return request(options);
				},
				size: function() {
					return new Promise(function(resolve, reject) {
						const req = request(params);
						req.on("response", function(d) {
							req.abort();
							if (!d.headers["content-length"]) reject(/* @__PURE__ */ new Error("Missing content length header"));
							else resolve(d.headers["content-length"]);
						}).on("error", reject);
					});
				}
			}, options);
		},
		s3: function(client, params, options) {
			return directory({
				size: function() {
					return new Promise(function(resolve, reject) {
						client.headObject(params, function(err, d) {
							if (err) reject(err);
							else resolve(d.ContentLength);
						});
					});
				},
				stream: function(offset, length) {
					const d = {};
					for (const key in params) d[key] = params[key];
					const end = length ? offset + length : "";
					d.Range = "bytes=" + offset + "-" + end;
					return client.getObject(d).createReadStream();
				}
			}, options);
		},
		s3_v3: function(client, params, options) {
			const { GetObjectCommand, HeadObjectCommand } = (init_aws_sdk_client_s3(), __toCommonJS(aws_sdk_client_s3_exports));
			return directory({
				size: async () => {
					const head = await client.send(new HeadObjectCommand({
						Bucket: params.Bucket,
						Key: params.Key
					}));
					if (!head.ContentLength) return 0;
					return head.ContentLength;
				},
				stream: (offset, length) => {
					const stream = Stream.PassThrough();
					const end = length ? offset + length : "";
					client.send(new GetObjectCommand({
						Bucket: params.Bucket,
						Key: params.Key,
						Range: `bytes=${offset}-${end}`
					})).then((response) => {
						response.Body.pipe(stream);
					}).catch((error) => {
						stream.emit("error", error);
					});
					return stream;
				}
			}, options);
		},
		custom: function(source, options) {
			return directory(source, options);
		}
	};
}));
//#endregion
//#region node_modules/unzipper/unzip.js
var require_unzip = /* @__PURE__ */ __commonJSMin(((exports) => {
	exports.Parse = require_parse();
	exports.ParseOne = require_parseOne();
	exports.Extract = require_extract();
	exports.Open = require_Open();
}));
//#endregion
//#region node_modules/tmp/lib/tmp.js
var require_tmp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/*!
	* Tmp
	*
	* Copyright (c) 2011-2017 KARASZI Istvan <github@spam.raszi.hu>
	*
	* MIT Licensed
	*/
	var fs$1 = __require("node:fs");
	var os = __require("node:os");
	var path = __require("node:path");
	var crypto$1 = __require("node:crypto");
	var _c = {
		fs: fs$1.constants,
		os: os.constants
	};
	var RANDOM_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
	var TEMPLATE_PATTERN = /XXXXXX/;
	var DEFAULT_TRIES = 3;
	var CREATE_FLAGS = (_c.O_CREAT || _c.fs.O_CREAT) | (_c.O_EXCL || _c.fs.O_EXCL) | (_c.O_RDWR || _c.fs.O_RDWR);
	var IS_WIN32 = os.platform() === "win32";
	var EBADF = _c.EBADF || _c.os.errno.EBADF;
	var ENOENT = _c.ENOENT || _c.os.errno.ENOENT;
	var DIR_MODE = 448;
	var FILE_MODE = 384;
	var EXIT = "exit";
	var _removeObjects = [];
	var FN_RMDIR_SYNC = fs$1.rmdirSync.bind(fs$1);
	var _gracefulCleanup = false;
	/**
	* Recursively remove a directory and its contents.
	*
	* @param {string} dirPath path of directory to remove
	* @param {Function} callback
	* @private
	*/
	function rimraf(dirPath, callback) {
		return fs$1.rm(dirPath, { recursive: true }, callback);
	}
	/**
	* Recursively remove a directory and its contents, synchronously.
	*
	* @param {string} dirPath path of directory to remove
	* @private
	*/
	function FN_RIMRAF_SYNC(dirPath) {
		return fs$1.rmSync(dirPath, { recursive: true });
	}
	/**
	* Gets a temporary file name.
	*
	* @param {(Options|tmpNameCallback)} options options or callback
	* @param {?tmpNameCallback} callback the callback function
	*/
	function tmpName(options, callback) {
		const args = _parseArguments(options, callback), opts = args[0], cb = args[1];
		_assertAndSanitizeOptions(opts, function(err, sanitizedOptions) {
			if (err) return cb(err);
			let tries = sanitizedOptions.tries;
			(function _getUniqueName() {
				try {
					const name = _generateTmpName(sanitizedOptions);
					fs$1.stat(name, function(err) {
						/* istanbul ignore else */
						if (!err) {
							/* istanbul ignore else */
							if (tries-- > 0) return _getUniqueName();
							return cb(/* @__PURE__ */ new Error("Could not get a unique tmp filename, max tries reached " + name));
						}
						cb(null, name);
					});
				} catch (err) {
					cb(err);
				}
			})();
		});
	}
	/**
	* Synchronous version of tmpName.
	*
	* @param {Object} options
	* @returns {string} the generated random name
	* @throws {Error} if the options are invalid or could not generate a filename
	*/
	function tmpNameSync(options) {
		const opts = _parseArguments(options)[0];
		const sanitizedOptions = _assertAndSanitizeOptionsSync(opts);
		let tries = sanitizedOptions.tries;
		do {
			const name = _generateTmpName(sanitizedOptions);
			try {
				fs$1.statSync(name);
			} catch (e) {
				return name;
			}
		} while (tries-- > 0);
		throw new Error("Could not get a unique tmp filename, max tries reached");
	}
	/**
	* Creates and opens a temporary file.
	*
	* @param {(Options|null|undefined|fileCallback)} options the config options or the callback function or null or undefined
	* @param {?fileCallback} callback
	*/
	function file(options, callback) {
		const args = _parseArguments(options, callback), opts = args[0], cb = args[1];
		tmpName(opts, function _tmpNameCreated(err, name) {
			/* istanbul ignore else */
			if (err) return cb(err);
			fs$1.open(name, CREATE_FLAGS, opts.mode || FILE_MODE, function _fileCreated(err, fd) {
				if (err) return cb(err);
				if (opts.discardDescriptor) return fs$1.close(fd, function _discardCallback(possibleErr) {
					return cb(possibleErr, name, void 0, _prepareTmpFileRemoveCallback(name, -1, opts, false));
				});
				else {
					const discardOrDetachDescriptor = opts.discardDescriptor || opts.detachDescriptor;
					cb(null, name, fd, _prepareTmpFileRemoveCallback(name, discardOrDetachDescriptor ? -1 : fd, opts, false));
				}
			});
		});
	}
	/**
	* Synchronous version of file.
	*
	* @param {Options} options
	* @returns {FileSyncObject} object consists of name, fd and removeCallback
	* @throws {Error} if cannot create a file
	*/
	function fileSync(options) {
		const opts = _parseArguments(options)[0];
		const discardOrDetachDescriptor = opts.discardDescriptor || opts.detachDescriptor;
		const name = tmpNameSync(opts);
		let fd = fs$1.openSync(name, CREATE_FLAGS, opts.mode || FILE_MODE);
		/* istanbul ignore else */
		if (opts.discardDescriptor) {
			fs$1.closeSync(fd);
			fd = void 0;
		}
		return {
			name,
			fd,
			removeCallback: _prepareTmpFileRemoveCallback(name, discardOrDetachDescriptor ? -1 : fd, opts, true)
		};
	}
	/**
	* Creates a temporary directory.
	*
	* @param {(Options|dirCallback)} options the options or the callback function
	* @param {?dirCallback} callback
	*/
	function dir(options, callback) {
		const args = _parseArguments(options, callback), opts = args[0], cb = args[1];
		tmpName(opts, function _tmpNameCreated(err, name) {
			/* istanbul ignore else */
			if (err) return cb(err);
			fs$1.mkdir(name, opts.mode || DIR_MODE, function _dirCreated(err) {
				/* istanbul ignore else */
				if (err) return cb(err);
				cb(null, name, _prepareTmpDirRemoveCallback(name, opts, false));
			});
		});
	}
	/**
	* Synchronous version of dir.
	*
	* @param {Options} options
	* @returns {DirSyncObject} object consists of name and removeCallback
	* @throws {Error} if it cannot create a directory
	*/
	function dirSync(options) {
		const opts = _parseArguments(options)[0];
		const name = tmpNameSync(opts);
		fs$1.mkdirSync(name, opts.mode || DIR_MODE);
		return {
			name,
			removeCallback: _prepareTmpDirRemoveCallback(name, opts, true)
		};
	}
	/**
	* Removes files asynchronously.
	*
	* @param {Object} fdPath
	* @param {Function} next
	* @private
	*/
	function _removeFileAsync(fdPath, next) {
		const _handler = function(err) {
			if (err && !_isENOENT(err)) return next(err);
			next();
		};
		if (0 <= fdPath[0]) fs$1.close(fdPath[0], function() {
			fs$1.unlink(fdPath[1], _handler);
		});
		else fs$1.unlink(fdPath[1], _handler);
	}
	/**
	* Removes files synchronously.
	*
	* @param {Object} fdPath
	* @private
	*/
	function _removeFileSync(fdPath) {
		let rethrownException = null;
		try {
			if (0 <= fdPath[0]) fs$1.closeSync(fdPath[0]);
		} catch (e) {
			if (!_isEBADF(e) && !_isENOENT(e)) throw e;
		} finally {
			try {
				fs$1.unlinkSync(fdPath[1]);
			} catch (e) {
				if (!_isENOENT(e)) rethrownException = e;
			}
		}
		if (rethrownException !== null) throw rethrownException;
	}
	/**
	* Prepares the callback for removal of the temporary file.
	*
	* Returns either a sync callback or a async callback depending on whether
	* fileSync or file was called, which is expressed by the sync parameter.
	*
	* @param {string} name the path of the file
	* @param {number} fd file descriptor
	* @param {Object} opts
	* @param {boolean} sync
	* @returns {fileCallback | fileCallbackSync}
	* @private
	*/
	function _prepareTmpFileRemoveCallback(name, fd, opts, sync) {
		const removeCallbackSync = _prepareRemoveCallback(_removeFileSync, [fd, name], sync);
		const removeCallback = _prepareRemoveCallback(_removeFileAsync, [fd, name], sync, removeCallbackSync);
		if (!opts.keep) _removeObjects.unshift(removeCallbackSync);
		return sync ? removeCallbackSync : removeCallback;
	}
	/**
	* Prepares the callback for removal of the temporary directory.
	*
	* Returns either a sync callback or a async callback depending on whether
	* tmpFileSync or tmpFile was called, which is expressed by the sync parameter.
	*
	* @param {string} name
	* @param {Object} opts
	* @param {boolean} sync
	* @returns {Function} the callback
	* @private
	*/
	function _prepareTmpDirRemoveCallback(name, opts, sync) {
		const removeFunction = opts.unsafeCleanup ? rimraf : fs$1.rmdir.bind(fs$1);
		const removeCallbackSync = _prepareRemoveCallback(opts.unsafeCleanup ? FN_RIMRAF_SYNC : FN_RMDIR_SYNC, name, sync);
		const removeCallback = _prepareRemoveCallback(removeFunction, name, sync, removeCallbackSync);
		if (!opts.keep) _removeObjects.unshift(removeCallbackSync);
		return sync ? removeCallbackSync : removeCallback;
	}
	/**
	* Creates a guarded function wrapping the removeFunction call.
	*
	* The cleanup callback is save to be called multiple times.
	* Subsequent invocations will be ignored.
	*
	* @param {Function} removeFunction
	* @param {string} fileOrDirName
	* @param {boolean} sync
	* @param {cleanupCallbackSync?} cleanupCallbackSync
	* @returns {cleanupCallback | cleanupCallbackSync}
	* @private
	*/
	function _prepareRemoveCallback(removeFunction, fileOrDirName, sync, cleanupCallbackSync) {
		let called = false;
		return function _cleanupCallback(next) {
			/* istanbul ignore else */
			if (!called) {
				const toRemove = cleanupCallbackSync || _cleanupCallback;
				const index = _removeObjects.indexOf(toRemove);
				/* istanbul ignore else */
				if (index >= 0) _removeObjects.splice(index, 1);
				called = true;
				if (sync || removeFunction === FN_RMDIR_SYNC || removeFunction === FN_RIMRAF_SYNC) return removeFunction(fileOrDirName);
				else return removeFunction(fileOrDirName, next || function() {});
			}
		};
	}
	/**
	* The garbage collector.
	*
	* @private
	*/
	function _garbageCollector() {
		/* istanbul ignore else */
		if (!_gracefulCleanup) return;
		while (_removeObjects.length) try {
			_removeObjects[0]();
		} catch (e) {}
	}
	/**
	* Random name generator based on crypto.
	* Adapted from http://blog.tompawlak.org/how-to-generate-random-values-nodejs-javascript
	*
	* @param {number} howMany
	* @returns {string} the generated random name
	* @private
	*/
	function _randomChars(howMany) {
		let value = [], rnd = null;
		try {
			rnd = crypto$1.randomBytes(howMany);
		} catch (e) {
			rnd = crypto$1.pseudoRandomBytes(howMany);
		}
		for (let i = 0; i < howMany; i++) value.push(RANDOM_CHARS[rnd[i] % 62]);
		return value.join("");
	}
	/**
	* Checks whether the `obj` parameter is defined or not.
	*
	* @param {Object} obj
	* @returns {boolean} true if the object is undefined
	* @private
	*/
	function _isUndefined(obj) {
		return typeof obj === "undefined";
	}
	/**
	* Parses the function arguments.
	*
	* This function helps to have optional arguments.
	*
	* @param {(Options|null|undefined|Function)} options
	* @param {?Function} callback
	* @returns {Array} parsed arguments
	* @private
	*/
	function _parseArguments(options, callback) {
		/* istanbul ignore else */
		if (typeof options === "function") return [{}, options];
		/* istanbul ignore else */
		if (_isUndefined(options)) return [{}, callback];
		const actualOptions = {};
		for (const key of Object.getOwnPropertyNames(options)) actualOptions[key] = options[key];
		return [actualOptions, callback];
	}
	/**
	* Resolve the specified path name in respect to tmpDir.
	*
	* The specified name might include relative path components, e.g. ../
	* so we need to resolve in order to be sure that is is located inside tmpDir
	*
	* @private
	*/
	function _resolvePath(name, tmpDir, cb) {
		const pathToResolve = path.isAbsolute(name) ? name : path.join(tmpDir, name);
		fs$1.stat(pathToResolve, function(err) {
			if (err) fs$1.realpath(path.dirname(pathToResolve), function(err, parentDir) {
				if (err) return cb(err);
				cb(null, path.join(parentDir, path.basename(pathToResolve)));
			});
			else fs$1.realpath(pathToResolve, cb);
		});
	}
	/**
	* Resolve the specified path name in respect to tmpDir.
	*
	* The specified name might include relative path components, e.g. ../
	* so we need to resolve in order to be sure that is is located inside tmpDir
	*
	* @private
	*/
	function _resolvePathSync(name, tmpDir) {
		const pathToResolve = path.isAbsolute(name) ? name : path.join(tmpDir, name);
		try {
			fs$1.statSync(pathToResolve);
			return fs$1.realpathSync(pathToResolve);
		} catch (_err) {
			const parentDir = fs$1.realpathSync(path.dirname(pathToResolve));
			return path.join(parentDir, path.basename(pathToResolve));
		}
	}
	/**
	* Generates a new temporary name.
	*
	* @param {Object} opts
	* @returns {string} the new random name according to opts
	* @private
	*/
	function _generateTmpName(opts) {
		const tmpDir = opts.tmpdir;
		/* istanbul ignore else */
		if (!_isUndefined(opts.name)) return path.join(tmpDir, opts.dir, opts.name);
		/* istanbul ignore else */
		if (!_isUndefined(opts.template)) return path.join(tmpDir, opts.dir, opts.template).replace(TEMPLATE_PATTERN, _randomChars(6));
		const name = [
			opts.prefix ? opts.prefix : "tmp",
			"-",
			processModule.pid,
			"-",
			_randomChars(12),
			opts.postfix ? "-" + opts.postfix : ""
		].join("");
		return path.join(tmpDir, opts.dir, name);
	}
	/**
	* Check the prefix, postfix, and template options.
	*
	* Rejects non-string inputs so that a non-string `.includes('..')` cannot evade
	* the substring check (e.g. an Array whose `.includes('..')` is element-wise,
	* or a duck-typed object with a custom `.includes`), and so that the value is
	* not later coerced to a string with traversal sequences via `Array.prototype.join`
	* or `path.join`.
	*
	* @private
	*/
	function _assertPath(option, value) {
		if (typeof value !== "string") throw new Error(`${option} option must be a string, got "${typeof value}".`);
		if (value.includes("..")) throw new Error("Relative value not allowed");
		return value;
	}
	/**
	* Asserts and sanitizes the basic options.
	*
	* @private
	*/
	function _assertOptionsBase(options) {
		if (!_isUndefined(options.name)) {
			const name = options.name;
			if (path.isAbsolute(name)) throw new Error(`name option must not contain an absolute path, found "${name}".`);
			const basename = path.basename(name);
			if (basename === ".." || basename === "." || basename !== name) throw new Error(`name option must not contain a path, found "${name}".`);
		}
		/* istanbul ignore else */
		if (!_isUndefined(options.template)) {
			if (typeof options.template !== "string") throw new Error(`template option must be a string, got "${typeof options.template}".`);
			if (!options.template.match(TEMPLATE_PATTERN)) throw new Error(`Invalid template, found "${options.template}".`);
		}
		/* istanbul ignore else */
		if (!_isUndefined(options.tries) && isNaN(options.tries) || options.tries < 0) throw new Error(`Invalid tries, found "${options.tries}".`);
		options.tries = _isUndefined(options.name) ? options.tries || DEFAULT_TRIES : 1;
		options.keep = !!options.keep;
		options.detachDescriptor = !!options.detachDescriptor;
		options.discardDescriptor = !!options.discardDescriptor;
		options.unsafeCleanup = !!options.unsafeCleanup;
		options.prefix = _isUndefined(options.prefix) ? "" : _assertPath("prefix", options.prefix);
		options.postfix = _isUndefined(options.postfix) ? "" : _assertPath("postfix", options.postfix);
		options.template = _isUndefined(options.template) ? void 0 : _assertPath("template", options.template);
	}
	/**
	* Gets the relative directory to tmpDir.
	*
	* @private
	*/
	function _getRelativePath(option, name, tmpDir, cb) {
		if (_isUndefined(name)) return cb(null);
		_resolvePath(name, tmpDir, function(err, resolvedPath) {
			if (err) return cb(err);
			const relativePath = path.relative(tmpDir, resolvedPath);
			if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) return cb(/* @__PURE__ */ new Error(`${option} option must be relative to "${tmpDir}", found "${relativePath}".`));
			cb(null, relativePath);
		});
	}
	/**
	* Gets the relative path to tmpDir.
	*
	* @private
	*/
	function _getRelativePathSync(option, name, tmpDir) {
		if (_isUndefined(name)) return;
		const resolvedPath = _resolvePathSync(name, tmpDir);
		const relativePath = path.relative(tmpDir, resolvedPath);
		if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) throw new Error(`${option} option must be relative to "${tmpDir}", found "${relativePath}".`);
		return relativePath;
	}
	/**
	* Asserts whether the specified options are valid, also sanitizes options and provides sane defaults for missing
	* options.
	*
	* @private
	*/
	function _assertAndSanitizeOptions(options, cb) {
		_getTmpDir(options, function(err, tmpDir) {
			if (err) return cb(err);
			options.tmpdir = tmpDir;
			try {
				_assertOptionsBase(options, tmpDir);
			} catch (err) {
				return cb(err);
			}
			_getRelativePath("dir", options.dir, tmpDir, function(err, dir) {
				if (err) return cb(err);
				options.dir = _isUndefined(dir) ? "" : dir;
				_getRelativePath("template", options.template, tmpDir, function(err, template) {
					if (err) return cb(err);
					options.template = template;
					cb(null, options);
				});
			});
		});
	}
	/**
	* Asserts whether the specified options are valid, also sanitizes options and provides sane defaults for missing
	* options.
	*
	* @private
	*/
	function _assertAndSanitizeOptionsSync(options) {
		const tmpDir = options.tmpdir = _getTmpDirSync(options);
		_assertOptionsBase(options, tmpDir);
		const dir = _getRelativePathSync("dir", options.dir, tmpDir);
		options.dir = _isUndefined(dir) ? "" : dir;
		options.template = _getRelativePathSync("template", options.template, tmpDir);
		return options;
	}
	/**
	* Helper for testing against EBADF to compensate changes made to Node 7.x under Windows.
	*
	* @private
	*/
	function _isEBADF(error) {
		return _isExpectedError(error, -EBADF, "EBADF");
	}
	/**
	* Helper for testing against ENOENT to compensate changes made to Node 7.x under Windows.
	*
	* @private
	*/
	function _isENOENT(error) {
		return _isExpectedError(error, -ENOENT, "ENOENT");
	}
	/**
	* Helper to determine whether the expected error code matches the actual code and errno,
	* which will differ between the supported node versions.
	*
	* - Node >= 7.0:
	*   error.code {string}
	*   error.errno {number} any numerical value will be negated
	*
	* CAVEAT
	*
	* On windows, the errno for EBADF is -4083 but os.constants.errno.EBADF is different and we must assume that ENOENT
	* is no different here.
	*
	* @param {SystemError} error
	* @param {number} errno
	* @param {string} code
	* @private
	*/
	function _isExpectedError(error, errno, code) {
		return IS_WIN32 ? error.code === code : error.code === code && error.errno === errno;
	}
	/**
	* Sets the graceful cleanup.
	*
	* If graceful cleanup is set, tmp will remove all controlled temporary objects on process exit, otherwise the
	* temporary objects will remain in place, waiting to be cleaned up on system restart or otherwise scheduled temporary
	* object removals.
	*/
	function setGracefulCleanup() {
		_gracefulCleanup = true;
	}
	/**
	* Returns the currently configured tmp dir from os.tmpdir().
	*
	* @private
	*/
	function _getTmpDir(options, cb) {
		return fs$1.realpath(options && options.tmpdir || os.tmpdir(), cb);
	}
	/**
	* Returns the currently configured tmp dir from os.tmpdir().
	*
	* @private
	*/
	function _getTmpDirSync(options) {
		return fs$1.realpathSync(options && options.tmpdir || os.tmpdir());
	}
	processModule.addListener(EXIT, _garbageCollector);
	/**
	* Configuration options.
	*
	* @typedef {Object} Options
	* @property {?boolean} keep the temporary object (file or dir) will not be garbage collected
	* @property {?number} tries the number of tries before give up the name generation
	* @property (?int) mode the access mode, defaults are 0o700 for directories and 0o600 for files
	* @property {?string} template the "mkstemp" like filename template
	* @property {?string} name fixed name relative to tmpdir or the specified dir option
	* @property {?string} dir tmp directory relative to the root tmp directory in use
	* @property {?string} prefix prefix for the generated name
	* @property {?string} postfix postfix for the generated name
	* @property {?string} tmpdir the root tmp directory which overrides the os tmpdir
	* @property {?boolean} unsafeCleanup recursively removes the created temporary directory, even when it's not empty
	* @property {?boolean} detachDescriptor detaches the file descriptor, caller is responsible for closing the file, tmp will no longer try closing the file during garbage collection
	* @property {?boolean} discardDescriptor discards the file descriptor (closes file, fd is -1), tmp will no longer try closing the file during garbage collection
	*/
	/**
	* @typedef {Object} FileSyncObject
	* @property {string} name the name of the file
	* @property {string} fd the file descriptor or -1 if the fd has been discarded
	* @property {fileCallback} removeCallback the callback function to remove the file
	*/
	/**
	* @typedef {Object} DirSyncObject
	* @property {string} name the name of the directory
	* @property {fileCallback} removeCallback the callback function to remove the directory
	*/
	/**
	* @callback tmpNameCallback
	* @param {?Error} err the error object if anything goes wrong
	* @param {string} name the temporary file name
	*/
	/**
	* @callback fileCallback
	* @param {?Error} err the error object if anything goes wrong
	* @param {string} name the temporary file name
	* @param {number} fd the file descriptor or -1 if the fd had been discarded
	* @param {cleanupCallback} fn the cleanup callback function
	*/
	/**
	* @callback fileCallbackSync
	* @param {?Error} err the error object if anything goes wrong
	* @param {string} name the temporary file name
	* @param {number} fd the file descriptor or -1 if the fd had been discarded
	* @param {cleanupCallbackSync} fn the cleanup callback function
	*/
	/**
	* @callback dirCallback
	* @param {?Error} err the error object if anything goes wrong
	* @param {string} name the temporary file name
	* @param {cleanupCallback} fn the cleanup callback function
	*/
	/**
	* @callback dirCallbackSync
	* @param {?Error} err the error object if anything goes wrong
	* @param {string} name the temporary file name
	* @param {cleanupCallbackSync} fn the cleanup callback function
	*/
	/**
	* Removes the temporary created file or directory.
	*
	* @callback cleanupCallback
	* @param {simpleCallback} [next] function to call whenever the tmp object needs to be removed
	*/
	/**
	* Removes the temporary created file or directory.
	*
	* @callback cleanupCallbackSync
	*/
	/**
	* Callback function for function composition.
	* @see {@link https://github.com/raszi/node-tmp/issues/57|raszi/node-tmp#57}
	*
	* @callback simpleCallback
	*/
	Object.defineProperty(module.exports, "tmpdir", {
		enumerable: true,
		configurable: false,
		get: function() {
			return _getTmpDirSync();
		}
	});
	module.exports.dir = dir;
	module.exports.dirSync = dirSync;
	module.exports.file = file;
	module.exports.fileSync = fileSync;
	module.exports.tmpName = tmpName;
	module.exports.tmpNameSync = tmpNameSync;
	module.exports.setGracefulCleanup = setGracefulCleanup;
}));
//#endregion
//#region node_modules/exceljs/lib/utils/iterate-stream.js
var require_iterate_stream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = async function* iterateStream(stream) {
		const contents = [];
		stream.on("data", (data) => contents.push(data));
		let resolveStreamEndedPromise;
		const streamEndedPromise = new Promise((resolve) => resolveStreamEndedPromise = resolve);
		let ended = false;
		stream.on("end", () => {
			ended = true;
			resolveStreamEndedPromise();
		});
		let error = false;
		stream.on("error", (err) => {
			error = err;
			resolveStreamEndedPromise();
		});
		while (!ended || contents.length > 0) {
			if (contents.length === 0) {
				stream.resume();
				await Promise.race([once(stream, "data"), streamEndedPromise]);
			} else {
				stream.pause();
				yield contents.shift();
			}
			if (error) throw error;
		}
		resolveStreamEndedPromise();
	};
	function once(eventEmitter, type) {
		return new Promise((resolve) => {
			let fired = false;
			const handler = () => {
				if (!fired) {
					fired = true;
					eventEmitter.removeListener(type, handler);
					resolve();
				}
			};
			eventEmitter.addListener(type, handler);
		});
	}
}));
//#endregion
//#region node_modules/exceljs/lib/stream/xlsx/worksheet-reader.js
var require_worksheet_reader = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { EventEmitter: EventEmitter$2 } = __require("node:events");
	var parseSax = require_parse_sax();
	var _ = require_under_dash();
	var utils = require_utils$2();
	var colCache = require_col_cache();
	var Dimensions = require_range();
	var Row = require_row();
	var Column = require_column();
	var WorksheetReader = class extends EventEmitter$2 {
		constructor({ workbook, id, iterator, options }) {
			super();
			this.workbook = workbook;
			this.id = id;
			this.iterator = iterator;
			this.options = options || {};
			this.name = `Sheet${this.id}`;
			this._columns = null;
			this._keys = {};
			this._dimensions = new Dimensions();
		}
		destroy() {
			throw new Error("Invalid Operation: destroy");
		}
		get dimensions() {
			return this._dimensions;
		}
		get columns() {
			return this._columns;
		}
		getColumn(c) {
			if (typeof c === "string") {
				const col = this._keys[c];
				if (col) return col;
				c = colCache.l2n(c);
			}
			if (!this._columns) this._columns = [];
			if (c > this._columns.length) {
				let n = this._columns.length + 1;
				while (n <= c) this._columns.push(new Column(this, n++));
			}
			return this._columns[c - 1];
		}
		getColumnKey(key) {
			return this._keys[key];
		}
		setColumnKey(key, value) {
			this._keys[key] = value;
		}
		deleteColumnKey(key) {
			delete this._keys[key];
		}
		eachColumnKey(f) {
			_.each(this._keys, f);
		}
		async read() {
			try {
				for await (const events of this.parse()) for (const { eventType, value } of events) this.emit(eventType, value);
				this.emit("finished");
			} catch (error) {
				this.emit("error", error);
			}
		}
		async *[Symbol.asyncIterator]() {
			for await (const events of this.parse()) for (const { eventType, value } of events) if (eventType === "row") yield value;
		}
		async *parse() {
			const { iterator, options } = this;
			let emitSheet = false;
			let emitHyperlinks = false;
			let hyperlinks = null;
			switch (options.worksheets) {
				case "emit": emitSheet = true;
			}
			switch (options.hyperlinks) {
				case "emit":
					emitHyperlinks = true;
					break;
				case "cache": this.hyperlinks = hyperlinks = {};
			}
			if (!emitSheet && !emitHyperlinks && !hyperlinks) return;
			const { sharedStrings, styles, properties } = this.workbook;
			let inCols = false;
			let inRows = false;
			let inHyperlinks = false;
			let cols = null;
			let row = null;
			let c = null;
			let current = null;
			for await (const events of parseSax(iterator)) {
				const worksheetEvents = [];
				for (const { eventType, value } of events) if (eventType === "opentag") {
					const node = value;
					if (emitSheet) switch (node.name) {
						case "cols":
							inCols = true;
							cols = [];
							break;
						case "sheetData":
							inRows = true;
							break;
						case "col":
							if (inCols) cols.push({
								min: parseInt(node.attributes.min, 10),
								max: parseInt(node.attributes.max, 10),
								width: parseFloat(node.attributes.width),
								styleId: parseInt(node.attributes.style || "0", 10)
							});
							break;
						case "row":
							if (inRows) {
								const r = parseInt(node.attributes.r, 10);
								row = new Row(this, r);
								if (node.attributes.ht) row.height = parseFloat(node.attributes.ht);
								if (node.attributes.s) {
									const styleId = parseInt(node.attributes.s, 10);
									const style = styles.getStyleModel(styleId);
									if (style) row.style = style;
								}
							}
							break;
						case "c":
							if (row) c = {
								ref: node.attributes.r,
								s: parseInt(node.attributes.s, 10),
								t: node.attributes.t
							};
							break;
						case "f":
							if (c) current = c.f = { text: "" };
							break;
						case "v":
							if (c) current = c.v = { text: "" };
							break;
						case "is":
						case "t": if (c) current = c.v = { text: "" };
					}
					if (emitHyperlinks || hyperlinks) switch (node.name) {
						case "hyperlinks":
							inHyperlinks = true;
							break;
						case "hyperlink": if (inHyperlinks) {
							const hyperlink = {
								ref: node.attributes.ref,
								rId: node.attributes["r:id"]
							};
							if (emitHyperlinks) worksheetEvents.push({
								eventType: "hyperlink",
								value: hyperlink
							});
							else hyperlinks[hyperlink.ref] = hyperlink;
						}
					}
				} else if (eventType === "text") {
					if (emitSheet) {
						if (current) current.text += value;
					}
				} else if (eventType === "closetag") {
					const node = value;
					if (emitSheet) switch (node.name) {
						case "cols":
							inCols = false;
							this._columns = Column.fromModel(cols);
							break;
						case "sheetData":
							inRows = false;
							break;
						case "row":
							this._dimensions.expandRow(row);
							worksheetEvents.push({
								eventType: "row",
								value: row
							});
							row = null;
							break;
						case "c": if (row && c) {
							const address = colCache.decodeAddress(c.ref);
							const cell = row.getCell(address.col);
							if (c.s) {
								const style = styles.getStyleModel(c.s);
								if (style) cell.style = style;
							}
							if (c.f) {
								const cellValue = { formula: c.f.text };
								if (c.v) if (c.t === "str") cellValue.result = utils.xmlDecode(c.v.text);
								else cellValue.result = parseFloat(c.v.text);
								cell.value = cellValue;
							} else if (c.v) switch (c.t) {
								case "s": {
									const index = parseInt(c.v.text, 10);
									if (sharedStrings) cell.value = sharedStrings[index];
									else cell.value = { sharedString: index };
									break;
								}
								case "inlineStr":
								case "str":
									cell.value = utils.xmlDecode(c.v.text);
									break;
								case "e":
									cell.value = { error: c.v.text };
									break;
								case "b":
									cell.value = parseInt(c.v.text, 10) !== 0;
									break;
								default: if (utils.isDateFmt(cell.numFmt)) cell.value = utils.excelToDate(parseFloat(c.v.text), properties.model && properties.model.date1904);
								else cell.value = parseFloat(c.v.text);
							}
							if (hyperlinks) {
								const hyperlink = hyperlinks[c.ref];
								if (hyperlink) {
									cell.text = cell.value;
									cell.value = void 0;
									cell.hyperlink = hyperlink;
								}
							}
							c = null;
						}
					}
					if (emitHyperlinks || hyperlinks) switch (node.name) {
						case "hyperlinks": inHyperlinks = false;
					}
				}
				if (worksheetEvents.length > 0) yield worksheetEvents;
			}
		}
	};
	module.exports = WorksheetReader;
}));
//#endregion
//#region node_modules/exceljs/lib/stream/xlsx/hyperlink-reader.js
var require_hyperlink_reader = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { EventEmitter: EventEmitter$1 } = __require("node:events");
	var parseSax = require_parse_sax();
	var Enums = require_enums();
	var RelType = require_rel_type();
	var HyperlinkReader = class extends EventEmitter$1 {
		constructor({ workbook, id, iterator, options }) {
			super();
			this.workbook = workbook;
			this.id = id;
			this.iterator = iterator;
			this.options = options;
		}
		get count() {
			return this.hyperlinks && this.hyperlinks.length || 0;
		}
		each(fn) {
			return this.hyperlinks.forEach(fn);
		}
		async read() {
			const { iterator, options } = this;
			let emitHyperlinks = false;
			let hyperlinks = null;
			switch (options.hyperlinks) {
				case "emit":
					emitHyperlinks = true;
					break;
				case "cache": this.hyperlinks = hyperlinks = {};
			}
			if (!emitHyperlinks && !hyperlinks) {
				this.emit("finished");
				return;
			}
			try {
				for await (const events of parseSax(iterator)) for (const { eventType, value } of events) if (eventType === "opentag") {
					const node = value;
					if (node.name === "Relationship") {
						const rId = node.attributes.Id;
						switch (node.attributes.Type) {
							case RelType.Hyperlink: {
								const relationship = {
									type: Enums.RelationshipType.Styles,
									rId,
									target: node.attributes.Target,
									targetMode: node.attributes.TargetMode
								};
								if (emitHyperlinks) this.emit("hyperlink", relationship);
								else hyperlinks[relationship.rId] = relationship;
							}
						}
					}
				}
				this.emit("finished");
			} catch (error) {
				this.emit("error", error);
			}
		}
	};
	module.exports = HyperlinkReader;
}));
//#endregion
//#region node_modules/exceljs/lib/stream/xlsx/workbook-reader.js
var require_workbook_reader = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fs = __require("node:fs");
	var { EventEmitter } = __require("node:events");
	var { PassThrough, Readable } = require_readable();
	var nodeStream = __require("node:stream");
	var unzip = require_unzip();
	var tmp = require_tmp();
	var iterateStream = require_iterate_stream();
	var parseSax = require_parse_sax();
	var StyleManager = require_styles_xform();
	var WorkbookXform = require_workbook_xform();
	var RelationshipsXform = require_relationships_xform();
	var WorksheetReader = require_worksheet_reader();
	var HyperlinkReader = require_hyperlink_reader();
	tmp.setGracefulCleanup();
	var WorkbookReader = class extends EventEmitter {
		constructor(input, options = {}) {
			super();
			this.input = input;
			this.options = {
				worksheets: "emit",
				sharedStrings: "cache",
				hyperlinks: "ignore",
				styles: "ignore",
				entries: "ignore",
				...options
			};
			this.styles = new StyleManager();
			this.styles.init();
		}
		_getStream(input) {
			if (input instanceof nodeStream.Readable || input instanceof Readable) return input;
			if (typeof input === "string") return fs.createReadStream(input);
			throw new Error(`Could not recognise input: ${input}`);
		}
		async read(input, options) {
			try {
				for await (const { eventType, value } of this.parse(input, options)) switch (eventType) {
					case "shared-strings":
						this.emit(eventType, value);
						break;
					case "worksheet":
						this.emit(eventType, value);
						await value.read();
						break;
					case "hyperlinks": this.emit(eventType, value);
				}
				this.emit("end");
				this.emit("finished");
			} catch (error) {
				this.emit("error", error);
			}
		}
		async *[Symbol.asyncIterator]() {
			for await (const { eventType, value } of this.parse()) if (eventType === "worksheet") yield value;
		}
		async *parse(input, options) {
			if (options) this.options = options;
			const stream = this.stream = this._getStream(input || this.input);
			const zip = unzip.Parse({ forceStream: true });
			stream.pipe(zip);
			const waitingWorkSheets = [];
			for await (const entry of iterateStream(zip)) {
				let match;
				let sheetNo;
				switch (entry.path) {
					case "_rels/.rels": break;
					case "xl/_rels/workbook.xml.rels":
						await this._parseRels(entry);
						break;
					case "xl/workbook.xml":
						await this._parseWorkbook(entry);
						break;
					case "xl/sharedStrings.xml":
						yield* this._parseSharedStrings(entry);
						break;
					case "xl/styles.xml":
						await this._parseStyles(entry);
						break;
					default: if (entry.path.match(/xl\/worksheets\/sheet\d+[.]xml/)) {
						match = entry.path.match(/xl\/worksheets\/sheet(\d+)[.]xml/);
						sheetNo = match[1];
						if (this.sharedStrings && this.workbookRels) yield* this._parseWorksheet(iterateStream(entry), sheetNo);
						else await new Promise((resolve, reject) => {
							tmp.file((err, path, fd, tempFileCleanupCallback) => {
								if (err) return reject(err);
								waitingWorkSheets.push({
									sheetNo,
									path,
									tempFileCleanupCallback
								});
								const tempStream = fs.createWriteStream(path);
								tempStream.on("error", reject);
								entry.pipe(tempStream);
								return tempStream.on("finish", () => {
									return resolve();
								});
							});
						});
					} else if (entry.path.match(/xl\/worksheets\/_rels\/sheet\d+[.]xml.rels/)) {
						match = entry.path.match(/xl\/worksheets\/_rels\/sheet(\d+)[.]xml.rels/);
						sheetNo = match[1];
						yield* this._parseHyperlinks(iterateStream(entry), sheetNo);
					}
				}
				entry.autodrain();
			}
			for (const { sheetNo, path, tempFileCleanupCallback } of waitingWorkSheets) {
				let fileStream = fs.createReadStream(path);
				if (!fileStream[Symbol.asyncIterator]) fileStream = fileStream.pipe(new PassThrough());
				yield* this._parseWorksheet(fileStream, sheetNo);
				tempFileCleanupCallback();
			}
		}
		_emitEntry(payload) {
			if (this.options.entries === "emit") this.emit("entry", payload);
		}
		async _parseRels(entry) {
			const xform = new RelationshipsXform();
			this.workbookRels = await xform.parseStream(iterateStream(entry));
		}
		async _parseWorkbook(entry) {
			this._emitEntry({ type: "workbook" });
			const workbook = new WorkbookXform();
			await workbook.parseStream(iterateStream(entry));
			this.properties = workbook.map.workbookPr;
			this.model = workbook.model;
		}
		async *_parseSharedStrings(entry) {
			this._emitEntry({ type: "shared-strings" });
			switch (this.options.sharedStrings) {
				case "cache":
					this.sharedStrings = [];
					break;
				case "emit": break;
				default: return;
			}
			let text = null;
			let richText = [];
			let index = 0;
			let font = null;
			for await (const events of parseSax(iterateStream(entry))) for (const { eventType, value } of events) if (eventType === "opentag") {
				const node = value;
				switch (node.name) {
					case "b":
						font = font || {};
						font.bold = true;
						break;
					case "charset":
						font = font || {};
						font.charset = parseInt(node.attributes.charset, 10);
						break;
					case "color":
						font = font || {};
						font.color = {};
						if (node.attributes.rgb) font.color.argb = node.attributes.argb;
						if (node.attributes.val) font.color.argb = node.attributes.val;
						if (node.attributes.theme) font.color.theme = node.attributes.theme;
						break;
					case "family":
						font = font || {};
						font.family = parseInt(node.attributes.val, 10);
						break;
					case "i":
						font = font || {};
						font.italic = true;
						break;
					case "outline":
						font = font || {};
						font.outline = true;
						break;
					case "rFont":
						font = font || {};
						font.name = node.value;
						break;
					case "si":
						font = null;
						richText = [];
						text = null;
						break;
					case "sz":
						font = font || {};
						font.size = parseInt(node.attributes.val, 10);
						break;
					case "strike": break;
					case "t":
						text = null;
						break;
					case "u":
						font = font || {};
						font.underline = true;
						break;
					case "vertAlign":
						font = font || {};
						font.vertAlign = node.attributes.val;
				}
			} else if (eventType === "text") text = text ? text + value : value;
			else if (eventType === "closetag") switch (value.name) {
				case "r":
					richText.push({
						font,
						text
					});
					font = null;
					text = null;
					break;
				case "si":
					if (this.options.sharedStrings === "cache") this.sharedStrings.push(richText.length ? { richText } : text);
					else if (this.options.sharedStrings === "emit") yield {
						index: index++,
						text: richText.length ? { richText } : text
					};
					richText = [];
					font = null;
					text = null;
			}
		}
		async _parseStyles(entry) {
			this._emitEntry({ type: "styles" });
			if (this.options.styles === "cache") {
				this.styles = new StyleManager();
				await this.styles.parseStream(iterateStream(entry));
			}
		}
		*_parseWorksheet(iterator, sheetNo) {
			this._emitEntry({
				type: "worksheet",
				id: sheetNo
			});
			const worksheetReader = new WorksheetReader({
				workbook: this,
				id: sheetNo,
				iterator,
				options: this.options
			});
			const matchingRel = (this.workbookRels || []).find((rel) => rel.Target === `worksheets/sheet${sheetNo}.xml`);
			const matchingSheet = matchingRel && (this.model.sheets || []).find((sheet) => sheet.rId === matchingRel.Id);
			if (matchingSheet) {
				worksheetReader.id = matchingSheet.id;
				worksheetReader.name = matchingSheet.name;
				worksheetReader.state = matchingSheet.state;
			}
			if (this.options.worksheets === "emit") yield {
				eventType: "worksheet",
				value: worksheetReader
			};
		}
		*_parseHyperlinks(iterator, sheetNo) {
			this._emitEntry({
				type: "hyperlinks",
				id: sheetNo
			});
			const hyperlinksReader = new HyperlinkReader({
				workbook: this,
				id: sheetNo,
				iterator,
				options: this.options
			});
			if (this.options.hyperlinks === "emit") yield {
				eventType: "hyperlinks",
				value: hyperlinksReader
			};
		}
	};
	WorkbookReader.Options = {
		worksheets: ["emit", "ignore"],
		sharedStrings: [
			"cache",
			"emit",
			"ignore"
		],
		hyperlinks: [
			"cache",
			"emit",
			"ignore"
		],
		styles: ["cache", "ignore"],
		entries: ["emit", "ignore"]
	};
	module.exports = WorkbookReader;
}));
//#endregion
//#region node_modules/exceljs/lib/exceljs.nodejs.js
var require_exceljs_nodejs = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var ExcelJS = {
		Workbook: require_workbook(),
		ModelContainer: require_modelcontainer(),
		stream: { xlsx: {
			WorkbookWriter: require_workbook_writer(),
			WorkbookReader: require_workbook_reader()
		} }
	};
	Object.assign(ExcelJS, require_enums());
	module.exports = ExcelJS;
}));
//#endregion
//#region node_modules/exceljs/excel.js
var require_excel = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* Copyright (c) 2014-2019 Guyon Roche
	* LICENCE: MIT - please refer to LICENSE file included with this module
	* or https://github.com/exceljs/exceljs/blob/master/LICENSE
	*/
	if (parseInt(processModule.versions.node.split(".")[0], 10) < 10) throw new Error("For node versions older than 10, please use the ES5 Import: https://github.com/exceljs/exceljs#es5-imports");
	module.exports = require_exceljs_nodejs();
}));
//#endregion
export { require_excel as t };
