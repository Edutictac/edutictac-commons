// ../edutictac-commons/node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, T = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ee = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, te = /-\w/g, E = ee((e) => e.replace(te, (e) => e.slice(1).toUpperCase())), D = /\B([A-Z])/g, O = ee((e) => e.replace(D, "-$1").toLowerCase()), k = ee((e) => e.charAt(0).toUpperCase() + e.slice(1)), ne = ee((e) => e ? `on${k(e)}` : ""), A = (e, t) => !Object.is(e, t), j = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, re = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, M = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, N, ie = () => N ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function ae(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? ce(r) : ae(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var oe = /;(?![^(]*\))/g, P = /:([^]+)/, se = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ce(e) {
	let t = {};
	return e.replace(se, (e) => e.startsWith("/*") ? "" : e).split(oe).forEach((e) => {
		if (e) {
			let n = e.split(P);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function F(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = F(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var le = /* @__PURE__ */ e("itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function ue(e) {
	return !!e || e === "";
}
function de(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = I(e[i], t[i], n);
	return r;
}
function fe(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && I(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function pe(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? fe(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !I(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function me(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function I(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? me(e, t, n, de) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : me(e, t, n, pe) : String(e) === String(t))));
}
function L(e, t) {
	return e.findIndex((e) => I(e, t));
}
var he = (e) => !!(e && e.__v_isRef === !0), R = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? he(e) ? R(e.value) : JSON.stringify(e, ge, 2) : String(e), ge = (e, t) => he(t) ? ge(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[_e(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => _e(e)) } : _(t) ? _e(t) : v(t) && !d(t) && !C(t) ? String(t) : t, _e = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, z, ve = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && z && (z.active ? (this.parent = z, this.index = (z.scopes || (z.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = z;
			try {
				return z = this, e();
			} finally {
				z = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = z, z = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (z === this) z = this.prevScope;
			else {
				let e = z;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function ye() {
	return z;
}
var B, be = /* @__PURE__ */ new WeakSet(), xe = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, z && (z.active ? z.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, be.has(this) && (be.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Te(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Re(this), Oe(this);
		let e = B, t = Pe;
		B = this, Pe = !0;
		try {
			return this.fn();
		} finally {
			ke(this), B = e, Pe = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Me(e);
			this.deps = this.depsTail = void 0, Re(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? be.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Ae(this) && this.run();
	}
	get dirty() {
		return Ae(this);
	}
}, Se = 0, Ce, we;
function Te(e, t = !1) {
	e.flags |= 8, t ? (e.next = we, we = e) : (e.next = Ce, Ce = e);
}
function Ee() {
	Se++;
}
function De() {
	if (--Se > 0) return;
	if (we) {
		let e = we;
		for (we = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Ce;) {
		let t = Ce;
		for (Ce = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Oe(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ke(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Me(r), Ne(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Ae(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (je(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function je(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ze) || (e.globalVersion = ze, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ae(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = B, r = Pe;
	B = e, Pe = !0;
	try {
		Oe(e);
		let n = e.fn(e._value);
		(t.version === 0 || A(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		B = n, Pe = r, ke(e), e.flags &= -3;
	}
}
function Me(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Me(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ne(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Pe = !0, Fe = [];
function Ie() {
	Fe.push(Pe), Pe = !1;
}
function Le() {
	let e = Fe.pop();
	Pe = e === void 0 || e;
}
function Re(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = B;
		B = void 0;
		try {
			t();
		} finally {
			B = e;
		}
	}
}
var ze = 0, Be = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Ve = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!B || !Pe || B === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== B) t = this.activeLink = new Be(B, this), B.deps ? (t.prevDep = B.depsTail, B.depsTail.nextDep = t, B.depsTail = t) : B.deps = B.depsTail = t, He(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = B.depsTail, t.nextDep = void 0, B.depsTail.nextDep = t, B.depsTail = t, B.deps === t && (B.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, ze++, this.notify(e);
	}
	notify(e) {
		Ee();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			De();
		}
	}
};
function He(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) He(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Ue = /* @__PURE__ */ new WeakMap(), We = /* @__PURE__ */ Symbol(""), Ge = /* @__PURE__ */ Symbol(""), Ke = /* @__PURE__ */ Symbol("");
function V(e, t, n) {
	if (Pe && B) {
		let t = Ue.get(e);
		t || Ue.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Ve()), r.map = t, r.key = n), r.track();
	}
}
function qe(e, t, n, r, i, a) {
	let o = Ue.get(e);
	if (!o) {
		ze++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Ee(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === Ke || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(Ke)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(We)), f(e) && s(o.get(Ge)));
				break;
			case "delete":
				i || (s(o.get(We)), f(e) && s(o.get(Ge)));
				break;
			case "set": f(e) && s(o.get(We));
		}
	}
	De();
}
function Je(e) {
	let t = /* @__PURE__ */ H(e);
	return t === e || (V(t, "iterate", Ke), /* @__PURE__ */ Pt(e)) ? t : /* @__PURE__ */ Nt(e) ? /* @__PURE__ */ Mt(e) ? t.map((e) => Rt(Lt(e))) : t.map(Rt) : t.map(Lt);
}
function Ye(e) {
	return V(e = /* @__PURE__ */ H(e), "iterate", Ke), e;
}
function Xe(e, t) {
	return /* @__PURE__ */ Nt(e) ? Rt(/* @__PURE__ */ Mt(e) ? Lt(t) : t) : Lt(t);
}
var Ze = {
	__proto__: null,
	[Symbol.iterator]() {
		return Qe(this, Symbol.iterator, (e) => Xe(this, e));
	},
	concat(...e) {
		return Je(this).concat(...e.map((e) => d(e) ? Je(e) : e));
	},
	entries() {
		return Qe(this, "entries", (e) => (e[1] = Xe(this, e[1]), e));
	},
	every(e, t) {
		return tt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return tt(this, "filter", e, t, (e) => e.map((e) => Xe(this, e)), arguments);
	},
	find(e, t) {
		return tt(this, "find", e, t, (e) => Xe(this, e), arguments);
	},
	findIndex(e, t) {
		return tt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return tt(this, "findLast", e, t, (e) => Xe(this, e), arguments);
	},
	findLastIndex(e, t) {
		return tt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return tt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return rt(this, "includes", e);
	},
	indexOf(...e) {
		return rt(this, "indexOf", e);
	},
	join(e) {
		return Je(this).join(e);
	},
	lastIndexOf(...e) {
		return rt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return tt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return it(this, "pop");
	},
	push(...e) {
		return it(this, "push", e);
	},
	reduce(e, ...t) {
		return nt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return nt(this, "reduceRight", e, t);
	},
	shift() {
		return it(this, "shift");
	},
	some(e, t) {
		return tt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return it(this, "splice", e);
	},
	toReversed() {
		return Je(this).toReversed();
	},
	toSorted(e) {
		return Je(this).toSorted(e);
	},
	toSpliced(...e) {
		return Je(this).toSpliced(...e);
	},
	unshift(...e) {
		return it(this, "unshift", e);
	},
	values() {
		return Qe(this, "values", (e) => Xe(this, e));
	}
};
function Qe(e, t, n) {
	let r = Ye(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ Pt(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => $e(a.next(), n), i !== et[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => $e(a._next(), n);
	}
	return a;
}
function $e(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var et = Array.prototype;
function tt(e, t, n, r, i, a) {
	let o = Ye(e), s = o !== e && !/* @__PURE__ */ Pt(e), c = o[t];
	if (c !== et[t]) {
		let t = c.apply(e, a);
		return s ? Lt(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, Xe(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function nt(e, t, n, r) {
	let i = Ye(e), a = i !== e && !/* @__PURE__ */ Pt(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = Xe(e, t)), n.call(this, t, Xe(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? Xe(e, c) : c;
}
function rt(e, t, n) {
	let r = /* @__PURE__ */ H(e);
	V(r, "iterate", Ke);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Ft(n[0]) ? (n[0] = /* @__PURE__ */ H(n[0]), r[t](...n)) : i;
}
function it(e, t, n = []) {
	Ie(), Ee();
	let r = (/* @__PURE__ */ H(e))[t].apply(e, n);
	return De(), Le(), r;
}
var at = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), ot = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function st(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ H(this);
	return V(t, "has", e), t.hasOwnProperty(e);
}
var ct = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Et : Tt : i ? wt : Ct).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = Ze[t])) return e;
			if (t === "hasOwnProperty") return st;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ U(e) ? e : n);
		if ((_(t) ? ot.has(t) : at(t)) || (r || V(e, "get", t), i)) return o;
		if (/* @__PURE__ */ U(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ At(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ At(o) : /* @__PURE__ */ Ot(o) : o;
	}
}, lt = class extends ct {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Nt(i);
			if (!/* @__PURE__ */ Pt(n) && !/* @__PURE__ */ Nt(n) && (i = /* @__PURE__ */ H(i), n = /* @__PURE__ */ H(n)), !a && /* @__PURE__ */ U(i) && !/* @__PURE__ */ U(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ U(e) ? e : r);
		return e === /* @__PURE__ */ H(r) && s && (o ? A(n, i) && qe(e, "set", t, n, i) : qe(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && qe(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && ot.has(t) || V(e, "has", t), n;
	}
	ownKeys(e) {
		return V(e, "iterate", d(e) ? "length" : We), Reflect.ownKeys(e);
	}
}, ut = class extends ct {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, dt = /* @__PURE__ */ new lt(), ft = /* @__PURE__ */ new ut(), pt = /* @__PURE__ */ new lt(!0), mt = (e) => e, ht = (e) => Reflect.getPrototypeOf(e);
function gt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ H(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? mt : t ? Rt : Lt;
		return !t && V(a, "iterate", l ? Ge : We), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function _t(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function vt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ H(r), a = /* @__PURE__ */ H(n);
			e || (A(n, a) && V(i, "get", n), V(i, "get", a));
			let { has: o } = ht(i), s = t ? mt : e ? Rt : Lt;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && V(/* @__PURE__ */ H(t), "iterate", We), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ H(n), i = /* @__PURE__ */ H(t);
			return e || (A(t, i) && V(r, "has", t), V(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ H(a), s = t ? mt : e ? Rt : Lt;
			return !e && V(o, "iterate", We), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: _t("add"),
		set: _t("set"),
		delete: _t("delete"),
		clear: _t("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ H(this), r = ht(n), i = /* @__PURE__ */ H(e), a = !t && !/* @__PURE__ */ Pt(e) && !/* @__PURE__ */ Nt(e) ? i : e;
			return r.has.call(n, a) || A(e, a) && r.has.call(n, e) || A(i, a) && r.has.call(n, i) || (n.add(a), qe(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ Pt(n) || /* @__PURE__ */ Nt(n) || (n = /* @__PURE__ */ H(n));
			let r = /* @__PURE__ */ H(this), { has: i, get: a } = ht(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ H(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? A(n, s) && qe(r, "set", e, n, s) : qe(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ H(this), { has: n, get: r } = ht(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ H(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && qe(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ H(this), t = e.size !== 0, n = e.clear();
			return t && qe(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = gt(r, e, t);
	}), n;
}
function yt(e, t) {
	let n = vt(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var bt = { get: /* @__PURE__ */ yt(!1, !1) }, xt = { get: /* @__PURE__ */ yt(!1, !0) }, St = { get: /* @__PURE__ */ yt(!0, !1) }, Ct = /* @__PURE__ */ new WeakMap(), wt = /* @__PURE__ */ new WeakMap(), Tt = /* @__PURE__ */ new WeakMap(), Et = /* @__PURE__ */ new WeakMap();
function Dt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Ot(e) {
	return /* @__PURE__ */ Nt(e) ? e : jt(e, !1, dt, bt, Ct);
}
// @__NO_SIDE_EFFECTS__
function kt(e) {
	return jt(e, !1, pt, xt, wt);
}
// @__NO_SIDE_EFFECTS__
function At(e) {
	return jt(e, !0, ft, St, Tt);
}
function jt(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Dt(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Mt(e) {
	return /* @__PURE__ */ Nt(e) ? /* @__PURE__ */ Mt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Nt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Pt(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Ft(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function H(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ H(t) : e;
}
function It(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && re(e, "__v_skip", !0), e;
}
var Lt = (e) => v(e) ? /* @__PURE__ */ Ot(e) : e, Rt = (e) => v(e) ? /* @__PURE__ */ At(e) : e;
// @__NO_SIDE_EFFECTS__
function U(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function W(e) {
	return zt(e, !1);
}
function zt(e, t) {
	return /* @__PURE__ */ U(e) ? e : new Bt(e, t);
}
var Bt = class {
	constructor(e, t) {
		this.dep = new Ve(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ H(e), this._value = t ? e : Lt(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Pt(e) || /* @__PURE__ */ Nt(e);
		e = n ? e : /* @__PURE__ */ H(e), A(e, t) && (this._rawValue = e, this._value = n ? e : Lt(e), this.dep.trigger());
	}
};
function G(e) {
	return /* @__PURE__ */ U(e) ? e.value : e;
}
var Vt = {
	get: (e, t, n) => t === "__v_raw" ? e : G(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ U(i) && !/* @__PURE__ */ U(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Ht(e) {
	return /* @__PURE__ */ Mt(e) ? e : new Proxy(e, Vt);
}
var Ut = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Ve(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ze - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && B !== this) return Te(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return je(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Wt(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new Ut(r, i, n);
}
var Gt = {}, Kt = /* @__PURE__ */ new WeakMap(), qt = void 0;
function Jt(e, t = !1, n = qt) {
	if (n) {
		let t = Kt.get(n);
		t || Kt.set(n, t = []), t.push(e);
	}
}
function Yt(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ Pt(e) || o === !1 || o === 0 ? Xt(e, 1) : Xt(e), m, g, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ U(e) ? (g = () => e.value, y = /* @__PURE__ */ Pt(e)) : /* @__PURE__ */ Mt(e) ? (g = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Mt(e) || /* @__PURE__ */ Pt(e)), g = () => e.map((e) => {
		if (/* @__PURE__ */ U(e)) return e.value;
		if (/* @__PURE__ */ Mt(e)) return p(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : g = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			Ie();
			try {
				_();
			} finally {
				Le();
			}
		}
		let t = qt;
		qt = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			qt = t;
		}
	} : r, n && o) {
		let e = g, t = o === !0 ? Infinity : o;
		g = () => Xt(e(), t);
	}
	let x = ye(), S = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			try {
				return e(...t);
			} finally {
				S();
			}
		};
	}
	let C = b ? Array(e.length).fill(Gt) : Gt, w = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (n) {
				let t = m.run();
				if (e || o || y || (b ? t.some((e, t) => A(e, C[t])) : A(t, C))) {
					let e = qt;
					Ie();
					try {
						_ && _(), qt = m;
						let e = [
							t,
							C === Gt ? void 0 : b && C[0] === Gt ? [] : C,
							v
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						qt = e, Le();
					}
				}
			} else m.run();
		}
	};
	return u && u(w), m = new xe(g), m.scheduler = l ? () => l(w, !1) : w, v = (e) => Jt(e, !1, m), _ = m.onStop = () => {
		let e = Kt.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			Kt.delete(m);
		}
	}, n ? a ? w(!0) : C = m.run() : l ? l(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function Xt(e, t = Infinity, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ U(e)) Xt(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) Xt(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		Xt(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) Xt(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && Xt(e[r], t, n);
	}
	return e;
}
// ../edutictac-commons/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function Zt(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		$t(e, t, n);
	}
}
function Qt(e, t, n, r) {
	if (h(e)) {
		let i = Zt(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			$t(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Qt(e[a], t, n, r));
		return i;
	}
}
function $t(e, n, r, i = !0) {
	let a = n ? n.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, a = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, a) === !1) return;
			}
			t = t.parent;
		}
		if (o) {
			Ie(), Zt(o, null, 10, [
				e,
				i,
				a
			]), Le();
			return;
		}
	}
	en(e, r, a, i, s);
}
function en(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var K = [], tn = -1, nn = [], rn = null, an = 0, on = /* @__PURE__ */ Promise.resolve(), sn = null;
function cn(e) {
	let t = sn || on;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function ln(e) {
	let t = tn + 1, n = K.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = K[r], a = _n(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function un(e) {
	if (!(e.flags & 1)) {
		let t = _n(e), n = K[K.length - 1];
		!n || !(e.flags & 2) && t >= _n(n) ? K.push(e) : K.splice(ln(t), 0, e), e.flags |= 1, dn();
	}
}
function dn() {
	sn ||= on.then(vn);
}
function fn(e) {
	if (!d(e)) rn && e.id === -1 ? rn.splice(an + 1, 0, e) : e.flags & 1 || (nn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) nn.push(e[t]);
	dn();
}
function pn(e, t, n, r = tn + 1) {
	for (; r < K.length; r++) {
		let n = K[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			K.splice(r, 1), r = e ? r - 1 : tn, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function mn(e, t, n = 0) {
	if (nn.length) {
		let e = nn, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < nn.length; i++) {
				let a = nn[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? nn[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => _n(e) - _n(t));
		if (nn.length = r, rn) {
			for (let e = 0; e < i.length; e++) rn.push(i[e]);
			return;
		}
		for (rn = i, an = 0; an < rn.length; an++) {
			let e = rn[an];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		rn = null, an = 0;
	}
}
var hn = !1;
function gn(e, t) {
	if (hn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(nn);
	e(), hn = !0;
	try {
		pn(void 0, t), mn(void 0, n, t);
	} finally {
		hn = !1;
	}
}
var _n = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function vn(e) {
	try {
		for (tn = 0; tn < K.length; tn++) {
			let e = K[tn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Zt(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; tn < K.length; tn++) {
			let e = K[tn];
			e && (e.flags &= -2);
		}
		tn = -1, K.length = 0, mn(e), sn = null, (K.length || nn.length) && vn(e);
	}
}
var yn = null, bn = null;
function xn(e) {
	let t = yn;
	return yn = e, bn = e && e.type.__scopeId || null, t;
}
function Sn(e, t = yn, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && li(-1);
		let i = xn(t), a = ai.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = ai.length; e > a; e--) si();
			xn(i), r._d && li(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function q(e, n) {
	if (yn === null) return e;
	let r = Wi(yn), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && Xt(o), i.push({
			dir: a,
			instance: r,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function Cn(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (Ie(), Qt(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Le());
	}
}
function wn(e, t, n = !1) {
	let r = ji();
	if (r || mr) {
		let i = mr ? mr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var Tn = /* @__PURE__ */ Symbol.for("v-scx"), En = () => wn(Tn);
function Dn(e, t, n) {
	return On(e, t, n);
}
function On(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (Li) {
		if (c === "sync") {
			let e = En();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Ai;
	u.call = (e, t, n) => Qt(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, J(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : un(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = Yt(e, n, u);
	return Li && (f ? f.push(h) : d && h()), h;
}
var kn = /* @__PURE__ */ new WeakMap(), An = /* @__PURE__ */ Symbol("_vte"), jn = (e) => e.__isTeleport, Mn = (e) => e && (e.disabled || e.disabled === ""), Nn = (e) => e && (e.defer || e.defer === ""), Pn = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Fn = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, In = (e, t) => {
	let n = e && e.to;
	return g(n) ? t ? t(n) : null : n;
}, Ln = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g, parentNode: _ } } = l, v = Mn(t.props), { dynamicChildren: y } = t, b = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, x = (e = t) => {
			let n = Mn(e.props), r = e.target = In(e.props, m), a = Hn(r, e, h, p);
			r && (o !== "svg" && Pn(r) ? o = "svg" : o !== "mathml" && Fn(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (b(e, r, a), Vn(e, !1)));
		}, S = (e) => {
			let t = () => {
				if (kn.get(e) === t) {
					if (kn.delete(e), Mn(e.props)) {
						let t = _(e.el) || n;
						b(e, t, e.anchor), Vn(e, !0);
					}
					x(e);
				}
			};
			kn.set(e, t), J(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), Nn(t.props) || a && a.pendingBranch) {
				S(t);
				return;
			}
			v && (b(t, n, i), Vn(t, !0)), x();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = kn.get(e);
			if (u) {
				u.flags |= 8, kn.delete(e), S(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = Mn(e.props), _ = g ? n : p, b = g ? r : h;
			if (o === "svg" || Pn(p) ? o = "svg" : (o === "mathml" || Fn(p)) && (o = "mathml"), y ? (f(e.dynamicChildren, y, _, i, a, o, s), Yr(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Rn(t, n, r, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = In(t.props, m);
				e && (t.target = e, Rn(t, e, null, l, 0));
			} else g && Rn(t, p, h, l, 1);
			Vn(t, v);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e, p = Mn(f), m = a || !p, h = kn.get(e);
		if (h && (h.flags |= 8, kn.delete(e)), d && (i(l), i(u)), a && i(c), !h && (p || d) && o & 16) for (let e = 0; e < s.length; e++) {
			let i = s[e];
			r(i, t, n, m, !!i.dynamicChildren);
		}
	},
	move: Rn,
	hydrate: zn
};
function Rn(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && (e.targetStart && r(e.targetStart, t, n), r(e.targetAnchor, t, n), n = e.targetAnchor);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), !kn.has(e) && (!d || Mn(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function zn(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
	function f(e, n) {
		let r = n;
		for (; r;) {
			if (r && r.nodeType === 8) {
				if (r.data === "teleport start anchor") t.targetStart = r;
				else if (r.data === "teleport anchor") {
					t.targetAnchor = r, e._lpa = t.targetAnchor && o(t.targetAnchor);
					break;
				}
			}
			r = o(r);
		}
	}
	function p(e, t) {
		t.anchor = d(o(e), t, s(e), n, r, i, a);
	}
	let m = t.target = In(t.props, c), h = Mn(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (p(e, t), f(m, c), t.targetAnchor || Hn(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || Hn(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), Vn(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var Bn = Ln;
function Vn(e, t) {
	let n = e.ctx;
	if (n && n.ut) {
		let r, i;
		for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i;) r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
		n.ut();
	}
}
function Hn(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[An] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var Un = /* @__PURE__ */ Symbol("_leaveCb");
function Wn(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== ri) {
			t = n;
			break;
		}
	}
	return t;
}
function Gn(e) {
	if (!er(e)) return jn(e.type) && e.children ? Wn(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function Kn(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Kn(jn(n.type) && Gn(n) || n, t);
	} else if (e.shapeFlag & 128) e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	else if (e.transition = t, e.type === Y && d(e.children)) {
		let n = br(e.children, !1);
		n && Kn(n, t);
	}
}
function qn(e) {
	if (e.component) return qn(e.component.subTree);
	if (e.type === Y) {
		let t = d(e.children) && br(e.children, !1);
		return t ? qn(t) : void 0;
	}
	if (e.type !== ri) return e;
}
function Jn(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Yn(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Xn = /* @__PURE__ */ new WeakMap();
function Zn(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => Zn(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if ($n(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && Zn(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Wi(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ H(v), b = v === t ? i : (e) => !Yn(_, e) && u(y, e), x = (e, t) => !(t && Yn(_, t));
	if (m != null && m !== p) {
		if (Qn(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ U(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) Zt(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ U(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), Xn.delete(e);
				};
				t.id = -1, Xn.set(e, t), J(t, r);
			} else Qn(e), i();
		}
	}
}
function Qn(e) {
	let t = Xn.get(e);
	t && (t.flags |= 8, Xn.delete(e));
}
ie().requestIdleCallback, ie().cancelIdleCallback;
var $n = (e) => !!e.type.__asyncLoader, er = (e) => e.type.__isKeepAlive;
function tr(e, t, n = Ai, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ie();
			let i = Pi(n), a = Qt(t, n, e, r);
			return i(), Le(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var nr = (e) => (t, n = Ai) => {
	Li && e !== "sp" || tr(e, (...e) => t(...e), n);
}, rr = nr("m"), ir = nr("bum"), ar = /* @__PURE__ */ Symbol.for("v-ndc");
function or(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Mt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Pt(e), s = /* @__PURE__ */ Nt(e), e = Ye(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Rt(Lt(e[n])) : Lt(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (v(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
var sr = (e) => e ? Ii(e) ? Wi(e) : sr(e.parent) : null, cr = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => sr(e.parent),
	$root: (e) => sr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => e.type,
	$forceUpdate: (e) => e.f ||= () => {
		un(e.update);
	},
	$nextTick: (e) => e.n ||= cn.bind(e.proxy),
	$watch: (e) => r
}), lr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), ur = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (lr(i, n)) return s[n] = 1, i[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else s[n] = 0;
		}
		let d = cr[n], f, p;
		if (d) return n === "$attrs" && V(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return lr(i, t) ? (i[t] = n, !0) : u(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || lr(t, s) || u(a, s) || u(r, s) || u(cr, s) || u(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function dr() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var fr = 0;
function pr(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = dr(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: fr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: qi,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || gi(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, Wi(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (Qt(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = mr;
				mr = l;
				try {
					return e();
				} finally {
					mr = t;
				}
			}
		};
		return l;
	};
}
var mr = null, hr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${E(t)}Modifiers`] || e[`${O(t)}Modifiers`];
function gr(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && hr(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(M)));
	let c, l = i[c = ne(n)] || i[c = ne(E(n))];
	!l && o && (l = i[c = ne(O(n))]), l && Qt(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, Qt(u, e, 6, a);
	}
}
function _r(e, t, n = !1) {
	let r = t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {};
	return a ? (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o) : (v(e) && r.set(e, null), null);
}
function vr(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, O(t)) || u(e, t));
}
function yr(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = xn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = xi(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = xi(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : xr(c);
		}
	} catch (t) {
		ai.length = 0, $t(t, e, 1), v = gi(ri);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = Sr(y, a)), b = yi(b, y, !1, !0));
	}
	return n.dirs && (b = yi(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && Kn(jn(b.type) && Gn(b) || b, n.transition), v = b, xn(_), v;
}
function br(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (fi(r)) {
			if (r.type !== ri || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var xr = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Sr = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function Cr(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? wr(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Tr(o, r, n) && !vr(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || wr(r, o, l) : !!o;
	return !1;
}
function wr(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || Tr(t, e, a) && !vr(n, a)) return !0;
	}
	return !1;
}
function Tr(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !I(r, i) : r !== i;
}
function Er({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Dr = {}, Or = () => Object.create(Dr), kr = (e) => Object.getPrototypeOf(e) === Dr;
function Ar(e, t, n, r = !1) {
	let i = {}, a = Or();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Mr(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ kt(i) : e.type.props ? i : a, e.attrs = a;
}
function jr(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ H(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (vr(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = E(o);
						i[t] = Nr(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		Mr(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = O(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Nr(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && qe(e.attrs, "set", "");
}
function Mr(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = E(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : vr(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ H(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = Nr(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function Nr(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Pi(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === O(n)) && (r = !0));
	}
	return r;
}
function Pr(e, r, i = !1) {
	let a = r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [];
	if (!c) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = E(c[e]);
		Fr(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = E(e);
		if (Fr(t)) {
			let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = h(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = h(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let p = [l, f];
	return v(e) && a.set(e, p), p;
}
function Fr(e) {
	return e[0] !== "$" && !T(e);
}
var Ir = (e) => e === "_" || e === "_ctx" || e === "$stable", Lr = (e) => d(e) ? e.map(xi) : [xi(e)], Rr = (e, t, n) => {
	if (t._n) return t;
	let r = Sn((...e) => Lr(t(...e)), n);
	return r._c = !1, r;
}, zr = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Ir(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = Rr(n, i, r);
		else if (i != null) {
			let e = Lr(i);
			t[n] = () => e;
		}
	}
}, Br = (e, t) => {
	let n = Lr(t);
	e.slots.default = () => n;
}, Vr = (e, t, n) => {
	for (let r in t) (n || !Ir(r)) && (e[r] = t[r]);
}, Hr = (e, t, n) => {
	let r = e.slots = Or();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Vr(r, t, n), n && re(r, "_", e, !0)) : zr(t, r);
	} else t && Br(e, t);
}, Ur = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : Vr(a, n, r) : (o = !n.$stable, zr(n, a)), s = n;
	} else n && (Br(e, n), s = { default: 1 });
	if (o) for (let e in a) !Ir(e) && s[e] == null && delete a[e];
}, J = ti;
function Wr(e) {
	return Gr(e);
}
function Gr(e, i) {
	let a = ie();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !pi(e, t) && (i = pe(e), F(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case ni:
				y(e, t, r, i);
				break;
			case ri:
				b(e, t, r, i);
				break;
			case ii:
				e ?? x(t, r, i, s);
				break;
			case Y:
				ne(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? w(e, t, r, i, a, o, s, c, l) : f & 6 ? A(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, I);
		}
		d != null && a ? Zn(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && Zn(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ee(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), D(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ee = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && E(e.children, d, null, r, i, Kr(e, a), s, u), _ && Cn(e, null, r, "created"), te(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Ti(f, r, e);
		}
		_ && Cn(e, null, r, "beforeMount");
		let v = Jr(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && J(() => {
			try {
				f && Ti(f, r, e), v && g.enter(d), _ && Cn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, te = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ei(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				te(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, E = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Si(e[l]) : xi(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, D = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && qr(r, !1), (g = h.onVnodeBeforeUpdate) && Ti(g, r, n, e), f && Cn(n, e, r, "beforeUpdate"), r && qr(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? O(e.dynamicChildren, d, l, r, i, Kr(n, a), o) : s || oe(e, n, l, null, r, i, Kr(n, a), o, !1), u > 0) {
			if (u & 16) k(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && k(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && J(() => {
			g && Ti(g, r, n, e), f && Cn(n, e, r, "updated");
		}, i);
	}, O = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || $r(c), d = u && (c.type === Y || !pi(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, k = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, ne = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), E(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (O(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Yr(e, t, !0)) : oe(e, t, n, f, i, a, s, c, l);
	}, A = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : re(t, n, r, i, a, o, c) : M(e, t, c);
	}, re = (e, t, n, r, i, a, o) => {
		let s = e.component = ki(e, r, i);
		if (er(e) && (s.ctx.renderer = I), Ri(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, N, o, a), !e.el) {
				let r = s.subTree = gi(ri);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else N(s, e, t, n, i, a, o);
	}, M = (e, t, n) => {
		let r = t.component = e.component;
		if (Cr(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ae(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, N = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Zr(e);
					if (n) {
						t && (t.el = c.el, ae(e, t, o)), n.asyncDep.then(() => {
							J(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				qr(e, !1), t ? (t.el = c.el, ae(e, t, o)) : t = c, n && j(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Ti(d, s, t, c), qr(e, !0);
				let f = yr(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), pe(p), e, i, a), t.el = f.el, u === null && Er(e, f.el), r && J(r, i), (d = t.props && t.props.onVnodeUpdated) && J(() => Ti(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = $n(t);
				if (qr(e, !1), l && j(l), !m && (o = c && c.onVnodeBeforeMount) && Ti(o, d, t), qr(e, !0), s && he) {
					let t = () => {
						e.subTree = yr(e), he(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = yr(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && J(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					J(() => Ti(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && $n(d.vnode) && d.vnode.shapeFlag & 256) && e.a && J(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new xe(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => un(u), qr(e, !0), l();
	}, ae = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, jr(e, t.props, r, n), Ur(e, t.children, n), Ie(), pn(e), Le();
	}, oe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				se(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				P(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && fe(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? se(l, d, n, r, i, a, o, s, c) : fe(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && E(d, n, r, i, a, o, s, c));
	}, P = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? Si(t[p]) : xi(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? fe(e, a, o, !0, !1, f) : E(t, r, i, a, o, s, c, l, f);
	}, se = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? Si(t[u]) : xi(t[u]);
			if (pi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? Si(t[p]) : xi(t[p]);
			if (pi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? Si(t[u]) : xi(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) F(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? Si(t[u]) : xi(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					F(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && pi(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? F(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? Xr(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || $r(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? ce(n, r, p, 2) : _--);
			}
		}
	}, ce = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ce(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, I);
		else if (c === Y) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) ce(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === ii) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Un] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), J(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Un];
					a._isLeaving && a[Un](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, F = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Ie(), Zn(s, null, n, e, !0), Le()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !$n(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Ti(_, t, e), u & 6) de(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Cn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, I, r) : l && !l.hasOnce && (a !== Y || d > 0 && d & 64) ? fe(l, t, n, !1, !0) : (a === Y && d & 384 || !i && u & 16) && fe(c, t, n), r && le(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && J(() => {
			_ && Ti(_, t, e), h && Cn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, le = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === Y;
		if (a && !i) {
			ue(n, r);
			return;
		}
		if (t === ii) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? qn(e) : e, c = () => {
			a ? m(n) && ue(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, ue = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, de = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Qr(c), Qr(l), r && j(r), i.stop(), a ? (a.flags |= 8, F(o, e, t, n)) : e.vnode.el && o && (o.transition = e.vnode.transition, F(o, e, t, n)), s && J(s, t), J(() => {
			e.isUnmounted = !0;
		}, t);
	}, fe = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) F(e[o], t, n, r, i);
	}, pe = (e) => {
		if (e.shapeFlag & 6) return pe(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[An];
		return n ? h(n) : t;
	}, me = (e, t, n) => {
		gn(() => {
			e == null ? t._vnode && F(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : Oi());
	}, I = {
		p: v,
		um: F,
		m: ce,
		r: le,
		mt: re,
		mc: E,
		pc: oe,
		pbc: O,
		n: pe,
		o: e
	}, L, he;
	return i && ([L, he] = i(I)), {
		render: me,
		hydrate: L,
		createApp: pr(me, L)
	};
}
function Kr({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function qr({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Jr(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Yr(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Si(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Yr(t, a)), a.type === ni && (a.patchFlag === -1 && (a = i[e] = Si(a)), a.el = t.el), a.type === ri && !a.el && (a.el = t.el);
	}
}
function Xr(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function Zr(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Zr(t);
}
function Qr(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function $r(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? $r(t.subTree) : null;
}
var ei = (e) => e.__isSuspense;
function ti(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : fn(e);
}
var Y = /* @__PURE__ */ Symbol.for("v-fgt"), ni = /* @__PURE__ */ Symbol.for("v-txt"), ri = /* @__PURE__ */ Symbol.for("v-cmt"), ii = /* @__PURE__ */ Symbol.for("v-stc"), ai = [], oi = null;
function X(e = !1) {
	ai.push(oi = e ? null : []);
}
function si() {
	ai.pop(), oi = ai[ai.length - 1] || null;
}
var ci = 1;
function li(e, t = !1) {
	ci += e, e < 0 && oi && t && (oi.hasOnce = !0);
}
function ui(e) {
	return e.dynamicChildren = ci > 0 ? oi || n : null, si(), ci > 0 && oi && oi.push(e), e;
}
function Z(e, t, n, r, i, a) {
	return ui(Q(e, t, n, r, i, a, !0));
}
function di(e, t, n, r, i) {
	return ui(gi(e, t, n, r, i, !0));
}
function fi(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function pi(e, t) {
	return e.type === t.type && e.key === t.key;
}
var mi = ({ key: e }) => e ?? null, hi = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ U(e) || h(e) ? {
	i: yn,
	r: e,
	k: t,
	f: !!n
} : e);
function Q(e, t = null, n = null, r = 0, i = null, a = e === Y ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && mi(t),
		ref: t && hi(t),
		scopeId: bn,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: yn
	};
	return s ? (Ci(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), ci > 0 && !o && oi && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && oi.push(c), c;
}
var gi = _i;
function _i(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== ar || (e = ri), fi(e)) {
		let r = yi(e, t, !0);
		return n && Ci(r, n), ci > 0 && !a && oi && (r.shapeFlag & 6 ? oi[oi.indexOf(e)] = r : oi.push(r)), r.patchFlag = -2, r;
	}
	if (Gi(e) && (e = e.__vccOpts), t) {
		t = vi(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = F(e)), v(n) && (/* @__PURE__ */ Ft(n) && !d(n) && (n = s({}, n)), t.style = ae(n));
	}
	let o = g(e) ? 1 : ei(e) ? 128 : jn(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return Q(e, t, n, r, i, o, a, !0);
}
function vi(e) {
	return e ? /* @__PURE__ */ Ft(e) || kr(e) ? s({}, e) : e : null;
}
function yi(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? wi(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && mi(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(hi(t)) : [a, hi(t)] : hi(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== Y ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && yi(e.ssContent),
		ssFallback: e.ssFallback && yi(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Kn(u, c.clone(u)), u;
}
function bi(e = " ", t = 0) {
	return gi(ni, null, e, t);
}
function $(e = "", t = !1) {
	return t ? (X(), di(ri, null, e)) : gi(ri, null, e);
}
function xi(e) {
	return e == null || typeof e == "boolean" ? gi(ri) : d(e) ? gi(Y, null, e.slice()) : fi(e) ? Si(e) : gi(ni, null, String(e));
}
function Si(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : yi(e);
}
function Ci(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Ci(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !kr(t) ? t._ctx = yn : r === 3 && yn && (yn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			Ci(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: yn
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [bi(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function wi(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = F([t.class, r.class]));
		else if (e === "style") t.style = ae([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Ti(e, t, n, r = null) {
	Qt(e, t, 7, [n, r]);
}
var Ei = dr(), Di = 0;
function Oi() {
	return Di;
}
function ki(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || Ei, o = {
		uid: Di++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new ve(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: Pr(i, a),
		emitsOptions: _r(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = gr.bind(null, o), e.ce && e.ce(o), o;
}
var Ai = null, ji = () => Ai || yn, Mi, Ni;
{
	let e = ie(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Mi = t("__VUE_INSTANCE_SETTERS__", (e) => Ai = e), Ni = t("__VUE_SSR_SETTERS__", (e) => Li = e);
}
var Pi = (e) => {
	let t = Ai;
	return Mi(e), e.scope.on(), () => {
		e.scope.off(), Mi(t);
	};
}, Fi = () => {
	Ai && Ai.scope.off(), Mi(null);
};
function Ii(e) {
	return e.vnode.shapeFlag & 4;
}
var Li = !1;
function Ri(e, t = !1, n = !1) {
	t && Ni(t);
	let { props: r, children: i } = e.vnode, a = Ii(e);
	Ar(e, r, a, t), Hr(e, i, n || t);
	let o = a ? zi(e, t) : void 0;
	return t && Ni(!1), o;
}
function zi(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ur);
	let { setup: r } = n;
	if (r) {
		Ie();
		let n = e.setupContext = r.length > 1 ? Ui(e) : null, i = Pi(e), a = Zt(r, e, 0, [e.props, n]), o = y(a);
		if (Le(), i(), (o || e.sp) && !$n(e) && Jn(e), o) {
			if (a.then(Fi, Fi), t) return a.then((n) => {
				Ni(!0);
				try {
					Bi(e, n, t);
				} finally {
					Ni(!1);
				}
			}).catch((t) => {
				$t(t, e, 0);
			});
			e.asyncDep = a;
		} else Bi(e, a, t);
	} else Vi(e, t);
}
function Bi(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = Ht(t)), Vi(e, n);
}
function Vi(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
}
var Hi = { get(e, t) {
	return V(e, "get", ""), e[t];
} };
function Ui(e) {
	return {
		attrs: new Proxy(e.attrs, Hi),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Wi(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Ht(It(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in cr) return cr[n](e);
		},
		has(e, t) {
			return t in e || t in cr;
		}
	}) : e.proxy;
}
function Gi(e) {
	return h(e) && "__vccOpts" in e;
}
var Ki = (e, t) => /* @__PURE__ */ Wt(e, t, Li), qi = "3.5.44", Ji = void 0, Yi = typeof window < "u" && window.trustedTypes;
if (Yi) try {
	Ji = /* @__PURE__ */ Yi.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Xi = Ji ? (e) => Ji.createHTML(e) : (e) => e, Zi = "http://www.w3.org/2000/svg", Qi = "http://www.w3.org/1998/Math/MathML", $i = typeof document < "u" ? document : null, ea = $i && /* @__PURE__ */ $i.createElement("template"), ta = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? $i.createElementNS(Zi, e) : t === "mathml" ? $i.createElementNS(Qi, e) : n ? $i.createElement(e, { is: n }) : $i.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => $i.createTextNode(e),
	createComment: (e) => $i.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => $i.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			ea.innerHTML = Xi(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = ea.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, na = /* @__PURE__ */ Symbol("_vtc");
function ra(e, t, n) {
	let r = e[na];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var ia = /* @__PURE__ */ Symbol("_vod"), aa = /* @__PURE__ */ Symbol("_vsh"), oa = /* @__PURE__ */ Symbol(""), sa = /(?:^|;)\s*display\s*:/;
function ca(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? ua(r, t, "");
			}
			else for (let e in t) n[e] ?? ua(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? ua(r, i, "") : ma(e, i, !g(t) && t ? t[i] : void 0, o) || ua(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[oa];
			e && (n += ";" + e), r.cssText = n, a = sa.test(n);
		}
	} else t && e.removeAttribute("style");
	ia in e && (i && t === n || (e[ia] = a ? r.display : ""), e[aa] && (r.display = "none"));
}
var la = /\s*!important$/;
function ua(e, t, n) {
	if (d(n)) n.forEach((n) => ua(e, t, n));
	else if (n ??= "", t.startsWith("--")) la.test(n) ? e.setProperty(t, n.replace(la, ""), "important") : e.setProperty(t, n);
	else {
		let r = pa(e, t);
		la.test(n) ? e.setProperty(O(r), n.replace(la, ""), "important") : e[r] = n;
	}
}
var da = [
	"Webkit",
	"Moz",
	"ms"
], fa = {};
function pa(e, t) {
	let n = fa[t];
	if (n) return n;
	let r = E(t);
	if (r !== "filter" && r in e) return fa[t] = r;
	r = k(r);
	for (let n = 0; n < da.length; n++) {
		let i = da[n] + r;
		if (i in e) return fa[t] = i;
	}
	return t;
}
function ma(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var ha = "http://www.w3.org/1999/xlink";
function ga(e, t, n, r, i, a = le(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ha, t.slice(6, t.length)) : e.setAttributeNS(ha, t, n) : n == null || a && !ue(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function _a(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Xi(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = ue(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function va(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function ya(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var ba = /* @__PURE__ */ Symbol("_vei");
function xa(e, t, n, r, i = null) {
	let a = e[ba] || (e[ba] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = wa(t);
		r ? va(e, n, a[t] = Oa(r, i), s) : o && (ya(e, n, o, s), a[t] = void 0);
	}
}
var Sa = /(Once|Passive|Capture)$/, Ca = /^on:?(?:Once|Passive|Capture)$/;
function wa(e) {
	let t, n;
	for (; (n = e.match(Sa)) && !Ca.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : O(e.slice(2)), t];
}
var Ta = 0, Ea = /* @__PURE__ */ Promise.resolve(), Da = () => Ta ||= (Ea.then(() => Ta = 0), Date.now());
function Oa(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && Qt(e, t, 5, a);
			}
		} else Qt(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Da(), n;
}
var ka = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Aa = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? ra(e, r, c) : t === "style" ? ca(e, n, r) : a(t) ? o(t) || xa(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : ja(e, t, r, c)) ? (_a(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || ga(e, t, r, c, s, t !== "value")) : e._isVueCE && (Ma(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? _a(e, E(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), ga(e, t, r, c));
};
function ja(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && ka(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return ka(t) && g(n) ? !1 : t in e;
}
function Ma(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = E(t);
	return Array.isArray(n) ? n.some((e) => E(e) === r) : Object.keys(n).some((e) => E(e) === r);
}
var Na = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => j(t, e) : t;
};
function Pa(e) {
	e.target.composing = !0;
}
function Fa(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Ia = /* @__PURE__ */ Symbol("_assign"), La = /* @__PURE__ */ Symbol("_initialValue");
function Ra(e, t, n) {
	return t && (e = e.trim()), n && (e = M(e)), e;
}
var za = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[La] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[La] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Ia] = Na(i);
		let a = r || i.props && i.props.type === "number";
		va(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Ia](Ra(e.value, n, a));
		}), (n || a) && va(e, "change", () => {
			e.value = Ra(e.value, n, a);
		}), t || (va(e, "compositionstart", Pa), va(e, "compositionend", Fa), va(e, "change", Fa));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[La];
		delete e[La], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Ia](Ra(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Ia] = Na(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? M(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Ba = {
	deep: !0,
	created(e, t, n) {
		e[Ia] = Na(n), va(e, "change", () => {
			let t = e._modelValue, n = Ga(e), r = e.checked, i = e[Ia];
			if (d(t)) {
				let e = L(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(Ka(e, r));
		});
	},
	mounted: Va,
	beforeUpdate(e, t, n) {
		e[Ia] = Na(n), Va(e, t, n);
	}
};
function Va(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = L(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = I(t, Ka(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var Ha = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, va(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? M(Ga(e)) : Ga(e)), r = e.multiple, i = r ? p(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? d(i) ? t.slice() : t : i];
			try {
				e[Ia](i);
			} finally {
				cn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[Ia] = Na(r);
	},
	mounted(e, { value: t }) {
		Wa(e, t);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[Ia] = Na(n);
	},
	updated(e, { value: t }) {
		let n = e._pendingValue;
		e._pendingValue = void 0, n && n[0] === e.multiple && Ua(t, n[1], n[0]) || Wa(e, t);
	}
};
function Ua(e, t, n) {
	if (!n || d(e)) return I(e, t);
	if (p(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function Wa(e, t) {
	let n = e.multiple, r = d(t);
	if (!n || r || p(t)) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = Ga(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : L(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (I(Ga(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Ga(e) {
	return "_value" in e ? e._value : e.value;
}
function Ka(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var qa = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Ja = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => qa.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ya = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Ja[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Xa = /* @__PURE__ */ s({ patchProp: Aa }, ta), Za;
function Qa() {
	return Za ||= Wr(Xa);
}
var $a = ((...e) => {
	let t = Qa().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = to(e);
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, eo(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function eo(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function to(e) {
	return g(e) ? document.querySelector(e) : e;
}
// admin/src/ClassroomFileSettings.vue
var no = {
	class: "panel",
	"data-files-settings": ""
}, ro = { key: 0 }, io = ["disabled"], ao = {
	key: 1,
	role: "status"
}, oo = {
	key: 2,
	role: "status",
	"data-files-settings-feedback": ""
}, so = ["disabled"], co = {
	type: "submit",
	"data-files-settings-save": ""
}, lo = {
	__name: "ClassroomFileSettings",
	props: {
		t: Function,
		authorized: Boolean,
		canWrite: Boolean
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ W(!1), r = /* @__PURE__ */ W(!1), i = /* @__PURE__ */ W(!1), a = /* @__PURE__ */ W(!1), o = /* @__PURE__ */ W(""), s = /* @__PURE__ */ W(null), c = /* @__PURE__ */ Ot({
			max: 50,
			group: 500,
			student: 50,
			upload: !0
		}), l = 0, u = null, d = (e) => ((e || 0) / 1048576).toLocaleString(void 0, { maximumFractionDigits: 2 });
		function f() {
			l++, u?.abort(), a.value = !1, r.value = !1, i.value = !1, o.value = "", s.value = null;
		}
		Dn(() => t.authorized, (e) => {
			f(), e && n.value && h();
		});
		async function p(e = {}) {
			u?.abort(), u = new AbortController();
			let t = await fetch("/api/admin/files/settings", {
				credentials: "same-origin",
				cache: "no-store",
				signal: u.signal,
				...e
			});
			if (!t.ok) throw Error("files_settings_failed");
			return t.json();
		}
		function m(e) {
			if (!e.settings) throw Error("invalid_files_settings");
			c.max = e.settings.max_file_bytes / 1048576, c.group = e.settings.group_quota_bytes / 1048576, c.student = e.settings.student_quota_bytes / 1048576, c.upload = e.settings.students_can_upload, s.value = e, a.value = !0;
		}
		async function h() {
			if (!t.authorized || i.value || r.value) return;
			let e = l;
			r.value = !0, o.value = "";
			try {
				let t = await p();
				e === l && m(t);
			} catch {
				e === l && (a.value = !1, o.value = "filesSettings.error");
			} finally {
				e === l && (r.value = !1);
			}
		}
		async function g() {
			if (!t.canWrite || i.value || r.value || !a.value) return;
			if (c.student > c.group || c.max > c.group) {
				o.value = "filesSettings.invalid";
				return;
			}
			let e = l;
			i.value = !0, o.value = "";
			try {
				let t = await p({
					method: "PUT",
					headers: {
						"Content-Type": "application/json",
						"X-Commons-Files": "1"
					},
					body: JSON.stringify({
						max_file_bytes: Math.round(c.max * 1048576),
						group_quota_bytes: Math.round(c.group * 1048576),
						student_quota_bytes: Math.round(c.student * 1048576),
						students_can_upload: c.upload
					})
				});
				e === l && (m(t), o.value = "filesSettings.saved");
			} catch {
				e === l && (o.value = "filesSettings.error");
			} finally {
				e === l && (i.value = !1);
			}
		}
		function _(e) {
			n.value = e.target.open, n.value && !a.value && h();
		}
		return ir(f), (t, n) => (X(), Z("section", no, [Q("details", { onToggle: _ }, [
			Q("summary", null, [Q("strong", null, R(e.t("filesSettings.title")), 1)]),
			Q("p", null, R(e.t("filesSettings.help")), 1),
			e.authorized ? $("", !0) : (X(), Z("p", ro, R(e.t("filesSettings.signIn")), 1)),
			Q("button", {
				type: "button",
				class: "secondary",
				"data-files-settings-refresh": "",
				disabled: !e.authorized || r.value || i.value,
				onClick: h
			}, R(e.t("login.refresh")), 9, io),
			r.value ? (X(), Z("p", ao, R(e.t("filesSettings.loading")), 1)) : $("", !0),
			o.value ? (X(), Z("p", oo, R(e.t(o.value)), 1)) : $("", !0),
			e.authorized && a.value ? (X(), Z("form", {
				key: 3,
				onSubmit: Ya(g, ["prevent"])
			}, [Q("fieldset", {
				disabled: !e.canWrite || r.value || i.value,
				class: "teacher-fields"
			}, [
				Q("label", null, [bi(R(e.t("filesSettings.max")), 1), q(Q("input", {
					"onUpdate:modelValue": n[0] ||= (e) => c.max = e,
					"data-files-max": "",
					type: "number",
					min: "0.001",
					max: "100",
					step: "0.001",
					required: ""
				}, null, 512), [[
					za,
					c.max,
					void 0,
					{ number: !0 }
				]])]),
				Q("label", null, [bi(R(e.t("filesSettings.group")), 1), q(Q("input", {
					"onUpdate:modelValue": n[1] ||= (e) => c.group = e,
					"data-files-group": "",
					type: "number",
					min: "0.001",
					max: "100000",
					step: "0.001",
					required: ""
				}, null, 512), [[
					za,
					c.group,
					void 0,
					{ number: !0 }
				]])]),
				Q("label", null, [bi(R(e.t("filesSettings.student")), 1), q(Q("input", {
					"onUpdate:modelValue": n[2] ||= (e) => c.student = e,
					"data-files-student": "",
					type: "number",
					min: "0.001",
					max: "100000",
					step: "0.001",
					required: ""
				}, null, 512), [[
					za,
					c.student,
					void 0,
					{ number: !0 }
				]])]),
				Q("label", null, [q(Q("input", {
					"onUpdate:modelValue": n[3] ||= (e) => c.upload = e,
					"data-files-upload": "",
					type: "checkbox"
				}, null, 512), [[Ba, c.upload]]), bi(R(e.t("filesSettings.allowUpload")), 1)]),
				Q("button", co, R(e.t("filesSettings.save")), 1)
			], 8, so), Q("p", null, R(e.t("filesSettings.usage", {
				used: d(s.value.usage.total_bytes),
				free: d(s.value.disk_free_bytes),
				count: s.value.usage.files
			})), 1)], 32)) : $("", !0)
		], 32)]));
	}
}, uo = {
	class: "panel",
	"data-lliurex-settings": ""
}, fo = { key: 0 }, po = ["disabled"], mo = {
	key: 1,
	role: "status"
}, ho = {
	key: 2,
	role: "status",
	"data-lliurex-settings-feedback": ""
}, go = ["disabled"], _o = {
	key: 0,
	class: "alert",
	"data-lliurex-unavailable": ""
}, vo = { class: "hint" }, yo = {
	type: "submit",
	"data-lliurex-settings-save": ""
}, bo = {
	__name: "LliurexLoginSettings",
	props: {
		t: Function,
		authorized: Boolean,
		canWrite: Boolean
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ W(!1), r = /* @__PURE__ */ W(!1), i = /* @__PURE__ */ W(!1), a = /* @__PURE__ */ W(!1), o = /* @__PURE__ */ W(""), s = /* @__PURE__ */ Ot({
			enabled: !1,
			available: !1,
			sessionHours: 12,
			updatedAt: ""
		}), c = 0, l = null;
		function u() {
			c++, l?.abort(), a.value = !1, r.value = !1, i.value = !1, o.value = "";
		}
		Dn(() => t.authorized, (e) => {
			u(), e && n.value && p();
		});
		async function d(e = {}) {
			l?.abort(), l = new AbortController();
			let t = await fetch("/api/admin/lliurex/settings", {
				credentials: "same-origin",
				cache: "no-store",
				signal: l.signal,
				...e
			});
			if (!t.ok) throw Error("lliurex_settings_failed");
			return t.json();
		}
		function f(e) {
			s.enabled = !!e.enabled, s.available = !!e.available, s.sessionHours = Number(e.session_hours) || 12, s.updatedAt = e.updated_at || "", a.value = !0;
		}
		async function p() {
			if (!t.authorized || i.value || r.value) return;
			let e = c;
			r.value = !0, o.value = "";
			try {
				let t = await d();
				e === c && f(t);
			} catch {
				e === c && (a.value = !1, o.value = "lliurexSettings.error");
			} finally {
				e === c && (r.value = !1);
			}
		}
		async function m() {
			if (!t.canWrite || i.value || r.value || !a.value) return;
			let e = c;
			i.value = !0, o.value = "";
			try {
				let t = await d({
					method: "PUT",
					headers: {
						"Content-Type": "application/json",
						"X-Commons-Lliurex": "1"
					},
					body: JSON.stringify({ enabled: s.enabled })
				});
				e === c && (f(t), o.value = "lliurexSettings.saved");
			} catch {
				e === c && (o.value = "lliurexSettings.error");
			} finally {
				e === c && (i.value = !1);
			}
		}
		function h(e) {
			n.value = e.target.open, n.value && !a.value && p();
		}
		return ir(u), (t, n) => (X(), Z("section", uo, [Q("details", { onToggle: h }, [
			Q("summary", null, [Q("strong", null, R(e.t("lliurexSettings.title")), 1)]),
			Q("p", null, R(e.t("lliurexSettings.help")), 1),
			e.authorized ? $("", !0) : (X(), Z("p", fo, R(e.t("lliurexSettings.signIn")), 1)),
			Q("button", {
				type: "button",
				class: "secondary",
				"data-lliurex-settings-refresh": "",
				disabled: !e.authorized || r.value || i.value,
				onClick: p
			}, R(e.t("login.refresh")), 9, po),
			r.value ? (X(), Z("p", mo, R(e.t("lliurexSettings.loading")), 1)) : $("", !0),
			o.value ? (X(), Z("p", ho, R(e.t(o.value)), 1)) : $("", !0),
			e.authorized && a.value ? (X(), Z("form", {
				key: 3,
				onSubmit: Ya(m, ["prevent"])
			}, [Q("fieldset", {
				disabled: !e.canWrite || r.value || i.value,
				class: "teacher-fields"
			}, [
				Q("label", null, [q(Q("input", {
					"onUpdate:modelValue": n[0] ||= (e) => s.enabled = e,
					"data-lliurex-enabled": "",
					type: "checkbox"
				}, null, 512), [[Ba, s.enabled]]), bi(" " + R(e.t("lliurexSettings.enable")), 1)]),
				Q("p", null, R(e.t("lliurexSettings.sessionHours", { hours: s.sessionHours })), 1),
				s.available ? $("", !0) : (X(), Z("p", _o, R(e.t("lliurexSettings.unavailable")), 1)),
				Q("p", vo, R(e.t("lliurexSettings.security")), 1),
				Q("button", yo, R(e.t("lliurexSettings.save")), 1)
			], 8, go)], 32)) : $("", !0)
		], 32)]));
	}
};
// admin/src/format.js
function xo(e) {
	function t(t, n) {
		return `- ${t}: ${n.reachable ? "OK" : e("status.notResponding")} (${n.detail})`;
	}
	function n(t) {
		if (t.error) return `  - ${t.name}: ${t.error}`;
		let n = t.warnings && t.warnings.length ? ` | ${e("backup.warnings")}: ${t.warnings.join("; ")}` : "";
		return `  - ${t.name} (${t.created_at}, v${t.stack_version})${n}`;
	}
	function r(e, t) {
		return e.error ? `ERROR: ${e.error}` : e[t] || "?";
	}
	function i(i) {
		let a = [];
		a.push(e("status.stackVersion", { version: i.stack_version })), a.push(e("status.imagesLine", {
			registry: i.image_registry,
			tag: i.image_tag,
			eduhoot: i.eduhoot_tag
		})), a.push(e("status.updateChannel", { channel: i.update_channel || "testing" })), a.push(e("status.activeProfiles", { profiles: i.active_profiles.length ? i.active_profiles.join(", ") : e("status.none") })), a.push(""), a.push(e("status.services")), Object.entries(i.services).forEach(([e, n]) => {
			a.push(t(e, n));
		}), a.push(""), i.last_backup ? a.push(e("status.lastBackup", {
			name: i.last_backup.name,
			date: i.last_backup.created_at
		})) : a.push(e("status.lastBackupNone")), i.coverage_warnings && i.coverage_warnings.length && a.push(e("status.coverageWarnings", { warnings: i.coverage_warnings.join("; ") })), a.push(""), a.push(e("status.backupsAvailable", { count: i.backups.length })), i.backups.forEach((e) => a.push(n(e))), a.push("");
		let o = i.backup_timer.timer || {}, s = i.backup_timer.service || {};
		return a.push(e("status.backupTimer")), a.push(`  ${e("status.unitFileState")} ${r(o, "UnitFileState")}`), a.push(`  ${e("status.activeStateTimer")} ${r(o, "ActiveState")}`), a.push(`  ${e("status.lastRun")} ${r(o, "LastTriggerUSec")}`), a.push(`  ${e("status.nextRun")} ${r(o, "NextElapseUSecRealtime")}`), a.push(`  ${e("status.activeStateService")} ${r(s, "ActiveState")}`), a.push(`  ${e("status.lastRunResult")} ${r(s, "Result")}`), a.push(e("status.checkedAt", { date: i.checked_at })), a.join("\n");
	}
	function a(t) {
		let n = [];
		return n.push(`${e("status.registryLine")} ${t.registry}`), n.push(`${e("status.channelLine")} ${t.channel}`), [
			"commons",
			"eduhoot",
			"recursos"
		].forEach((r) => {
			let i = t[r];
			i && (n.push(""), n.push(`${r}:`), i.error ? n.push(`  ERROR: ${i.error}`) : (n.push(`  ${e("status.installed")} ${i.current || "-"}`), n.push(`  ${e("status.available")} ${i.candidate || "-"}`), n.push(`  ${e("status.updateAvailable")} ${i.update_available ? e("status.yes") : e("status.no")}`)));
		}), n.join("\n");
	}
	return {
		renderStatus: i,
		renderUpdateStatus: a
	};
}
// admin/src/useAdmin.js
var So = [
	"play",
	"eduhoot",
	"recursos",
	"blocs",
	"llibres",
	"quiosc"
], Co = {
	"commons-modules-job": /^edutictac-commons-modules-\d{14}-[a-f0-9]{8}$/,
	"commons-backup-job": /^edutictac-commons-(?:backup-\d{14}-[a-f0-9]{8}|restore-\d{14})$/,
	"commons-images-job": /^edutictac-commons-(?:update|rollback)-\d{14}$/,
	"commons-config-job": /^edutictac-commons-config-\d{14}-[a-f0-9]{8}$/
};
function wo() {
	let e = location.pathname.startsWith("/admin/") ? "/admin" : "", t = /* @__PURE__ */ W(window.i18nAdmin.getLang()), n = (e, n) => (t.value, window.i18nAdmin.t(e, n)), { renderStatus: r, renderUpdateStatus: i } = xo(n), a = /* @__PURE__ */ W(!1), o = /* @__PURE__ */ W(!1), s = /* @__PURE__ */ W(!1), c = /* @__PURE__ */ W(!1), l = /* @__PURE__ */ W(!0), u = /* @__PURE__ */ W(null), d = /* @__PURE__ */ W(null), f = /* @__PURE__ */ W([]), p = /* @__PURE__ */ W(""), m = /* @__PURE__ */ W(""), h = /* @__PURE__ */ W(""), g = /* @__PURE__ */ W(), _ = /* @__PURE__ */ W(!1), v = /* @__PURE__ */ W(!1), y = /* @__PURE__ */ W("status.checking"), b = /* @__PURE__ */ W(""), x = /* @__PURE__ */ W({ key: "common.actionPlaceholder" }), S = /* @__PURE__ */ W(""), C = /* @__PURE__ */ Ot({
		username: "",
		name: "",
		email: ""
	}), w = /* @__PURE__ */ W(null), T = /* @__PURE__ */ W(""), ee = /* @__PURE__ */ W(!1), te = /* @__PURE__ */ W(""), E = /* @__PURE__ */ W(""), D = /* @__PURE__ */ W(null), O = /* @__PURE__ */ W(!1), k = 0, ne = 0, A = 0, j = 0, re = 0, M = 0, N = /* @__PURE__ */ W(null), ie = /* @__PURE__ */ W(!1), ae = Ki(() => O.value ? "paused" : ie.value ? "polling" : N.value === null ? "idle" : "waiting"), oe = Ki(() => s.value || !!D.value || d.value?.phase === "applying"), P = Ki(() => l.value && a.value && !oe.value), se = Ki(() => !!d.value?.manageable), ce = Ki(() => !!d.value?.backup_key_required), F = Ki(() => !ce.value || !!d.value?.backup_key_configured), le = Ki(() => (u.value?.backups || []).filter((e) => !e.error)), ue = Ki(() => le.value.filter((e) => e.update)), de = Ki(() => u.value?.backup_secondary || {
		enabled: !1,
		mount: "",
		last: {}
	}), fe = Ki(() => b.value ? n(b.value) : u.value ? r(u.value) : n("status.signInToView")), pe = Ki(() => x.value.log === void 0 ? x.value.updates ? i(x.value.updates) : x.value.key ? n(x.value.key, x.value.vars) : x.value.text || "" : x.value.log + "\n\n" + n(x.value.key)), me = Ki(() => n(p.value || (a.value ? d.value ? se.value ? oe.value ? "modules.applying" : d.value.error ? "modules.failed" : d.value.configured ? "modules.ready" : "modules.firstHint" : "modules.updateInstaller" : "modules.unavailable" : "modules.signIn"))), I = Ki(() => {
		if (!a.value) return "";
		let e = de.value, t = e.last || {}, r = t.error === "invalid_configuration" ? "failed" : e.enabled ? t.result || "ready" : "disabled", i = [
			n(`secondary.state.${r}`),
			t.backup || "",
			t.checked_at || ""
		];
		if (r === "failed" && t.error) {
			let e = `secondary.error.${t.error}`;
			i.push(n(e) === e ? n("secondary.error.copy_failed") : n(e));
		}
		return i.filter(Boolean).join(" · ");
	});
	function L(e, t) {
		try {
			t === null ? sessionStorage.removeItem(e) : sessionStorage.setItem(e, t);
		} catch {}
	}
	function he() {
		for (let [e, t] of Object.entries(Co)) {
			let n;
			try {
				n = sessionStorage.getItem(e);
			} catch {
				return null;
			}
			if (n) {
				if (t.test(n)) return {
					key: e,
					unit: n,
					startedAt: Date.now()
				};
				L(e, null);
			}
		}
		return null;
	}
	function R() {
		w.value = null, C.username = "", C.name = "", C.email = "", S.value = "";
	}
	function ge() {
		g.value?.close(), _.value = !1, v.value = !0;
	}
	function _e() {
		++k, ++ne, ++A, ++j, a.value = !1, s.value = !1, x.value = { key: "common.actionPlaceholder" }, u.value = null, d.value = null, f.value = [], R(), te.value = "", E.value = "", T.value = "", ee.value = !1, b.value = "", p.value = "", ge();
	}
	async function z(t, n = {}, r = () => !0) {
		let i = k, a = M, o = await fetch(e + t, {
			credentials: "same-origin",
			cache: "no-store",
			...n
		});
		if (o.status === 401 || o.status === 403) {
			i === k && a === M && l.value && r() && (_e(), y.value = "status.authRequired");
			let e = /* @__PURE__ */ Error("unauthorized");
			throw e.status = o.status, e;
		}
		let s = await o.json();
		if (!o.ok) {
			let e = Error(s.output || s.error || "operation_failed");
			throw e.status = o.status, e;
		}
		return s;
	}
	function ve(e, t = !1) {
		x.value = {
			key: e,
			error: t
		};
	}
	async function ye() {
		if (!a.value || !l.value) return;
		let e = k, t = ++A;
		try {
			let n = await z("/api/modules", {}, () => t === A);
			if (e !== k || t !== A || !l.value) return;
			d.value && n.revision === d.value.revision && n.phase !== "failed" || (f.value = So.filter((e) => n.enabled?.includes(e))), d.value = n, p.value = "", n.backup_key_configured && !n.backup_key_required && h.value === "modules.backupSaving" && (h.value = "modules.backupSaved"), n.manageable && !n.configured && !oe.value && !v.value && (_.value = !0);
		} catch {
			e === k && t === A && (d.value = null, p.value = "modules.unavailable");
		}
	}
	async function B() {
		if (!l.value) return;
		let e = k, t = ++ne;
		o.value = !0;
		try {
			let n = await z("/api/status", {}, () => t === ne);
			if (e !== k || t !== ne || !l.value) return;
			a.value = !0, u.value = n, b.value = "", y.value = "status.connected", le.value.some((e) => e.name === te.value) || (te.value = le.value[0]?.name || ""), ue.value.some((e) => e.name === E.value) || (E.value = ue.value[0]?.name || ""), ee.value || (T.value = de.value.mount || ""), await ye(), D.value && !ie.value && N.value === null && xe();
		} catch {
			e === k && t === ne && (_e(), y.value = "status.disconnected", b.value = "admin.loadError");
		} finally {
			t !== ne && a.value || (o.value = !1);
		}
	}
	function be() {
		N.value !== null && clearTimeout(N.value), N.value = null;
	}
	function xe() {
		be(), l.value && D.value && !O.value && (N.value = setTimeout(Se, 3e3));
	}
	async function Se() {
		if (ie.value || !D.value || !l.value) return;
		ie.value = !0, N.value = null;
		let e = D.value, t = M, n = ne, r = () => t === M && l.value && D.value === e;
		try {
			let i = await z("/api/job-status?unit=" + encodeURIComponent(e.unit), {}, () => r() && n === ne);
			if (!r()) return;
			re = 0, i.running ? (x.value = {
				log: i.log || "",
				key: "job.running"
			}, Date.now() - e.startedAt > Ce(e) ? we() : xe()) : (L(e.key, null), D.value = he(), x.value = {
				log: i.log || "",
				key: i.result === "success" ? "job.success" : "job.failed",
				error: i.result !== "success"
			}, e.key === "commons-config-job" && i.result !== "success" && (h.value = "backup.key.save_failed"), await B(), (r() || t === M && l.value && D.value) && xe());
		} catch {
			if (!r()) return;
			re++, Date.now() - e.startedAt > Ce(e) || e.key !== "commons-backup-job" && re > 30 ? we() : (ve("job.reconnecting"), xe());
		} finally {
			t === M && (ie.value = !1);
		}
	}
	function Ce(e) {
		return e.key === "commons-backup-job" ? 18e5 : 6e5;
	}
	function we() {
		O.value = !0, ve("job.timeout", !0);
	}
	function Te() {
		D.value && !s.value && (D.value = {
			...D.value,
			startedAt: Date.now()
		}, re = 0, O.value = !1, xe());
	}
	function Ee(e, t) {
		if (!Co[t]?.test(e)) throw Error("invalid_job");
		D.value = {
			unit: e,
			key: t,
			startedAt: Date.now()
		}, L(t, e), O.value = !1, re = 0, xe();
	}
	async function De(e, t = {}, r = null) {
		if (!P.value) return;
		s.value = !0, w.value = null;
		let i = k, a = ++j;
		ve("common.executing");
		try {
			let o = await z(e, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					...e === "/api/modules" ? { "X-Commons-Modules": "1" } : e.startsWith("/api/backup/") ? { "X-Commons-Backup": "1" } : {}
				},
				body: JSON.stringify(t)
			});
			if (i !== k || a !== j || !l.value) return;
			if (!o.ok) throw Error(o.output || "operation_failed");
			r ? (Ee(o.unit, r), r === "commons-modules-job" && ge()) : (x.value = { text: o.output || n("job.success") }, await B());
		} catch (t) {
			if (i !== k || a !== j || !l.value) return;
			if (e === "/api/modules") {
				if (await ye(), i !== k) return;
				let e = [
					"configuration_changed",
					"operation_busy",
					"quiosc_not_prepared",
					"host_runner_unavailable",
					"backup_key_required"
				].includes(t.message) ? "modules.error." + t.message : "modules.failed";
				p.value = e, ve(e, !0);
			} else ve("admin.operationError", !0);
		} finally {
			a === j && (s.value = !1);
		}
	}
	function Oe() {
		if (se.value && P.value && F.value) return De("/api/modules", {
			enabled: So.filter((e) => f.value.includes(e)),
			revision: d.value.revision
		}, "commons-modules-job");
	}
	async function ke() {
		let e = m.value.trim();
		if (!P.value || !e) return;
		s.value = !0, h.value = "modules.backupSaving";
		let t = k, n = ++j;
		try {
			let r = await z("/api/backup/key", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"X-Commons-Backup": "1"
				},
				body: JSON.stringify({ recipient: e })
			});
			if (t !== k || n !== j || !l.value) return;
			if (!r.ok) throw Error(r.output || "backup_key_save_failed");
			m.value = "", Ee(r.unit, "commons-config-job");
		} catch (e) {
			t === k && n === j && l.value && (h.value = e.message === "invalid_recipient" ? "backup.key.invalid_recipient" : "backup.key.save_failed");
		} finally {
			n === j && (s.value = !1);
		}
	}
	async function Ae() {
		if (!P.value) return;
		let e = Object.fromEntries(Object.entries(C).map(([e, t]) => [e, t.trim()]));
		if (!/^[A-Za-z0-9][A-Za-z0-9._-]{2,149}$/.test(e.username) || !e.name) return;
		s.value = !0, w.value = null, S.value = "teachers.creating";
		let t = k, n = ++j;
		try {
			let n = await z("/api/teachers", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(e)
			});
			if (t !== k || !l.value) return;
			if (!n.teacher?.username || !n.teacher?.temporary_password) throw Error("invalid_teacher");
			R(), w.value = {
				username: n.teacher.username,
				password: n.teacher.temporary_password
			};
		} catch {
			t === k && l.value && (S.value = "admin.teacherError");
		} finally {
			n === j && (s.value = !1);
		}
	}
	async function je() {
		if (!P.value) return;
		s.value = !0, ve("images.checking");
		let e = k, t = ++j;
		try {
			let n = await z("/api/updates");
			e === k && t === j && l.value && (x.value = n.output ? {
				text: n.output,
				error: n.ok === !1
			} : {
				updates: n,
				error: n.ok === !1
			});
		} catch {
			e === k && t === j && ve("admin.operationError", !0);
		} finally {
			t === j && (s.value = !1);
		}
	}
	function Me(e, t) {
		if (P.value && window.confirm(n(t))) return De(e);
	}
	function Ne() {
		if (P.value && window.confirm(n("backup.createConfirm"))) return De("/api/backup/create", {}, "commons-backup-job");
	}
	function Pe(e) {
		if (!P.value) return;
		let t = {
			restore: te.value,
			rollback: E.value
		}, r = e === "restore" ? "backup.restore" : e === "rollback" ? "images.rollback" : "images.update";
		if (e !== "update" && !t[e]) ve(e === "restore" ? "backup.noneSelected" : "images.rollbackNone", !0);
		else if (window.prompt(n(r + "Prompt", { backup: t[e] })) !== n(r + "ConfirmWord")) ve(r + "Cancelled");
		else return De("/api/" + (e === "restore" ? "backup/restore" : "images/" + e), e === "update" ? {} : { backup: t[e] }, e === "restore" ? "commons-backup-job" : "commons-images-job");
	}
	function Fe(e) {
		if (P.value) {
			if (e === "configure" && (!T.value.trim().startsWith("/") || T.value.trim() === "/")) ve("secondary.error.invalid_configuration", !0);
			else return ee.value = !1, De("/api/backup/secondary", e === "configure" ? {
				action: e,
				mount: T.value.trim()
			} : { action: e }, "commons-backup-job");
		}
	}
	async function Ie() {
		if (c.value) return;
		c.value = !0, ++M, be(), ie.value = !1, _e(), s.value = !0, o.value = !1, x.value = { key: "common.actionPlaceholder" }, y.value = "status.disconnected";
		let e = j;
		try {
			await fetch("/api/auth/oidc/logout", {
				method: "POST",
				credentials: "same-origin",
				cache: "no-store"
			});
		} catch {
			e === j && l.value && (y.value = "status.authRequired");
		} finally {
			e === j && (s.value = !1, c.value = !1);
		}
	}
	function Le() {
		s.value || (location.href = "/api/auth/oidc/login?next=%2Fadmin%2F");
	}
	function Re() {
		t.value = window.i18nAdmin.getLang();
	}
	function ze() {
		l.value = !1, ++M, be(), ie.value = !1, _e(), s.value = !1, c.value = !1, x.value = { key: "common.actionPlaceholder" }, o.value = !1, document.getElementById("adminApp")?.setAttribute("hidden", "");
	}
	async function Be(e) {
		e.persisted && (l.value = !0, document.getElementById("adminApp")?.removeAttribute("hidden"), D.value = he(), O.value = !1, await B(), xe());
	}
	return rr(() => {
		D.value = he(), D.value && ve("modules.applying"), B(), xe(), window.addEventListener("edutictac:langchange", Re), window.addEventListener("pagehide", ze), window.addEventListener("pageshow", Be);
	}), ir(() => {
		ze(), window.removeEventListener("edutictac:langchange", Re), window.removeEventListener("pagehide", ze), window.removeEventListener("pageshow", Be);
	}), {
		t: n,
		language: t,
		authorized: a,
		checking: o,
		pending: s,
		loggingOut: c,
		busy: oe,
		canWrite: P,
		status: u,
		statusText: fe,
		output: x,
		actionText: pe,
		apiMessage: y,
		modules: d,
		selected: f,
		moduleManageable: se,
		moduleError: p,
		modulesNotice: me,
		wizard: g,
		wizardOpen: _,
		dismissed: v,
		closeWizard: ge,
		teacher: C,
		teacherMessage: S,
		credential: w,
		clearTeacher: R,
		mount: T,
		mountDirty: ee,
		restore: te,
		rollback: E,
		backups: le,
		rollbacks: ue,
		secondary: de,
		secondaryText: I,
		job: D,
		pollState: ae,
		trackingPaused: O,
		loadStatus: B,
		applyModules: Oe,
		saveBackupKey: ke,
		backupRecipient: m,
		backupKeyMessage: h,
		backupKeyRequired: ce,
		backupConfigured: F,
		createTeacher: Ae,
		checkUpdates: je,
		confirmed: Me,
		backupCreate: Ne,
		typedAction: Pe,
		secondaryAction: Fe,
		operation: De,
		logout: Ie,
		login: Le,
		resumeTracking: Te
	};
}
// admin/src/AdminApp.vue
var To = { class: "topbar" }, Eo = { class: "topbar-actions" }, Do = {
	id: "apiStatus",
	class: "status",
	role: "status"
}, Oo = ["title"], ko = ["aria-current"], Ao = ["aria-current"], jo = ["aria-current"], Mo = ["aria-current"], No = { class: "single-layout" }, Po = {
	class: "panel",
	"aria-labelledby": "loginTitle"
}, Fo = { class: "panel-heading" }, Io = { class: "eyebrow" }, Lo = { id: "loginTitle" }, Ro = { class: "actions" }, zo = ["disabled"], Bo = ["disabled"], Vo = ["disabled"], Ho = {
	id: "modulesPanel",
	class: "panel",
	"aria-labelledby": "modulesTitle"
}, Uo = { class: "panel-heading" }, Wo = { class: "eyebrow" }, Go = { id: "modulesTitle" }, Ko = {
	class: "panel",
	"aria-labelledby": "teacherTitle"
}, qo = { class: "panel-heading" }, Jo = { class: "eyebrow" }, Yo = { id: "teacherTitle" }, Xo = ["disabled"], Zo = { class: "actions" }, Qo = { type: "submit" }, $o = {
	class: "panel",
	"aria-labelledby": "statusTitle"
}, es = { class: "panel-heading" }, ts = { class: "eyebrow" }, ns = { id: "statusTitle" }, rs = {
	class: "panel",
	"aria-labelledby": "actionsTitle"
}, is = { class: "panel-heading" }, as = { class: "eyebrow" }, os = { id: "actionsTitle" }, ss = { class: "actions" }, cs = ["disabled"], ls = ["disabled"], us = ["disabled"], ds = ["disabled"], fs = { class: "hint" }, ps = { for: "secondaryMount" }, ms = { class: "hint" }, hs = { class: "actions" }, gs = {
	id: "secondarySave",
	type: "submit"
}, _s = ["disabled"], vs = ["disabled"], ys = {
	id: "secondaryStatus",
	role: "status",
	"aria-live": "polite"
}, bs = ["disabled"], xs = {
	key: 0,
	value: ""
}, Ss = ["value"], Cs = { class: "actions" }, ws = ["disabled"], Ts = { class: "panel-heading compact" }, Es = { class: "eyebrow" }, Ds = { class: "actions" }, Os = ["disabled"], ks = ["disabled"], As = ["disabled"], js = {
	key: 0,
	value: ""
}, Ms = ["value"], Ns = { class: "actions" }, Ps = ["disabled"], Fs = { class: "panel-heading compact" }, Is = { class: "eyebrow" }, Ls = { class: "hint" }, Rs = { class: "actions" }, zs = ["disabled"], Bs = ["disabled"], Vs = ["data-state"], Hs = {
	class: "lang-switcher",
	role: "group",
	"aria-label": "Idioma"
}, Us = ["aria-current"], Ws = ["aria-current"], Gs = ["aria-current"], Ks = ["aria-current"], qs = { id: "modulesWizardTitle" }, Js = {
	key: 0,
	id: "backupKeyBox",
	class: "hint"
}, Ys = ["placeholder"], Xs = { class: "actions" }, Zs = ["disabled"], Qs = {
	id: "backupKeyNotice",
	role: "status",
	"aria-live": "polite"
}, $s = {
	key: 1,
	class: "hint"
}, ec = ["disabled"], tc = { class: "module-choice" }, nc = { class: "module-choice" }, rc = { class: "module-choice" }, ic = { class: "module-choice" }, ac = { class: "module-choice" }, oc = { class: "module-choice" }, sc = ["disabled"], cc = ["hidden"], lc = { class: "hint" }, uc = {
	id: "modulesNotice",
	role: "status",
	"aria-live": "polite"
}, dc = { class: "actions" }, fc = ["disabled"], pc = ["hidden"], mc = {
	__name: "AdminApp",
	setup(e) {
		let { t, language: n, authorized: r, checking: i, pending: a, loggingOut: o, canWrite: s, statusText: c, output: l, actionText: u, apiMessage: d, modules: f, selected: p, moduleManageable: m, modulesNotice: h, wizard: g, wizardOpen: _, closeWizard: v, teacher: y, teacherMessage: b, credential: x, clearTeacher: S, mount: C, mountDirty: w, restore: T, rollback: ee, backups: te, rollbacks: E, secondary: D, secondaryText: O, job: k, pollState: ne, trackingPaused: A, loadStatus: j, applyModules: re, saveBackupKey: M, backupRecipient: N, backupKeyMessage: ie, backupKeyRequired: ae, backupConfigured: oe, createTeacher: P, checkUpdates: se, confirmed: ce, backupCreate: le, typedAction: ue, secondaryAction: de, operation: fe, logout: pe, login: me, resumeTracking: I } = wo();
		return Dn(_, async (e) => {
			await cn(), e && !g.value?.open ? g.value?.showModal() : !e && g.value?.open && g.value.close();
		}), (e, L) => (X(), Z(Y, null, [
			Q("header", To, [Q("div", null, [L[36] ||= Q("p", { class: "eyebrow" }, "EduTicTac Commons", -1), Q("h1", null, R(G(t)("admin.title")), 1)]), Q("div", Eo, [Q("span", Do, R(G(t)(G(d))), 1), Q("div", {
				class: "lang-switcher",
				role: "group",
				"aria-label": "Idioma",
				title: G(t)("common.lang.label")
			}, [
				Q("button", {
					type: "button",
					"data-lang": "ca",
					class: F({ active: G(n) === "ca" }),
					"aria-current": G(n) === "ca" ? "true" : void 0,
					title: "Català"
				}, "CA", 10, ko),
				Q("button", {
					type: "button",
					"data-lang": "va",
					class: F({ active: G(n) === "va" }),
					"aria-current": G(n) === "va" ? "true" : void 0,
					title: "Valencià"
				}, "VA", 10, Ao),
				Q("button", {
					type: "button",
					"data-lang": "es",
					class: F({ active: G(n) === "es" }),
					"aria-current": G(n) === "es" ? "true" : void 0,
					title: "Español"
				}, "ES", 10, jo),
				Q("button", {
					type: "button",
					"data-lang": "en",
					class: F({ active: G(n) === "en" }),
					"aria-current": G(n) === "en" ? "true" : void 0,
					title: "English"
				}, "EN", 10, Mo)
			], 8, Oo)])]),
			Q("main", No, [
				Q("section", Po, [Q("div", Fo, [Q("p", Io, R(G(t)("login.access")), 1), Q("h2", Lo, R(G(t)("login.title")), 1)]), Q("div", Ro, [
					Q("button", {
						id: "loginBtn",
						onClick: L[0] ||= (...e) => G(me) && G(me)(...e),
						disabled: G(a),
						type: "button"
					}, R(G(t)("login.enter")), 9, zo),
					Q("button", {
						id: "logoutBtn",
						onClick: L[1] ||= (...e) => G(pe) && G(pe)(...e),
						disabled: G(o),
						type: "button",
						class: "secondary"
					}, R(G(t)("login.logout")), 9, Bo),
					Q("button", {
						id: "refreshBtn",
						onClick: L[2] ||= (...e) => G(j) && G(j)(...e),
						disabled: G(i) || G(a),
						type: "button",
						class: "secondary"
					}, R(G(t)("login.refresh")), 9, Vo)
				])]),
				Q("section", Ho, [Q("div", Uo, [Q("p", Wo, R(G(t)("modules.label")), 1), Q("h2", Go, R(G(t)("modules.title")), 1)]), L[37] ||= Q("div", { id: "modulesFormHome" }, null, -1)]),
				gi(lo, {
					t: G(t),
					authorized: G(r),
					"can-write": G(s)
				}, null, 8, [
					"t",
					"authorized",
					"can-write"
				]),
				gi(bo, {
					t: G(t),
					authorized: G(r),
					"can-write": G(s)
				}, null, 8, [
					"t",
					"authorized",
					"can-write"
				]),
				Q("section", Ko, [
					Q("div", qo, [Q("p", Jo, R(G(t)("teachers.label")), 1), Q("h2", Yo, R(G(t)("teachers.title")), 1)]),
					Q("form", {
						id: "teacherForm",
						onSubmit: L[6] ||= Ya((...e) => G(P) && G(P)(...e), ["prevent"])
					}, [Q("fieldset", {
						disabled: !G(s),
						class: "teacher-fields"
					}, [
						Q("label", null, [Q("span", null, R(G(t)("teachers.username")), 1), q(Q("input", {
							id: "teacherUsername",
							"onUpdate:modelValue": L[3] ||= (e) => G(y).username = e,
							required: "",
							autocomplete: "off",
							pattern: "[A-Za-z0-9][A-Za-z0-9._-]{2,149}"
						}, null, 512), [[za, G(y).username]])]),
						Q("label", null, [Q("span", null, R(G(t)("teachers.name")), 1), q(Q("input", {
							id: "teacherName",
							"onUpdate:modelValue": L[4] ||= (e) => G(y).name = e,
							required: "",
							autocomplete: "name"
						}, null, 512), [[za, G(y).name]])]),
						Q("label", null, [Q("span", null, R(G(t)("teachers.email")), 1), q(Q("input", {
							id: "teacherEmail",
							"onUpdate:modelValue": L[5] ||= (e) => G(y).email = e,
							type: "email",
							autocomplete: "email"
						}, null, 512), [[za, G(y).email]])]),
						Q("div", Zo, [Q("button", Qo, R(G(t)("teachers.create")), 1)])
					], 8, Xo)], 32),
					Q("div", {
						id: "teacherOutput",
						class: F(["output", {
							empty: !G(x) && !G(b),
							error: G(b) === "admin.teacherError"
						}]),
						role: "status"
					}, R(G(x) ? G(t)("teachers.created", {
						username: G(x).username,
						password: G(x).password
					}) : G(t)(G(b) || "teachers.help")), 3),
					G(x) ? (X(), Z("button", {
						key: 0,
						id: "clearTeacherCredential",
						class: "secondary",
						onClick: L[7] ||= (...e) => G(S) && G(S)(...e)
					}, R(G(t)("admin.clearCredential")), 1)) : $("", !0)
				]),
				Q("section", $o, [Q("div", es, [Q("p", ts, R(G(t)("status.label")), 1), Q("h2", ns, R(G(t)("status.title")), 1)]), Q("div", {
					id: "statusOutput",
					class: F(["output", { empty: !G(r) }])
				}, R(G(c)), 3)]),
				Q("section", rs, [
					Q("div", is, [Q("p", as, R(G(t)("common.actions")), 1), Q("h2", os, R(G(t)("backup.title")), 1)]),
					Q("div", ss, [
						Q("button", {
							id: "backupCreateBtn",
							onClick: L[8] ||= (...e) => G(le) && G(le)(...e),
							disabled: !G(s),
							type: "button"
						}, R(G(t)("backup.create")), 9, cs),
						Q("button", {
							id: "timerInstallBtn",
							onClick: L[9] ||= (e) => G(ce)("/api/backup-timer/install", "backup.installTimerConfirm"),
							disabled: !G(s),
							type: "button"
						}, R(G(t)("backup.installTimer")), 9, ls),
						Q("button", {
							id: "timerUninstallBtn",
							onClick: L[10] ||= (e) => G(ce)("/api/backup-timer/uninstall", "backup.uninstallTimerConfirm"),
							disabled: !G(s),
							type: "button",
							class: "secondary"
						}, R(G(t)("backup.uninstallTimer")), 9, us)
					]),
					Q("form", {
						id: "secondaryForm",
						onSubmit: L[15] ||= Ya((e) => G(de)("configure"), ["prevent"])
					}, [Q("fieldset", {
						id: "secondaryControls",
						disabled: !G(s)
					}, [
						Q("legend", null, R(G(t)("secondary.title")), 1),
						Q("p", fs, R(G(t)("secondary.help")), 1),
						Q("label", ps, R(G(t)("secondary.mount")), 1),
						q(Q("input", {
							id: "secondaryMount",
							"onUpdate:modelValue": L[11] ||= (e) => /* @__PURE__ */ U(C) ? C.value = e : null,
							onInput: L[12] ||= (e) => w.value = !0,
							type: "text",
							placeholder: "/media/commons-backup",
							autocomplete: "off",
							maxlength: "1024",
							required: ""
						}, null, 544), [[za, G(C)]]),
						Q("p", ms, R(G(t)("secondary.mounted")), 1),
						Q("div", hs, [
							Q("button", gs, R(G(t)("secondary.save")), 1),
							Q("button", {
								id: "secondaryCopy",
								onClick: L[13] ||= (e) => G(de)("copy"),
								disabled: !G(s) || !G(D).enabled,
								type: "button",
								class: "secondary"
							}, R(G(t)("secondary.copy")), 9, _s),
							Q("button", {
								id: "secondaryDisable",
								onClick: L[14] ||= (e) => G(de)("disable"),
								disabled: !G(s) || !G(D).enabled,
								type: "button",
								class: "secondary"
							}, R(G(t)("secondary.disable")), 9, vs)
						])
					], 8, ds), Q("p", ys, R(G(O)), 1)], 32),
					Q("label", null, [Q("span", null, R(G(t)("backup.restoreLabel")), 1), q(Q("select", {
						id: "restoreBackupSelect",
						"onUpdate:modelValue": L[16] ||= (e) => /* @__PURE__ */ U(T) ? T.value = e : null,
						disabled: !G(s) || !G(te).length
					}, [G(te).length ? $("", !0) : (X(), Z("option", xs, R(G(t)("backup.noneAvailable")), 1)), (X(!0), Z(Y, null, or(G(te), (e) => (X(), Z("option", {
						key: e.name,
						value: e.name
					}, R(e.name) + " (" + R(e.created_at || G(t)("backup.noDate")) + ")", 9, Ss))), 128))], 8, bs), [[Ha, G(T)]])]),
					Q("div", Cs, [Q("button", {
						id: "backupRestoreBtn",
						onClick: L[17] ||= (e) => G(ue)("restore"),
						disabled: !G(s) || !G(T),
						type: "button",
						class: "danger"
					}, R(G(t)("backup.restore")), 9, ws)]),
					Q("div", Ts, [Q("p", Es, R(G(t)("images.label")), 1), Q("h2", null, R(G(t)("images.title")), 1)]),
					Q("div", Ds, [Q("button", {
						id: "imagesCheckBtn",
						onClick: L[18] ||= (...e) => G(se) && G(se)(...e),
						disabled: !G(s),
						type: "button",
						class: "secondary"
					}, R(G(t)("images.check")), 9, Os), Q("button", {
						id: "imagesUpdateBtn",
						onClick: L[19] ||= (e) => G(ue)("update"),
						disabled: !G(s),
						type: "button",
						class: "danger"
					}, R(G(t)("images.update")), 9, ks)]),
					Q("label", null, [Q("span", null, R(G(t)("images.rollbackLabel")), 1), q(Q("select", {
						id: "rollbackBackupSelect",
						"onUpdate:modelValue": L[20] ||= (e) => /* @__PURE__ */ U(ee) ? ee.value = e : null,
						disabled: !G(s) || !G(E).length
					}, [G(E).length ? $("", !0) : (X(), Z("option", js, R(G(t)("images.rollbackNone")), 1)), (X(!0), Z(Y, null, or(G(E), (e) => (X(), Z("option", {
						key: e.name,
						value: e.name
					}, R(e.name) + " (→ " + R(e.update.previous_image_tag) + ")", 9, Ms))), 128))], 8, As), [[Ha, G(ee)]])]),
					Q("div", Ns, [Q("button", {
						id: "imagesRollbackBtn",
						onClick: L[21] ||= (e) => G(ue)("rollback"),
						disabled: !G(s) || !G(ee),
						type: "button",
						class: "danger"
					}, R(G(t)("images.rollback")), 9, Ps)]),
					Q("div", Fs, [Q("p", Is, R(G(t)("content.label")), 1), Q("h2", null, R(G(t)("content.title")), 1)]),
					Q("p", Ls, R(G(t)("content.help")), 1),
					Q("div", Rs, [Q("button", {
						id: "contentResourcesSyncBtn",
						onClick: L[22] ||= (e) => G(fe)("/api/content-sync/resources"),
						disabled: !G(s),
						type: "button",
						class: "secondary"
					}, R(G(t)("content.resources")), 9, zs), Q("button", {
						id: "contentEduhootSyncBtn",
						onClick: L[23] ||= (e) => G(fe)("/api/content-sync/eduhoot"),
						disabled: !G(s),
						type: "button",
						class: "secondary"
					}, R(G(t)("content.eduhoot")), 9, Bs)]),
					Q("div", {
						id: "actionOutput",
						class: F(["output", {
							empty: G(l).key === "common.actionPlaceholder",
							error: G(l).error
						}]),
						role: "status"
					}, R(G(u)), 3),
					G(k) ? (X(), Z("div", {
						key: 0,
						id: "jobTracking",
						"data-state": G(ne),
						role: "status"
					}, [bi(R(G(t)("admin.tracking")), 1), G(A) ? (X(), Z("button", {
						key: 0,
						id: "jobResume",
						class: "secondary",
						onClick: L[24] ||= (...e) => G(I) && G(I)(...e)
					}, R(G(t)("admin.resumeTracking")), 1)) : $("", !0)], 8, Vs)) : $("", !0)
				])
			]),
			Q("dialog", {
				ref_key: "wizard",
				ref: g,
				id: "modulesWizard",
				onCancel: L[25] ||= Ya((...e) => G(v) && G(v)(...e), ["prevent"]),
				"aria-labelledby": "modulesWizardTitle"
			}, [
				Q("div", Hs, [
					Q("button", {
						type: "button",
						"data-lang": "ca",
						class: F({ active: G(n) === "ca" }),
						"aria-current": G(n) === "ca" ? "true" : void 0
					}, "CA", 10, Us),
					Q("button", {
						type: "button",
						"data-lang": "va",
						class: F({ active: G(n) === "va" }),
						"aria-current": G(n) === "va" ? "true" : void 0
					}, "VA", 10, Ws),
					Q("button", {
						type: "button",
						"data-lang": "es",
						class: F({ active: G(n) === "es" }),
						"aria-current": G(n) === "es" ? "true" : void 0
					}, "ES", 10, Gs),
					Q("button", {
						type: "button",
						"data-lang": "en",
						class: F({ active: G(n) === "en" }),
						"aria-current": G(n) === "en" ? "true" : void 0
					}, "EN", 10, Ks)
				]),
				Q("h2", qs, R(G(t)("modules.firstTitle")), 1),
				L[38] ||= Q("div", { id: "modulesWizardContent" }, null, -1)
			], 544),
			(X(), di(Bn, { to: G(_) ? "#modulesWizardContent" : "#modulesFormHome" }, [Q("form", {
				id: "modulesForm",
				onSubmit: L[35] ||= Ya((...e) => G(re) && G(re)(...e), ["prevent"])
			}, [
				Q("p", null, R(G(t)("modules.core")), 1),
				G(ae) ? (X(), Z("div", Js, [
					Q("p", null, [Q("strong", null, R(G(t)("modules.backupTitle")), 1)]),
					Q("p", null, R(G(t)("modules.backupHelp")), 1),
					Q("label", null, [Q("span", null, R(G(t)("modules.backupLabel")), 1), q(Q("input", {
						id: "backupKeyInput",
						"onUpdate:modelValue": L[26] ||= (e) => /* @__PURE__ */ U(N) ? N.value = e : null,
						type: "text",
						autocomplete: "off",
						spellcheck: "false",
						maxlength: "200",
						placeholder: G(t)("modules.backupPlaceholder")
					}, null, 8, Ys), [[za, G(N)]])]),
					Q("div", Xs, [Q("button", {
						id: "backupKeySave",
						type: "button",
						class: "secondary",
						disabled: !G(s) || !G(N).trim(),
						onClick: L[27] ||= (...e) => G(M) && G(M)(...e)
					}, R(G(t)("modules.backupSave")), 9, Zs)]),
					Q("p", Qs, R(G(ie) ? G(t)(G(ie)) : G(t)("modules.backupRequired")), 1)
				])) : G(oe) ? (X(), Z("p", $s, R(G(t)("modules.backupConfigured")), 1)) : $("", !0),
				Q("fieldset", {
					id: "modulesChoices",
					disabled: !G(s) || !G(m)
				}, [
					Q("legend", null, R(G(t)("modules.choose")), 1),
					Q("label", tc, [q(Q("input", {
						type: "checkbox",
						name: "module",
						"onUpdate:modelValue": L[28] ||= (e) => /* @__PURE__ */ U(p) ? p.value = e : null,
						value: "play"
					}, null, 512), [[Ba, G(p)]]), Q("span", null, [L[39] ||= Q("strong", null, "EduTicTac Play", -1), Q("small", null, R(G(t)("modules.play")), 1)])]),
					Q("label", nc, [q(Q("input", {
						type: "checkbox",
						name: "module",
						"onUpdate:modelValue": L[29] ||= (e) => /* @__PURE__ */ U(p) ? p.value = e : null,
						value: "eduhoot"
					}, null, 512), [[Ba, G(p)]]), Q("span", null, [L[40] ||= Q("strong", null, "EduHoot", -1), Q("small", null, R(G(t)("modules.eduhoot")), 1)])]),
					Q("label", rc, [q(Q("input", {
						type: "checkbox",
						name: "module",
						"onUpdate:modelValue": L[30] ||= (e) => /* @__PURE__ */ U(p) ? p.value = e : null,
						value: "recursos"
					}, null, 512), [[Ba, G(p)]]), Q("span", null, [Q("strong", null, R(G(t)("modules.resourcesName")), 1), Q("small", null, R(G(t)("modules.recursos")), 1)])]),
					Q("label", ic, [q(Q("input", {
						type: "checkbox",
						name: "module",
						"onUpdate:modelValue": L[31] ||= (e) => /* @__PURE__ */ U(p) ? p.value = e : null,
						value: "blocs"
					}, null, 512), [[Ba, G(p)]]), Q("span", null, [L[41] ||= Q("strong", null, "EduTicTac Blocs", -1), Q("small", null, R(G(t)("modules.blocs")), 1)])]),
					Q("label", ac, [q(Q("input", {
						type: "checkbox",
						name: "module",
						"onUpdate:modelValue": L[32] ||= (e) => /* @__PURE__ */ U(p) ? p.value = e : null,
						value: "llibres"
					}, null, 512), [[Ba, G(p)]]), Q("span", null, [L[42] ||= Q("strong", null, "EduTicTac Llibres", -1), Q("small", null, R(G(t)("modules.llibres")), 1)])]),
					Q("label", oc, [q(Q("input", {
						type: "checkbox",
						name: "module",
						"onUpdate:modelValue": L[33] ||= (e) => /* @__PURE__ */ U(p) ? p.value = e : null,
						value: "quiosc",
						disabled: !G(f)?.available?.quiosc && !G(p).includes("quiosc")
					}, null, 8, sc), [[Ba, G(p)]]), Q("span", null, [L[43] ||= Q("strong", null, "EduTicTac Quiosc", -1), Q("small", null, R(G(t)("modules.quiosc")), 1)])])
				], 8, ec),
				Q("p", {
					id: "modulesQuioscHint",
					hidden: !!G(f)?.available?.quiosc,
					class: "hint"
				}, R(G(t)("modules.quioscPreparation")), 9, cc),
				Q("p", lc, R(G(t)("modules.retention")), 1),
				Q("p", uc, R(G(h)), 1),
				Q("div", dc, [Q("button", {
					id: "modulesApply",
					type: "submit",
					disabled: !G(s) || !G(m) || !G(oe)
				}, R(G(t)("modules.apply")), 9, fc), Q("button", {
					id: "modulesLater",
					type: "button",
					class: "secondary",
					hidden: !G(_),
					onClick: L[34] ||= (...e) => G(v) && G(v)(...e)
				}, R(G(t)("modules.later")), 9, pc)])
			], 32)], 8, ["to"]))
		], 64));
	}
};
// admin/src/main.js
function hc(e) {
	return $a(mc).mount(e);
}
export { hc as mountAdmin };
