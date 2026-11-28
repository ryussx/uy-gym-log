var vt;
(function(t) {
  t[t.SCAN_MODE_LOW_POWER = 0] = "SCAN_MODE_LOW_POWER", t[t.SCAN_MODE_BALANCED = 1] = "SCAN_MODE_BALANCED", t[t.SCAN_MODE_LOW_LATENCY = 2] = "SCAN_MODE_LOW_LATENCY";
})(vt || (vt = {}));
var Rt;
(function(t) {
  t[t.PHY_LE_1M = 1] = "PHY_LE_1M", t[t.PHY_LE_2M = 2] = "PHY_LE_2M", t[t.PHY_LE_CODED = 3] = "PHY_LE_CODED", t[t.PHY_LE_ALL_SUPPORTED = 255] = "PHY_LE_ALL_SUPPORTED";
})(Rt || (Rt = {}));
var It;
(function(t) {
  t[t.CONNECTION_PRIORITY_BALANCED = 0] = "CONNECTION_PRIORITY_BALANCED", t[t.CONNECTION_PRIORITY_HIGH = 1] = "CONNECTION_PRIORITY_HIGH", t[t.CONNECTION_PRIORITY_LOW_POWER = 2] = "CONNECTION_PRIORITY_LOW_POWER";
})(It || (It = {}));
/*! Capacitor: https://capacitorjs.com/ - MIT License */
var Se;
(function(t) {
  t.Unimplemented = "UNIMPLEMENTED", t.Unavailable = "UNAVAILABLE";
})(Se || (Se = {}));
class it extends Error {
  constructor(e, n, s) {
    super(e), this.message = e, this.code = n, this.data = s;
  }
}
const An = (t) => {
  var e, n;
  return t?.androidBridge ? "android" : !((n = (e = t?.webkit) === null || e === void 0 ? void 0 : e.messageHandlers) === null || n === void 0) && n.bridge ? "ios" : "web";
}, Mn = (t) => {
  const e = t.CapacitorCustomPlatform || null, n = t.Capacitor || {}, s = n.Plugins = n.Plugins || {}, i = () => e !== null ? e.name : An(t), a = () => i() !== "web", o = (f) => {
    const m = u.get(f);
    return !!(m?.platforms.has(i()) || c(f));
  }, c = (f) => {
    var m;
    return (m = n.PluginHeaders) === null || m === void 0 ? void 0 : m.find((p) => p.name === f);
  }, d = (f) => t.console.error(f), u = /* @__PURE__ */ new Map(), h = (f, m = {}) => {
    const p = u.get(f);
    if (p)
      return console.warn(`Capacitor plugin "${f}" already registered. Cannot register plugins twice.`), p.proxy;
    const g = i(), x = c(f);
    let E;
    const C = async () => (!E && g in m ? E = typeof m[g] == "function" ? E = await m[g]() : E = m[g] : e !== null && !E && "web" in m && (E = typeof m.web == "function" ? E = await m.web() : E = m.web), E), q = (b, S) => {
      var G, H;
      if (x) {
        const Q = x?.methods.find((y) => S === y.name);
        if (Q)
          return Q.rtype === "promise" ? (y) => n.nativePromise(f, S.toString(), y) : (y, P) => n.nativeCallback(f, S.toString(), y, P);
        if (b)
          return (G = b[S]) === null || G === void 0 ? void 0 : G.bind(b);
      } else {
        if (b)
          return (H = b[S]) === null || H === void 0 ? void 0 : H.bind(b);
        throw new it(`"${f}" plugin is not implemented on ${g}`, Se.Unimplemented);
      }
    }, l = (b) => {
      let S;
      const G = (...H) => {
        const Q = C().then((y) => {
          const P = q(y, b);
          if (P) {
            const K = P(...H);
            return S = K?.remove, K;
          } else
            throw new it(`"${f}.${b}()" is not implemented on ${g}`, Se.Unimplemented);
        });
        return b === "addListener" && (Q.remove = async () => S()), Q;
      };
      return G.toString = () => `${b.toString()}() { [capacitor code] }`, Object.defineProperty(G, "name", {
        value: b,
        writable: !1,
        configurable: !1
      }), G;
    }, v = l("addListener"), O = l("removeListener"), D = (b, S) => {
      const G = v({ eventName: b }, S), H = async () => {
        const y = await G;
        O({
          eventName: b,
          callbackId: y
        }, S);
      }, Q = new Promise((y) => G.then(() => y({ remove: H })));
      return Q.remove = async () => {
        console.warn("Using addListener() without 'await' is deprecated."), await H();
      }, Q;
    }, F = new Proxy({}, {
      get(b, S) {
        switch (S) {
          case "$$typeof":
            return;
          case "toJSON":
            return () => ({});
          case "addListener":
            return x ? D : v;
          case "removeListener":
            return O;
          default:
            return l(S);
        }
      }
    });
    return s[f] = F, u.set(f, {
      name: f,
      proxy: F,
      platforms: /* @__PURE__ */ new Set([...Object.keys(m), ...x ? [g] : []])
    }), F;
  };
  return n.convertFileSrc || (n.convertFileSrc = (f) => f), n.getPlatform = i, n.handleError = d, n.isNativePlatform = a, n.isPluginAvailable = o, n.registerPlugin = h, n.Exception = it, n.DEBUG = !!n.DEBUG, n.isLoggingEnabled = !!n.isLoggingEnabled, n;
}, Rn = (t) => t.Capacitor = Mn(t), j = /* @__PURE__ */ Rn(typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}), oe = j.registerPlugin;
class ce {
  constructor() {
    this.listeners = {}, this.retainedEventArguments = {}, this.windowListeners = {};
  }
  addListener(e, n) {
    let s = !1;
    this.listeners[e] || (this.listeners[e] = [], s = !0), this.listeners[e].push(n);
    const a = this.windowListeners[e];
    a && !a.registered && this.addWindowListener(a), s && this.sendRetainedArgumentsForEvent(e);
    const o = async () => this.removeListener(e, n);
    return Promise.resolve({ remove: o });
  }
  async removeAllListeners() {
    this.listeners = {};
    for (const e in this.windowListeners)
      this.removeWindowListener(this.windowListeners[e]);
    this.windowListeners = {};
  }
  notifyListeners(e, n, s) {
    const i = this.listeners[e];
    if (!i) {
      if (s) {
        let a = this.retainedEventArguments[e];
        a || (a = []), a.push(n), this.retainedEventArguments[e] = a;
      }
      return;
    }
    i.forEach((a) => a(n));
  }
  hasListeners(e) {
    var n;
    return !!(!((n = this.listeners[e]) === null || n === void 0) && n.length);
  }
  registerWindowListener(e, n) {
    this.windowListeners[n] = {
      registered: !1,
      windowEventName: e,
      pluginEventName: n,
      handler: (s) => {
        this.notifyListeners(n, s);
      }
    };
  }
  unimplemented(e = "not implemented") {
    return new j.Exception(e, Se.Unimplemented);
  }
  unavailable(e = "not available") {
    return new j.Exception(e, Se.Unavailable);
  }
  async removeListener(e, n) {
    const s = this.listeners[e];
    if (!s)
      return;
    const i = s.indexOf(n);
    this.listeners[e].splice(i, 1), this.listeners[e].length || this.removeWindowListener(this.windowListeners[e]);
  }
  addWindowListener(e) {
    window.addEventListener(e.windowEventName, e.handler), e.registered = !0;
  }
  removeWindowListener(e) {
    e && (window.removeEventListener(e.windowEventName, e.handler), e.registered = !1);
  }
  sendRetainedArgumentsForEvent(e) {
    const n = this.retainedEventArguments[e];
    n && (delete this.retainedEventArguments[e], n.forEach((s) => {
      this.notifyListeners(e, s);
    }));
  }
}
const _t = (t) => encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape), Ft = (t) => t.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
class In extends ce {
  async getCookies() {
    const e = document.cookie, n = {};
    return e.split(";").forEach((s) => {
      if (s.length <= 0)
        return;
      let [i, a] = s.replace(/=/, "CAP_COOKIE").split("CAP_COOKIE");
      i = Ft(i).trim(), a = Ft(a).trim(), n[i] = a;
    }), n;
  }
  async setCookie(e) {
    try {
      const n = _t(e.key), s = _t(e.value), i = e.expires ? `; expires=${e.expires.replace("expires=", "")}` : "", a = (e.path || "/").replace("path=", ""), o = e.url != null && e.url.length > 0 ? `domain=${e.url}` : "";
      document.cookie = `${n}=${s || ""}${i}; path=${a}; ${o};`;
    } catch (n) {
      return Promise.reject(n);
    }
  }
  async deleteCookie(e) {
    try {
      document.cookie = `${e.key}=; Max-Age=0`;
    } catch (n) {
      return Promise.reject(n);
    }
  }
  async clearCookies() {
    try {
      const e = document.cookie.split(";") || [];
      for (const n of e)
        document.cookie = n.replace(/^ +/, "").replace(/=.*/, `=;expires=${(/* @__PURE__ */ new Date()).toUTCString()};path=/`);
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async clearAllCookies() {
    try {
      await this.clearCookies();
    } catch (e) {
      return Promise.reject(e);
    }
  }
}
oe("CapacitorCookies", {
  web: () => new In()
});
const _n = async (t) => new Promise((e, n) => {
  const s = new FileReader();
  s.onload = () => {
    const i = s.result;
    e(i.indexOf(",") >= 0 ? i.split(",")[1] : i);
  }, s.onerror = (i) => n(i), s.readAsDataURL(t);
}), Fn = (t = {}) => {
  const e = Object.keys(t);
  return Object.keys(t).map((i) => i.toLocaleLowerCase()).reduce((i, a, o) => (i[a] = t[e[o]], i), {});
}, Nn = (t, e = !0) => t ? Object.entries(t).reduce((s, i) => {
  const [a, o] = i;
  let c, d;
  return Array.isArray(o) ? (d = "", o.forEach((u) => {
    c = e ? encodeURIComponent(u) : u, d += `${a}=${c}&`;
  }), d.slice(0, -1)) : (c = e ? encodeURIComponent(o) : o, d = `${a}=${c}`), `${s}&${d}`;
}, "").substr(1) : null, an = (t, e = {}) => {
  const n = Object.assign({ method: t.method || "GET", headers: t.headers }, e), i = Fn(t.headers)["content-type"] || "";
  if (typeof t.data == "string")
    n.body = t.data;
  else if (i.includes("application/x-www-form-urlencoded")) {
    const a = new URLSearchParams();
    for (const [o, c] of Object.entries(t.data || {}))
      a.set(o, c);
    n.body = a.toString();
  } else if (i.includes("multipart/form-data") || t.data instanceof FormData) {
    const a = new FormData();
    if (t.data instanceof FormData)
      t.data.forEach((c, d) => {
        a.append(d, c);
      });
    else
      for (const c of Object.keys(t.data))
        a.append(c, t.data[c]);
    n.body = a;
    const o = new Headers(n.headers);
    o.delete("content-type"), n.headers = o;
  } else (i.includes("application/json") || typeof t.data == "object") && (n.body = JSON.stringify(t.data));
  return n;
};
class Bn extends ce {
  /**
   * Perform an Http request given a set of options
   * @param options Options to build the HTTP request
   */
  async request(e) {
    const n = an(e, e.webFetchExtra), s = Nn(e.params, e.shouldEncodeUrlParams), i = s ? `${e.url}?${s}` : e.url, a = await fetch(i, n), o = a.headers.get("content-type") || "";
    let { responseType: c = "text" } = a.ok ? e : {};
    o.includes("application/json") && (c = "json");
    let d, u;
    switch (c) {
      case "arraybuffer":
      case "blob":
        u = await a.blob(), d = await _n(u);
        break;
      case "json":
        d = await a.json();
        break;
      case "document":
      case "text":
      default:
        d = await a.text();
    }
    const h = {};
    return a.headers.forEach((f, m) => {
      h[m] = f;
    }), {
      data: d,
      headers: h,
      status: a.status,
      url: a.url
    };
  }
  /**
   * Perform an Http GET request given a set of options
   * @param options Options to build the HTTP request
   */
  async get(e) {
    return this.request(Object.assign(Object.assign({}, e), { method: "GET" }));
  }
  /**
   * Perform an Http POST request given a set of options
   * @param options Options to build the HTTP request
   */
  async post(e) {
    return this.request(Object.assign(Object.assign({}, e), { method: "POST" }));
  }
  /**
   * Perform an Http PUT request given a set of options
   * @param options Options to build the HTTP request
   */
  async put(e) {
    return this.request(Object.assign(Object.assign({}, e), { method: "PUT" }));
  }
  /**
   * Perform an Http PATCH request given a set of options
   * @param options Options to build the HTTP request
   */
  async patch(e) {
    return this.request(Object.assign(Object.assign({}, e), { method: "PATCH" }));
  }
  /**
   * Perform an Http DELETE request given a set of options
   * @param options Options to build the HTTP request
   */
  async delete(e) {
    return this.request(Object.assign(Object.assign({}, e), { method: "DELETE" }));
  }
}
oe("CapacitorHttp", {
  web: () => new Bn()
});
var Nt;
(function(t) {
  t.Dark = "DARK", t.Light = "LIGHT", t.Default = "DEFAULT";
})(Nt || (Nt = {}));
var Bt;
(function(t) {
  t.StatusBar = "StatusBar", t.NavigationBar = "NavigationBar";
})(Bt || (Bt = {}));
class qn extends ce {
  async setStyle() {
    this.unavailable("not available for web");
  }
  async setAnimation() {
    this.unavailable("not available for web");
  }
  async show() {
    this.unavailable("not available for web");
  }
  async hide() {
    this.unavailable("not available for web");
  }
}
oe("SystemBars", {
  web: () => new qn()
});
function jn(t) {
  return new DataView(Uint8Array.from(t).buffer);
}
function Un(t) {
  return Array.from(new Uint8Array(t.buffer, t.byteOffset, t.byteLength));
}
function Vn(t) {
  return `0000${t.toString(16).padStart(4, "0")}-0000-1000-8000-00805f9b34fb`;
}
function Ae(t) {
  const e = [];
  let n, s, i = 1, a = 0;
  for (n = 0; n < t.length; n++)
    s = t.charCodeAt(n), (s > 47 && s < 58 || s > 64 && s < 71 || s > 96 && s < 103) && (a = a << 4 ^ (s > 64 ? s + 9 : s) & 15, (i ^= 1) && e.push(a & 255));
  return jn(e);
}
function Me(t) {
  return Un(t).map((e) => {
    let n = e.toString(16);
    return n.length == 1 && (n = "0" + n), n;
  }).join("");
}
function Hn(t) {
  if (typeof t == "string")
    return t;
  if (typeof t == "number")
    return Vn(t);
  throw new Error("Invalid UUID");
}
function qt(t) {
  const e = {};
  if (t)
    return t.forEach((n, s) => {
      e[s.toString()] = n;
    }), e;
}
function jt(t) {
  if (t !== void 0) {
    if (typeof t == "string") {
      const e = Ae(t);
      return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
    }
    return t instanceof DataView ? new Uint8Array(t.buffer, t.byteOffset, t.byteLength) : t;
  }
}
function je(t) {
  if (t !== void 0)
    return t instanceof DataView ? Me(t) : Me(new DataView(t.buffer, t.byteOffset, t.byteLength));
}
function at(t) {
  if (typeof SharedArrayBuffer < "u" && t.buffer instanceof SharedArrayBuffer) {
    const n = new Uint8Array(t.buffer, t.byteOffset, t.byteLength).slice().buffer;
    return new DataView(n);
  }
  return t;
}
const w = oe("BluetoothLe", {
  web: () => Promise.resolve().then(() => Is).then((t) => new t.BluetoothLeWeb())
}), Kn = () => {
  let t = Promise.resolve();
  return (e) => new Promise((n, s) => {
    t = t.then(() => e()).then(n).catch(s);
  });
};
function rt(t) {
  return t ? Kn() : (e) => e();
}
function M(t) {
  if (typeof t != "string")
    throw new Error(`Invalid UUID type ${typeof t}. Expected string.`);
  if (t = t.toLowerCase(), !(t.search(/^[0-9a-f]{8}\b-[0-9a-f]{4}\b-[0-9a-f]{4}\b-[0-9a-f]{4}\b-[0-9a-f]{12}$/) >= 0))
    throw new Error(`Invalid UUID format ${t}. Expected 128 bit string (e.g. "0000180d-0000-1000-8000-00805f9b34fb").`);
  return t;
}
class Wn {
  constructor() {
    this.scanListener = null, this.eventListeners = /* @__PURE__ */ new Map(), this.queue = rt(!0);
  }
  enableQueue() {
    this.queue = rt(!0);
  }
  disableQueue() {
    this.queue = rt(!1);
  }
  async initialize(e) {
    await this.queue(async () => {
      await w.initialize(e);
    });
  }
  async isEnabled() {
    return await this.queue(async () => (await w.isEnabled()).value);
  }
  async requestEnable() {
    await this.queue(async () => {
      await w.requestEnable();
    });
  }
  async enable() {
    await this.queue(async () => {
      await w.enable();
    });
  }
  async disable() {
    await this.queue(async () => {
      await w.disable();
    });
  }
  async startEnabledNotifications(e) {
    await this.queue(async () => {
      var n;
      const s = "onEnabledChanged";
      await ((n = this.eventListeners.get(s)) === null || n === void 0 ? void 0 : n.remove());
      const i = await w.addListener(s, (a) => {
        e(a.value);
      });
      this.eventListeners.set(s, i), await w.startEnabledNotifications();
    });
  }
  async stopEnabledNotifications() {
    await this.queue(async () => {
      var e;
      const n = "onEnabledChanged";
      await ((e = this.eventListeners.get(n)) === null || e === void 0 ? void 0 : e.remove()), this.eventListeners.delete(n), await w.stopEnabledNotifications();
    });
  }
  async isLocationEnabled() {
    return await this.queue(async () => (await w.isLocationEnabled()).value);
  }
  async openLocationSettings() {
    await this.queue(async () => {
      await w.openLocationSettings();
    });
  }
  async openBluetoothSettings() {
    await this.queue(async () => {
      await w.openBluetoothSettings();
    });
  }
  async openAppSettings() {
    await this.queue(async () => {
      await w.openAppSettings();
    });
  }
  async setDisplayStrings(e) {
    await this.queue(async () => {
      await w.setDisplayStrings(e);
    });
  }
  async requestDevice(e) {
    return e = e ? this.validateRequestBleDeviceOptions(e) : void 0, await this.queue(async () => await w.requestDevice(e));
  }
  async requestLEScan(e, n) {
    e = this.validateRequestBleDeviceOptions(e), await this.queue(async () => {
      var s;
      await ((s = this.scanListener) === null || s === void 0 ? void 0 : s.remove()), this.scanListener = await w.addListener("onScanResult", (i) => {
        const a = Object.assign(Object.assign({}, i), { manufacturerData: this.convertObject(i.manufacturerData), serviceData: this.convertObject(i.serviceData), rawAdvertisement: i.rawAdvertisement ? this.convertValue(i.rawAdvertisement) : void 0 });
        n(a);
      }), await w.requestLEScan(e);
    });
  }
  async stopLEScan() {
    await this.queue(async () => {
      var e;
      await ((e = this.scanListener) === null || e === void 0 ? void 0 : e.remove()), this.scanListener = null, await w.stopLEScan();
    });
  }
  async getDevices(e) {
    if (!Array.isArray(e))
      throw new Error("deviceIds must be an array");
    return this.queue(async () => (await w.getDevices({ deviceIds: e })).devices);
  }
  async getConnectedDevices(e) {
    if (!Array.isArray(e))
      throw new Error("services must be an array");
    return e = e.map(M), this.queue(async () => (await w.getConnectedDevices({ services: e })).devices);
  }
  async getBondedDevices() {
    return this.queue(async () => (await w.getBondedDevices()).devices);
  }
  async connect(e, n, s) {
    await this.queue(async () => {
      var i;
      if (n) {
        const a = `disconnected|${e}`;
        await ((i = this.eventListeners.get(a)) === null || i === void 0 ? void 0 : i.remove());
        const o = await w.addListener(a, () => {
          n(e);
        });
        this.eventListeners.set(a, o);
      }
      await w.connect(Object.assign({ deviceId: e }, s));
    });
  }
  async createBond(e, n) {
    await this.queue(async () => {
      await w.createBond(Object.assign({ deviceId: e }, n));
    });
  }
  async isBonded(e) {
    return await this.queue(async () => (await w.isBonded({ deviceId: e })).value);
  }
  async disconnect(e) {
    await this.queue(async () => {
      await w.disconnect({ deviceId: e });
    });
  }
  async getServices(e) {
    return await this.queue(async () => (await w.getServices({ deviceId: e })).services);
  }
  async discoverServices(e) {
    await this.queue(async () => {
      await w.discoverServices({ deviceId: e });
    });
  }
  async getMtu(e) {
    return await this.queue(async () => (await w.getMtu({ deviceId: e })).value);
  }
  async requestConnectionPriority(e, n) {
    await this.queue(async () => {
      await w.requestConnectionPriority({ deviceId: e, connectionPriority: n });
    });
  }
  async readRssi(e) {
    return await this.queue(async () => {
      const s = await w.readRssi({ deviceId: e });
      return parseFloat(s.value);
    });
  }
  async read(e, n, s, i) {
    return n = M(n), s = M(s), await this.queue(async () => {
      const o = await w.read(Object.assign({
        deviceId: e,
        service: n,
        characteristic: s
      }, i));
      return this.convertValue(o.value);
    });
  }
  async write(e, n, s, i, a) {
    return n = M(n), s = M(s), this.queue(async () => {
      if (!i?.buffer)
        throw new Error("Invalid data.");
      let o = i;
      j.getPlatform() !== "web" && (o = Me(i)), await w.write(Object.assign({
        deviceId: e,
        service: n,
        characteristic: s,
        value: o
      }, a));
    });
  }
  async writeWithoutResponse(e, n, s, i, a) {
    n = M(n), s = M(s), await this.queue(async () => {
      if (!i?.buffer)
        throw new Error("Invalid data.");
      let o = i;
      j.getPlatform() !== "web" && (o = Me(i)), await w.writeWithoutResponse(Object.assign({
        deviceId: e,
        service: n,
        characteristic: s,
        value: o
      }, a));
    });
  }
  async readDescriptor(e, n, s, i, a) {
    return n = M(n), s = M(s), i = M(i), await this.queue(async () => {
      const c = await w.readDescriptor(Object.assign({
        deviceId: e,
        service: n,
        characteristic: s,
        descriptor: i
      }, a));
      return this.convertValue(c.value);
    });
  }
  async writeDescriptor(e, n, s, i, a, o) {
    return n = M(n), s = M(s), i = M(i), this.queue(async () => {
      if (!a?.buffer)
        throw new Error("Invalid data.");
      let c = a;
      j.getPlatform() !== "web" && (c = Me(a)), await w.writeDescriptor(Object.assign({
        deviceId: e,
        service: n,
        characteristic: s,
        descriptor: i,
        value: c
      }, o));
    });
  }
  async startNotifications(e, n, s, i, a) {
    n = M(n), s = M(s), await this.queue(async () => {
      var o;
      const c = `notification|${e}|${n}|${s}`;
      await ((o = this.eventListeners.get(c)) === null || o === void 0 ? void 0 : o.remove());
      const d = await w.addListener(c, (u) => {
        i(this.convertValue(u?.value));
      });
      this.eventListeners.set(c, d), await w.startNotifications(Object.assign({
        deviceId: e,
        service: n,
        characteristic: s
      }, a));
    });
  }
  async stopNotifications(e, n, s) {
    n = M(n), s = M(s), await this.queue(async () => {
      var i;
      const a = `notification|${e}|${n}|${s}`;
      await ((i = this.eventListeners.get(a)) === null || i === void 0 ? void 0 : i.remove()), this.eventListeners.delete(a), await w.stopNotifications({
        deviceId: e,
        service: n,
        characteristic: s
      });
    });
  }
  validateRequestBleDeviceOptions(e) {
    return e = Object.assign({}, e), e.services && (e.services = e.services.map(M)), e.optionalServices && (e.optionalServices = e.optionalServices.map(M)), e.serviceData && j.getPlatform() !== "web" && (e.serviceData = e.serviceData.map((n) => Object.assign(Object.assign({}, n), { serviceUuid: M(n.serviceUuid), dataPrefix: je(n.dataPrefix), mask: je(n.mask) }))), e.manufacturerData && (j.getPlatform() !== "web" ? e.manufacturerData = e.manufacturerData.map((n) => Object.assign(Object.assign({}, n), { dataPrefix: je(n.dataPrefix), mask: je(n.mask) })) : e.manufacturerData = e.manufacturerData.map((n) => Object.assign(Object.assign({}, n), { dataPrefix: jt(n.dataPrefix), mask: jt(n.mask) }))), e;
  }
  convertValue(e) {
    return typeof e == "string" ? Ae(e) : e === void 0 ? new DataView(new ArrayBuffer(0)) : e;
  }
  convertObject(e) {
    if (e === void 0)
      return;
    const n = {};
    for (const s of Object.keys(e))
      n[s] = this.convertValue(e[s]);
    return n;
  }
}
const ve = new Wn(), ot = 256, ct = 10, zn = 4e3;
class rn {
  constructor() {
    this.sampleFns = [], this.statusFns = [], this.tareKg = 0, this.lastRaw = 0, this.lostTimer = null, this.status = "idle";
  }
  onSample(e) {
    this.sampleFns.push(e);
  }
  onStatus(e) {
    this.statusFns.push(e);
  }
  tare() {
    this.tareKg = this.lastRaw;
  }
  setStatus(e) {
    e !== this.status && (this.status = e, this.statusFns.forEach((n) => n(e)));
  }
  emitRaw(e) {
    this.lastRaw = e;
    const n = { t: Date.now(), kg: e - this.tareKg };
    this.setStatus("live"), this.sampleFns.forEach((s) => s(n)), this.lostTimer && clearTimeout(this.lostTimer), this.lostTimer = setTimeout(() => this.setStatus("lost"), zn);
  }
  clearLost() {
    this.lostTimer && clearTimeout(this.lostTimer), this.lostTimer = null;
  }
}
function Ut(t) {
  let e = "";
  for (let n = 0; n < t.byteLength; n++) e += t.getUint8(n).toString(16).padStart(2, "0") + " ";
  return e.trim();
}
function Vt(t, e) {
  let n = 0;
  for (; n < t.byteLength; ) {
    const s = t.getUint8(n);
    if (!s) break;
    if (t.getUint8(n + 1) === 255 && s >= 3) {
      const a = t.getUint8(n + 2) | t.getUint8(n + 3) << 8;
      if (e === void 0 || a === e) return new DataView(t.buffer, t.byteOffset + n + 4, s - 3);
    }
    n += s + 1;
  }
}
function Gn(t) {
  return t.byteLength < ct + 2 ? null : (t.getUint8(ct) << 8 | t.getUint8(ct + 1)) / 100;
}
class ge extends rn {
  constructor() {
    super(...arguments), this.name = "WeiHeng scale", this.preferredId = null, this.activeId = null, this.activeName = "", this.onDevice = () => {
    }, this.scanning = !1, this.seen = /* @__PURE__ */ new Map(), this.onSeen = () => {
    }, this.lastScanStart = 0, this.healTimer = null, this.lastPacketAt = 0, this.restarts = 0;
  }
  /** Switch to another device (or back to auto with null). */
  useDevice(e) {
    this.preferredId = e, this.activeId = null, this.activeName = "";
  }
  async start() {
    if (!j.isNativePlatform())
      throw new Error("Bluetooth scanning needs the Android build. Use the simulator in the browser.");
    if (await ve.initialize({ androidNeverForLocation: !0 }), !await ve.isEnabled().catch(() => !0))
      try {
        await ve.requestEnable();
      } catch {
        throw new Error("Bluetooth is off — turn it on and try again.");
      }
    await this.beginScan(), this.healTimer && clearInterval(this.healTimer), this.healTimer = setInterval(() => {
      if (!this.scanning) return;
      Date.now() - Math.max(this.lastPacketAt, this.lastScanStart) > 8e3 && Date.now() - this.lastScanStart > 3e4 && this.beginScan().catch(() => {
      });
    }, 2e3);
  }
  async beginScan() {
    if (this.scanning) {
      try {
        await ve.stopLEScan();
      } catch {
      }
      await new Promise((e) => setTimeout(e, 300)), this.restarts++;
    }
    this.setStatus("scanning"), this.scanning = !0, this.lastScanStart = Date.now(), await ve.requestLEScan(
      { allowDuplicates: !0, scanMode: vt.SCAN_MODE_LOW_LATENCY },
      (e) => {
        const n = e.localName ?? e.device.name ?? "", s = e.manufacturerData ?? {}, i = Object.keys(s);
        let a = s[String(ot)] ?? s[ot.toString(16)];
        !a && /^(IF_|WH-|WEIHENG)/i.test(n) && i.length && (a = s[i[0]]), !a && e.rawAdvertisement && (a = Vt(e.rawAdvertisement, ot) ?? (/^IF_/i.test(n) ? Vt(e.rawAdvertisement) : void 0));
        const o = a ? Gn(a) : null, c = { id: e.device.deviceId, name: n, rssi: e.rssi ?? 0, keys: i.join(","), hex: a ? Ut(a) : e.rawAdvertisement ? Ut(e.rawAdvertisement).slice(0, 60) : "", kg: o, t: Date.now() };
        if (this.seen.set(c.id, c), this.onSeen(c), o !== null) {
          if (this.preferredId) {
            if (c.id !== this.preferredId) return;
          } else if (this.activeId && c.id !== this.activeId) return;
          this.activeId !== c.id && (this.activeId = c.id, this.activeName = n || c.id, this.onDevice(c.id, this.activeName)), this.lastPacketAt = Date.now(), this.emitRaw(o);
        }
      }
    );
  }
  async stop() {
    if (this.healTimer && (clearInterval(this.healTimer), this.healTimer = null), this.scanning)
      try {
        await ve.stopLEScan();
      } catch {
      }
    this.scanning = !1, this.clearLost(), this.setStatus("idle");
  }
}
class Yn extends rn {
  constructor() {
    super(...arguments), this.name = "Simulator", this.timer = null, this.effort = 0, this.exact = !1, this.current = 0, this.fatigue = 0;
  }
  async start() {
    this.setStatus("scanning"), this.timer = setInterval(() => this.tick(), 100);
  }
  async stop() {
    this.timer && clearInterval(this.timer), this.timer = null, this.clearLost(), this.setStatus("idle");
  }
  tick() {
    if (this.exact) {
      this.fatigue = 0, this.current = this.effort, this.emitRaw(this.effort);
      return;
    }
    const e = this.effort > 0 ? this.effort * (1 - this.fatigue) : 0;
    this.current += (e - this.current) * 0.25, this.effort > 0 ? this.fatigue = Math.min(0.6, this.fatigue + 15e-4) : this.fatigue = Math.max(0, this.fatigue - 0.01);
    const n = (Math.random() - 0.5) * Math.max(0.3, this.current * 0.03), s = Math.max(0, Math.round((this.current + n) * 100) / 100);
    this.emitRaw(s);
  }
}
const Jn = { both: "", left: "Left", right: "Right", altLR: "Alt L→R", altRL: "Alt R→L" }, Xn = { complete: "", concentric: "Concentric", eccentric: "Eccentric" };
function $e(t, e, n, s, i, a) {
  const o = [s?.trim() ?? "", Jn[e] ?? "", Xn[n ?? "complete"] ?? "", (i ?? 0) > 1 ? `${i} links` : "", a ? `+${a} kg` : ""].filter(Boolean);
  return o.length ? `${t} — ${o.join(", ")}` : t;
}
function ke(t, e, n, s, i, a) {
  const o = n ?? "complete", c = s?.trim() ?? "", d = (i ?? 0) > 1 ? i : 0, u = a ?? 0;
  let h = o === "complete" && !c && !d && !u ? `${t}|${e}` : `${t}|${e}|${o}`;
  return (c || d || u) && (h += `|${c}`), (d || u) && (h += `|${d}L`), u && (h += `|${u}E`), h;
}
function on(t, e, n, s, i, a, o) {
  return t.exercise === e && t.side === n && (t.contraction ?? "complete") === (s ?? "complete") && (t.handle ?? "") === (i?.trim() ?? "") && Math.max(1, t.links ?? 1) === Math.max(1, a ?? 1) && (t.extKg ?? 0) === (o ?? 0);
}
function Ee(t) {
  return t.manualReps && t.manualReps > 0 ? Math.round(t.manualReps) : 1;
}
function me(t) {
  return t.performedAt ?? t.startedAt;
}
const We = 2;
class Zn {
  constructor() {
    this.samples = [], this.t0 = 0, this.recording = !1;
  }
  start() {
    this.samples = [], this.t0 = Date.now(), this.recording = !0;
  }
  push(e) {
    this.recording && this.samples.push({ t: (e.t - this.t0) / 1e3, kg: e.kg });
  }
  peakSoFar() {
    let e = 0;
    for (const n of this.samples) n.kg > e && (e = n.kg);
    return e;
  }
  elapsed() {
    return this.recording ? (Date.now() - this.t0) / 1e3 : 0;
  }
  current() {
    return this.samples;
  }
  finish(e) {
    this.recording = !1;
    const n = this.samples;
    if (n.length < 3) return null;
    const s = cn(n);
    return {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      exercise: e.exercise,
      side: e.side,
      contraction: e.contraction ?? "complete",
      handle: e.handle?.trim() || void 0,
      links: e.links || void 0,
      extKg: e.extKg || void 0,
      offsetKg: e.offsetKg || void 0,
      mode: e.mode,
      startedAt: this.t0,
      durationS: n[n.length - 1].t,
      samples: n,
      ...s,
      reps: Ct(n)
    };
  }
}
function cn(t) {
  let e = 0, n = 0, s = 0, i = 0;
  for (let d = 0; d < t.length; d++) {
    i = Math.min(i, t[d].kg);
    const u = Math.max(0, t[d].kg);
    e = Math.max(e, u), n += u, d > 0 && (s += u * (t[d].t - t[d - 1].t));
  }
  const a = n / t.length, o = t.filter((d) => d.kg > We);
  let c = 0;
  if (o.length >= 10) {
    const d = Math.max(3, Math.floor(o.length * 0.2)), u = Math.max(...o.slice(0, d).map((f) => f.kg)), h = Math.max(...o.slice(-d).map((f) => f.kg));
    c = u > 0 ? Math.max(0, (u - h) / u * 100) : 0;
  }
  return { peak: N(e), avg: N(a), output: N(s), inroad: N(c), low: N(i) };
}
let ln = {};
function Qn(t) {
  ln = t;
}
function Ct(t, e = ln) {
  if (t.length < 5) return [];
  const n = Math.max(...t.map((g) => g.kg));
  if (n < We * 2) return [];
  const s = e.refKg && e.refKg > 0 ? e.refKg : n, i = (e.startPct ?? 35) / 100, a = Math.min((e.endPct ?? 20) / 100, i * 0.95), o = e.minS ?? 0.6, c = Math.max(We, s * i), d = Math.max(We * 0.5, s * a), u = [];
  let h = !1, f = 0, m = 0, p = 0;
  for (const g of t)
    !h && g.kg >= c ? (h = !0, f = g.t, m = g.kg, p = g.t) : h && (g.kg > m && (m = g.kg, p = g.t), g.kg <= d && (g.t - f >= o && u.push({ index: u.length + 1, peak: N(m), peakT: N(p), startS: N(f), endS: N(g.t), durationS: N(g.t - f) }), h = !1));
  if (h) {
    const g = t[t.length - 1].t;
    g - f >= o && u.push({ index: u.length + 1, peak: N(m), peakT: N(p), startS: N(f), endS: N(g), durationS: N(g - f) });
  }
  return u.length >= 2 ? u : [];
}
function es(t) {
  if (t.length < 6) return null;
  const e = t.slice(-Math.max(3, Math.floor(t.length / 3)));
  return N(e.reduce((n, s) => n + s.peak, 0) / e.length);
}
function N(t) {
  return Math.round(t * 100) / 100;
}
class un {
  constructor(e) {
    this.canvas = e, this.dpr = Math.max(1, window.devicePixelRatio || 1), this.opts = { windowS: 60, zone: null, ghost: null, marks: [] }, this.last = null, this.ctx = e.getContext("2d"), this.resize(), new ResizeObserver(() => this.resize()).observe(e.parentElement ?? e);
  }
  resize() {
    const e = this.canvas.parentElement ?? this.canvas, n = e.clientWidth || 320, i = getComputedStyle(e).getPropertyValue("--chart-fill").trim() === "1" ? Math.max(140, e.clientHeight - 12) : Math.max(220, Math.min(380, Math.round(n * 0.6)));
    this.canvas.width = n * this.dpr, this.canvas.height = i * this.dpr, this.canvas.style.width = `${n}px`, this.canvas.style.height = `${i}px`, this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0), this.last && this.render(...this.last);
  }
  draw(e, n, s) {
    this.last = [e, n, s], this.render(e, n, s);
  }
  render(e, n, s) {
    const { ctx: i } = this, a = this.canvas.width / this.dpr, o = this.canvas.height / this.dpr, c = 42, d = 12, u = 12, h = 24, f = a - c - d, m = o - u - h, p = getComputedStyle(document.getElementById("view-force") ?? document.documentElement), g = p.getPropertyValue("--muted").trim() || "#888", x = p.getPropertyValue("--grid").trim() || "#333", E = p.getPropertyValue("--accent").trim() || "#e8552f", C = p.getPropertyValue("--ghost").trim() || "#7a7a7a", q = p.getPropertyValue("--zone").trim() || "rgba(60,180,90,0.18)";
    i.clearRect(0, 0, a, o);
    const l = Math.max(this.opts.windowS, Math.ceil(n / 10) * 10 || 10), v = this.opts.ghost ?? [];
    let O = 10;
    for (const y of e) O = Math.max(O, y.kg);
    for (const y of v) O = Math.max(O, y.kg);
    this.opts.zone && (O = Math.max(O, this.opts.zone.hi)), O = Ht(O * 1.1);
    let D = 0;
    for (const y of e) D = Math.min(D, y.kg);
    for (const y of v) D = Math.min(D, y.kg);
    D < 0 && (D = -Ht(-D * 1.1));
    const F = O - D, b = (y) => c + y / l * f, S = (y) => u + m - (y - D) / F * m;
    if (this.opts.zone) {
      i.fillStyle = q;
      const y = S(this.opts.zone.hi), P = S(this.opts.zone.lo);
      i.fillRect(c, y, f, P - y);
    }
    i.strokeStyle = x, i.lineWidth = 1, i.fillStyle = g, i.font = "11px system-ui, sans-serif", i.textAlign = "right", i.textBaseline = "middle";
    const H = O / 5;
    for (let y = 0; y <= O + 1e-6; y += H) {
      const P = S(y);
      i.beginPath(), i.moveTo(c, P), i.lineTo(a - d, P), i.stroke(), i.fillText(y.toFixed(0), c - 6, P);
    }
    for (let y = -H; y >= D - 1e-6; y -= H) {
      const P = S(y);
      i.beginPath(), i.moveTo(c, P), i.lineTo(a - d, P), i.stroke(), i.fillText(y.toFixed(0), c - 6, P);
    }
    D < 0 && (i.save(), i.strokeStyle = g, i.lineWidth = 1.5, i.beginPath(), i.moveTo(c, S(0)), i.lineTo(a - d, S(0)), i.stroke(), i.restore()), i.textAlign = "center", i.textBaseline = "top";
    const Q = l <= 30 ? 5 : l <= 90 ? 10 : 30;
    for (let y = 0; y <= l; y += Q) {
      const P = b(y);
      i.beginPath(), i.moveTo(P, u), i.lineTo(P, u + m), i.stroke(), i.fillText(ts(y), P, u + m + 6);
    }
    if (this.opts.marks?.length) {
      i.strokeStyle = C, i.setLineDash([3, 4]);
      for (const y of this.opts.marks)
        i.beginPath(), i.moveTo(b(y), u), i.lineTo(b(y), u + m), i.stroke();
      i.setLineDash([]);
    }
    if (v.length > 1 && (i.strokeStyle = C, i.lineWidth = 1.5, i.globalAlpha = 0.55, i.beginPath(), v.forEach((y, P) => P ? i.lineTo(b(y.t), S(y.kg)) : i.moveTo(b(y.t), S(y.kg))), i.stroke(), i.globalAlpha = 1), e.length > 1) {
      i.strokeStyle = E, i.lineWidth = 2.5, i.lineJoin = "round", i.beginPath(), e.forEach((K, ie) => ie ? i.lineTo(b(K.t), S(K.kg)) : i.moveTo(b(K.t), S(K.kg))), i.stroke();
      const y = e[e.length - 1];
      i.lineTo(b(y.t), S(0)), i.lineTo(b(e[0].t), S(0)), i.closePath(), i.fillStyle = E, i.globalAlpha = 0.12, i.fill(), i.globalAlpha = 1;
      const P = this.opts.peaks ?? [];
      if (P.length) {
        const K = Math.max(...P.map((ie) => ie.kg));
        i.font = "bold 11px system-ui, sans-serif", i.textAlign = "center", i.textBaseline = "bottom";
        for (const ie of P) {
          const Ot = b(ie.t), Dt = S(ie.kg);
          i.fillStyle = ie.kg === K ? E : "#ecebe6", i.beginPath(), i.arc(Ot, Dt, 3.5, 0, Math.PI * 2), i.fill();
          const Tt = ie.kg.toFixed(0), qe = i.measureText(Tt).width + 8, At = Math.min(Math.max(Ot, c + qe / 2), c + f - qe / 2), Mt = Math.max(u + 14, Dt - 6);
          i.fillStyle = ie.kg === K ? E : "rgba(40,42,48,0.92)", i.fillRect(At - qe / 2, Mt - 14, qe, 14), i.fillStyle = "#fff", i.fillText(Tt, At, Mt - 1);
        }
        i.textAlign = "left", i.textBaseline = "alphabetic";
      }
      i.fillStyle = E, i.beginPath(), i.arc(b(y.t), S(y.kg), 4, 0, Math.PI * 2), i.fill();
    } else s > 0 && (i.fillStyle = E, i.beginPath(), i.arc(b(0), S(s), 4, 0, Math.PI * 2), i.fill());
  }
}
function Ht(t) {
  const e = [10, 20, 25, 50, 75, 100, 150, 200, 250, 300, 400, 500];
  for (const n of e) if (t <= n) return n;
  return Math.ceil(t / 100) * 100;
}
function ts(t) {
  const e = Math.floor(t / 60), n = t % 60;
  return `${e}:${n.toString().padStart(2, "0")}`;
}
function _e(t, e = {}) {
  const n = e.hold ?? 10, s = e.rest ?? 20, i = e.reps ?? 6, a = e.ramp ?? 5, o = e.total ?? 60;
  switch (t) {
    case "free":
      return { id: t, label: "Free set", describe: "Open-ended. Start, work, stop.", phases: [] };
    case "offset":
      return { id: t, label: "Offset capture", describe: `Hang from the scale and stay still. When the raw reading holds steady for ${e.steady ?? 5} s, that value is proposed as the offset (e.g. your body weight) — you confirm, nothing is logged.`, phases: [] };
    case "countdown":
      return {
        id: t,
        label: `Countdown ${o}s`,
        describe: "One continuous max effort for the whole timer — the ARX protocol.",
        phases: [{ name: "Get ready", seconds: 3, cue: "rest" }, { name: "GO — max effort", seconds: o, cue: "work" }]
      };
    case "ramp":
      return {
        id: t,
        label: `Ramp ${a}s + hold ${n}s`,
        describe: "Build to max over the ramp, then hold it. Joint-friendly way to reach peak force.",
        phases: [
          { name: "Get ready", seconds: 3, cue: "rest" },
          { name: "Build up", seconds: a, cue: "ramp" },
          { name: "HOLD", seconds: n, cue: "work" },
          { name: "Release", seconds: 3, cue: "rest" }
        ]
      };
    case "repeaters":
      return {
        id: t,
        label: `Repeaters ${i}×(${n}s on/${s}s off)`,
        describe: "Repeated holds. Per-rep peaks give the fatigue curve; long sets give critical force.",
        phases: [{ name: "Get ready", seconds: 3, cue: "rest" }, { name: "PULL", seconds: n, cue: "work" }, { name: "Rest", seconds: s, cue: "rest" }],
        repeat: i
      };
    case "maxtest":
      return {
        id: t,
        label: "Max test (3 efforts)",
        describe: "Three 5-second max efforts with 60s rest. Best one becomes your max.",
        phases: [{ name: "Get ready", seconds: 5, cue: "rest" }, { name: "MAX EFFORT", seconds: 5, cue: "work" }, { name: "Rest", seconds: 60, cue: "rest" }],
        repeat: 3
      };
    case "critical":
      return {
        id: t,
        label: "Critical force (7s/3s ×24)",
        describe: "7s on, 3s off, 24 reps. The plateau at the end is the force you can sustain.",
        phases: [{ name: "Get ready", seconds: 3, cue: "rest" }, { name: "PULL", seconds: 7, cue: "work" }, { name: "Off", seconds: 3, cue: "rest" }],
        repeat: 24
      };
    default:
      return _e("free");
  }
}
function dn(t) {
  if (!t.repeat || t.phases.length < 2) return t.phases;
  const [e, ...n] = t.phases, s = [e];
  for (let i = 0; i < t.repeat; i++)
    for (const a of n)
      i === t.repeat - 1 && a === n[n.length - 1] && a.cue === "rest" || s.push({ ...a, name: n.length > 1 && a.cue !== "rest" ? `${a.name} ${i + 1}/${t.repeat}` : a.name });
  return s;
}
class ns {
  constructor() {
    this.timeline = [], this.idx = -1, this.phaseStart = 0, this.timer = null, this.running = !1, this.onPhase = () => {
    }, this.onTick = () => {
    }, this.onDone = () => {
    };
  }
  start(e) {
    this.timeline = dn(e), this.idx = -1, this.running = !0, this.next(), this.timer = setInterval(() => this.tick(), 100);
  }
  stop() {
    this.timer && clearInterval(this.timer), this.timer = null, this.running = !1;
  }
  current() {
    return this.timeline[this.idx] ?? null;
  }
  next() {
    if (this.idx++, this.idx >= this.timeline.length) {
      this.stop(), this.onDone();
      return;
    }
    this.phaseStart = Date.now(), this.onPhase(this.timeline[this.idx], this.idx, this.timeline.length);
  }
  tick() {
    const e = this.timeline[this.idx];
    if (!e) return;
    const n = e.seconds - (Date.now() - this.phaseStart) / 1e3;
    n <= 0 ? this.next() : this.onTick(n, e);
  }
}
var Kt;
(function(t) {
  t[t.Flush = 0] = "Flush", t[t.Add = 1] = "Add";
})(Kt || (Kt = {}));
const Ue = oe("TextToSpeech", {
  web: () => Promise.resolve().then(() => Fs).then((t) => new t.TextToSpeechWeb())
}), Ve = j.isNativePlatform();
let lt = null;
function ss() {
  return lt || (lt = new (window.AudioContext || window.webkitAudioContext)()), lt;
}
function le(t = 880, e = 120, n = 0.25) {
  try {
    const s = ss(), i = s.createOscillator(), a = s.createGain();
    i.frequency.value = t, i.type = "sine", a.gain.value = n, i.connect(a), a.connect(s.destination), i.start(), a.gain.exponentialRampToValueAtTime(1e-4, s.currentTime + e / 1e3), i.stop(s.currentTime + e / 1e3);
  } catch {
  }
}
const W = {
  go: () => le(1200, 220, 0.3),
  rest: () => le(500, 220, 0.25),
  tick: () => le(900, 60, 0.15),
  done: () => {
    le(1e3, 120), setTimeout(() => le(1300, 160), 140), setTimeout(() => le(1600, 220), 320);
  },
  inZone: () => le(1e3, 50, 0.1),
  outZone: () => le(300, 120, 0.2)
};
class is {
  constructor() {
    if (this.enabled = !0, this.onSpeak = () => {
    }, this.lastSpoke = 0, this.lastText = "", this.keep = [], this.voice = null, this.busySince = 0, this.nativeBusy = !1, this.rate = 1.2, this.pitch = 1, "speechSynthesis" in window) {
      const e = () => {
        const n = speechSynthesis.getVoices();
        this.voice = n.find((s) => /^en/i.test(s.lang) && /google|english/i.test(s.name)) ?? n.find((s) => /^en/i.test(s.lang)) ?? null;
      };
      e(), speechSynthesis.addEventListener?.("voiceschanged", e);
    }
  }
  /** Warm up the engine from a user gesture so later callouts aren't blocked. */
  unlock() {
    this.reset();
  }
  /** True while the engine reports speaking; auto-resets if it's been "speaking" > 4 s (Chrome wedge). */
  speaking() {
    if (Ve) return this.nativeBusy;
    try {
      return speechSynthesis.speaking || speechSynthesis.pending ? (this.busySince || (this.busySince = Date.now()), Date.now() - this.busySince > 4e3 ? (this.reset(), !1) : !0) : (this.busySince = 0, !1);
    } catch {
      return !1;
    }
  }
  /** Hard reset of the engine. */
  reset() {
    if (Ve) {
      Ue.stop().catch(() => {
      }), this.nativeBusy = !1;
      return;
    }
    try {
      speechSynthesis.cancel(), speechSynthesis.resume();
    } catch {
    }
    this.busySince = 0, this.keep = [], this.lastText = "";
  }
  /** Human-readable availability for the Settings test button. */
  async status() {
    if (Ve)
      try {
        return `${(await Ue.getSupportedVoices()).voices.length} native voices`;
      } catch {
        return "native TTS unavailable";
      }
    if (!("speechSynthesis" in window)) return "no speech engine in this browser — open in Chrome";
    const e = speechSynthesis.getVoices().length;
    return e ? `${e} voices` : "no voices installed";
  }
  say(e, n = !1, s = !1) {
    if (!this.enabled) return;
    if (this.onSpeak(e), Ve) {
      if (this.nativeBusy && !n) return;
      this.nativeBusy = !0, (n ? Ue.stop().catch(() => {
      }) : Promise.resolve()).then(() => Ue.speak({ text: e, lang: "en-US", rate: this.rate, pitch: this.pitch, volume: 1, category: "ambient" })).catch(() => {
      }).finally(() => {
        this.nativeBusy = !1;
      });
      return;
    }
    if (!("speechSynthesis" in window)) return;
    const i = Date.now();
    if (!(!n && !s && (i - this.lastSpoke < 1800 || e === this.lastText)))
      try {
        n && speechSynthesis.cancel(), speechSynthesis.resume();
        const a = new SpeechSynthesisUtterance(e);
        a.rate = this.rate, a.pitch = this.pitch, a.lang = "en-US", this.voice && (a.voice = this.voice), this.keep.push(a), this.keep.length > 8 && this.keep.shift(), a.onend = () => {
          const o = this.keep.indexOf(a);
          o >= 0 && this.keep.splice(o, 1);
        }, speechSynthesis.speak(a), this.lastSpoke = i, this.lastText = e;
      } catch {
      }
  }
}
function as(t) {
  const e = Math.floor(t / 60), n = t % 60;
  return n === 0 && e > 0 ? e === 1 ? "1 minute" : `${e} minutes` : String(n);
}
const Wt = oe("KeepAwake", {
  web: () => Promise.resolve().then(() => Bs).then((t) => new t.KeepAwakeWeb())
}), hn = oe("Preferences", {
  web: () => Promise.resolve().then(() => js).then((t) => new t.PreferencesWeb())
}), Pe = "ufl.sets.v1", He = "ufl.max.v1", ut = "ufl.exercises.v1", fn = [
  // Isometric
  "Isometric Row",
  "Isometric Deadlift Pull",
  "Isometric Curl",
  "Isometric Chest Press (strap)",
  "Isometric Overhead Press (strap)",
  "Isometric Squat (strap)",
  // Self-resisted (isokinetic)
  "SR Row",
  "SR One-Arm Row",
  "SR Rotating Pull-up / Chin-up",
  "SR One-Arm Lat Pulldown",
  "SR Military Press",
  "SR Chest Press",
  "SR One-Arm Chest Press",
  "SR Curl / Pushdown"
];
function rs(t) {
  return /^SR\b|self.?resisted/i.test(t) ? "self-resisted" : "iso";
}
async function dt(t, e) {
  try {
    const n = j.isNativePlatform() ? (await hn.get({ key: t })).value : localStorage.getItem(t);
    return n ? JSON.parse(n) : e;
  } catch {
    return e;
  }
}
async function ae(t, e) {
  const n = JSON.stringify(e);
  j.isNativePlatform() ? await hn.set({ key: t, value: n }) : localStorage.setItem(t, n);
}
const I = {
  async sets() {
    return dt(Pe, []);
  },
  async saveSet(t) {
    const e = await this.sets();
    e.push(t), await ae(Pe, e.slice(-500));
  },
  async updateSet(t) {
    const e = await this.sets(), n = e.findIndex((s) => s.id === t.id);
    n >= 0 ? e[n] = t : e.push(t), await ae(Pe, e);
  },
  async deleteSet(t) {
    const e = await this.sets();
    await ae(Pe, e.filter((n) => n.id !== t));
  },
  async maxes() {
    return dt(He, {});
  },
  async setMax(t, e) {
    const n = await this.maxes();
    n[t] = { kg: e, at: Date.now() }, await ae(He, n);
  },
  async deleteMax(t) {
    const e = await this.maxes();
    delete e[t], await ae(He, e);
  },
  async exercises() {
    return dt(ut, fn);
  },
  /** Rename an exercise in every stored set and max (and the local list). */
  async renameExercise(t, e) {
    const n = await this.sets();
    for (const o of n) o.exercise === t && (o.exercise = e);
    await ae(Pe, n);
    const s = await this.maxes(), i = {};
    for (const [o, c] of Object.entries(s)) {
      const [d, ...u] = o.split("|"), h = [d === t ? e : d, ...u].join("|");
      (!i[h] || i[h].kg < c.kg) && (i[h] = c);
    }
    await ae(He, i);
    const a = await this.exercises();
    if (a.includes(t)) {
      const o = a.map((c) => c === t ? e : c);
      await ae(ut, [...new Set(o)]);
    }
  },
  async saveExercises(t) {
    await ae(ut, t);
  }
};
function os(t) {
  t.CapacitorUtils.Synapse = new Proxy(
    {},
    {
      get(e, n) {
        return new Proxy({}, {
          get(s, i) {
            return (a, o, c) => {
              const d = t.Capacitor.Plugins[n];
              if (d === void 0) {
                c(new Error(`Capacitor plugin ${n} not found`));
                return;
              }
              if (typeof d[i] != "function") {
                c(new Error(`Method ${i} not found in Capacitor plugin ${n}`));
                return;
              }
              (async () => {
                try {
                  const u = await d[i](a);
                  o(u);
                } catch (u) {
                  c(u);
                }
              })();
            };
          }
        });
      }
    }
  );
}
function cs(t) {
  t.CapacitorUtils.Synapse = new Proxy(
    {},
    {
      get(e, n) {
        return t.cordova.plugins[n];
      }
    }
  );
}
function ls(t = !1) {
  typeof window > "u" || (window.CapacitorUtils = window.CapacitorUtils || {}, window.Capacitor !== void 0 && !t ? os(window) : window.cordova !== void 0 && cs(window));
}
var yt;
(function(t) {
  t.Documents = "DOCUMENTS", t.Data = "DATA", t.Library = "LIBRARY", t.Cache = "CACHE", t.External = "EXTERNAL", t.ExternalStorage = "EXTERNAL_STORAGE", t.ExternalCache = "EXTERNAL_CACHE", t.LibraryNoCloud = "LIBRARY_NO_CLOUD", t.Temporary = "TEMPORARY";
})(yt || (yt = {}));
var Je;
(function(t) {
  t.UTF8 = "utf8", t.ASCII = "ascii", t.UTF16 = "utf16";
})(Je || (Je = {}));
const us = oe("Filesystem", {
  web: () => Promise.resolve().then(() => Vs).then((t) => new t.FilesystemWeb())
});
ls();
const ds = oe("Share", {
  web: () => Promise.resolve().then(() => Ks).then((t) => new t.ShareWeb())
});
function hs(t) {
  const e = ["id", "date_performed", "recorded_at", "exercise", "side", "contraction", "handle", "links", "external_kg", "offset_kg", "lowest_kg", "mode", "duration_s", "peak_kg", "avg_kg", "output_kgs", "inroad_pct", "reps", "auto_reps", "rep_peaks"], n = t.map((s) => [
    s.id,
    Fe(me(s)),
    new Date(s.startedAt).toISOString(),
    ht(s.exercise),
    s.side,
    s.contraction ?? "complete",
    ht(s.handle ?? ""),
    s.links ?? 0,
    s.extKg ?? 0,
    s.offsetKg ?? 0,
    s.low ?? 0,
    s.mode,
    s.durationS.toFixed(1),
    s.peak,
    s.avg,
    s.output,
    s.inroad,
    Ee(s),
    s.reps?.length ?? 0,
    ht((s.reps ?? []).map((i) => i.peak).join(" "))
  ].join(","));
  return [e.join(","), ...n].join(`
`);
}
function fs(t) {
  return ["t_s,kg", ...t.samples.map((e) => `${e.t.toFixed(2)},${e.kg.toFixed(2)}`)].join(`
`);
}
function ht(t) {
  return `"${t.replace(/"/g, '""')}"`;
}
async function wt(t, e, n) {
  if (j.isNativePlatform()) {
    const o = await us.writeFile({ path: t, data: e, directory: yt.Cache, encoding: Je.UTF8 });
    await ds.share({ title: t, files: [o.uri] });
    return;
  }
  const s = new Blob([e], { type: n }), i = URL.createObjectURL(s), a = document.createElement("a");
  a.href = i, a.download = t, document.body.appendChild(a), a.click(), setTimeout(() => {
    URL.revokeObjectURL(i), a.remove();
  }, 500);
}
function Fe(t) {
  const e = new Date(t);
  return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
}
class ps {
  constructor(e) {
    this.video = e, this.stream = null, this.facing = "user";
  }
  get active() {
    return !!this.stream;
  }
  async start(e = this.facing) {
    this.stop(), this.facing = e, this.stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: e, width: { ideal: 720 }, height: { ideal: 1280 }, frameRate: { ideal: 30 } },
      audio: !1
    }), this.video.srcObject = this.stream, this.video.muted = !0, this.video.classList.toggle("mirror", e === "user"), await this.video.play().catch(() => {
    });
  }
  async flip() {
    await this.start(this.facing === "user" ? "environment" : "user");
  }
  stop() {
    this.stream?.getTracks().forEach((e) => e.stop()), this.stream = null, this.video.srcObject = null;
  }
}
function Z() {
  return window.GymLog ?? null;
}
function pn(t) {
  return {
    id: `fl-${t.id}`,
    date: Fe(me(t)),
    exercise: $e(t.exercise, t.side, t.contraction, t.handle, t.links, t.extKg),
    kg: t.peak,
    reps: Ee(t),
    variation: rs(t.exercise),
    at: t.startedAt,
    dur: t.durationS,
    note: [t.extKg ? `external load ${t.extKg} kg` : "", t.offsetKg ? `offset ${t.offsetKg} kg` : "", t.mode, t.note].filter(Boolean).join(" · ")
  };
}
function gs() {
  const t = Z();
  if (t)
    for (const e of fn) t.addExercise(e);
}
let Y = null;
const gn = /* @__PURE__ */ new Map();
function ms(t) {
  gn.get(t)?.();
}
function fe(t) {
  return t.replace(/[&<>"']/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[e]);
}
function ft(t, e) {
  t.classList.add("picker-hidden");
  const n = document.createElement("button");
  n.type = "button", n.className = "picker-btn", t.insertAdjacentElement("afterend", n);
  const s = () => {
    const i = t.value;
    n.textContent = i || (e.allOption?.label ?? "Choose…"), n.disabled = t.disabled;
  };
  return s(), new MutationObserver(s).observe(t, { attributes: !0, childList: !0 }), t.addEventListener("change", s), n.onclick = () => zt(t, e, s), gn.set(t, () => zt(t, e, s)), s;
}
function zt(t, e, n) {
  Oe();
  const s = document.getElementById("view-force") ?? document.body;
  Y = document.createElement("div"), Y.className = "picker-overlay", Y.innerHTML = `<div class="picker-panel">
    <div class="picker-head"><input type="text" class="picker-search" placeholder="Search exercises…" autocomplete="off" /><button type="button" class="sm ghost picker-close">✕</button></div>
    <div class="picker-list"></div>
  </div>`, s.appendChild(Y);
  const i = Y.querySelector(".picker-search"), a = Y.querySelector(".picker-list"), o = (d) => {
    t.value = d, t.dispatchEvent(new Event("change", { bubbles: !0 })), n(), Oe();
  }, c = () => {
    const d = i.value.trim().toLowerCase(), u = e.recent().filter((p) => !d || p.toLowerCase().includes(d)), h = e.all().filter((p) => !u.includes(p) && (!d || p.toLowerCase().includes(d))).sort((p, g) => p.localeCompare(g));
    let f = "";
    e.allOption && (!d || e.allOption.label.toLowerCase().includes(d)) && (f += `<button type="button" class="picker-item" data-v="${fe(e.allOption.value)}">${fe(e.allOption.label)}</button>`), u.length && (f += '<div class="picker-group">Recent in Force Lab</div>' + u.map((p) => `<button type="button" class="picker-item" data-v="${fe(p)}">${fe(p)}</button>`).join("")), h.length && (f += `<div class="picker-group">${u.length ? "All exercises" : "Exercises"}</div>` + h.map((p) => `<button type="button" class="picker-item" data-v="${fe(p)}">${fe(p)}</button>`).join(""));
    const m = i.value.trim();
    m && e.onCreate && !e.all().some((p) => p.toLowerCase() === m.toLowerCase()) && (f += `<button type="button" class="picker-item picker-create" data-create="1">+ Create "${fe(m)}"</button>`), f || (f = '<div class="picker-group">No match</div>'), a.innerHTML = f, a.querySelectorAll(".picker-item").forEach((p) => {
      p.onclick = async () => {
        if (p.dataset.create) {
          const g = i.value.trim();
          await e.onCreate(g) && o(g);
          return;
        }
        o(p.dataset.v);
      };
    });
  };
  i.oninput = c, i.onkeydown = (d) => {
    d.key === "Escape" && Oe(), d.key === "Enter" && a.querySelector(".picker-item")?.click();
  }, Y.querySelector(".picker-close").onclick = Oe, Y.onclick = (d) => {
    d.target === Y && Oe();
  }, c(), setTimeout(() => i.focus(), 50);
}
function Oe() {
  Y?.remove(), Y = null;
}
const r = (t) => document.getElementById(t);
let _ = null, ee = null, Xe = 0, L = [], U = [], ue = null, de = 0, te = 0, ye = null, V = !0, Re = localStorage.getItem("ufl.ghostOn") !== "0", Ke = null;
const Le = (t, e) => localStorage.getItem(t) ?? e;
let ze = Math.max(1, Number(Le("ufl.calloutEvery", "5"))), bt = Le("ufl.calloutOn", "1") === "1", xt = Le("ufl.secBeep", "0") === "1", St = Le("ufl.secCount", "0") === "1", Ge = null, pt = -1;
const k = new is(), B = new Zn(), re = new ns(), z = new un(r("chart")), De = r("progressChart"), vs = {
  countdown: [{ key: "total", label: "seconds", def: 60 }],
  ramp: [{ key: "ramp", label: "ramp s", def: 5 }, { key: "hold", label: "hold s", def: 10 }],
  repeaters: [{ key: "reps", label: "reps", def: 6 }, { key: "hold", label: "on s", def: 10 }, { key: "rest", label: "off s", def: 20 }],
  offset: [{ key: "steady", label: "steady for s", def: 5 }, { key: "tol", label: "± kg", def: 0.5 }]
};
let Be = null;
function ys(t, e) {
  Be = { active: !0, t0: 0, lo: 0, hi: 0, sum: 0, n: 0, steady: t, tol: e, spoken: -1 }, X("rest", "Hang still…", ""), k.say("Hang from the scale and stay still", !0);
}
function ws(t) {
  const e = Be;
  if (!e || !e.active) return;
  const n = Date.now();
  if (e.n === 0 || t < e.lo - e.tol || t > e.hi + e.tol || t < 1) {
    const o = e.n > 0 && (n - e.t0) / 1e3 >= 1;
    e.t0 = n, e.lo = t, e.hi = t, e.sum = t, e.n = t >= 1 ? 1 : 0, e.spoken = -1, X("rest", t < 1 ? "Hang from the scale…" : "Moved — hold still", ""), o && k.say("Moved. Hold still", !0);
    return;
  }
  e.lo = Math.min(e.lo, t), e.hi = Math.max(e.hi, t), e.sum += t, e.n++;
  const s = (n - e.t0) / 1e3, i = Math.max(0, e.steady - s);
  X("rest", `Steady ${t.toFixed(1)} kg`, `${i.toFixed(1)}`);
  const a = Math.ceil(i);
  if (a !== e.spoken && a > 0 && (e.spoken = a, k.say(String(a), !0), V && W.tick()), s >= e.steady) {
    e.active = !1;
    const o = Math.round(e.sum / e.n * 10) / 10;
    V && W.go(), k.say(`Offset ${o.toFixed(1)} kilograms?`, !0), confirm(`Steady for ${e.steady}s at ${o.toFixed(1)} kg.
Use ${o.toFixed(1)} kg as the offset for ${r("exercise").value}?`) ? (r("offsetKg").value = o.toFixed(1), localStorage.setItem(`ufl.offset.${r("exercise").value}`, String(o)), X("rest", `Offset set: ${o.toFixed(1)} kg`, "")) : X("rest", "Offset not changed", ""), mn();
  }
}
function mn() {
  Be = null, r("btnStop").classList.add("hidden"), r("btnStart").classList.remove("hidden"), Ce(!1);
}
function Gt() {
  const t = r("repStart").value || "35", e = r("repEnd").value || "20", n = r("repMinS").value || "0.6", s = r("repRef").value, i = r("repStart").value || r("repEnd").value || r("repMinS").value || s !== "set";
  r("repDetSummary").textContent = `${t} % / ${e} % / ${n} s · of ${s === "best" ? "best" : s === "last" ? "last set" : "set peak"}${i ? "" : " (default)"}`;
}
function bs(t) {
  const e = (o) => {
    const c = Number(r(o).value);
    return c > 0 ? c : void 0;
  }, n = r("repRef").value, s = t.reduce((o, c) => Math.max(o, c.peak), 0), i = t.length ? t[t.length - 1] : null, a = n === "best" ? s : n === "last" ? i?.peak ?? 0 : 0;
  Qn({ startPct: e("repStart"), endPct: e("repEnd"), minS: e("repMinS"), refKg: a > 0 ? a : void 0 });
}
function Ze() {
  const t = r("handle").value;
  return t === "__custom" ? "" : t;
}
function Ne() {
  return Math.max(1, Math.floor(Number(r("links").value) || 1));
}
let vn = 0;
function Qe() {
  return Math.max(0, Math.round((Number(r("offsetKg").value) || 0) * 10) / 10);
}
function et() {
  return Math.max(0, Math.round((Number(r("extKg").value) || 0) * 2) / 2);
}
function pe() {
  const t = r("exercise").value || "Choose exercise", e = r("side").value, n = r("protocol").value, s = r("contraction").value;
  r("hdrExName").textContent = r("exercise").value ? $e(t, e, s, Ze(), Ne(), et()) : t, r("hdrExMeta").textContent = n;
}
async function xs(t, e) {
  const n = Z();
  if (n) {
    if (!n.renameExercise(t, e)) return;
    L = n.exerciseNames();
  } else
    await yn(t, e), L = await I.exercises();
  he(), ne(), se(), await T();
}
async function yn(t, e) {
  await I.renameExercise(t, e), U = await I.sets(), r("exercise").value === t && (he(), r("exercise").value = e);
}
async function Ss() {
  gs(), L = Z()?.exerciseNames() ?? await I.exercises(), U = await I.sets(), he(), bn(), await T(), se(), ne(), As(), Pn(), k.enabled = r("voiceOn").checked;
}
function gt() {
  const t = /* @__PURE__ */ new Map();
  for (const e of U) t.set(e.exercise, Math.max(t.get(e.exercise) ?? 0, e.startedAt));
  for (const e of Object.keys(wn)) {
    const n = e.split("|")[0];
    t.has(n) || t.set(n, 0);
  }
  return [...t.entries()].filter(([e]) => L.includes(e)).sort((e, n) => n[1] - e[1]).map(([e]) => e);
}
let wn = {};
async function Yt(t) {
  if (t = t.trim(), !t) return !1;
  if (!L.includes(t)) {
    const e = Z();
    e ? (e.addExercise(t), L = e.exerciseNames()) : (L.push(t), await I.saveExercises(L));
  }
  return he(), ne(), !0;
}
function he() {
  setTimeout(pe, 0);
  for (const n of ["exercise", "maxExercise"]) {
    const s = r(n), i = s.value;
    s.innerHTML = L.map((a) => `<option>${$(a)}</option>`).join(""), i && L.includes(i) && (s.value = i);
  }
  const t = r("histExercise"), e = t.value;
  t.innerHTML = '<option value="">All</option>' + L.map((n) => `<option>${$(n)}</option>`).join(""), t.value = e;
}
function bn() {
  const t = r("protocol").value, e = r("params"), n = JSON.parse(localStorage.getItem(`ufl.params.${t}`) ?? "{}");
  e.innerHTML = (vs[t] ?? []).map((s) => `<label>${s.label}<input type="number" data-k="${s.key}" value="${n[s.key] ?? s.def}" min="${s.key === "tol" ? 0.1 : 1}" step="${s.key === "tol" ? 0.1 : 1}" /></label>`).join(""), e.querySelectorAll("input").forEach((s) => s.oninput = () => {
    localStorage.setItem(`ufl.params.${t}`, JSON.stringify(we())), r("protocolHelp").textContent = _e(t, we()).describe;
  }), r("protocolHelp").textContent = _e(t, we()).describe;
}
function we() {
  const t = {};
  return r("params").querySelectorAll("input").forEach((e) => t[e.dataset.k] = Number(e.value) || (e.dataset.k === "tol" ? 0.5 : 1)), t;
}
async function T() {
  const t = r("exercise").value, e = r("side").value, n = r("contraction").value, s = Ze(), i = Ne(), a = et(), o = U.filter((h) => on(h, t, e, n, s, i, a));
  ue = o.length ? o[o.length - 1] : null, de = o.reduce((h, f) => Math.max(h, f.output), 0);
  const c = await I.maxes();
  wn = c;
  const d = o.reduce((h, f) => Math.max(h, f.peak), 0), u = r("zoneRef").value;
  if (te = u === "last" ? ue?.peak ?? 0 : u === "maxtest" ? c[ke(t, e, n, s, i, a)]?.kg ?? 0 : Math.max(c[ke(t, e, n, s, i, a)]?.kg ?? 0, d), bs(o), !B.recording) {
    const h = o.reduce((f, m) => Math.max(f, m.peak), 0);
    r("sPeak").textContent = ue ? A(ue.peak) : "–", r("dPeak").innerHTML = ue ? `<span class="muted">last · best ${A(h)} kg</span>` : '<span class="muted">no previous set</span>';
  }
  r("zoneMax").textContent = te ? `(${u === "last" ? "last" : u === "maxtest" ? "max test" : "best"} ${te.toFixed(1)} kg → ${Ye().lo.toFixed(1)}–${Ye().hi.toFixed(1)} kg)` : u === "maxtest" ? "(no Max test for this exercise yet)" : "(no previous set for this exercise yet)", r("sGoal").textContent = de ? A(de) : "–", z.opts.ghost = Re ? ue?.samples ?? null : null, z.opts.zone = $t() ? Ye() : null, B.recording || (z.opts.marks = []);
}
function $t() {
  return r("zoneOn").checked && te > 0;
}
function Ye() {
  const t = Number(r("zoneLo").value) / 100 * te, e = Number(r("zoneHi").value) / 100 * te;
  return { lo: Math.min(t, e), hi: Math.max(t, e) };
}
async function kt(t) {
  _ && await _.stop(), _ = t, t.onStatus(Ie), t.onSample((e) => {
    if (vn = e.kg, Be?.active) {
      ws(e.kg);
      return;
    }
    const n = Qe(), s = e.kg - n, i = n ? { ...e, kg: s } : e;
    Xe = i.kg, J === "live" && (r("statusKg").textContent = n ? `${s.toFixed(1)} kg (raw ${e.kg.toFixed(1)})` : `${i.kg.toFixed(1)} kg`), B.push(i), ks(Math.max(0, i.kg));
  });
  try {
    await t.start(), r("btnTare").disabled = !1, r("btnStart").disabled = !1;
  } catch (e) {
    Ie("error"), r("statusText").textContent = e.message, alert("Connect failed: " + e.message);
  }
}
let J = "idle";
function xn() {
  return localStorage.getItem("ufl.keepAwake") !== "0";
}
function Sn() {
  if (!j.isNativePlatform()) return;
  (xn() && (J === "live" || J === "scanning" || J === "lost") ? Wt.keepAwake() : Wt.allowSleep()).catch(() => {
  });
}
function Ie(t) {
  J = t, Sn(), r("statusDot").className = `dot ${t}`, r("statusPill").className = `pill ${t}`;
  const e = {
    idle: "Not connected",
    scanning: "Listening…",
    live: _ instanceof ge && _.activeName ? nt(_.activeName) : "",
    lost: "Lost — retrying…",
    error: "Error"
  };
  r("statusText").textContent = e[t], t !== "live" && (r("statusKg").textContent = "");
  const n = r("btnConnect");
  n.textContent = t === "live" || t === "scanning" ? "Disconnect" : "Connect scale";
}
function kn() {
  return localStorage.getItem("ufl.autoConnect") !== "0";
}
let tt = !1, Et = !1, mt = !1;
function Lt() {
  if (!kn() || !j.isNativePlatform() || _ instanceof ge || ee || Et || tt && J === "error") return;
  tt = !0;
  const t = new ge();
  t.onSeen = () => Dn(t), r("simPanel").classList.add("hidden"), kt(t);
}
let Jt = 0;
function ks(t) {
  if (!B.recording || !$t()) {
    ye = null;
    return;
  }
  const e = re.running ? re.current() : null;
  if (e && e.cue === "rest") {
    ye = null;
    return;
  }
  const n = Ye(), s = t >= n.lo && t <= n.hi, i = r("phaseBanner");
  s && ye !== "in" && (ye = "in", i.classList.add("inzone"), i.classList.remove("outzone"), k.say("in zone")), !s && ye !== "out" && (ye = "out", i.classList.add("outzone"), i.classList.remove("inzone"), t > 2 && k.say(t < n.lo ? "more" : "ease off"), V && t > 2 && Date.now() - Jt > 1500 && (W.outZone(), Jt = Date.now()));
}
let Pt = null, be = null;
function Es() {
  const t = Math.max(0, Math.floor(Number(r("preCount").value) || 0));
  if (!t || r("protocol").value === "offset") {
    Xt();
    return;
  }
  k.unlock(), r("btnStart").classList.add("hidden"), r("btnStop").classList.remove("hidden"), r("btnStop").textContent = "Cancel", Ce(!0);
  let e = t;
  const n = () => {
    X("rest", "Get ready", String(e)), e > 0 && (k.say(String(e), !0), V && W.tick());
  };
  n(), be = setInterval(() => {
    if (e--, e <= 0) {
      clearInterval(be), be = null, r("btnStop").textContent = "Stop", Xt();
      return;
    }
    n();
  }, 1e3);
}
function Ls() {
  return be ? (clearInterval(be), be = null, r("btnStop").textContent = "Stop", r("btnStop").classList.add("hidden"), r("btnStart").classList.remove("hidden"), Ce(!1), X("rest", "Ready", ""), !0) : !1;
}
function Xt() {
  Pt = null;
  const t = r("protocol").value;
  if (t === "offset") {
    if (!_) {
      alert("Connect the scale (or the simulator) first.");
      return;
    }
    const s = we();
    r("summary").classList.add("hidden"), r("btnStart").classList.add("hidden"), r("btnStop").classList.remove("hidden"), Ce(!0), ys(Math.max(1, s.steady || 5), Math.max(0.1, s.tol || 1));
    return;
  }
  const e = _e(t, we());
  r("summary").classList.add("hidden"), B.start(), k.unlock(), Ps(), z.opts.marks = [], z.opts.peaks = [];
  const n = e.phases.length ? dn(e).reduce((s, i) => s + i.seconds, 0) : 60;
  z.opts.windowS = Math.max(10, Math.ceil(n / 10) * 10), r("btnStart").classList.add("hidden"), r("btnStop").classList.remove("hidden"), Ce(!0), e.phases.length ? (re.onPhase = Cs, re.onTick = $s, re.onDone = () => En(), re.start(e)) : (X("work", "Free set — go", ""), k.say("Go", !0), V && W.go());
}
function Cs(t, e, n) {
  X(t.cue, t.name, t.seconds.toFixed(0)), t.cue === "work" ? (V && W.go(), k.say(t.name.replace(/\d+\/\d+/, ""), !0), z.opts.marks.push(B.elapsed())) : t.cue === "ramp" ? (V && W.go(), k.say("Build up", !0)) : (e > 0 && V && W.rest(), e > 0 && k.say(e === n - 1 ? "Done" : "Rest", !0));
}
let Zt = -1;
function $s(t, e) {
  r("phaseTime").textContent = t.toFixed(t < 10 ? 1 : 0);
  const n = Math.ceil(t);
  n !== Zt && (Zt = n, n <= 3 && n > 0 && V && W.tick());
}
async function En() {
  if (Ls()) return;
  if (Be) {
    mn(), X("rest", "Offset capture cancelled", "");
    return;
  }
  re.stop(), Ln();
  const t = r("exercise").value, e = r("side").value, n = r("protocol").value, s = r("contraction").value, i = B.finish({ exercise: t, side: e, mode: n, contraction: s, handle: Ze(), links: Ne(), extKg: et(), offsetKg: Qe() });
  i && i.manualReps === void 0 && (i.reps?.length ?? 0) >= 2 && (i.manualReps = i.reps.length), Pt = i, r("btnStop").classList.add("hidden"), r("btnStart").classList.remove("hidden"), Ce(!1), X("idle", "Done", "—"), V && W.done(), i && (n === "maxtest" && i.peak > 0 && (await I.setMax(ke(t, e, s, Ze(), Ne(), et()), i.peak), k.say(`New max ${i.peak.toFixed(0)} kilos`, !0)), await I.saveSet(i), U.push(i), Z()?.upsertForceSet(pn(i)), await Os(i), await T(), se(), ne());
}
function Ps() {
  Ln(), pt = -1, Ge = setInterval(() => {
    if (!B.recording) return;
    const t = Math.floor(B.elapsed());
    if (t === pt || t === 0) return;
    pt = t;
    const e = re.running ? re.current() : null;
    if (e && e.cue !== "work") return;
    const n = bt && !$t() && t % ze === 0;
    (xt && V || n && V) && W.tick();
    const s = [];
    St && s.push(as(t)), n && s.push(Xe.toFixed(0)), s.length && (!n && k.speaking() || k.say(s.join(", "), n, !0));
  }, 100);
}
function Ln() {
  Ge && clearInterval(Ge), Ge = null;
}
function Ce(t) {
  for (const e of ["exercise", "side", "protocol", "contraction", "handle", "links", "extKg", "offsetKg", "preCount"]) r(e).disabled = t;
}
function X(t, e, n) {
  const s = r("phaseBanner");
  s.className = `banner ${t}`, r("phaseName").textContent = e, r("phaseTime").textContent = n;
}
async function Os(t) {
  const e = ue, n = await I.maxes(), s = t.side === "left" ? "right" : t.side === "right" ? "left" : null, i = [];
  t.extKg && i.push(R("External load", `+${t.extKg} kg (not measured by the scale)`)), t.offsetKg && i.push(R("Offset", `−${t.offsetKg} kg subtracted from every reading`)), t.low !== void 0 && t.low < 0 && i.push(R("Lowest reading", `${t.low.toFixed(1)} kg — the other arm carried ${(-t.low).toFixed(1)} kg more than the offset`)), i.push(R("Duration", `${t.durationS.toFixed(1)} s`)), i.push(R("Peak force", `${A(t.peak)} kg`, xe(t.peak, e?.peak))), i.push(R("Intensity (avg)", `${A(t.avg)} kg`, xe(t.avg, e?.avg))), i.push(R("Output (kg·s)", A(t.output), xe(t.output, e?.output))), i.push(R("Inroad", `${t.inroad.toFixed(0)}%`, t.inroad >= 30 ? '<span class="badge good">deep fatigue</span>' : t.inroad >= 15 ? '<span class="badge">moderate</span>' : '<span class="badge warn">shallow — stopped early?</span>')), de && i.push(R("vs. best output", `${(t.output / de * 100).toFixed(0)}%`, t.output > de ? '<span class="badge good">new best</span>' : "")), te && i.push(R("Peak as % of max", `${(t.peak / te * 100).toFixed(0)}%`));
  let a = "";
  if (t.reps && t.reps.length) {
    const d = Math.max(...t.reps.map((h) => h.peak));
    a = `<div class="muted" style="margin-top:8px">Reps: ${t.reps.length} · first ${A(t.reps[0].peak)} → last ${A(t.reps[t.reps.length - 1].peak)} kg · avg rep ${(t.reps.reduce((h, f) => h + f.durationS, 0) / t.reps.length).toFixed(1)} s</div>
      <div class="repbars">${t.reps.map((h) => `<div style="height:${Math.max(4, h.peak / d * 100)}%"><span>${h.peak.toFixed(0)}</span></div>`).join("")}</div>`;
    const u = t.mode === "critical" ? es(t.reps) : null;
    u && (a += R("Critical force", `${A(u)} kg${te ? ` (${(u / te * 100).toFixed(0)}% of max)` : ""}`));
  }
  let o = "";
  if (s) {
    const d = (f) => U.filter((m) => on(m, t.exercise, f, t.contraction, t.handle, t.links, t.extKg)).reduce((m, p) => Math.max(m, p.peak), 0), u = Math.max(n[ke(t.exercise, t.side, t.contraction, t.handle, t.links, t.extKg)]?.kg ?? 0, d(t.side)) || void 0, h = Math.max(n[ke(t.exercise, s, t.contraction, t.handle, t.links, t.extKg)]?.kg ?? 0, d(s)) || void 0;
    if (u && h) {
      const f = (Math.abs(u - h) / Math.max(u, h) * 100).toFixed(0);
      o = R("Left/right gap", `${f}% (L ${A(t.side === "left" ? u : h)} / R ${A(t.side === "left" ? h : u)})`, Number(f) > 10 ? '<span class="badge warn">asymmetry</span>' : '<span class="badge good">balanced</span>');
    }
  }
  const c = r("summary");
  c.innerHTML = `<h4>${$($e(t.exercise, t.side, t.contraction, t.handle, t.links, t.extKg))} · ${t.mode}</h4>${i.join("")}${o}${a}
    ${Cn(t, "sum")}`, c.classList.remove("hidden"), $n(t, "sum", async () => {
    await T(), se();
  });
}
function Cn(t, e) {
  const n = Fe(me(t));
  return `<div class="editor">
      <label>Reps <input type="number" id="${e}Reps" min="1" step="1" inputmode="numeric" placeholder="1" value="${t.manualReps ?? ""}" /></label>
      <label>Date performed <input type="date" id="${e}Date" value="${n}" max="${Fe(Date.now())}" /></label>
      <label class="grow">Note <input type="text" id="${e}Note" placeholder="optional" value="${$(t.note ?? "")}" /></label>
      <button class="sm primary" id="${e}Save" type="button">Save</button>
      <span class="muted" id="${e}Msg">${t.reps?.length ? `auto-detected ${t.reps.length} — change it if that's wrong` : "blank reps = 1"}</span>
    </div>`;
}
function $n(t, e, n) {
  const s = async () => {
    const i = Number(r(`${e}Reps`).value);
    t.manualReps = i > 0 ? Math.round(i) : void 0;
    const a = r(`${e}Date`).value;
    if (a) {
      const [c, d, u] = a.split("-").map(Number), h = new Date(t.startedAt);
      t.performedAt = new Date(c, d - 1, u, h.getHours(), h.getMinutes(), h.getSeconds()).getTime();
    }
    t.note = r(`${e}Note`).value.trim() || void 0, await I.updateSet(t), Z()?.upsertForceSet(pn(t));
    const o = U.findIndex((c) => c.id === t.id);
    o >= 0 && (U[o] = t), r(`${e}Msg`).textContent = `saved · ${Ee(t)} rep${Ee(t) === 1 ? "" : "s"} · ${Fe(me(t))}`, await n();
  };
  r(`${e}Save`).onclick = s;
  for (const i of [`${e}Reps`, `${e}Date`, `${e}Note`]) r(i).onkeydown = (a) => {
    a.key === "Enter" && s();
  };
}
function R(t, e, n = "") {
  return `<div class="fl-line"><span>${t}</span><span>${e} ${n}</span></div>`;
}
function xe(t, e) {
  if (!e) return "";
  const n = (t - e) / e * 100;
  return `<span class="${n >= 0 ? "fl-d up" : "fl-d down"}">${n >= 0 ? "+" : ""}${n.toFixed(1)}%</span>`;
}
function Pn() {
  const t = B.current(), e = B.recording ? B.elapsed() : Pt?.durationS ?? B.elapsed();
  if (r("liveKg").textContent = Xe.toFixed(1), r("elapsed").textContent = Tn(e), z.draw(t, e, Xe), B.recording && t.length > 2) {
    const n = cn(t);
    r("sPeak").textContent = A(n.peak), r("sAvg").textContent = A(n.avg), r("sOut").textContent = A(n.output), r("sInroad").textContent = `${n.inroad.toFixed(0)}%`;
    const s = ue;
    r("dPeak").innerHTML = n.low < 0 ? `<span class="muted">low ${n.low.toFixed(1)} kg</span> ${xe(n.peak, s?.peak)}` : xe(n.peak, s?.peak), r("dAvg").innerHTML = xe(n.avg, s?.avg), r("dOut").innerHTML = de ? `<span class="muted">${(n.output / de * 100).toFixed(0)}% of goal</span>` : "";
    const i = Ct(t);
    z.opts.peaks = i.map((a) => ({ t: a.peakT ?? a.startS, kg: a.peak })), r("sReps").textContent = i.length ? String(i.length) : "–", r("dReps").textContent = i.length ? `last ${i[i.length - 1].peak.toFixed(0)} kg` : "";
  }
  requestAnimationFrame(Pn);
}
let Te = null;
function se() {
  const t = r("histExercise").value, e = U.filter((n) => !t || n.exercise === t).slice().sort((n, s) => me(s) - me(n) || s.startedAt - n.startedAt);
  r("histBody").innerHTML = e.map((n) => `<tr data-id="${n.id}" class="${Te?.id === n.id ? "sel" : ""}">
      <td>${new Date(me(n)).toLocaleDateString(void 0, { month: "short", day: "numeric" })}</td>
      <td>${$($e(n.exercise, n.side, n.contraction, n.handle, n.links, n.extKg))}</td>
      <td>${n.mode}</td><td>${Ee(n)}</td><td>${Tn(n.durationS)}</td><td>${A(n.peak)}</td><td>${A(n.avg)}</td><td>${A(n.output)}</td><td>${n.inroad.toFixed(0)}%</td>
      <td><button data-del="${n.id}">✕</button></td></tr>`).join("") || '<tr><td colspan="10" class="muted">No sets yet.</td></tr>', r("histBody").querySelectorAll("tr[data-id]").forEach((n) => {
    n.onclick = (s) => {
      s.target.dataset.del || (Te = U.find((i) => i.id === n.dataset.id) ?? null, se(), Ds());
    };
  }), r("histBody").querySelectorAll("button[data-del]").forEach((n) => {
    n.onclick = async () => {
      confirm("Delete this set?") && (await I.deleteSet(n.dataset.del), Z()?.removeForceSet(`fl-${n.dataset.del}`), U = U.filter((s) => s.id !== n.dataset.del), Te?.id === n.dataset.del && (Te = null), se(), await T());
    };
  }), Ts(t ? e.slice().reverse() : []);
}
function Ds() {
  const t = Te, e = r("histDetail");
  if (!t) {
    e.classList.add("hidden");
    return;
  }
  e.classList.remove("hidden"), e.innerHTML = `<h4>${$($e(t.exercise, t.side, t.contraction, t.handle, t.links, t.extKg))} · ${new Date(t.startedAt).toLocaleString()}</h4>
    <div class="chartwrap small"><canvas id="histCanvas"></canvas></div>
    ${R("Peak", `${A(t.peak)} kg`)}${R("Intensity", `${A(t.avg)} kg`)}${R("Output", A(t.output))}${R("Inroad", `${t.inroad.toFixed(0)}%`)}
    ${R("Reps (logged)", String(Ee(t)))}
    ${t.reps?.length ? R("Auto-detected", `${t.reps.length} (${t.reps.map((s) => s.peak.toFixed(0)).join(", ")} kg)`) : ""}
    ${Cn(t, "hist")}
    <div class="actions-inline" style="margin-top:8px"><button class="sm" id="btnUseGhost">Use as ghost trace</button><button class="sm ghost" id="btnSetCsv">Export samples CSV</button></div>`, $n(t, "hist", async () => {
    se(), await T();
  });
  const n = new un(r("histCanvas"));
  n.opts.windowS = Math.max(10, Math.ceil(t.durationS / 10) * 10), n.opts.peaks = Ct(t.samples).map((s) => ({ t: s.peakT ?? s.startS, kg: s.peak })), n.draw(t.samples, t.durationS, 0), r("btnUseGhost").onclick = () => {
    Re = !0, localStorage.setItem("ufl.ghostOn", "1"), r("ghostOn").checked = !0, z.opts.ghost = t.samples, On("train");
  }, r("btnSetCsv").onclick = () => wt(`set-${t.id}.csv`, fs(t), "text/csv");
}
function Ts(t) {
  const e = r("progress");
  if (t.length < 2) {
    e.classList.add("hidden");
    return;
  }
  e.classList.remove("hidden");
  const n = Math.max(1, window.devicePixelRatio || 1), s = e.clientWidth - 12, i = 160;
  De.width = s * n, De.height = i * n, De.style.width = `${s}px`, De.style.height = `${i}px`;
  const a = De.getContext("2d");
  a.setTransform(n, 0, 0, n, 0, 0), a.clearRect(0, 0, s, i);
  const o = getComputedStyle(document.getElementById("view-force") ?? document.documentElement), c = 36, d = 8, u = 10, h = 18, f = s - c - d, m = i - u - h, p = Math.max(10, ...t.map((C) => C.peak)) * 1.1, g = (C) => c + C / Math.max(1, t.length - 1) * f, x = (C) => u + m - C / p * m;
  a.strokeStyle = o.getPropertyValue("--grid"), a.fillStyle = o.getPropertyValue("--muted"), a.font = "10px system-ui", a.textAlign = "right";
  for (let C = 0; C <= 4; C++) {
    const q = p / 4 * C;
    a.beginPath(), a.moveTo(c, x(q)), a.lineTo(s - d, x(q)), a.stroke(), a.fillText(q.toFixed(0), c - 4, x(q) + 3);
  }
  const E = [["peak", o.getPropertyValue("--accent")], ["avg", o.getPropertyValue("--accent2")]];
  for (const [C, q] of E)
    a.strokeStyle = q, a.lineWidth = 2, a.beginPath(), t.forEach((l, v) => v ? a.lineTo(g(v), x(l[C])) : a.moveTo(g(v), x(l[C]))), a.stroke(), a.fillStyle = q, t.forEach((l, v) => {
      a.beginPath(), a.arc(g(v), x(l[C]), 3, 0, Math.PI * 2), a.fill();
    });
  a.fillStyle = o.getPropertyValue("--muted"), a.textAlign = "left", a.fillText("peak", c + 4, u + 10), a.fillStyle = o.getPropertyValue("--accent2"), a.fillText("intensity", c + 36, u + 10);
}
async function ne() {
  const t = await I.maxes(), e = Object.entries(t).map(([n, s]) => {
    const [i, a, o, c, d, u] = n.split("|");
    return `<tr><td>${$($e(i, "both", o, c, Number((d ?? "").replace("L", "")) || 0, Number((u ?? "").replace("E", "")) || 0))}</td><td>${a}</td><td>${A(s.kg)}</td><td>${new Date(s.at).toLocaleDateString()}</td><td><button data-mdel="${$(n)}">✕</button></td></tr>`;
  });
  r("maxBody").innerHTML = e.join("") || '<tr><td colspan="5" class="muted">No maxes yet.</td></tr>', r("maxBody").querySelectorAll("button[data-mdel]").forEach((n) => n.onclick = async () => {
    await I.deleteMax(n.dataset.mdel), ne(), T();
  }), r("exList").innerHTML = L.map((n) => `<span>${$(n)}<button data-xren="${$(n)}" title="Rename">✎</button><button data-xdel="${$(n)}">✕</button></span>`).join(""), r("exList").querySelectorAll("button[data-xren]").forEach((n) => n.onclick = async () => {
    const s = n.dataset.xren, i = prompt(`Rename "${s}" to:`, s);
    !i || i.trim() === s || await xs(s, i.trim());
  }), r("exList").querySelectorAll("button[data-xdel]").forEach((n) => n.onclick = async () => {
    const s = Z();
    if (s) {
      if (!s.removeExercise(n.dataset.xdel)) {
        alert("Built-in Gym Log exercises can't be removed here.");
        return;
      }
      L = s.exerciseNames();
    } else
      L = L.filter((i) => i !== n.dataset.xdel), await I.saveExercises(L);
    he(), ne();
  });
}
function On(t) {
  document.querySelectorAll(".fl-tabs button").forEach((e) => e.classList.toggle("active", e.dataset.tab === t)), document.querySelectorAll(".fl-tab").forEach((e) => e.classList.toggle("active", e.id === `tab-${t}`)), t === "train" && z.resize(), t === "history" && se();
}
function As() {
  document.querySelectorAll(".fl-tabs button").forEach((l) => l.onclick = () => On(l.dataset.tab)), r("hdrExercise").onclick = () => {
    B.recording || ms(r("exercise"));
  };
  for (const l of ["exercise", "side", "protocol", "contraction", "handle", "links", "extKg"]) r(l).addEventListener("change", pe);
  pe();
  const t = JSON.parse(localStorage.getItem("ufl.scales") ?? "{}");
  r("scaleSel").innerHTML = '<option value="">Auto — first scale heard</option>' + Object.entries(t).map(([l, v]) => `<option value="${$(l)}">${$(nt(v))} · ${$(v)} (${$(l.slice(-5))})</option>`).join(""), r("scaleSel").value = localStorage.getItem("ufl.scaleId") ?? "", r("scaleSel").onchange = () => {
    const l = r("scaleSel").value;
    l ? localStorage.setItem("ufl.scaleId", l) : localStorage.removeItem("ufl.scaleId"), _ instanceof ge && (_.useDevice(l || null), Ie("scanning"));
  }, r("btnConnect").onclick = async () => {
    if (_ instanceof ge && (J === "live" || J === "scanning")) {
      await _.stop(), _ = null, Ie("idle"), Et = !0;
      return;
    }
    Et = !1, r("simPanel").classList.add("hidden"), ee = null;
    const l = new ge();
    l.onSeen = () => {
      Dn(l), en(l);
    }, l.preferredId = localStorage.getItem("ufl.scaleId") || null, l.onDevice = (v, O) => {
      r("statusText").textContent = nt(O), en(l);
    }, kt(l);
  }, r("btnSim").onclick = () => {
    ee = new Yn(), ee.exact = r("simExact").checked, r("simPanel").classList.remove("hidden"), kt(ee);
  }, r("simExact").onchange = (l) => {
    const v = l.target.checked;
    ee && (ee.exact = v), r("simHelp").textContent = v ? "Reading tracks the slider exactly." : 'Slide up to "push", back to 0 to rest. Fatigue is simulated.';
  }, r("btnTare").onclick = () => _?.tare(), r("btnStart").onclick = Es, r("camOn").checked = localStorage.getItem("ufl.camOn") === "1";
  const e = async () => {
    const l = r("camOn").checked;
    if (localStorage.setItem("ufl.camOn", l ? "1" : "0"), l) {
      if (!navigator.mediaDevices?.getUserMedia) {
        alert("Camera not available here."), r("camOn").checked = !1;
        return;
      }
      Ke ?? (Ke = new ps(r("camVideo")));
      try {
        await Ke.start(), r("camPip").classList.remove("hidden"), r("btnCamFlip").classList.remove("hidden");
      } catch (v) {
        alert("Camera failed: " + v.message + `
Allow the Camera permission for UY Force Lab in Android settings.`), r("camOn").checked = !1;
      }
    } else
      Ke?.stop(), r("camPip").classList.add("hidden"), r("btnCamFlip").classList.add("hidden");
  };
  r("camOn").onchange = e, r("camOn").checked && e(), r("btnCamFlip").onclick = () => Ke?.flip();
  const n = r("camPip"), s = localStorage.getItem("ufl.pipPos");
  if (s) {
    const [l, v] = s.split(",").map(Number);
    n.style.left = `${l}px`, n.style.top = `${v}px`;
  }
  let i = null;
  n.onpointerdown = (l) => {
    const v = n.getBoundingClientRect();
    i = { x: l.clientX, y: l.clientY, l: v.left, t: v.top, moved: !1 }, n.setPointerCapture(l.pointerId);
  }, n.onpointermove = (l) => {
    if (!i) return;
    const v = l.clientX - i.x, O = l.clientY - i.y;
    if (Math.abs(v) + Math.abs(O) > 6 && (i.moved = !0), !i.moved) return;
    const D = n.getBoundingClientRect(), F = Math.min(window.innerWidth - D.width, Math.max(0, i.l + v)), b = Math.min(window.innerHeight - D.height, Math.max(0, i.t + O));
    n.style.left = `${F}px`, n.style.top = `${b}px`;
  }, n.onpointerup = () => {
    if (i) {
      if (i.moved) {
        const l = n.getBoundingClientRect();
        localStorage.setItem("ufl.pipPos", `${Math.round(l.left)},${Math.round(l.top)}`);
      } else n.classList.toggle("large");
      i = null;
    }
  }, r("btnStop").onclick = En, r("simEffort").oninput = (l) => {
    const v = Number(l.target.value);
    ee && (ee.effort = v), r("simVal").textContent = String(v);
  }, r("exercise").onchange = T, ft(r("exercise"), { recent: gt, all: () => L, onCreate: Yt }), ft(r("maxExercise"), { recent: gt, all: () => L, onCreate: Yt }), ft(r("histExercise"), { recent: gt, all: () => L, allOption: { value: "", label: "All exercises" } }), r("btnNewEx").onclick = () => {
    r("newExBox").classList.remove("hidden"), r("newExName").focus();
  }, r("btnNewExCancel").onclick = () => {
    r("newExBox").classList.add("hidden"), r("newExName").value = "";
  };
  const a = async () => {
    const l = r("newExName").value.trim();
    if (l) {
      if (!L.includes(l)) {
        const v = Z();
        v ? (v.addExercise(l), L = v.exerciseNames()) : (L.push(l), await I.saveExercises(L));
      }
      he(), r("exercise").value = l, r("newExBox").classList.add("hidden"), r("newExName").value = "", ne(), await T();
    }
  };
  r("btnNewExSave").onclick = a, r("newExName").onkeydown = (l) => {
    l.key === "Enter" && a();
  }, r("side").onchange = T, r("contraction").onchange = T;
  const o = () => `ufl.repdet.${r("exercise").value}`, c = () => {
    const l = JSON.parse(localStorage.getItem(o()) ?? "{}");
    r("repStart").value = l.start ?? "", r("repEnd").value = l.end ?? "", r("repMinS").value = l.minS ?? "", r("repRef").value = l.ref ?? "set", Gt();
  }, d = () => {
    const l = { start: r("repStart").value, end: r("repEnd").value, minS: r("repMinS").value, ref: r("repRef").value };
    !l.start && !l.end && !l.minS && l.ref === "set" ? localStorage.removeItem(o()) : localStorage.setItem(o(), JSON.stringify(l)), Gt(), T();
  };
  for (const l of ["repStart", "repEnd", "repMinS"]) r(l).oninput = d;
  r("repRef").onchange = d, r("btnRepReset").onclick = () => {
    localStorage.removeItem(o()), c(), T();
  }, r("exercise").addEventListener("change", c), setTimeout(c, 0), r("zoneRef").value = localStorage.getItem("ufl.zoneRef") ?? "best", r("zoneRef").onchange = () => {
    localStorage.setItem("ufl.zoneRef", r("zoneRef").value), T();
  };
  const u = (l) => Math.max(1, Number(localStorage.getItem(`ufl.links.${l}`) ?? "1") || 1), h = () => {
    r("links").value = String(Math.min(8, u(r("exercise").value)));
  };
  r("exercise").addEventListener("change", () => {
    h(), pe();
  }), r("extKg").oninput = () => {
    pe(), T();
  };
  const f = (l) => Number(localStorage.getItem(`ufl.offset.${l}`) ?? "0") || 0, m = () => {
    r("offsetKg").value = String(f(r("exercise").value));
  };
  r("exercise").addEventListener("change", m), setTimeout(m, 0), r("offsetKg").oninput = () => localStorage.setItem(`ufl.offset.${r("exercise").value}`, String(Qe())), r("btnOffsetNow").onclick = () => {
    if (J !== "live" && !ee) {
      alert("Connect the scale (or the simulator) first, then hang from it and tap again.");
      return;
    }
    r("offsetKg").value = (Math.round(vn * 10) / 10).toFixed(1), localStorage.setItem(`ufl.offset.${r("exercise").value}`, String(Qe()));
  }, r("links").onchange = () => {
    localStorage.setItem(`ufl.links.${r("exercise").value}`, String(Ne())), pe(), T();
  }, setTimeout(h, 0), r("preCount").value = localStorage.getItem("ufl.preCount") ?? "10", r("preCount").onchange = () => localStorage.setItem("ufl.preCount", String(Math.max(0, Number(r("preCount").value) || 0)));
  const p = r("handle"), g = localStorage.getItem("ufl.handle") ?? "";
  g && ![...p.options].some((l) => l.value === g) && p.insertAdjacentHTML("beforeend", `<option>${$(g)}</option>`), p.value = g;
  const x = JSON.parse(localStorage.getItem("ufl.handles") ?? "[]");
  for (const l of x) [...p.options].some((v) => v.value === l) || p.insertAdjacentHTML("beforeend", `<option>${$(l)}</option>`);
  p.onchange = () => {
    if (p.value === "__custom") {
      const l = (prompt("Handle / attachment name") ?? "").trim();
      if (!l) {
        p.value = localStorage.getItem("ufl.handle") ?? "";
        return;
      }
      [...p.options].some((v) => v.value === l) || (p.insertAdjacentHTML("beforeend", `<option>${$(l)}</option>`), x.push(l), localStorage.setItem("ufl.handles", JSON.stringify(x))), p.value = l;
    }
    localStorage.setItem("ufl.handle", p.value), pe(), T();
  }, r("protocol").onchange = () => bn(), r("params").oninput = () => r("protocolHelp").textContent = _e(r("protocol").value, we()).describe;
  for (const l of ["zoneOn", "zoneLo", "zoneHi"]) r(l).oninput = T;
  r("ghostOn").checked = Re, r("ghostOn").onchange = (l) => {
    Re = l.target.checked, localStorage.setItem("ufl.ghostOn", Re ? "1" : "0"), T();
  }, r("histExercise").onchange = se, r("btnCsv").onclick = () => wt(`uy-force-lab-${nn()}.csv`, hs(U), "text/csv"), r("btnJson").onclick = () => wt(`uy-force-lab-${nn()}.json`, JSON.stringify(U, null, 1), "application/json"), r("voiceOn").onchange = (l) => k.enabled = l.target.checked, r("keepAwake").checked = xn(), r("keepAwake").onchange = (l) => {
    localStorage.setItem("ufl.keepAwake", l.target.checked ? "1" : "0"), Sn();
  }, r("autoConnect").checked = kn(), r("autoConnect").onchange = (l) => {
    localStorage.setItem("ufl.autoConnect", l.target.checked ? "1" : "0"), tt = !1, Lt();
  }, document.addEventListener("visibilitychange", async () => {
    if (document.visibilityState === "hidden") {
      _ instanceof ge && !B.recording && (await _.stop(), _ = null, Ie("idle"), mt = !0);
      return;
    }
    (mt || J === "idle" || J === "error") && (mt = !1, tt = !1, Lt());
  }), k.rate = Number(Le("ufl.voiceRate", "1.2")) || 1.2, k.pitch = Number(Le("ufl.voicePitch", "1")) || 1;
  const E = (l, v, O, D) => {
    const F = r(l);
    F.value = String(D), r(l + "Val").textContent = D.toFixed(1) + "×", F.oninput = () => {
      const b = Number(F.value);
      O(b), localStorage.setItem(v, String(b)), r(l + "Val").textContent = b.toFixed(1) + "×";
    };
  };
  E("voiceRate", "ufl.voiceRate", (l) => k.rate = l, k.rate), E("voicePitch", "ufl.voicePitch", (l) => k.pitch = l, k.pitch), r("beepOn").onchange = (l) => V = l.target.checked, r("calloutEvery").value = String(ze), r("calloutEvery").onchange = (l) => {
    ze = Math.max(1, Number(l.target.value) || 1), localStorage.setItem("ufl.calloutEvery", String(ze));
  };
  const C = (l, v, O, D) => {
    const F = r(l);
    F.checked = D, F.onchange = () => {
      O(F.checked), localStorage.setItem(v, F.checked ? "1" : "0");
    };
  };
  C("calloutOn", "ufl.calloutOn", (l) => bt = l, bt), C("secBeep", "ufl.secBeep", (l) => xt = l, xt), C("secCount", "ufl.secCount", (l) => St = l, St);
  let q = null;
  k.onSpeak = (l) => {
    const v = r("said");
    v.textContent = `🔊 ${l}`, v.classList.add("on"), q && clearTimeout(q), q = setTimeout(() => v.classList.remove("on"), 900);
  }, document.addEventListener("pointerdown", () => k.unlock(), { once: !0 }), document.addEventListener("visibilitychange", () => {
    document.visibilityState === "visible" && k.reset();
  }), r("btnTestVoice").onclick = async () => {
    k.reset();
    const l = r("voiceStatus");
    l.textContent = await k.status(), k.say("Force lab voice check, 1, 2, 3", !0);
  }, r("btnSetMax").onclick = async () => {
    const l = Number(r("maxKg").value);
    l && (await I.setMax(ke(r("maxExercise").value, r("maxSide").value), l), r("maxKg").value = "", ne(), T());
  }, r("btnAddEx").onclick = async () => {
    const l = r("newEx").value.trim();
    if (!(!l || L.includes(l))) {
      {
        const v = Z();
        v ? (v.addExercise(l), L = v.exerciseNames()) : (L.push(l), await I.saveExercises(L));
      }
      r("newEx").value = "", he(), ne();
    }
  };
}
function nt(t) {
  return /^(UY|IF_ISO)/i.test(t) ? "ESP32 scale" : t || "scale";
}
let Qt = 0;
function en(t) {
  const e = Date.now();
  if (e - Qt < 1e3) return;
  Qt = e;
  const n = r("scaleSel"), s = localStorage.getItem("ufl.scaleId") ?? "", i = [...t.seen.values()].filter((o) => o.kg !== null), a = JSON.parse(localStorage.getItem("ufl.scales") ?? "{}");
  for (const o of i) a[o.id] = o.name || o.id;
  localStorage.setItem("ufl.scales", JSON.stringify(a)), n.innerHTML = '<option value="">Auto — first scale heard</option>' + Object.entries(a).map(([o, c]) => `<option value="${$(o)}">${$(nt(c))} · ${$(c)} (${$(o.slice(-5))})${t.activeId === o ? " — active" : ""}</option>`).join(""), n.value = s;
}
let tn = 0;
function Dn(t) {
  const e = Date.now();
  if (e - tn < 1e3 || r("tab-settings").classList.contains("active") === !1) return;
  tn = e;
  const n = [...t.seen.values()].sort((s, i) => i.t - s.t).slice(0, 12);
  r("seenBody").innerHTML = n.map((s) => `<tr><td>${$(s.name || "(no name)")}<br><small class="muted">${$(s.id)}</small></td><td>${s.rssi}</td><td>${$(s.keys || "–")}</td><td style="white-space:normal;font-family:monospace;font-size:11px">${$(s.hex || "–")}</td><td>${s.kg === null ? "–" : s.kg.toFixed(2)}</td></tr>`).join("") || '<tr><td colspan="5" class="muted">Listening… nothing heard yet.</td></tr>';
}
function A(t) {
  return t >= 100 ? t.toFixed(0) : t.toFixed(1);
}
function Tn(t) {
  const e = Math.floor(t / 60), n = Math.floor(t % 60);
  return `${e}:${n.toString().padStart(2, "0")}`;
}
function nn() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function $(t) {
  return t.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
}
Ss();
window.ForceLab = {
  onShow() {
    z.resize(), Lt();
  },
  // called by the host after it renamed an exercise in its own data
  renameExercise(t, e) {
    yn(t, e).then(async () => {
      L = Z()?.exerciseNames() ?? L, he(), ne(), se(), await T();
    });
  }
};
async function Ms(t, e, n) {
  let s;
  return Promise.race([
    t,
    new Promise((i, a) => {
      s = setTimeout(() => a(n), e);
    })
  ]).finally(() => clearTimeout(s));
}
class Rs extends ce {
  constructor() {
    super(...arguments), this.deviceMap = /* @__PURE__ */ new Map(), this.discoveredDevices = /* @__PURE__ */ new Map(), this.scan = null, this.DEFAULT_CONNECTION_TIMEOUT = 1e4, this.onAdvertisementReceivedCallback = this.onAdvertisementReceived.bind(this), this.onDisconnectedCallback = this.onDisconnected.bind(this), this.onCharacteristicValueChangedCallback = this.onCharacteristicValueChanged.bind(this);
  }
  async initialize() {
    if (typeof navigator > "u" || !navigator.bluetooth)
      throw this.unavailable("Web Bluetooth API not available in this browser.");
    if (!await navigator.bluetooth.getAvailability())
      throw this.unavailable("No Bluetooth radio available.");
  }
  async isEnabled() {
    return { value: !0 };
  }
  async requestEnable() {
    throw this.unavailable("requestEnable is not available on web.");
  }
  async enable() {
    throw this.unavailable("enable is not available on web.");
  }
  async disable() {
    throw this.unavailable("disable is not available on web.");
  }
  async startEnabledNotifications() {
  }
  async stopEnabledNotifications() {
  }
  async isLocationEnabled() {
    throw this.unavailable("isLocationEnabled is not available on web.");
  }
  async openLocationSettings() {
    throw this.unavailable("openLocationSettings is not available on web.");
  }
  async openBluetoothSettings() {
    throw this.unavailable("openBluetoothSettings is not available on web.");
  }
  async openAppSettings() {
    throw this.unavailable("openAppSettings is not available on web.");
  }
  async setDisplayStrings() {
  }
  async requestDevice(e) {
    const n = this.getFilters(e), s = await navigator.bluetooth.requestDevice({
      filters: n.length ? n : void 0,
      optionalServices: e?.optionalServices,
      acceptAllDevices: n.length === 0
    });
    return this.deviceMap.set(s.id, s), this.getBleDevice(s);
  }
  async requestLEScan(e) {
    this.requestBleDeviceOptions = e;
    const n = this.getFilters(e);
    await this.stopLEScan(), this.discoveredDevices = /* @__PURE__ */ new Map(), navigator.bluetooth.removeEventListener("advertisementreceived", this.onAdvertisementReceivedCallback), navigator.bluetooth.addEventListener("advertisementreceived", this.onAdvertisementReceivedCallback), this.scan = await navigator.bluetooth.requestLEScan({
      filters: n.length ? n : void 0,
      acceptAllAdvertisements: n.length === 0,
      keepRepeatedDevices: e?.allowDuplicates
    });
  }
  onAdvertisementReceived(e) {
    var n, s, i;
    const a = e.device.id;
    this.deviceMap.set(a, e.device);
    const o = !this.discoveredDevices.has(a);
    if (!(!((n = this.requestBleDeviceOptions) === null || n === void 0) && n.serviceData && !this.matchesServiceDataFilter(e)) && (o || !((s = this.requestBleDeviceOptions) === null || s === void 0) && s.allowDuplicates)) {
      this.discoveredDevices.set(a, !0);
      const c = this.getBleDevice(e.device), d = {
        device: c,
        localName: c.name,
        rssi: e.rssi,
        txPower: e.txPower,
        manufacturerData: qt(e.manufacturerData),
        serviceData: qt(e.serviceData),
        uuids: (i = e.uuids) === null || i === void 0 ? void 0 : i.map(Hn)
      };
      this.notifyListeners("onScanResult", d);
    }
  }
  async stopLEScan() {
    var e;
    !((e = this.scan) === null || e === void 0) && e.active && this.scan.stop(), this.scan = null;
  }
  async getDevices(e) {
    return { devices: (await navigator.bluetooth.getDevices()).filter((i) => e.deviceIds.includes(i.id)).map((i) => (this.deviceMap.set(i.id, i), this.getBleDevice(i))) };
  }
  async getConnectedDevices(e) {
    return { devices: (await navigator.bluetooth.getDevices()).filter((i) => {
      var a;
      return (a = i.gatt) === null || a === void 0 ? void 0 : a.connected;
    }).map((i) => (this.deviceMap.set(i.id, i), this.getBleDevice(i))) };
  }
  async getBondedDevices() {
    return {};
  }
  async connect(e) {
    var n, s;
    const i = this.getDeviceFromMap(e.deviceId);
    i.removeEventListener("gattserverdisconnected", this.onDisconnectedCallback), i.addEventListener("gattserverdisconnected", this.onDisconnectedCallback);
    const a = Symbol();
    if (i.gatt === void 0)
      throw new Error("No gatt server available.");
    try {
      const o = (n = e.timeout) !== null && n !== void 0 ? n : this.DEFAULT_CONNECTION_TIMEOUT;
      await Ms(i.gatt.connect(), o, a);
    } catch (o) {
      throw await ((s = i.gatt) === null || s === void 0 ? void 0 : s.disconnect()), o === a ? new Error("Connection timeout") : o;
    }
  }
  onDisconnected(e) {
    const s = `disconnected|${e.target.id}`;
    this.notifyListeners(s, null);
  }
  async createBond(e) {
    throw this.unavailable("createBond is not available on web.");
  }
  async isBonded(e) {
    throw this.unavailable("isBonded is not available on web.");
  }
  async disconnect(e) {
    var n;
    (n = this.getDeviceFromMap(e.deviceId).gatt) === null || n === void 0 || n.disconnect();
  }
  async getServices(e) {
    var n, s;
    const i = (s = await ((n = this.getDeviceFromMap(e.deviceId).gatt) === null || n === void 0 ? void 0 : n.getPrimaryServices())) !== null && s !== void 0 ? s : [], a = [];
    for (const o of i) {
      const c = await o.getCharacteristics(), d = [];
      for (const u of c)
        d.push({
          uuid: u.uuid,
          properties: this.getProperties(u),
          descriptors: await this.getDescriptors(u)
        });
      a.push({ uuid: o.uuid, characteristics: d });
    }
    return { services: a };
  }
  async getDescriptors(e) {
    try {
      return (await e.getDescriptors()).map((s) => ({
        uuid: s.uuid
      }));
    } catch {
      return [];
    }
  }
  getProperties(e) {
    return {
      broadcast: e.properties.broadcast,
      read: e.properties.read,
      writeWithoutResponse: e.properties.writeWithoutResponse,
      write: e.properties.write,
      notify: e.properties.notify,
      indicate: e.properties.indicate,
      authenticatedSignedWrites: e.properties.authenticatedSignedWrites,
      reliableWrite: e.properties.reliableWrite,
      writableAuxiliaries: e.properties.writableAuxiliaries
    };
  }
  async getCharacteristic(e) {
    var n;
    const s = await ((n = this.getDeviceFromMap(e.deviceId).gatt) === null || n === void 0 ? void 0 : n.getPrimaryService(e?.service));
    return s?.getCharacteristic(e?.characteristic);
  }
  async getDescriptor(e) {
    const n = await this.getCharacteristic(e);
    return n?.getDescriptor(e?.descriptor);
  }
  async discoverServices(e) {
    throw this.unavailable("discoverServices is not available on web.");
  }
  async getMtu(e) {
    throw this.unavailable("getMtu is not available on web.");
  }
  async requestConnectionPriority(e) {
    throw this.unavailable("requestConnectionPriority is not available on web.");
  }
  async readRssi(e) {
    throw this.unavailable("readRssi is not available on web.");
  }
  async read(e) {
    const n = await this.getCharacteristic(e);
    return { value: await n?.readValue() };
  }
  async write(e) {
    const n = await this.getCharacteristic(e);
    let s;
    typeof e.value == "string" ? s = Ae(e.value) : s = e.value, await n?.writeValueWithResponse(at(s));
  }
  async writeWithoutResponse(e) {
    const n = await this.getCharacteristic(e);
    let s;
    typeof e.value == "string" ? s = Ae(e.value) : s = e.value, await n?.writeValueWithoutResponse(at(s));
  }
  async readDescriptor(e) {
    const n = await this.getDescriptor(e);
    return { value: await n?.readValue() };
  }
  async writeDescriptor(e) {
    const n = await this.getDescriptor(e);
    let s;
    typeof e.value == "string" ? s = Ae(e.value) : s = e.value, await n?.writeValue(at(s));
  }
  async startNotifications(e) {
    const n = await this.getCharacteristic(e);
    n?.removeEventListener("characteristicvaluechanged", this.onCharacteristicValueChangedCallback), n?.addEventListener("characteristicvaluechanged", this.onCharacteristicValueChangedCallback), await n?.startNotifications();
  }
  onCharacteristicValueChanged(e) {
    var n, s;
    const i = e.target, a = `notification|${(n = i.service) === null || n === void 0 ? void 0 : n.device.id}|${(s = i.service) === null || s === void 0 ? void 0 : s.uuid}|${i.uuid}`;
    this.notifyListeners(a, {
      value: i.value
    });
  }
  async stopNotifications(e) {
    const n = await this.getCharacteristic(e);
    await n?.stopNotifications();
  }
  getFilters(e) {
    var n, s;
    const i = [];
    for (const a of (n = e?.services) !== null && n !== void 0 ? n : [])
      i.push({
        services: [a],
        name: e?.name,
        namePrefix: e?.namePrefix
      });
    (e?.name || e?.namePrefix) && i.length === 0 && i.push({
      name: e.name,
      namePrefix: e.namePrefix
    });
    for (const a of (s = e?.manufacturerData) !== null && s !== void 0 ? s : [])
      i.push({
        manufacturerData: [a]
      });
    return i;
  }
  matchesServiceDataFilter(e) {
    var n;
    const s = (n = this.requestBleDeviceOptions) === null || n === void 0 ? void 0 : n.serviceData;
    if (!s || s.length === 0)
      return !0;
    if (!e.serviceData)
      return !1;
    for (const i of s) {
      const a = e.serviceData.get(i.serviceUuid);
      if (!a)
        continue;
      if (!i.dataPrefix)
        return !0;
      const o = new Uint8Array(a.buffer), c = i.dataPrefix;
      if (!(o.length < c.byteLength))
        if (i.mask) {
          const d = i.mask;
          let u = !0;
          for (let h = 0; h < c.byteLength; h++)
            if ((o[h] & d.getUint8(h)) !== (c.getUint8(h) & d.getUint8(h))) {
              u = !1;
              break;
            }
          if (u)
            return !0;
        } else {
          let d = !0;
          for (let u = 0; u < c.byteLength; u++)
            if (o[u] !== c.getUint8(u)) {
              d = !1;
              break;
            }
          if (d)
            return !0;
        }
    }
    return !1;
  }
  getDeviceFromMap(e) {
    const n = this.deviceMap.get(e);
    if (n === void 0)
      throw new Error('Device not found. Call "requestDevice", "requestLEScan" or "getDevices" first.');
    return n;
  }
  getBleDevice(e) {
    var n;
    return {
      deviceId: e.id,
      // use undefined instead of null if name is not available
      name: (n = e.name) !== null && n !== void 0 ? n : void 0
    };
  }
}
const Is = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BluetoothLeWeb: Rs
}, Symbol.toStringTag, { value: "Module" }));
class _s extends ce {
  constructor() {
    super(), this.speechSynthesis = null, "speechSynthesis" in window && (this.speechSynthesis = window.speechSynthesis, window.addEventListener("beforeunload", () => {
      this.stop();
    }));
  }
  async speak(e) {
    this.speechSynthesis || this.throwUnsupportedError(), await this.stop();
    const n = this.speechSynthesis, s = this.createSpeechSynthesisUtterance(e);
    return new Promise((i, a) => {
      s.onend = () => {
        i();
      }, s.onerror = (o) => {
        a(o);
      }, n.speak(s);
    });
  }
  async stop() {
    this.speechSynthesis || this.throwUnsupportedError(), this.speechSynthesis.cancel();
  }
  async getSupportedLanguages() {
    return { languages: this.getSpeechSynthesisVoices().map((i) => i.lang).filter((i, a, o) => o.indexOf(i) == a) };
  }
  async getSupportedVoices() {
    return { voices: this.getSpeechSynthesisVoices() };
  }
  async isLanguageSupported(e) {
    return { supported: (await this.getSupportedLanguages()).languages.includes(e.lang) };
  }
  async openInstall() {
    this.throwUnimplementedError();
  }
  createSpeechSynthesisUtterance(e) {
    const n = this.getSpeechSynthesisVoices(), s = new SpeechSynthesisUtterance(), { text: i, lang: a, rate: o, pitch: c, volume: d, voice: u } = e;
    return u !== void 0 && (s.voice = n[u]), d !== void 0 && (s.volume = d >= 0 && d <= 1 ? d : 1), o !== void 0 && (s.rate = o >= 0.1 && o <= 10 ? o : 1), c !== void 0 && (s.pitch = c >= 0 && c <= 2 ? c : 2), a && (s.lang = a), s.text = i, s;
  }
  getSpeechSynthesisVoices() {
    return this.speechSynthesis || this.throwUnsupportedError(), (!this.supportedVoices || this.supportedVoices.length < 1) && (this.supportedVoices = this.speechSynthesis.getVoices()), this.supportedVoices;
  }
  throwUnsupportedError() {
    throw this.unavailable("SpeechSynthesis API not available in this browser.");
  }
  throwUnimplementedError() {
    throw this.unimplemented("Not implemented on web.");
  }
}
const Fs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  TextToSpeechWeb: _s
}, Symbol.toStringTag, { value: "Module" }));
class Ns extends ce {
  constructor() {
    super(...arguments), this.wakeLock = null, this._isSupported = typeof navigator < "u" && "wakeLock" in navigator, this.handleVisibilityChange = () => {
      document.visibilityState === "visible" && this.keepAwake();
    };
  }
  async keepAwake() {
    this._isSupported || this.throwUnsupportedError(), this.wakeLock && await this.allowSleep(), this.wakeLock = await navigator.wakeLock.request("screen"), document.addEventListener("visibilitychange", this.handleVisibilityChange), document.addEventListener("fullscreenchange", this.handleVisibilityChange);
  }
  async allowSleep() {
    var e;
    this._isSupported || this.throwUnsupportedError(), (e = this.wakeLock) === null || e === void 0 || e.release(), this.wakeLock = null, document.removeEventListener("visibilitychange", this.handleVisibilityChange), document.removeEventListener("fullscreenchange", this.handleVisibilityChange);
  }
  async isSupported() {
    return {
      isSupported: this._isSupported
    };
  }
  async isKeptAwake() {
    return this._isSupported || this.throwUnsupportedError(), {
      isKeptAwake: !!this.wakeLock
    };
  }
  throwUnsupportedError() {
    throw this.unavailable("Screen Wake Lock API not available in this browser.");
  }
}
const Bs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  KeepAwakeWeb: Ns
}, Symbol.toStringTag, { value: "Module" }));
class qs extends ce {
  constructor() {
    super(...arguments), this.group = "CapacitorStorage";
  }
  async configure({ group: e }) {
    typeof e == "string" && (this.group = e);
  }
  async get(e) {
    return { value: this.impl.getItem(this.applyPrefix(e.key)) };
  }
  async set(e) {
    this.impl.setItem(this.applyPrefix(e.key), e.value);
  }
  async remove(e) {
    this.impl.removeItem(this.applyPrefix(e.key));
  }
  async keys() {
    return { keys: this.rawKeys().map((n) => n.substring(this.prefix.length)) };
  }
  async clear() {
    for (const e of this.rawKeys())
      this.impl.removeItem(e);
  }
  async migrate() {
    var e;
    const n = [], s = [], i = "_cap_", a = Object.keys(this.impl).filter((o) => o.indexOf(i) === 0);
    for (const o of a) {
      const c = o.substring(i.length), d = (e = this.impl.getItem(o)) !== null && e !== void 0 ? e : "", { value: u } = await this.get({ key: c });
      typeof u == "string" ? s.push(c) : (await this.set({ key: c, value: d }), n.push(c));
    }
    return { migrated: n, existing: s };
  }
  async removeOld() {
    const e = "_cap_", n = Object.keys(this.impl).filter((s) => s.indexOf(e) === 0);
    for (const s of n)
      this.impl.removeItem(s);
  }
  get impl() {
    return window.localStorage;
  }
  get prefix() {
    return this.group === "NativeStorage" ? "" : `${this.group}.`;
  }
  rawKeys() {
    return Object.keys(this.impl).filter((e) => e.indexOf(this.prefix) === 0);
  }
  applyPrefix(e) {
    return this.prefix + e;
  }
}
const js = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  PreferencesWeb: qs
}, Symbol.toStringTag, { value: "Module" }));
function sn(t) {
  const e = t.split("/").filter((s) => s !== "."), n = [];
  return e.forEach((s) => {
    s === ".." && n.length > 0 && n[n.length - 1] !== ".." ? n.pop() : n.push(s);
  }), n.join("/");
}
function Us(t, e) {
  t = sn(t), e = sn(e);
  const n = t.split("/"), s = e.split("/");
  return t !== e && n.every((i, a) => i === s[a]);
}
class st extends ce {
  constructor() {
    super(...arguments), this.DB_VERSION = 1, this.DB_NAME = "Disc", this._writeCmds = ["add", "put", "delete"], this.downloadFile = async (e) => {
      var n, s;
      const i = an(e, e.webFetchExtra), a = await fetch(e.url, i);
      let o;
      if (!e.progress)
        o = await a.blob();
      else if (!a?.body)
        o = new Blob();
      else {
        const d = a.body.getReader();
        let u = 0;
        const h = [], f = a.headers.get("content-type"), m = parseInt(a.headers.get("content-length") || "0", 10);
        for (; ; ) {
          const { done: x, value: E } = await d.read();
          if (x)
            break;
          h.push(E), u += E?.length || 0;
          const C = {
            url: e.url,
            bytes: u,
            contentLength: m
          };
          this.notifyListeners("progress", C);
        }
        const p = new Uint8Array(u);
        let g = 0;
        for (const x of h)
          typeof x > "u" || (p.set(x, g), g += x.length);
        o = new Blob([p.buffer], { type: f || void 0 });
      }
      return { path: (await this.writeFile({
        path: e.path,
        directory: (n = e.directory) !== null && n !== void 0 ? n : void 0,
        recursive: (s = e.recursive) !== null && s !== void 0 ? s : !1,
        data: o
      })).uri, blob: o };
    };
  }
  readFileInChunks(e, n) {
    throw this.unavailable("Method not implemented.");
  }
  async initDb() {
    if (this._db !== void 0)
      return this._db;
    if (!("indexedDB" in window))
      throw this.unavailable("This browser doesn't support IndexedDB");
    return new Promise((e, n) => {
      const s = indexedDB.open(this.DB_NAME, this.DB_VERSION);
      s.onupgradeneeded = st.doUpgrade, s.onsuccess = () => {
        this._db = s.result, e(s.result);
      }, s.onerror = () => n(s.error), s.onblocked = () => {
        console.warn("db blocked");
      };
    });
  }
  static doUpgrade(e) {
    const s = e.target.result;
    switch (e.oldVersion) {
      case 0:
      case 1:
      default:
        s.objectStoreNames.contains("FileStorage") && s.deleteObjectStore("FileStorage"), s.createObjectStore("FileStorage", { keyPath: "path" }).createIndex("by_folder", "folder");
    }
  }
  async dbRequest(e, n) {
    const s = this._writeCmds.indexOf(e) !== -1 ? "readwrite" : "readonly";
    return this.initDb().then((i) => new Promise((a, o) => {
      const u = i.transaction(["FileStorage"], s).objectStore("FileStorage")[e](...n);
      u.onsuccess = () => a(u.result), u.onerror = () => o(u.error);
    }));
  }
  async dbIndexRequest(e, n, s) {
    const i = this._writeCmds.indexOf(n) !== -1 ? "readwrite" : "readonly";
    return this.initDb().then((a) => new Promise((o, c) => {
      const f = a.transaction(["FileStorage"], i).objectStore("FileStorage").index(e)[n](...s);
      f.onsuccess = () => o(f.result), f.onerror = () => c(f.error);
    }));
  }
  getPath(e, n) {
    const s = n !== void 0 ? n.replace(/^[/]+|[/]+$/g, "") : "";
    let i = "";
    return e !== void 0 && (i += "/" + e), n !== "" && (i += "/" + s), i;
  }
  async clear() {
    (await this.initDb()).transaction(["FileStorage"], "readwrite").objectStore("FileStorage").clear();
  }
  /**
   * Read a file from disk
   * @param options options for the file read
   * @return a promise that resolves with the read file data result
   */
  async readFile(e) {
    const n = this.getPath(e.directory, e.path), s = await this.dbRequest("get", [n]);
    if (s === void 0)
      throw Error("File does not exist.");
    return { data: s.content ? s.content : "" };
  }
  /**
   * Write a file to disk in the specified location on device
   * @param options options for the file write
   * @return a promise that resolves with the file write result
   */
  async writeFile(e) {
    const n = this.getPath(e.directory, e.path);
    let s = e.data;
    const i = e.encoding, a = e.recursive, o = await this.dbRequest("get", [n]);
    if (o && o.type === "directory")
      throw Error("The supplied path is a directory.");
    const c = n.substr(0, n.lastIndexOf("/"));
    if (await this.dbRequest("get", [c]) === void 0) {
      const f = c.indexOf("/", 1);
      if (f !== -1) {
        const m = c.substr(f);
        await this.mkdir({
          path: m,
          directory: e.directory,
          recursive: a
        });
      }
    }
    if (!i && !(s instanceof Blob) && (s = s.indexOf(",") >= 0 ? s.split(",")[1] : s, !this.isBase64String(s)))
      throw Error("The supplied data is not valid base64 content.");
    const u = Date.now(), h = {
      path: n,
      folder: c,
      type: "file",
      size: s instanceof Blob ? s.size : s.length,
      ctime: u,
      mtime: u,
      content: s
    };
    return await this.dbRequest("put", [h]), {
      uri: h.path
    };
  }
  /**
   * Append to a file on disk in the specified location on device
   * @param options options for the file append
   * @return a promise that resolves with the file write result
   */
  async appendFile(e) {
    const n = this.getPath(e.directory, e.path);
    let s = e.data;
    const i = e.encoding, a = n.substr(0, n.lastIndexOf("/")), o = Date.now();
    let c = o;
    const d = await this.dbRequest("get", [n]);
    if (d && d.type === "directory")
      throw Error("The supplied path is a directory.");
    if (await this.dbRequest("get", [a]) === void 0) {
      const f = a.indexOf("/", 1);
      if (f !== -1) {
        const m = a.substr(f);
        await this.mkdir({
          path: m,
          directory: e.directory,
          recursive: !0
        });
      }
    }
    if (!i && !this.isBase64String(s))
      throw Error("The supplied data is not valid base64 content.");
    if (d !== void 0) {
      if (d.content instanceof Blob)
        throw Error("The occupied entry contains a Blob object which cannot be appended to.");
      d.content !== void 0 && !i ? s = btoa(atob(d.content) + atob(s)) : s = d.content + s, c = d.ctime;
    }
    const h = {
      path: n,
      folder: a,
      type: "file",
      size: s.length,
      ctime: c,
      mtime: o,
      content: s
    };
    await this.dbRequest("put", [h]);
  }
  /**
   * Delete a file from disk
   * @param options options for the file delete
   * @return a promise that resolves with the deleted file data result
   */
  async deleteFile(e) {
    const n = this.getPath(e.directory, e.path);
    if (await this.dbRequest("get", [n]) === void 0)
      throw Error("File does not exist.");
    if ((await this.dbIndexRequest("by_folder", "getAllKeys", [IDBKeyRange.only(n)])).length !== 0)
      throw Error("Folder is not empty.");
    await this.dbRequest("delete", [n]);
  }
  /**
   * Create a directory.
   * @param options options for the mkdir
   * @return a promise that resolves with the mkdir result
   */
  async mkdir(e) {
    const n = this.getPath(e.directory, e.path), s = e.recursive, i = n.substr(0, n.lastIndexOf("/")), a = (n.match(/\//g) || []).length, o = await this.dbRequest("get", [i]), c = await this.dbRequest("get", [n]);
    if (a === 1)
      throw Error("Cannot create Root directory");
    if (c !== void 0)
      throw Error("Current directory does already exist.");
    if (!s && a !== 2 && o === void 0)
      throw Error("Parent directory must exist");
    if (s && a !== 2 && o === void 0) {
      const h = i.substr(i.indexOf("/", 1));
      await this.mkdir({
        path: h,
        directory: e.directory,
        recursive: s
      });
    }
    const d = Date.now(), u = {
      path: n,
      folder: i,
      type: "directory",
      size: 0,
      ctime: d,
      mtime: d
    };
    await this.dbRequest("put", [u]);
  }
  /**
   * Remove a directory
   * @param options the options for the directory remove
   */
  async rmdir(e) {
    const { path: n, directory: s, recursive: i } = e, a = this.getPath(s, n), o = await this.dbRequest("get", [a]);
    if (o === void 0)
      throw Error("Folder does not exist.");
    if (o.type !== "directory")
      throw Error("Requested path is not a directory");
    const c = await this.readdir({ path: n, directory: s });
    if (c.files.length !== 0 && !i)
      throw Error("Folder is not empty");
    for (const d of c.files) {
      const u = `${n}/${d.name}`;
      (await this.stat({ path: u, directory: s })).type === "file" ? await this.deleteFile({ path: u, directory: s }) : await this.rmdir({ path: u, directory: s, recursive: i });
    }
    await this.dbRequest("delete", [a]);
  }
  /**
   * Return a list of files from the directory (not recursive)
   * @param options the options for the readdir operation
   * @return a promise that resolves with the readdir directory listing result
   */
  async readdir(e) {
    const n = this.getPath(e.directory, e.path), s = await this.dbRequest("get", [n]);
    if (e.path !== "" && s === void 0)
      throw Error("Folder does not exist.");
    const i = await this.dbIndexRequest("by_folder", "getAllKeys", [IDBKeyRange.only(n)]);
    return { files: await Promise.all(i.map(async (o) => {
      let c = await this.dbRequest("get", [o]);
      return c === void 0 && (c = await this.dbRequest("get", [o + "/"])), {
        name: o.substring(n.length + 1),
        type: c.type,
        size: c.size,
        ctime: c.ctime,
        mtime: c.mtime,
        uri: c.path
      };
    })) };
  }
  /**
   * Return full File URI for a path and directory
   * @param options the options for the stat operation
   * @return a promise that resolves with the file stat result
   */
  async getUri(e) {
    const n = this.getPath(e.directory, e.path);
    let s = await this.dbRequest("get", [n]);
    return s === void 0 && (s = await this.dbRequest("get", [n + "/"])), {
      uri: s?.path || n
    };
  }
  /**
   * Return data about a file
   * @param options the options for the stat operation
   * @return a promise that resolves with the file stat result
   */
  async stat(e) {
    const n = this.getPath(e.directory, e.path);
    let s = await this.dbRequest("get", [n]);
    if (s === void 0 && (s = await this.dbRequest("get", [n + "/"])), s === void 0)
      throw Error("Entry does not exist.");
    return {
      name: s.path.substring(n.length + 1),
      type: s.type,
      size: s.size,
      ctime: s.ctime,
      mtime: s.mtime,
      uri: s.path
    };
  }
  /**
   * Rename a file or directory
   * @param options the options for the rename operation
   * @return a promise that resolves with the rename result
   */
  async rename(e) {
    await this._copy(e, !0);
  }
  /**
   * Copy a file or directory
   * @param options the options for the copy operation
   * @return a promise that resolves with the copy result
   */
  async copy(e) {
    return this._copy(e, !1);
  }
  async requestPermissions() {
    return { publicStorage: "granted" };
  }
  async checkPermissions() {
    return { publicStorage: "granted" };
  }
  /**
   * Function that can perform a copy or a rename
   * @param options the options for the rename operation
   * @param doRename whether to perform a rename or copy operation
   * @return a promise that resolves with the result
   */
  async _copy(e, n = !1) {
    let { toDirectory: s } = e;
    const { to: i, from: a, directory: o } = e;
    if (!i || !a)
      throw Error("Both to and from must be provided");
    s || (s = o);
    const c = this.getPath(o, a), d = this.getPath(s, i);
    if (c === d)
      return {
        uri: d
      };
    if (Us(c, d))
      throw Error("To path cannot contain the from path");
    let u;
    try {
      u = await this.stat({
        path: i,
        directory: s
      });
    } catch {
      const g = i.split("/");
      g.pop();
      const x = g.join("/");
      if (g.length > 0 && (await this.stat({
        path: x,
        directory: s
      })).type !== "directory")
        throw new Error("Parent directory of the to path is a file");
    }
    if (u && u.type === "directory")
      throw new Error("Cannot overwrite a directory with a file");
    const h = await this.stat({
      path: a,
      directory: o
    }), f = async (p, g, x) => {
      const E = this.getPath(s, p), C = await this.dbRequest("get", [E]);
      C.ctime = g, C.mtime = x, await this.dbRequest("put", [C]);
    }, m = h.ctime ? h.ctime : Date.now();
    switch (h.type) {
      case "file": {
        const p = await this.readFile({
          path: a,
          directory: o
        });
        n && await this.deleteFile({
          path: a,
          directory: o
        });
        let g;
        !(p.data instanceof Blob) && !this.isBase64String(p.data) && (g = Je.UTF8);
        const x = await this.writeFile({
          path: i,
          directory: s,
          data: p.data,
          encoding: g
        });
        return n && await f(i, m, h.mtime), x;
      }
      case "directory": {
        if (u)
          throw Error("Cannot move a directory over an existing object");
        try {
          await this.mkdir({
            path: i,
            directory: s,
            recursive: !1
          }), n && await f(i, m, h.mtime);
        } catch {
        }
        const p = (await this.readdir({
          path: a,
          directory: o
        })).files;
        for (const g of p)
          await this._copy({
            from: `${a}/${g.name}`,
            to: `${i}/${g.name}`,
            directory: o,
            toDirectory: s
          }, n);
        n && await this.rmdir({
          path: a,
          directory: o
        });
      }
    }
    return {
      uri: d
    };
  }
  isBase64String(e) {
    try {
      return btoa(atob(e)) == e;
    } catch {
      return !1;
    }
  }
}
st._debug = !0;
const Vs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  FilesystemWeb: st
}, Symbol.toStringTag, { value: "Module" }));
class Hs extends ce {
  async canShare() {
    return typeof navigator > "u" || !navigator.share ? { value: !1 } : { value: !0 };
  }
  async share(e) {
    if (typeof navigator > "u" || !navigator.share)
      throw this.unavailable("Share API not available in this browser");
    return await navigator.share({
      title: e.title,
      text: e.text,
      url: e.url
    }), {};
  }
}
const Ks = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ShareWeb: Hs
}, Symbol.toStringTag, { value: "Module" }));
