import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "./react.mjs";
//#region node_modules/react-colorful/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function l() {
	return (l = Object.assign || function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var r = arguments[e];
			for (var t in r) Object.prototype.hasOwnProperty.call(r, t) && (n[t] = r[t]);
		}
		return n;
	}).apply(this, arguments);
}
function c(n, e) {
	if (null == n) return {};
	var r, t, a = {}, o = Object.keys(n);
	for (t = 0; t < o.length; t++) e.indexOf(r = o[t]) >= 0 || (a[r] = n[r]);
	return a;
}
function f(n) {
	var r = (0, import_react.useRef)(n), t = (0, import_react.useRef)(function(n) {
		r.current && r.current(n);
	});
	return r.current = n, t.current;
}
var s = function(n, e, r) {
	return void 0 === e && (e = 0), void 0 === r && (r = 1), n > r ? r : n < e ? e : n;
};
var h = function(n) {
	return "touches" in n;
};
var v = function(n) {
	return n && n.ownerDocument.defaultView || self;
};
var d = function(n, e, r) {
	var t = n.getBoundingClientRect(), a = h(e) ? function(n, e) {
		for (var r = 0; r < n.length; r++) if (n[r].identifier === e) return n[r];
		return n[0];
	}(e.touches, r) : e;
	return {
		left: s((a.pageX - (t.left + v(n).pageXOffset)) / t.width),
		top: s((a.pageY - (t.top + v(n).pageYOffset)) / t.height)
	};
};
var m = function(n) {
	!h(n) && n.preventDefault();
};
var g = import_react.memo(function(a) {
	var o = a.onMove, u = a.onKey, i = a.onEnd, s = c(a, [
		"onMove",
		"onKey",
		"onEnd"
	]), g = (0, import_react.useRef)(null), p = f(o), b = f(u), E = f(i), M = (0, import_react.useRef)(null), _ = (0, import_react.useMemo)(function() {
		var n = !1, e = 0, r = function(n) {
			h(n) && (e = Date.now()), m(n), (h(n) ? n.touches.length > 0 : n.buttons > 0) && g.current ? p(d(g.current, n, M.current)) : (a(!1), E());
		}, t = function() {
			n && (e = Date.now()), a(!1), E();
		};
		function a(e) {
			var a = v(g.current), o = e ? a.addEventListener : a.removeEventListener;
			o(n ? "touchmove" : "mousemove", r), o(n ? "touchend" : "mouseup", t), n && o("touchcancel", t);
		}
		return [
			function(r) {
				var t = r.nativeEvent, o = g.current;
				if (o && (h(t) || !(t.button || Date.now() - e < 800))) {
					if (m(t), a(!1), n = h(t), h(t)) {
						e = Date.now();
						var u = t.changedTouches || [];
						u.length && (M.current = u[0].identifier);
					}
					o.focus(), a(!0), p(d(o, t, M.current));
				}
			},
			function(n) {
				var e = n.which || n.keyCode;
				e < 37 || e > 40 || (n.preventDefault(), b({
					left: 39 === e ? .05 : 37 === e ? -.05 : 0,
					top: 40 === e ? .05 : 38 === e ? -.05 : 0
				}));
			},
			function(n) {
				var e = n.which || n.keyCode;
				e >= 37 && e <= 40 && E();
			},
			a
		];
	}, [
		b,
		p,
		E
	]), C = _[0], I = _[1], x = _[2], y = _[3];
	return (0, import_react.useEffect)(function() {
		return y;
	}, [y]), import_react.createElement("div", l({}, s, {
		onTouchStart: C,
		onMouseDown: C,
		className: "react-colorful__interactive",
		ref: g,
		onKeyDown: I,
		onKeyUp: x,
		tabIndex: 0,
		role: "slider"
	}));
});
var p = function(n) {
	return n.filter(Boolean).join(" ");
};
var b = function(e) {
	var r = e.color, t = e.left, a = e.top, o = void 0 === a ? .5 : a, u = p(["react-colorful__pointer", e.className]);
	return import_react.createElement("div", {
		className: u,
		style: {
			top: 100 * o + "%",
			left: 100 * t + "%"
		}
	}, import_react.createElement("div", {
		className: "react-colorful__pointer-fill",
		style: { backgroundColor: r }
	}));
};
var E = function(n, e, r) {
	return void 0 === e && (e = 0), void 0 === r && (r = Math.pow(10, e)), Math.round(r * n) / r;
};
360 / (2 * Math.PI);
var _ = function(n) {
	return B(C(n));
};
var C = function(n) {
	return "#" === n[0] && (n = n.substring(1)), n.length < 6 ? {
		r: parseInt(n[0] + n[0], 16),
		g: parseInt(n[1] + n[1], 16),
		b: parseInt(n[2] + n[2], 16),
		a: 4 === n.length ? parseInt(n[3] + n[3], 16) / 255 : 1
	} : {
		r: parseInt(n.substring(0, 2), 16),
		g: parseInt(n.substring(2, 4), 16),
		b: parseInt(n.substring(4, 6), 16),
		a: 8 === n.length ? parseInt(n.substring(6, 8), 16) / 255 : 1
	};
};
var w = function(n) {
	var e = n.s, r = n.v, t = n.a, a = (200 - e) * r / 100;
	return {
		h: E(n.h),
		s: E(a > 0 && a < 200 ? e * r / 100 / (a <= 100 ? a : 200 - a) * 100 : 0),
		l: E(a / 2),
		a: E(t, 2)
	};
};
var N = function(n) {
	var e = w(n);
	return "hsl(" + e.h + ", " + e.s + "%, " + e.l + "%)";
};
var S = function(n) {
	var e = n.h, r = n.s, t = n.v, a = n.a;
	e = e / 360 * 6, r /= 100, t /= 100;
	var o = Math.floor(e), u = t * (1 - r), l = t * (1 - (e - o) * r), c = t * (1 - (1 - e + o) * r), i = o % 6;
	return {
		r: E(255 * [
			t,
			l,
			u,
			u,
			c,
			t
		][i]),
		g: E(255 * [
			c,
			t,
			t,
			l,
			u,
			u
		][i]),
		b: E(255 * [
			u,
			u,
			c,
			t,
			t,
			l
		][i]),
		a: E(a, 2)
	};
};
var K = function(n) {
	var e = n.toString(16);
	return e.length < 2 ? "0" + e : e;
};
var z = function(n) {
	var e = S(n), r = e.r, t = e.g, a = e.b, o = E(E(255 * n.a, 12)), u = o < 255 ? K(o) : "";
	return "#" + K(r) + K(t) + K(a) + u;
};
var B = function(n) {
	var e = n.r, r = n.g, t = n.b, a = n.a, o = Math.max(e, r, t), u = o - Math.min(e, r, t), l = u ? o === e ? (r - t) / u : o === r ? 2 + (t - e) / u : 4 + (e - r) / u : 0;
	return {
		h: 60 * (l < 0 ? l + 6 : l),
		s: o ? u / o * 100 : 0,
		v: o / 255 * 100,
		a
	};
};
var L = import_react.memo(function(e) {
	var r = e.hue, t = e.onChange, a = e.onChangeEnd, o = p(["react-colorful__hue", e.className]);
	return import_react.createElement("div", { className: o }, import_react.createElement(g, {
		onMove: function(n) {
			t({ h: 360 * n.left });
		},
		onKey: function(n) {
			t({ h: s(r + 360 * n.left, 0, 360) });
		},
		onEnd: a,
		"aria-label": "Hue",
		"aria-valuenow": E(r),
		"aria-valuemax": "360",
		"aria-valuemin": "0"
	}, import_react.createElement(b, {
		className: "react-colorful__hue-pointer",
		left: r / 360,
		color: N({
			h: r,
			s: 100,
			v: 100,
			a: 1
		})
	})));
});
var H = import_react.memo(function(e) {
	var r = e.hsva, t = e.onChange, a = e.onChangeEnd, o = { backgroundColor: N({
		h: r.h,
		s: 100,
		v: 100,
		a: 1
	}) };
	return import_react.createElement("div", {
		className: "react-colorful__saturation",
		style: o
	}, import_react.createElement(g, {
		onMove: function(n) {
			t({
				s: 100 * n.left,
				v: 100 - 100 * n.top
			});
		},
		onKey: function(n) {
			t({
				s: s(r.s + 100 * n.left, 0, 100),
				v: s(r.v - 100 * n.top, 0, 100)
			});
		},
		onEnd: a,
		"aria-label": "Color",
		"aria-valuetext": "Saturation " + E(r.s) + "%, Brightness " + E(r.v) + "%",
		"aria-valuenow": E(r.s)
	}, import_react.createElement(b, {
		className: "react-colorful__saturation-pointer",
		top: 1 - r.v / 100,
		left: r.s / 100,
		color: N(r)
	})));
});
var F = function(n, e) {
	if (n === e) return !0;
	for (var r in n) if (n[r] !== e[r]) return !1;
	return !0;
};
var P = function(n, e) {
	return n.toLowerCase() === e.toLowerCase() || F(C(n), C(e));
};
function U(n, r, u, l) {
	var c = f(u), i = f(l), s = (0, import_react.useState)(function() {
		return n.toInternal(r);
	}), h = s[0], v = s[1], d = (0, import_react.useRef)({
		color: r,
		internal: h,
		colorModel: n
	}), m = (0, import_react.useRef)(!1), g = (0, import_react.useRef)(h), p = (0, import_react.useRef)(r);
	return (0, import_react.useEffect)(function() {
		var e = r !== p.current && !n.equal(r, d.current.color);
		if (p.current = r, e || n !== d.current.colorModel) {
			var t = e ? r : d.current.color, a = n.toInternal(t);
			d.current = {
				internal: a,
				color: t,
				colorModel: n
			}, v(g.current = a), e && (m.current = !1);
		}
	}, [r, n]), [
		h,
		(0, import_react.useCallback)(function(e) {
			var r, t = g.current = Object.assign({}, g.current, e);
			v(t), F(t, d.current.internal) || n.equal(r = n.fromInternal(t), d.current.color) || (d.current = {
				internal: t,
				color: r,
				colorModel: n
			}, m.current = !0, c(r));
		}, [n, c]),
		(0, import_react.useCallback)(function() {
			m.current && (m.current = !1, i(d.current.color));
		}, [i])
	];
}
var W;
var X = "undefined" != typeof window ? import_react.useLayoutEffect : import_react.useEffect;
var Y = function() {
	return W || ("undefined" != typeof __webpack_nonce__ ? __webpack_nonce__ : void 0);
};
var V = /* @__PURE__ */ new WeakMap();
var G = function(n) {
	X(function() {
		var e = n.current;
		if ("undefined" != typeof document && e) {
			var r = e.getRootNode ? e.getRootNode() : e.ownerDocument, t = r && ("head" in r || "host" in r) ? r : e.ownerDocument;
			if (!V.has(t)) {
				var a = "head" in t ? t.head || t.documentElement : t, o = (a.ownerDocument || document).createElement("style");
				o.textContent = ".react-colorful{position:relative;display:flex;flex-direction:column;width:200px;height:200px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;cursor:default}.react-colorful__saturation{position:relative;flex-grow:1;border-color:transparent;border-bottom:12px solid #000;border-radius:8px 8px 0 0;background-image:linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.react-colorful__alpha-gradient,.react-colorful__pointer-fill{content:\"\";position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;border-radius:inherit}.react-colorful__alpha-gradient,.react-colorful__saturation{box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)}.react-colorful__alpha,.react-colorful__hue{position:relative;height:24px}.react-colorful__hue{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.react-colorful__last-control{border-radius:0 0 8px 8px}.react-colorful__interactive{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;outline:none;touch-action:none}.react-colorful__pointer{position:absolute;z-index:1;box-sizing:border-box;width:28px;height:28px;transform:translate(-50%,-50%);background-color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.2)}.react-colorful__interactive:focus .react-colorful__pointer{transform:translate(-50%,-50%) scale(1.1)}.react-colorful__alpha,.react-colorful__alpha-pointer{background-color:#fff;background-image:url('data:image/svg+xml;charset=utf-8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill-opacity=\".05\"><path d=\"M8 0h8v8H8zM0 8h8v8H0z\"/></svg>')}.react-colorful__saturation-pointer{z-index:3}.react-colorful__hue-pointer{z-index:2}";
				var u = Y();
				u && o.setAttribute("nonce", u), V.set(t, o), a.appendChild(o);
			}
		}
	}, []);
};
var J = function(r) {
	var t = r.className, a = r.colorModel, o = r.color, u = void 0 === o ? a.defaultColor : o, i = r.onChange, f = r.onChangeEnd, s = c(r, [
		"className",
		"colorModel",
		"color",
		"onChange",
		"onChangeEnd"
	]), h = (0, import_react.useRef)(null);
	G(h);
	var v = U(a, u, i, f), d = v[0], m = v[1], g = v[2], b = p(["react-colorful", t]);
	return import_react.createElement("div", l({}, s, {
		ref: h,
		className: b
	}), import_react.createElement(H, {
		hsva: d,
		onChange: m,
		onChangeEnd: g
	}), import_react.createElement(L, {
		hue: d.h,
		onChange: m,
		onChangeEnd: g,
		className: "react-colorful__last-control"
	}));
};
var Q = {
	defaultColor: "000",
	toInternal: _,
	fromInternal: function(n) {
		return z({
			h: n.h,
			s: n.s,
			v: n.v,
			a: 1
		});
	},
	equal: P
};
var Z = function(e) {
	return import_react.createElement(J, l({}, e, { colorModel: Q }));
};
var Fe = /^#?([0-9A-F]{3,8})$/i;
var Te = function(e) {
	var r = e.color, u = void 0 === r ? "" : r, i = e.onChange, s = e.onBlur, h = e.escape, v = e.validate, d = e.format, m = e.process, g = c(e, [
		"color",
		"onChange",
		"onBlur",
		"escape",
		"validate",
		"format",
		"process"
	]), p = (0, import_react.useState)(function() {
		return h(u);
	}), b = p[0], E = p[1], M = (0, import_react.useState)(null), _ = M[0], C = M[1], I = f(i), x = f(s), y = (0, import_react.useCallback)(function(n) {
		var e = n.target, r = h(e.value), t = e.selectionStart, a = e.selectionEnd, o = n.nativeEvent;
		if (o && !o.isComposing && null != t && null != a) {
			var u = function(n) {
				var r = h(e.value.slice(0, n));
				return d ? d(r).length : r.length;
			};
			C([
				e,
				u(t),
				u(a)
			]);
		}
		E(r), v(r) && I(m ? m(r) : r);
	}, [
		h,
		d,
		m,
		v,
		I
	]);
	X(function() {
		_ && _[0].setSelectionRange(_[1], _[2]);
	}, [_]);
	var k = (0, import_react.useCallback)(function(n) {
		v(n.target.value) || E(h(u)), x(n);
	}, [
		u,
		h,
		v,
		x
	]);
	return (0, import_react.useEffect)(function() {
		E(h(u));
	}, [u, h]), import_react.createElement("input", l({}, g, {
		value: d ? d(b) : b,
		spellCheck: "false",
		onChange: y,
		onBlur: k
	}));
};
var Pe = function(n) {
	return "#" + n;
};
var Ue = function(e) {
	var r = e.prefixed, t = e.alpha, a = c(e, ["prefixed", "alpha"]), u = (0, import_react.useCallback)(function(n) {
		return n.replace(/([^0-9A-F]+)/gi, "").substring(0, t ? 8 : 6);
	}, [t]), i = (0, import_react.useCallback)(function(n) {
		return function(n, e) {
			var r = Fe.exec(n), t = r ? r[1].length : 0;
			return 3 === t || 6 === t || !!e && 4 === t || !!e && 8 === t;
		}(n, t);
	}, [t]);
	return import_react.createElement(Te, l({}, a, {
		escape: u,
		format: r ? Pe : void 0,
		process: Pe,
		validate: i
	}));
};
//#endregion
export { Z as n, Ue as t };
