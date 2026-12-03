var wt;
(function(t) {
  t[t.SCAN_MODE_LOW_POWER = 0] = "SCAN_MODE_LOW_POWER", t[t.SCAN_MODE_BALANCED = 1] = "SCAN_MODE_BALANCED", t[t.SCAN_MODE_LOW_LATENCY = 2] = "SCAN_MODE_LOW_LATENCY";
})(wt || (wt = {}));
var It;
(function(t) {
  t[t.PHY_LE_1M = 1] = "PHY_LE_1M", t[t.PHY_LE_2M = 2] = "PHY_LE_2M", t[t.PHY_LE_CODED = 3] = "PHY_LE_CODED", t[t.PHY_LE_ALL_SUPPORTED = 255] = "PHY_LE_ALL_SUPPORTED";
})(It || (It = {}));
var Ft;
(function(t) {
  t[t.CONNECTION_PRIORITY_BALANCED = 0] = "CONNECTION_PRIORITY_BALANCED", t[t.CONNECTION_PRIORITY_HIGH = 1] = "CONNECTION_PRIORITY_HIGH", t[t.CONNECTION_PRIORITY_LOW_POWER = 2] = "CONNECTION_PRIORITY_LOW_POWER";
})(Ft || (Ft = {}));
/*! Capacitor: https://capacitorjs.com/ - MIT License */
var Ee;
(function(t) {
  t.Unimplemented = "UNIMPLEMENTED", t.Unavailable = "UNAVAILABLE";
})(Ee || (Ee = {}));
class at extends Error {
  constructor(e, s, n) {
    super(e), this.message = e, this.code = s, this.data = n;
  }
}
const Ts = (t) => {
  var e, s;
  return t?.androidBridge ? "android" : !((s = (e = t?.webkit) === null || e === void 0 ? void 0 : e.messageHandlers) === null || s === void 0) && s.bridge ? "ios" : "web";
}, As = (t) => {
  const e = t.CapacitorCustomPlatform || null, s = t.Capacitor || {}, n = s.Plugins = s.Plugins || {}, i = () => e !== null ? e.name : Ts(t), a = () => i() !== "web", o = (h) => {
    const p = d.get(h);
    return !!(p?.platforms.has(i()) || c(h));
  }, c = (h) => {
    var p;
    return (p = s.PluginHeaders) === null || p === void 0 ? void 0 : p.find((g) => g.name === h);
  }, u = (h) => t.console.error(h), d = /* @__PURE__ */ new Map(), f = (h, p = {}) => {
    const g = d.get(h);
    if (g)
      return console.warn(`Capacitor plugin "${h}" already registered. Cannot register plugins twice.`), g.proxy;
    const v = i(), w = c(h);
    let x;
    const $ = async () => (!x && v in p ? x = typeof p[v] == "function" ? x = await p[v]() : x = p[v] : e !== null && !x && "web" in p && (x = typeof p.web == "function" ? x = await p.web() : x = p.web), x), L = (b, E) => {
      var Y, H;
      if (w) {
        const ee = w?.methods.find((y) => E === y.name);
        if (ee)
          return ee.rtype === "promise" ? (y) => s.nativePromise(h, E.toString(), y) : (y, O) => s.nativeCallback(h, E.toString(), y, O);
        if (b)
          return (Y = b[E]) === null || Y === void 0 ? void 0 : Y.bind(b);
      } else {
        if (b)
          return (H = b[E]) === null || H === void 0 ? void 0 : H.bind(b);
        throw new at(`"${h}" plugin is not implemented on ${v}`, Ee.Unimplemented);
      }
    }, F = (b) => {
      let E;
      const Y = (...H) => {
        const ee = $().then((y) => {
          const O = L(y, b);
          if (O) {
            const K = O(...H);
            return E = K?.remove, K;
          } else
            throw new at(`"${h}.${b}()" is not implemented on ${v}`, Ee.Unimplemented);
        });
        return b === "addListener" && (ee.remove = async () => E()), ee;
      };
      return Y.toString = () => `${b.toString()}() { [capacitor code] }`, Object.defineProperty(Y, "name", {
        value: b,
        writable: !1,
        configurable: !1
      }), Y;
    }, l = F("addListener"), m = F("removeListener"), M = (b, E) => {
      const Y = l({ eventName: b }, E), H = async () => {
        const y = await Y;
        m({
          eventName: b,
          callbackId: y
        }, E);
      }, ee = new Promise((y) => Y.then(() => y({ remove: H })));
      return ee.remove = async () => {
        console.warn("Using addListener() without 'await' is deprecated."), await H();
      }, ee;
    }, U = new Proxy({}, {
      get(b, E) {
        switch (E) {
          case "$$typeof":
            return;
          case "toJSON":
            return () => ({});
          case "addListener":
            return w ? M : l;
          case "removeListener":
            return m;
          default:
            return F(E);
        }
      }
    });
    return n[h] = U, d.set(h, {
      name: h,
      proxy: U,
      platforms: /* @__PURE__ */ new Set([...Object.keys(p), ...w ? [v] : []])
    }), U;
  };
  return s.convertFileSrc || (s.convertFileSrc = (h) => h), s.getPlatform = i, s.handleError = u, s.isNativePlatform = a, s.isPluginAvailable = o, s.registerPlugin = f, s.Exception = at, s.DEBUG = !!s.DEBUG, s.isLoggingEnabled = !!s.isLoggingEnabled, s;
}, _s = (t) => t.Capacitor = As(t), q = /* @__PURE__ */ _s(typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}), oe = q.registerPlugin;
class ce {
  constructor() {
    this.listeners = {}, this.retainedEventArguments = {}, this.windowListeners = {};
  }
  addListener(e, s) {
    let n = !1;
    this.listeners[e] || (this.listeners[e] = [], n = !0), this.listeners[e].push(s);
    const a = this.windowListeners[e];
    a && !a.registered && this.addWindowListener(a), n && this.sendRetainedArgumentsForEvent(e);
    const o = async () => this.removeListener(e, s);
    return Promise.resolve({ remove: o });
  }
  async removeAllListeners() {
    this.listeners = {};
    for (const e in this.windowListeners)
      this.removeWindowListener(this.windowListeners[e]);
    this.windowListeners = {};
  }
  notifyListeners(e, s, n) {
    const i = this.listeners[e];
    if (!i) {
      if (n) {
        let a = this.retainedEventArguments[e];
        a || (a = []), a.push(s), this.retainedEventArguments[e] = a;
      }
      return;
    }
    i.forEach((a) => a(s));
  }
  hasListeners(e) {
    var s;
    return !!(!((s = this.listeners[e]) === null || s === void 0) && s.length);
  }
  registerWindowListener(e, s) {
    this.windowListeners[s] = {
      registered: !1,
      windowEventName: e,
      pluginEventName: s,
      handler: (n) => {
        this.notifyListeners(s, n);
      }
    };
  }
  unimplemented(e = "not implemented") {
    return new q.Exception(e, Ee.Unimplemented);
  }
  unavailable(e = "not available") {
    return new q.Exception(e, Ee.Unavailable);
  }
  async removeListener(e, s) {
    const n = this.listeners[e];
    if (!n)
      return;
    const i = n.indexOf(s);
    this.listeners[e].splice(i, 1), this.listeners[e].length || this.removeWindowListener(this.windowListeners[e]);
  }
  addWindowListener(e) {
    window.addEventListener(e.windowEventName, e.handler), e.registered = !0;
  }
  removeWindowListener(e) {
    e && (window.removeEventListener(e.windowEventName, e.handler), e.registered = !1);
  }
  sendRetainedArgumentsForEvent(e) {
    const s = this.retainedEventArguments[e];
    s && (delete this.retainedEventArguments[e], s.forEach((n) => {
      this.notifyListeners(e, n);
    }));
  }
}
const Nt = (t) => encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape), Bt = (t) => t.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
class Is extends ce {
  async getCookies() {
    const e = document.cookie, s = {};
    return e.split(";").forEach((n) => {
      if (n.length <= 0)
        return;
      let [i, a] = n.replace(/=/, "CAP_COOKIE").split("CAP_COOKIE");
      i = Bt(i).trim(), a = Bt(a).trim(), s[i] = a;
    }), s;
  }
  async setCookie(e) {
    try {
      const s = Nt(e.key), n = Nt(e.value), i = e.expires ? `; expires=${e.expires.replace("expires=", "")}` : "", a = (e.path || "/").replace("path=", ""), o = e.url != null && e.url.length > 0 ? `domain=${e.url}` : "";
      document.cookie = `${s}=${n || ""}${i}; path=${a}; ${o};`;
    } catch (s) {
      return Promise.reject(s);
    }
  }
  async deleteCookie(e) {
    try {
      document.cookie = `${e.key}=; Max-Age=0`;
    } catch (s) {
      return Promise.reject(s);
    }
  }
  async clearCookies() {
    try {
      const e = document.cookie.split(";") || [];
      for (const s of e)
        document.cookie = s.replace(/^ +/, "").replace(/=.*/, `=;expires=${(/* @__PURE__ */ new Date()).toUTCString()};path=/`);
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
  web: () => new Is()
});
const Fs = async (t) => new Promise((e, s) => {
  const n = new FileReader();
  n.onload = () => {
    const i = n.result;
    e(i.indexOf(",") >= 0 ? i.split(",")[1] : i);
  }, n.onerror = (i) => s(i), n.readAsDataURL(t);
}), Ns = (t = {}) => {
  const e = Object.keys(t);
  return Object.keys(t).map((i) => i.toLocaleLowerCase()).reduce((i, a, o) => (i[a] = t[e[o]], i), {});
}, Bs = (t, e = !0) => t ? Object.entries(t).reduce((n, i) => {
  const [a, o] = i;
  let c, u;
  return Array.isArray(o) ? (u = "", o.forEach((d) => {
    c = e ? encodeURIComponent(d) : d, u += `${a}=${c}&`;
  }), u.slice(0, -1)) : (c = e ? encodeURIComponent(o) : o, u = `${a}=${c}`), `${n}&${u}`;
}, "").substr(1) : null, rs = (t, e = {}) => {
  const s = Object.assign({ method: t.method || "GET", headers: t.headers }, e), i = Ns(t.headers)["content-type"] || "";
  if (typeof t.data == "string")
    s.body = t.data;
  else if (i.includes("application/x-www-form-urlencoded")) {
    const a = new URLSearchParams();
    for (const [o, c] of Object.entries(t.data || {}))
      a.set(o, c);
    s.body = a.toString();
  } else if (i.includes("multipart/form-data") || t.data instanceof FormData) {
    const a = new FormData();
    if (t.data instanceof FormData)
      t.data.forEach((c, u) => {
        a.append(u, c);
      });
    else
      for (const c of Object.keys(t.data))
        a.append(c, t.data[c]);
    s.body = a;
    const o = new Headers(s.headers);
    o.delete("content-type"), s.headers = o;
  } else (i.includes("application/json") || typeof t.data == "object") && (s.body = JSON.stringify(t.data));
  return s;
};
class qs extends ce {
  /**
   * Perform an Http request given a set of options
   * @param options Options to build the HTTP request
   */
  async request(e) {
    const s = rs(e, e.webFetchExtra), n = Bs(e.params, e.shouldEncodeUrlParams), i = n ? `${e.url}?${n}` : e.url, a = await fetch(i, s), o = a.headers.get("content-type") || "";
    let { responseType: c = "text" } = a.ok ? e : {};
    o.includes("application/json") && (c = "json");
    let u, d;
    switch (c) {
      case "arraybuffer":
      case "blob":
        d = await a.blob(), u = await Fs(d);
        break;
      case "json":
        u = await a.json();
        break;
      case "document":
      case "text":
      default:
        u = await a.text();
    }
    const f = {};
    return a.headers.forEach((h, p) => {
      f[p] = h;
    }), {
      data: u,
      headers: f,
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
  web: () => new qs()
});
var qt;
(function(t) {
  t.Dark = "DARK", t.Light = "LIGHT", t.Default = "DEFAULT";
})(qt || (qt = {}));
var jt;
(function(t) {
  t.StatusBar = "StatusBar", t.NavigationBar = "NavigationBar";
})(jt || (jt = {}));
class js extends ce {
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
  web: () => new js()
});
function Us(t) {
  return new DataView(Uint8Array.from(t).buffer);
}
function Vs(t) {
  return Array.from(new Uint8Array(t.buffer, t.byteOffset, t.byteLength));
}
function Hs(t) {
  return `0000${t.toString(16).padStart(4, "0")}-0000-1000-8000-00805f9b34fb`;
}
function Te(t) {
  const e = [];
  let s, n, i = 1, a = 0;
  for (s = 0; s < t.length; s++)
    n = t.charCodeAt(s), (n > 47 && n < 58 || n > 64 && n < 71 || n > 96 && n < 103) && (a = a << 4 ^ (n > 64 ? n + 9 : n) & 15, (i ^= 1) && e.push(a & 255));
  return Us(e);
}
function Ae(t) {
  return Vs(t).map((e) => {
    let s = e.toString(16);
    return s.length == 1 && (s = "0" + s), s;
  }).join("");
}
function Ks(t) {
  if (typeof t == "string")
    return t;
  if (typeof t == "number")
    return Hs(t);
  throw new Error("Invalid UUID");
}
function Ut(t) {
  const e = {};
  if (t)
    return t.forEach((s, n) => {
      e[n.toString()] = s;
    }), e;
}
function Vt(t) {
  if (t !== void 0) {
    if (typeof t == "string") {
      const e = Te(t);
      return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
    }
    return t instanceof DataView ? new Uint8Array(t.buffer, t.byteOffset, t.byteLength) : t;
  }
}
function Ue(t) {
  if (t !== void 0)
    return t instanceof DataView ? Ae(t) : Ae(new DataView(t.buffer, t.byteOffset, t.byteLength));
}
function rt(t) {
  if (typeof SharedArrayBuffer < "u" && t.buffer instanceof SharedArrayBuffer) {
    const s = new Uint8Array(t.buffer, t.byteOffset, t.byteLength).slice().buffer;
    return new DataView(s);
  }
  return t;
}
const k = oe("BluetoothLe", {
  web: () => Promise.resolve().then(() => Nn).then((t) => new t.BluetoothLeWeb())
}), Ws = () => {
  let t = Promise.resolve();
  return (e) => new Promise((s, n) => {
    t = t.then(() => e()).then(s).catch(n);
  });
};
function ot(t) {
  return t ? Ws() : (e) => e();
}
function A(t) {
  if (typeof t != "string")
    throw new Error(`Invalid UUID type ${typeof t}. Expected string.`);
  if (t = t.toLowerCase(), !(t.search(/^[0-9a-f]{8}\b-[0-9a-f]{4}\b-[0-9a-f]{4}\b-[0-9a-f]{4}\b-[0-9a-f]{12}$/) >= 0))
    throw new Error(`Invalid UUID format ${t}. Expected 128 bit string (e.g. "0000180d-0000-1000-8000-00805f9b34fb").`);
  return t;
}
class zs {
  constructor() {
    this.scanListener = null, this.eventListeners = /* @__PURE__ */ new Map(), this.queue = ot(!0);
  }
  enableQueue() {
    this.queue = ot(!0);
  }
  disableQueue() {
    this.queue = ot(!1);
  }
  async initialize(e) {
    await this.queue(async () => {
      await k.initialize(e);
    });
  }
  async isEnabled() {
    return await this.queue(async () => (await k.isEnabled()).value);
  }
  async requestEnable() {
    await this.queue(async () => {
      await k.requestEnable();
    });
  }
  async enable() {
    await this.queue(async () => {
      await k.enable();
    });
  }
  async disable() {
    await this.queue(async () => {
      await k.disable();
    });
  }
  async startEnabledNotifications(e) {
    await this.queue(async () => {
      var s;
      const n = "onEnabledChanged";
      await ((s = this.eventListeners.get(n)) === null || s === void 0 ? void 0 : s.remove());
      const i = await k.addListener(n, (a) => {
        e(a.value);
      });
      this.eventListeners.set(n, i), await k.startEnabledNotifications();
    });
  }
  async stopEnabledNotifications() {
    await this.queue(async () => {
      var e;
      const s = "onEnabledChanged";
      await ((e = this.eventListeners.get(s)) === null || e === void 0 ? void 0 : e.remove()), this.eventListeners.delete(s), await k.stopEnabledNotifications();
    });
  }
  async isLocationEnabled() {
    return await this.queue(async () => (await k.isLocationEnabled()).value);
  }
  async openLocationSettings() {
    await this.queue(async () => {
      await k.openLocationSettings();
    });
  }
  async openBluetoothSettings() {
    await this.queue(async () => {
      await k.openBluetoothSettings();
    });
  }
  async openAppSettings() {
    await this.queue(async () => {
      await k.openAppSettings();
    });
  }
  async setDisplayStrings(e) {
    await this.queue(async () => {
      await k.setDisplayStrings(e);
    });
  }
  async requestDevice(e) {
    return e = e ? this.validateRequestBleDeviceOptions(e) : void 0, await this.queue(async () => await k.requestDevice(e));
  }
  async requestLEScan(e, s) {
    e = this.validateRequestBleDeviceOptions(e), await this.queue(async () => {
      var n;
      await ((n = this.scanListener) === null || n === void 0 ? void 0 : n.remove()), this.scanListener = await k.addListener("onScanResult", (i) => {
        const a = Object.assign(Object.assign({}, i), { manufacturerData: this.convertObject(i.manufacturerData), serviceData: this.convertObject(i.serviceData), rawAdvertisement: i.rawAdvertisement ? this.convertValue(i.rawAdvertisement) : void 0 });
        s(a);
      }), await k.requestLEScan(e);
    });
  }
  async stopLEScan() {
    await this.queue(async () => {
      var e;
      await ((e = this.scanListener) === null || e === void 0 ? void 0 : e.remove()), this.scanListener = null, await k.stopLEScan();
    });
  }
  async getDevices(e) {
    if (!Array.isArray(e))
      throw new Error("deviceIds must be an array");
    return this.queue(async () => (await k.getDevices({ deviceIds: e })).devices);
  }
  async getConnectedDevices(e) {
    if (!Array.isArray(e))
      throw new Error("services must be an array");
    return e = e.map(A), this.queue(async () => (await k.getConnectedDevices({ services: e })).devices);
  }
  async getBondedDevices() {
    return this.queue(async () => (await k.getBondedDevices()).devices);
  }
  async connect(e, s, n) {
    await this.queue(async () => {
      var i;
      if (s) {
        const a = `disconnected|${e}`;
        await ((i = this.eventListeners.get(a)) === null || i === void 0 ? void 0 : i.remove());
        const o = await k.addListener(a, () => {
          s(e);
        });
        this.eventListeners.set(a, o);
      }
      await k.connect(Object.assign({ deviceId: e }, n));
    });
  }
  async createBond(e, s) {
    await this.queue(async () => {
      await k.createBond(Object.assign({ deviceId: e }, s));
    });
  }
  async isBonded(e) {
    return await this.queue(async () => (await k.isBonded({ deviceId: e })).value);
  }
  async disconnect(e) {
    await this.queue(async () => {
      await k.disconnect({ deviceId: e });
    });
  }
  async getServices(e) {
    return await this.queue(async () => (await k.getServices({ deviceId: e })).services);
  }
  async discoverServices(e) {
    await this.queue(async () => {
      await k.discoverServices({ deviceId: e });
    });
  }
  async getMtu(e) {
    return await this.queue(async () => (await k.getMtu({ deviceId: e })).value);
  }
  async requestConnectionPriority(e, s) {
    await this.queue(async () => {
      await k.requestConnectionPriority({ deviceId: e, connectionPriority: s });
    });
  }
  async readRssi(e) {
    return await this.queue(async () => {
      const n = await k.readRssi({ deviceId: e });
      return parseFloat(n.value);
    });
  }
  async read(e, s, n, i) {
    return s = A(s), n = A(n), await this.queue(async () => {
      const o = await k.read(Object.assign({
        deviceId: e,
        service: s,
        characteristic: n
      }, i));
      return this.convertValue(o.value);
    });
  }
  async write(e, s, n, i, a) {
    return s = A(s), n = A(n), this.queue(async () => {
      if (!i?.buffer)
        throw new Error("Invalid data.");
      let o = i;
      q.getPlatform() !== "web" && (o = Ae(i)), await k.write(Object.assign({
        deviceId: e,
        service: s,
        characteristic: n,
        value: o
      }, a));
    });
  }
  async writeWithoutResponse(e, s, n, i, a) {
    s = A(s), n = A(n), await this.queue(async () => {
      if (!i?.buffer)
        throw new Error("Invalid data.");
      let o = i;
      q.getPlatform() !== "web" && (o = Ae(i)), await k.writeWithoutResponse(Object.assign({
        deviceId: e,
        service: s,
        characteristic: n,
        value: o
      }, a));
    });
  }
  async readDescriptor(e, s, n, i, a) {
    return s = A(s), n = A(n), i = A(i), await this.queue(async () => {
      const c = await k.readDescriptor(Object.assign({
        deviceId: e,
        service: s,
        characteristic: n,
        descriptor: i
      }, a));
      return this.convertValue(c.value);
    });
  }
  async writeDescriptor(e, s, n, i, a, o) {
    return s = A(s), n = A(n), i = A(i), this.queue(async () => {
      if (!a?.buffer)
        throw new Error("Invalid data.");
      let c = a;
      q.getPlatform() !== "web" && (c = Ae(a)), await k.writeDescriptor(Object.assign({
        deviceId: e,
        service: s,
        characteristic: n,
        descriptor: i,
        value: c
      }, o));
    });
  }
  async startNotifications(e, s, n, i, a) {
    s = A(s), n = A(n), await this.queue(async () => {
      var o;
      const c = `notification|${e}|${s}|${n}`;
      await ((o = this.eventListeners.get(c)) === null || o === void 0 ? void 0 : o.remove());
      const u = await k.addListener(c, (d) => {
        i(this.convertValue(d?.value));
      });
      this.eventListeners.set(c, u), await k.startNotifications(Object.assign({
        deviceId: e,
        service: s,
        characteristic: n
      }, a));
    });
  }
  async stopNotifications(e, s, n) {
    s = A(s), n = A(n), await this.queue(async () => {
      var i;
      const a = `notification|${e}|${s}|${n}`;
      await ((i = this.eventListeners.get(a)) === null || i === void 0 ? void 0 : i.remove()), this.eventListeners.delete(a), await k.stopNotifications({
        deviceId: e,
        service: s,
        characteristic: n
      });
    });
  }
  validateRequestBleDeviceOptions(e) {
    return e = Object.assign({}, e), e.services && (e.services = e.services.map(A)), e.optionalServices && (e.optionalServices = e.optionalServices.map(A)), e.serviceData && q.getPlatform() !== "web" && (e.serviceData = e.serviceData.map((s) => Object.assign(Object.assign({}, s), { serviceUuid: A(s.serviceUuid), dataPrefix: Ue(s.dataPrefix), mask: Ue(s.mask) }))), e.manufacturerData && (q.getPlatform() !== "web" ? e.manufacturerData = e.manufacturerData.map((s) => Object.assign(Object.assign({}, s), { dataPrefix: Ue(s.dataPrefix), mask: Ue(s.mask) })) : e.manufacturerData = e.manufacturerData.map((s) => Object.assign(Object.assign({}, s), { dataPrefix: Vt(s.dataPrefix), mask: Vt(s.mask) }))), e;
  }
  convertValue(e) {
    return typeof e == "string" ? Te(e) : e === void 0 ? new DataView(new ArrayBuffer(0)) : e;
  }
  convertObject(e) {
    if (e === void 0)
      return;
    const s = {};
    for (const n of Object.keys(e))
      s[n] = this.convertValue(e[n]);
    return s;
  }
}
const we = new zs(), ct = 256, lt = 10, Gs = 4e3;
class os {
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
    e !== this.status && (this.status = e, this.statusFns.forEach((s) => s(e)));
  }
  emitRaw(e) {
    this.lastRaw = e;
    const s = { t: Date.now(), kg: e - this.tareKg };
    this.setStatus("live"), this.sampleFns.forEach((n) => n(s)), this.lostTimer && clearTimeout(this.lostTimer), this.lostTimer = setTimeout(() => this.setStatus("lost"), Gs);
  }
  clearLost() {
    this.lostTimer && clearTimeout(this.lostTimer), this.lostTimer = null;
  }
}
function Ht(t) {
  let e = "";
  for (let s = 0; s < t.byteLength; s++) e += t.getUint8(s).toString(16).padStart(2, "0") + " ";
  return e.trim();
}
function Kt(t, e) {
  let s = 0;
  for (; s < t.byteLength; ) {
    const n = t.getUint8(s);
    if (!n) break;
    if (t.getUint8(s + 1) === 255 && n >= 3) {
      const a = t.getUint8(s + 2) | t.getUint8(s + 3) << 8;
      if (e === void 0 || a === e) return new DataView(t.buffer, t.byteOffset + s + 4, n - 3);
    }
    s += n + 1;
  }
}
function Ys(t) {
  return t.byteLength < lt + 2 ? null : (t.getUint8(lt) << 8 | t.getUint8(lt + 1)) / 100;
}
class ve extends os {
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
    if (!q.isNativePlatform())
      throw new Error("Bluetooth scanning needs the Android build. Use the simulator in the browser.");
    if (await we.initialize({ androidNeverForLocation: !0 }), !await we.isEnabled().catch(() => !0))
      try {
        await we.requestEnable();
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
        await we.stopLEScan();
      } catch {
      }
      await new Promise((e) => setTimeout(e, 300)), this.restarts++;
    }
    this.setStatus("scanning"), this.scanning = !0, this.lastScanStart = Date.now(), await we.requestLEScan(
      { allowDuplicates: !0, scanMode: wt.SCAN_MODE_LOW_LATENCY },
      (e) => {
        const s = e.localName ?? e.device.name ?? "", n = e.manufacturerData ?? {}, i = Object.keys(n);
        let a = n[String(ct)] ?? n[ct.toString(16)];
        !a && /^(IF_|WH-|WEIHENG)/i.test(s) && i.length && (a = n[i[0]]), !a && e.rawAdvertisement && (a = Kt(e.rawAdvertisement, ct) ?? (/^IF_/i.test(s) ? Kt(e.rawAdvertisement) : void 0));
        const o = a ? Ys(a) : null, c = { id: e.device.deviceId, name: s, rssi: e.rssi ?? 0, keys: i.join(","), hex: a ? Ht(a) : e.rawAdvertisement ? Ht(e.rawAdvertisement).slice(0, 60) : "", kg: o, t: Date.now() };
        if (this.seen.set(c.id, c), this.onSeen(c), o !== null) {
          if (this.preferredId) {
            if (c.id !== this.preferredId) return;
          } else if (this.activeId && c.id !== this.activeId) return;
          this.activeId !== c.id && (this.activeId = c.id, this.activeName = s || c.id, this.onDevice(c.id, this.activeName)), this.lastPacketAt = Date.now(), this.emitRaw(o);
        }
      }
    );
  }
  async stop() {
    if (this.healTimer && (clearInterval(this.healTimer), this.healTimer = null), this.scanning)
      try {
        await we.stopLEScan();
      } catch {
      }
    this.scanning = !1, this.clearLost(), this.setStatus("idle");
  }
}
class Js extends os {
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
    const e = this.effort !== 0 ? this.effort * (1 - this.fatigue) : 0;
    this.current += (e - this.current) * 0.25, this.effort !== 0 ? this.fatigue = Math.min(0.6, this.fatigue + 15e-4) : this.fatigue = Math.max(0, this.fatigue - 0.01);
    const s = (Math.random() - 0.5) * Math.max(0.3, Math.abs(this.current) * 0.03), n = Math.round((this.current + s) * 100) / 100;
    this.emitRaw(n);
  }
}
const Xs = { both: "", left: "Left", right: "Right", altLR: "Alt L→R", altRL: "Alt R→L" }, Zs = { complete: "", concentric: "Concentric", eccentric: "Eccentric" };
function De(t, e, s, n, i, a) {
  const o = [n?.trim() ?? "", Xs[e] ?? "", Zs[s ?? "complete"] ?? "", (i ?? 0) > 1 ? `${i} links` : "", a ? `+${a} kg` : ""].filter(Boolean);
  return o.length ? `${t} — ${o.join(", ")}` : t;
}
function Le(t, e, s, n, i, a) {
  const o = s ?? "complete", c = n?.trim() ?? "", u = (i ?? 0) > 1 ? i : 0, d = a ?? 0;
  let f = o === "complete" && !c && !u && !d ? `${t}|${e}` : `${t}|${e}|${o}`;
  return (c || u || d) && (f += `|${c}`), (u || d) && (f += `|${u}L`), d && (f += `|${d}E`), f;
}
function cs(t, e, s, n, i, a, o) {
  return t.exercise === e && t.side === s && (t.contraction ?? "complete") === (n ?? "complete") && (t.handle ?? "") === (i?.trim() ?? "") && Math.max(1, t.links ?? 1) === Math.max(1, a ?? 1) && (t.extKg ?? 0) === (o ?? 0);
}
function $e(t) {
  return t.manualReps && t.manualReps > 0 ? Math.round(t.manualReps) : 1;
}
function ye(t) {
  return t.performedAt ?? t.startedAt;
}
function bt(t, e) {
  if (e !== "altLR" && e !== "altRL") return t;
  const s = e === "altLR" ? "left" : "right", n = s === "left" ? "right" : "left";
  if (t.some((a) => a.sign === -1)) {
    const a = t[0]?.sign ?? 1;
    return t.map((o) => ({ ...o, side: (o.sign ?? 1) === a ? s : n }));
  }
  return t.map((a, o) => ({ ...a, side: o % 2 === 0 ? s : n }));
}
function Qs(t) {
  const e = {};
  for (const s of ["left", "right"]) {
    const n = t.filter((o) => o.side === s);
    if (!n.length) continue;
    const i = n.reduce((o, c) => o + (c.output ?? 0), 0), a = n.reduce((o, c) => o + c.durationS, 0);
    e[s] = { reps: n.length, peak: B(Math.max(...n.map((o) => o.peak))), avg: B(a > 0 ? i / a : 0), output: B(i) };
  }
  return e;
}
const ze = 2;
class en {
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
    for (const s of this.samples) s.kg > e && (e = s.kg);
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
    const s = this.samples;
    if (s.length < 3) return null;
    const n = ls(s);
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
      durationS: s[s.length - 1].t,
      samples: s,
      ...n,
      sides: e.side === "altLR" || e.side === "altRL" ? Qs(bt(Xe(s, void 0, { bipolar: !!e.offsetKg }), e.side)) : void 0,
      reps: bt(Xe(s, void 0, { bipolar: !!e.offsetKg && (e.side === "altLR" || e.side === "altRL") }), e.side)
    };
  }
}
function ls(t) {
  let e = 0, s = 0, n = 0, i = 0;
  for (let u = 0; u < t.length; u++) {
    i = Math.min(i, t[u].kg);
    const d = Math.max(0, t[u].kg);
    e = Math.max(e, d), s += d, u > 0 && (n += d * (t[u].t - t[u - 1].t));
  }
  const a = s / t.length, o = t.filter((u) => u.kg > ze);
  let c = 0;
  if (o.length >= 10) {
    const u = Math.max(3, Math.floor(o.length * 0.2)), d = Math.max(...o.slice(0, u).map((h) => h.kg)), f = Math.max(...o.slice(-u).map((h) => h.kg));
    c = d > 0 ? Math.max(0, (d - f) / d * 100) : 0;
  }
  return { peak: B(e), avg: B(a), output: B(n), inroad: B(c), low: B(i) };
}
let us = {};
function tn(t) {
  us = t;
}
function Xe(t, e = us, s = {}) {
  if (t.length < 5) return [];
  if (s.bipolar) {
    const i = ut(t, e, 1), a = ut(t.map((c) => ({ t: c.t, kg: -c.kg })), e, -1), o = [...i, ...a].sort((c, u) => c.startS - u.startS).map((c, u) => ({ ...c, index: u + 1 }));
    return o.length >= 2 ? o : [];
  }
  const n = ut(t, e, 1);
  return n.length >= 2 ? n : [];
}
function ut(t, e, s) {
  const n = Math.max(...t.map((L) => L.kg));
  if (n < ze * 2) return [];
  const i = e.refKg && e.refKg > 0 ? e.refKg : n, a = (e.startPct ?? 35) / 100, o = Math.min((e.endPct ?? 20) / 100, a * 0.95), c = e.minS ?? 0.6, u = Math.max(ze, i * a), d = Math.max(ze * 0.5, i * o), f = [];
  let h = !1, p = 0, g = 0, v = 0, w = 0, x = 0;
  const $ = (L) => {
    L - p >= c && f.push({ index: f.length + 1, peak: B(g), peakT: B(v), startS: B(p), endS: B(L), durationS: B(L - p), output: B(w), sign: s });
  };
  for (const L of t)
    !h && L.kg >= u ? (h = !0, p = L.t, g = L.kg, v = L.t, w = 0, x = L.t) : h && (L.kg > g && (g = L.kg, v = L.t), w += Math.max(0, L.kg) * (L.t - x), x = L.t, L.kg <= d && ($(L.t), h = !1));
  return h && $(t[t.length - 1].t), f;
}
function sn(t) {
  if (t.length < 6) return null;
  const e = t.slice(-Math.max(3, Math.floor(t.length / 3)));
  return B(e.reduce((s, n) => s + n.peak, 0) / e.length);
}
function B(t) {
  return Math.round(t * 100) / 100;
}
class ds {
  constructor(e) {
    this.canvas = e, this.dpr = Math.max(1, window.devicePixelRatio || 1), this.opts = { windowS: 60, zone: null, ghost: null, marks: [] }, this.last = null, this.ctx = e.getContext("2d"), this.resize(), new ResizeObserver(() => this.resize()).observe(e.parentElement ?? e);
  }
  resize() {
    const e = this.canvas.parentElement ?? this.canvas, s = e.clientWidth || 320, i = getComputedStyle(e).getPropertyValue("--chart-fill").trim() === "1" ? Math.max(140, e.clientHeight - 12) : Math.max(220, Math.min(380, Math.round(s * 0.6)));
    this.canvas.width = s * this.dpr, this.canvas.height = i * this.dpr, this.canvas.style.width = `${s}px`, this.canvas.style.height = `${i}px`, this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0), this.last && this.render(...this.last);
  }
  draw(e, s, n) {
    this.last = [e, s, n], this.render(e, s, n);
  }
  render(e, s, n) {
    const { ctx: i } = this, a = this.canvas.width / this.dpr, o = this.canvas.height / this.dpr, c = 42, u = 12, d = 12, f = 24, h = a - c - u, p = o - d - f, g = getComputedStyle(document.getElementById("view-force") ?? document.documentElement), v = g.getPropertyValue("--muted").trim() || "#888", w = g.getPropertyValue("--grid").trim() || "#333", x = g.getPropertyValue("--accent").trim() || "#e8552f", $ = g.getPropertyValue("--ghost").trim() || "#7a7a7a", L = g.getPropertyValue("--zone").trim() || "rgba(60,180,90,0.18)";
    i.clearRect(0, 0, a, o);
    const F = Math.max(this.opts.windowS, Math.ceil(s / 10) * 10 || 10), l = this.opts.ghost ?? [];
    let m = 10;
    for (const y of e) m = Math.max(m, y.kg);
    for (const y of l) m = Math.max(m, y.kg);
    this.opts.zone && (m = Math.max(m, this.opts.zone.hi)), m = Wt(m * 1.1);
    let M = 0;
    for (const y of e) M = Math.min(M, y.kg);
    for (const y of l) M = Math.min(M, y.kg);
    M < 0 && (M = -Wt(-M * 1.1));
    const U = m - M, b = (y) => c + y / F * h, E = (y) => d + p - (y - M) / U * p;
    if (this.opts.zone) {
      i.fillStyle = L;
      const y = E(this.opts.zone.hi), O = E(this.opts.zone.lo);
      i.fillRect(c, y, h, O - y);
    }
    i.strokeStyle = w, i.lineWidth = 1, i.fillStyle = v, i.font = "11px system-ui, sans-serif", i.textAlign = "right", i.textBaseline = "middle";
    const H = m / 5;
    for (let y = 0; y <= m + 1e-6; y += H) {
      const O = E(y);
      i.beginPath(), i.moveTo(c, O), i.lineTo(a - u, O), i.stroke(), i.fillText(y.toFixed(0), c - 6, O);
    }
    for (let y = -H; y >= M - 1e-6; y -= H) {
      const O = E(y);
      i.beginPath(), i.moveTo(c, O), i.lineTo(a - u, O), i.stroke(), i.fillText(y.toFixed(0), c - 6, O);
    }
    M < 0 && (i.save(), i.strokeStyle = v, i.lineWidth = 1.5, i.beginPath(), i.moveTo(c, E(0)), i.lineTo(a - u, E(0)), i.stroke(), i.restore()), i.textAlign = "center", i.textBaseline = "top";
    const ee = F <= 30 ? 5 : F <= 90 ? 10 : 30;
    for (let y = 0; y <= F; y += ee) {
      const O = b(y);
      i.beginPath(), i.moveTo(O, d), i.lineTo(O, d + p), i.stroke(), i.fillText(nn(y), O, d + p + 6);
    }
    if (this.opts.marks?.length) {
      i.strokeStyle = $, i.setLineDash([3, 4]);
      for (const y of this.opts.marks)
        i.beginPath(), i.moveTo(b(y), d), i.lineTo(b(y), d + p), i.stroke();
      i.setLineDash([]);
    }
    if (l.length > 1 && (i.strokeStyle = $, i.lineWidth = 1.5, i.globalAlpha = 0.55, i.beginPath(), l.forEach((y, O) => O ? i.lineTo(b(y.t), E(y.kg)) : i.moveTo(b(y.t), E(y.kg))), i.stroke(), i.globalAlpha = 1), e.length > 1) {
      i.strokeStyle = x, i.lineWidth = 2.5, i.lineJoin = "round", i.beginPath(), e.forEach((K, ie) => ie ? i.lineTo(b(K.t), E(K.kg)) : i.moveTo(b(K.t), E(K.kg))), i.stroke();
      const y = e[e.length - 1];
      i.lineTo(b(y.t), E(0)), i.lineTo(b(e[0].t), E(0)), i.closePath(), i.fillStyle = x, i.globalAlpha = 0.12, i.fill(), i.globalAlpha = 1;
      const O = this.opts.peaks ?? [];
      if (O.length) {
        const K = Math.max(...O.map((ie) => ie.kg));
        i.font = "bold 11px system-ui, sans-serif", i.textAlign = "center", i.textBaseline = "bottom";
        for (const ie of O) {
          const Rt = b(ie.t), Mt = E(ie.kg);
          i.fillStyle = ie.kg === K ? x : "#ecebe6", i.beginPath(), i.arc(Rt, Mt, 3.5, 0, Math.PI * 2), i.fill();
          const Tt = ie.kg.toFixed(0), je = i.measureText(Tt).width + 8, At = Math.min(Math.max(Rt, c + je / 2), c + h - je / 2), _t = Math.max(d + 14, Mt - 6);
          i.fillStyle = ie.kg === K ? x : "rgba(40,42,48,0.92)", i.fillRect(At - je / 2, _t - 14, je, 14), i.fillStyle = "#fff", i.fillText(Tt, At, _t - 1);
        }
        i.textAlign = "left", i.textBaseline = "alphabetic";
      }
      i.fillStyle = x, i.beginPath(), i.arc(b(y.t), E(y.kg), 4, 0, Math.PI * 2), i.fill();
    } else n > 0 && (i.fillStyle = x, i.beginPath(), i.arc(b(0), E(n), 4, 0, Math.PI * 2), i.fill());
  }
}
function Wt(t) {
  const e = [10, 20, 25, 50, 75, 100, 150, 200, 250, 300, 400, 500];
  for (const s of e) if (t <= s) return s;
  return Math.ceil(t / 100) * 100;
}
function nn(t) {
  const e = Math.floor(t / 60), s = t % 60;
  return `${e}:${s.toString().padStart(2, "0")}`;
}
function Fe(t, e = {}) {
  const s = e.hold ?? 10, n = e.rest ?? 20, i = e.reps ?? 6, a = e.ramp ?? 5, o = e.total ?? 60;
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
        label: `Ramp ${a}s + hold ${s}s`,
        describe: "Build to max over the ramp, then hold it. Joint-friendly way to reach peak force.",
        phases: [
          { name: "Get ready", seconds: 3, cue: "rest" },
          { name: "Build up", seconds: a, cue: "ramp" },
          { name: "HOLD", seconds: s, cue: "work" },
          { name: "Release", seconds: 3, cue: "rest" }
        ]
      };
    case "repeaters":
      return {
        id: t,
        label: `Repeaters ${i}×(${s}s on/${n}s off)`,
        describe: "Repeated holds. Per-rep peaks give the fatigue curve; long sets give critical force.",
        phases: [{ name: "Get ready", seconds: 3, cue: "rest" }, { name: "PULL", seconds: s, cue: "work" }, { name: "Rest", seconds: n, cue: "rest" }],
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
      return Fe("free");
  }
}
function hs(t) {
  if (!t.repeat || t.phases.length < 2) return t.phases;
  const [e, ...s] = t.phases, n = [e];
  for (let i = 0; i < t.repeat; i++)
    for (const a of s)
      i === t.repeat - 1 && a === s[s.length - 1] && a.cue === "rest" || n.push({ ...a, name: s.length > 1 && a.cue !== "rest" ? `${a.name} ${i + 1}/${t.repeat}` : a.name });
  return n;
}
class an {
  constructor() {
    this.timeline = [], this.idx = -1, this.phaseStart = 0, this.timer = null, this.running = !1, this.onPhase = () => {
    }, this.onTick = () => {
    }, this.onDone = () => {
    };
  }
  start(e) {
    this.timeline = hs(e), this.idx = -1, this.running = !0, this.next(), this.timer = setInterval(() => this.tick(), 100);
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
    const s = e.seconds - (Date.now() - this.phaseStart) / 1e3;
    s <= 0 ? this.next() : this.onTick(s, e);
  }
}
var zt;
(function(t) {
  t[t.Flush = 0] = "Flush", t[t.Add = 1] = "Add";
})(zt || (zt = {}));
const Ve = oe("TextToSpeech", {
  web: () => Promise.resolve().then(() => qn).then((t) => new t.TextToSpeechWeb())
}), He = q.isNativePlatform();
let dt = null;
function rn() {
  return dt || (dt = new (window.AudioContext || window.webkitAudioContext)()), dt;
}
function le(t = 880, e = 120, s = 0.25) {
  try {
    const n = rn(), i = n.createOscillator(), a = n.createGain();
    i.frequency.value = t, i.type = "sine", a.gain.value = s, i.connect(a), a.connect(n.destination), i.start(), a.gain.exponentialRampToValueAtTime(1e-4, n.currentTime + e / 1e3), i.stop(n.currentTime + e / 1e3);
  } catch {
  }
}
const z = {
  go: () => le(1200, 220, 0.3),
  rest: () => le(500, 220, 0.25),
  tick: () => le(900, 60, 0.15),
  done: () => {
    le(1e3, 120), setTimeout(() => le(1300, 160), 140), setTimeout(() => le(1600, 220), 320);
  },
  inZone: () => le(1e3, 50, 0.1),
  outZone: () => le(300, 120, 0.2)
};
class on {
  constructor() {
    if (this.enabled = !0, this.onSpeak = () => {
    }, this.lastSpoke = 0, this.lastText = "", this.keep = [], this.voice = null, this.busySince = 0, this.nativeBusy = !1, this.rate = 1.2, this.pitch = 1, "speechSynthesis" in window) {
      const e = () => {
        const s = speechSynthesis.getVoices();
        this.voice = s.find((n) => /^en/i.test(n.lang) && /google|english/i.test(n.name)) ?? s.find((n) => /^en/i.test(n.lang)) ?? null;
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
    if (He) return this.nativeBusy;
    try {
      return speechSynthesis.speaking || speechSynthesis.pending ? (this.busySince || (this.busySince = Date.now()), Date.now() - this.busySince > 4e3 ? (this.reset(), !1) : !0) : (this.busySince = 0, !1);
    } catch {
      return !1;
    }
  }
  /** Hard reset of the engine. */
  reset() {
    if (He) {
      Ve.stop().catch(() => {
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
    if (He)
      try {
        return `${(await Ve.getSupportedVoices()).voices.length} native voices`;
      } catch {
        return "native TTS unavailable";
      }
    if (!("speechSynthesis" in window)) return "no speech engine in this browser — open in Chrome";
    const e = speechSynthesis.getVoices().length;
    return e ? `${e} voices` : "no voices installed";
  }
  say(e, s = !1, n = !1) {
    if (!this.enabled) return;
    if (this.onSpeak(e), He) {
      if (this.nativeBusy && !s) return;
      this.nativeBusy = !0, (s ? Ve.stop().catch(() => {
      }) : Promise.resolve()).then(() => Ve.speak({ text: e, lang: "en-US", rate: this.rate, pitch: this.pitch, volume: 1, category: "ambient" })).catch(() => {
      }).finally(() => {
        this.nativeBusy = !1;
      });
      return;
    }
    if (!("speechSynthesis" in window)) return;
    const i = Date.now();
    if (!(!s && !n && (i - this.lastSpoke < 1800 || e === this.lastText)))
      try {
        s && speechSynthesis.cancel(), speechSynthesis.resume();
        const a = new SpeechSynthesisUtterance(e);
        a.rate = this.rate, a.pitch = this.pitch, a.lang = "en-US", this.voice && (a.voice = this.voice), this.keep.push(a), this.keep.length > 8 && this.keep.shift(), a.onend = () => {
          const o = this.keep.indexOf(a);
          o >= 0 && this.keep.splice(o, 1);
        }, speechSynthesis.speak(a), this.lastSpoke = i, this.lastText = e;
      } catch {
      }
  }
}
function cn(t) {
  const e = Math.floor(t / 60), s = t % 60;
  return s === 0 && e > 0 ? e === 1 ? "1 minute" : `${e} minutes` : String(s);
}
const Gt = oe("KeepAwake", {
  web: () => Promise.resolve().then(() => Un).then((t) => new t.KeepAwakeWeb())
}), fs = oe("Preferences", {
  web: () => Promise.resolve().then(() => Hn).then((t) => new t.PreferencesWeb())
}), Oe = "ufl.sets.v1", Ke = "ufl.max.v1", ht = "ufl.exercises.v1", ps = [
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
function ln(t) {
  return /^SR\b|self.?resisted/i.test(t) ? "self-resisted" : "iso";
}
async function ft(t, e) {
  try {
    const s = q.isNativePlatform() ? (await fs.get({ key: t })).value : localStorage.getItem(t);
    return s ? JSON.parse(s) : e;
  } catch {
    return e;
  }
}
async function ae(t, e) {
  const s = JSON.stringify(e);
  q.isNativePlatform() ? await fs.set({ key: t, value: s }) : localStorage.setItem(t, s);
}
const I = {
  async sets() {
    return ft(Oe, []);
  },
  async saveSet(t) {
    const e = await this.sets();
    e.push(t), await ae(Oe, e.slice(-500));
  },
  async updateSet(t) {
    const e = await this.sets(), s = e.findIndex((n) => n.id === t.id);
    s >= 0 ? e[s] = t : e.push(t), await ae(Oe, e);
  },
  async deleteSet(t) {
    const e = await this.sets();
    await ae(Oe, e.filter((s) => s.id !== t));
  },
  async maxes() {
    return ft(Ke, {});
  },
  async setMax(t, e) {
    const s = await this.maxes();
    s[t] = { kg: e, at: Date.now() }, await ae(Ke, s);
  },
  async deleteMax(t) {
    const e = await this.maxes();
    delete e[t], await ae(Ke, e);
  },
  async exercises() {
    return ft(ht, ps);
  },
  /** Rename an exercise in every stored set and max (and the local list). */
  async renameExercise(t, e) {
    const s = await this.sets();
    for (const o of s) o.exercise === t && (o.exercise = e);
    await ae(Oe, s);
    const n = await this.maxes(), i = {};
    for (const [o, c] of Object.entries(n)) {
      const [u, ...d] = o.split("|"), f = [u === t ? e : u, ...d].join("|");
      (!i[f] || i[f].kg < c.kg) && (i[f] = c);
    }
    await ae(Ke, i);
    const a = await this.exercises();
    if (a.includes(t)) {
      const o = a.map((c) => c === t ? e : c);
      await ae(ht, [...new Set(o)]);
    }
  },
  async saveExercises(t) {
    await ae(ht, t);
  }
};
function un(t) {
  t.CapacitorUtils.Synapse = new Proxy(
    {},
    {
      get(e, s) {
        return new Proxy({}, {
          get(n, i) {
            return (a, o, c) => {
              const u = t.Capacitor.Plugins[s];
              if (u === void 0) {
                c(new Error(`Capacitor plugin ${s} not found`));
                return;
              }
              if (typeof u[i] != "function") {
                c(new Error(`Method ${i} not found in Capacitor plugin ${s}`));
                return;
              }
              (async () => {
                try {
                  const d = await u[i](a);
                  o(d);
                } catch (d) {
                  c(d);
                }
              })();
            };
          }
        });
      }
    }
  );
}
function dn(t) {
  t.CapacitorUtils.Synapse = new Proxy(
    {},
    {
      get(e, s) {
        return t.cordova.plugins[s];
      }
    }
  );
}
function hn(t = !1) {
  typeof window > "u" || (window.CapacitorUtils = window.CapacitorUtils || {}, window.Capacitor !== void 0 && !t ? un(window) : window.cordova !== void 0 && dn(window));
}
var xt;
(function(t) {
  t.Documents = "DOCUMENTS", t.Data = "DATA", t.Library = "LIBRARY", t.Cache = "CACHE", t.External = "EXTERNAL", t.ExternalStorage = "EXTERNAL_STORAGE", t.ExternalCache = "EXTERNAL_CACHE", t.LibraryNoCloud = "LIBRARY_NO_CLOUD", t.Temporary = "TEMPORARY";
})(xt || (xt = {}));
var Ze;
(function(t) {
  t.UTF8 = "utf8", t.ASCII = "ascii", t.UTF16 = "utf16";
})(Ze || (Ze = {}));
const fn = oe("Filesystem", {
  web: () => Promise.resolve().then(() => Wn).then((t) => new t.FilesystemWeb())
});
hn();
const pn = oe("Share", {
  web: () => Promise.resolve().then(() => Gn).then((t) => new t.ShareWeb())
});
function gn(t) {
  const e = ["id", "date_performed", "recorded_at", "exercise", "side", "contraction", "handle", "links", "external_kg", "offset_kg", "lowest_kg", "left_peak", "right_peak", "left_reps", "right_reps", "mode", "duration_s", "peak_kg", "avg_kg", "output_kgs", "inroad_pct", "reps", "auto_reps", "rep_peaks"], s = t.map((n) => [
    n.id,
    Ne(ye(n)),
    new Date(n.startedAt).toISOString(),
    pt(n.exercise),
    n.side,
    n.contraction ?? "complete",
    pt(n.handle ?? ""),
    n.links ?? 0,
    n.extKg ?? 0,
    n.offsetKg ?? 0,
    n.low ?? 0,
    n.sides?.left?.peak ?? "",
    n.sides?.right?.peak ?? "",
    n.sides?.left?.reps ?? "",
    n.sides?.right?.reps ?? "",
    n.mode,
    n.durationS.toFixed(1),
    n.peak,
    n.avg,
    n.output,
    n.inroad,
    $e(n),
    n.reps?.length ?? 0,
    pt((n.reps ?? []).map((i) => i.peak).join(" "))
  ].join(","));
  return [e.join(","), ...s].join(`
`);
}
function mn(t) {
  return ["t_s,kg", ...t.samples.map((e) => `${e.t.toFixed(2)},${e.kg.toFixed(2)}`)].join(`
`);
}
function pt(t) {
  return `"${t.replace(/"/g, '""')}"`;
}
async function kt(t, e, s) {
  if (q.isNativePlatform()) {
    const o = await fn.writeFile({ path: t, data: e, directory: xt.Cache, encoding: Ze.UTF8 });
    await pn.share({ title: t, files: [o.uri] });
    return;
  }
  const n = new Blob([e], { type: s }), i = URL.createObjectURL(n), a = document.createElement("a");
  a.href = i, a.download = t, document.body.appendChild(a), a.click(), setTimeout(() => {
    URL.revokeObjectURL(i), a.remove();
  }, 500);
}
function Ne(t) {
  const e = new Date(t);
  return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
}
class vn {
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
function Q() {
  return window.GymLog ?? null;
}
function gs(t) {
  return {
    id: `fl-${t.id}`,
    date: Ne(ye(t)),
    exercise: De(t.exercise, t.side, t.contraction, t.handle, t.links, t.extKg),
    kg: t.peak,
    reps: $e(t),
    variation: ln(t.exercise),
    at: t.startedAt,
    dur: t.durationS,
    note: [t.sides ? [t.sides.left ? `L peak ${t.sides.left.peak}` : "", t.sides.right ? `R peak ${t.sides.right.peak}` : ""].filter(Boolean).join(" · ") : "", t.extKg ? `external load ${t.extKg} kg` : "", t.offsetKg ? `offset ${t.offsetKg} kg` : "", t.mode, t.note].filter(Boolean).join(" · ")
  };
}
function yn() {
  const t = Q();
  if (t)
    for (const e of ps) t.addExercise(e);
}
let J = null;
const ms = /* @__PURE__ */ new Map();
function wn(t) {
  ms.get(t)?.();
}
function ge(t) {
  return t.replace(/[&<>"']/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[e]);
}
function gt(t, e) {
  t.classList.add("picker-hidden");
  const s = document.createElement("button");
  s.type = "button", s.className = "picker-btn", t.insertAdjacentElement("afterend", s);
  const n = () => {
    const i = t.value;
    s.textContent = i || (e.allOption?.label ?? "Choose…"), s.disabled = t.disabled;
  };
  return n(), new MutationObserver(n).observe(t, { attributes: !0, childList: !0 }), t.addEventListener("change", n), s.onclick = () => Yt(t, e, n), ms.set(t, () => Yt(t, e, n)), n;
}
function Yt(t, e, s) {
  Re();
  const n = document.getElementById("view-force") ?? document.body;
  J = document.createElement("div"), J.className = "picker-overlay", J.innerHTML = `<div class="picker-panel">
    <div class="picker-head"><input type="text" class="picker-search" placeholder="Search exercises…" autocomplete="off" /><button type="button" class="sm ghost picker-close">✕</button></div>
    <div class="picker-list"></div>
  </div>`, n.appendChild(J);
  const i = J.querySelector(".picker-search"), a = J.querySelector(".picker-list"), o = (u) => {
    t.value = u, t.dispatchEvent(new Event("change", { bubbles: !0 })), s(), Re();
  }, c = () => {
    const u = i.value.trim().toLowerCase(), d = e.recent().filter((g) => !u || g.toLowerCase().includes(u)), f = e.all().filter((g) => !d.includes(g) && (!u || g.toLowerCase().includes(u))).sort((g, v) => g.localeCompare(v));
    let h = "";
    e.allOption && (!u || e.allOption.label.toLowerCase().includes(u)) && (h += `<button type="button" class="picker-item" data-v="${ge(e.allOption.value)}">${ge(e.allOption.label)}</button>`), d.length && (h += '<div class="picker-group">Recent in Force Lab</div>' + d.map((g) => `<button type="button" class="picker-item" data-v="${ge(g)}">${ge(g)}</button>`).join("")), f.length && (h += `<div class="picker-group">${d.length ? "All exercises" : "Exercises"}</div>` + f.map((g) => `<button type="button" class="picker-item" data-v="${ge(g)}">${ge(g)}</button>`).join(""));
    const p = i.value.trim();
    p && e.onCreate && !e.all().some((g) => g.toLowerCase() === p.toLowerCase()) && (h += `<button type="button" class="picker-item picker-create" data-create="1">+ Create "${ge(p)}"</button>`), h || (h = '<div class="picker-group">No match</div>'), a.innerHTML = h, a.querySelectorAll(".picker-item").forEach((g) => {
      g.onclick = async () => {
        if (g.dataset.create) {
          const v = i.value.trim();
          await e.onCreate(v) && o(v);
          return;
        }
        o(g.dataset.v);
      };
    });
  };
  i.oninput = c, i.onkeydown = (u) => {
    u.key === "Escape" && Re(), u.key === "Enter" && a.querySelector(".picker-item")?.click();
  }, J.querySelector(".picker-close").onclick = Re, J.onclick = (u) => {
    u.target === J && Re();
  }, c(), setTimeout(() => i.focus(), 50);
}
function Re() {
  J?.remove(), J = null;
}
const r = (t) => document.getElementById(t);
let _ = null, W = null, Qe = 0, P = [], j = [], de = null, he = 0, te = 0, be = null, V = !0, _e = localStorage.getItem("ufl.ghostOn") !== "0", We = null;
const Ce = (t, e) => localStorage.getItem(t) ?? e;
let Ge = Math.max(1, Number(Ce("ufl.calloutEvery", "5"))), St = Ce("ufl.calloutOn", "1") === "1", Et = Ce("ufl.secBeep", "0") === "1", Lt = Ce("ufl.secCount", "0") === "1", Ye = null, mt = -1;
const C = new on(), N = new en(), re = new an(), G = new ds(r("chart")), Me = r("progressChart"), bn = {
  countdown: [{ key: "total", label: "seconds", def: 60 }],
  ramp: [{ key: "ramp", label: "ramp s", def: 5 }, { key: "hold", label: "hold s", def: 10 }],
  repeaters: [{ key: "reps", label: "reps", def: 6 }, { key: "hold", label: "on s", def: 10 }, { key: "rest", label: "off s", def: 20 }],
  offset: [{ key: "steady", label: "steady for s", def: 5 }, { key: "tol", label: "± kg", def: 0.5 }]
};
let qe = null;
function xn(t, e) {
  qe = { active: !0, t0: 0, lo: 0, hi: 0, sum: 0, n: 0, steady: t, tol: e, spoken: -1 }, Z("rest", "Hang still…", ""), C.say("Hang from the scale and stay still", !0);
}
function kn(t) {
  const e = qe;
  if (!e || !e.active) return;
  const s = Date.now();
  if (e.n === 0 || t < e.lo - e.tol || t > e.hi + e.tol || t < 1) {
    const o = e.n > 0 && (s - e.t0) / 1e3 >= 1;
    e.t0 = s, e.lo = t, e.hi = t, e.sum = t, e.n = t >= 1 ? 1 : 0, e.spoken = -1, Z("rest", t < 1 ? "Hang from the scale…" : "Moved — hold still", ""), o && C.say("Moved. Hold still", !0);
    return;
  }
  e.lo = Math.min(e.lo, t), e.hi = Math.max(e.hi, t), e.sum += t, e.n++;
  const n = (s - e.t0) / 1e3, i = Math.max(0, e.steady - n);
  Z("rest", `Steady ${t.toFixed(1)} kg`, `${i.toFixed(1)}`);
  const a = Math.ceil(i);
  if (a !== e.spoken && a > 0 && (e.spoken = a, C.say(String(a), !0), V && z.tick()), n >= e.steady) {
    e.active = !1;
    const o = Math.round(e.sum / e.n * 10) / 10;
    V && z.go(), C.say(`Offset ${o.toFixed(1)} kilograms?`, !0), confirm(`Steady for ${e.steady}s at ${o.toFixed(1)} kg.
Use ${o.toFixed(1)} kg as the offset for ${r("exercise").value}?`) ? (r("offsetKg").value = o.toFixed(1), localStorage.setItem(`ufl.offset.${r("exercise").value}`, String(o)), Z("rest", `Offset set: ${o.toFixed(1)} kg`, "")) : Z("rest", "Offset not changed", ""), vs();
  }
}
function vs() {
  qe = null, r("btnStop").classList.add("hidden"), r("btnStart").classList.remove("hidden"), Pe(!1);
}
function Jt() {
  const t = r("repStart").value || "35", e = r("repEnd").value || "20", s = r("repMinS").value || "0.6", n = r("repRef").value, i = r("repStart").value || r("repEnd").value || r("repMinS").value || n !== "set";
  r("repDetSummary").textContent = `${t} % / ${e} % / ${s} s · of ${n === "best" ? "best" : n === "last" ? "last set" : "set peak"}${i ? "" : " (default)"}`;
}
function Sn(t) {
  const e = (o) => {
    const c = Number(r(o).value);
    return c > 0 ? c : void 0;
  }, s = r("repRef").value, n = t.reduce((o, c) => Math.max(o, c.peak), 0), i = t.length ? t[t.length - 1] : null, a = s === "best" ? n : s === "last" ? i?.peak ?? 0 : 0;
  tn({ startPct: e("repStart"), endPct: e("repEnd"), minS: e("repMinS"), refKg: a > 0 ? a : void 0 });
}
function et() {
  const t = r("handle").value;
  return t === "__custom" ? "" : t;
}
function Be() {
  return Math.max(1, Math.floor(Number(r("links").value) || 1));
}
let ys = 0;
function fe() {
  return Math.max(0, Math.round((Number(r("offsetKg").value) || 0) * 10) / 10);
}
function tt() {
  return Math.max(0, Math.round((Number(r("extKg").value) || 0) * 2) / 2);
}
function me() {
  const t = r("exercise").value || "Choose exercise", e = r("side").value, s = r("protocol").value, n = r("contraction").value;
  r("hdrExName").textContent = r("exercise").value ? De(t, e, n, et(), Be(), tt()) : t, r("hdrExMeta").textContent = s;
}
async function En(t, e) {
  const s = Q();
  if (s) {
    if (!s.renameExercise(t, e)) return;
    P = s.exerciseNames();
  } else
    await ws(t, e), P = await I.exercises();
  pe(), se(), ne(), await T();
}
async function ws(t, e) {
  await I.renameExercise(t, e), j = await I.sets(), r("exercise").value === t && (pe(), r("exercise").value = e);
}
async function Ln() {
  yn(), P = Q()?.exerciseNames() ?? await I.exercises(), j = await I.sets(), pe(), xs(), await T(), ne(), se(), _n(), Ds(), C.enabled = r("voiceOn").checked;
}
function vt() {
  const t = /* @__PURE__ */ new Map();
  for (const e of j) t.set(e.exercise, Math.max(t.get(e.exercise) ?? 0, e.startedAt));
  for (const e of Object.keys(bs)) {
    const s = e.split("|")[0];
    t.has(s) || t.set(s, 0);
  }
  return [...t.entries()].filter(([e]) => P.includes(e)).sort((e, s) => s[1] - e[1]).map(([e]) => e);
}
let bs = {};
async function Xt(t) {
  if (t = t.trim(), !t) return !1;
  if (!P.includes(t)) {
    const e = Q();
    e ? (e.addExercise(t), P = e.exerciseNames()) : (P.push(t), await I.saveExercises(P));
  }
  return pe(), se(), !0;
}
function pe() {
  setTimeout(me, 0);
  for (const s of ["exercise", "maxExercise"]) {
    const n = r(s), i = n.value;
    n.innerHTML = P.map((a) => `<option>${D(a)}</option>`).join(""), i && P.includes(i) && (n.value = i);
  }
  const t = r("histExercise"), e = t.value;
  t.innerHTML = '<option value="">All</option>' + P.map((s) => `<option>${D(s)}</option>`).join(""), t.value = e;
}
function xs() {
  const t = r("protocol").value, e = r("params"), s = JSON.parse(localStorage.getItem(`ufl.params.${t}`) ?? "{}");
  e.innerHTML = (bn[t] ?? []).map((n) => `<label>${n.label}<input type="number" data-k="${n.key}" value="${s[n.key] ?? n.def}" min="${n.key === "tol" ? 0.1 : 1}" step="${n.key === "tol" ? 0.1 : 1}" /></label>`).join(""), e.querySelectorAll("input").forEach((n) => n.oninput = () => {
    localStorage.setItem(`ufl.params.${t}`, JSON.stringify(xe())), r("protocolHelp").textContent = Fe(t, xe()).describe;
  }), r("protocolHelp").textContent = Fe(t, xe()).describe;
}
function xe() {
  const t = {};
  return r("params").querySelectorAll("input").forEach((e) => t[e.dataset.k] = Number(e.value) || (e.dataset.k === "tol" ? 0.5 : 1)), t;
}
async function T() {
  const t = r("exercise").value, e = r("side").value, s = r("contraction").value, n = et(), i = Be(), a = tt(), o = j.filter((f) => cs(f, t, e, s, n, i, a));
  de = o.length ? o[o.length - 1] : null, he = o.reduce((f, h) => Math.max(f, h.output), 0);
  const c = await I.maxes();
  bs = c;
  const u = o.reduce((f, h) => Math.max(f, h.peak), 0), d = r("zoneRef").value;
  if (te = d === "last" ? de?.peak ?? 0 : d === "maxtest" ? c[Le(t, e, s, n, i, a)]?.kg ?? 0 : Math.max(c[Le(t, e, s, n, i, a)]?.kg ?? 0, u), Sn(o), !N.recording) {
    const f = o.reduce((h, p) => Math.max(h, p.peak), 0);
    if (r("sPeak").textContent = de ? S(de.peak) : "–", r("dPeak").innerHTML = de ? `<span class="muted">last · best ${S(f)} kg</span>` : '<span class="muted">no previous set</span>', e === "altLR" || e === "altRL") {
      const h = o.filter((w) => w.sides), p = h.length ? h[h.length - 1].sides : null, g = h.reduce((w, x) => Math.max(w, x.sides?.left?.peak ?? 0), 0), v = h.reduce((w, x) => Math.max(w, x.sides?.right?.peak ?? 0), 0);
      p && (r("dPeak").innerHTML = `<span class="muted">L last ${S(p.left?.peak ?? 0)} · best ${S(g)}<br>R last ${S(p.right?.peak ?? 0)} · best ${S(v)}</span>`);
    }
  }
  r("zoneMax").textContent = te ? `(${d === "last" ? "last" : d === "maxtest" ? "max test" : "best"} ${te.toFixed(1)} kg → ${Je().lo.toFixed(1)}–${Je().hi.toFixed(1)} kg)` : d === "maxtest" ? "(no Max test for this exercise yet)" : "(no previous set for this exercise yet)", r("sGoal").textContent = he ? S(he) : "–", G.opts.ghost = _e ? de?.samples ?? null : null, G.opts.zone = Dt() ? Je() : null, N.recording || (G.opts.marks = []);
}
function Dt() {
  return r("zoneOn").checked && te > 0;
}
function Je() {
  const t = Number(r("zoneLo").value) / 100 * te, e = Number(r("zoneHi").value) / 100 * te;
  return { lo: Math.min(t, e), hi: Math.max(t, e) };
}
async function $t(t) {
  _ && await _.stop(), _ = t, t.onStatus(Ie), t.onSample((e) => {
    if (W && _ === W && fe() > 0 && (e = { ...e, kg: Math.max(0, e.kg + fe()) }), ys = e.kg, qe?.active) {
      kn(e.kg);
      return;
    }
    const s = fe(), n = e.kg - s, i = s ? { ...e, kg: n } : e;
    Qe = i.kg, X === "live" && (r("statusKg").textContent = s ? `${n.toFixed(1)} kg (raw ${e.kg.toFixed(1)})` : `${i.kg.toFixed(1)} kg`), N.push(i), $n(Math.max(0, i.kg));
  });
  try {
    await t.start(), r("btnTare").disabled = !1, r("btnStart").disabled = !1;
  } catch (e) {
    Ie("error"), r("statusText").textContent = e.message, alert("Connect failed: " + e.message);
  }
}
let X = "idle";
function ks() {
  return localStorage.getItem("ufl.keepAwake") !== "0";
}
function Ss() {
  if (!q.isNativePlatform()) return;
  (ks() && (X === "live" || X === "scanning" || X === "lost") ? Gt.keepAwake() : Gt.allowSleep()).catch(() => {
  });
}
function Ie(t) {
  X = t, Ss(), r("statusDot").className = `dot ${t}`, r("statusPill").className = `pill ${t}`;
  const e = {
    idle: "Not connected",
    scanning: "Listening…",
    live: _ instanceof ve && _.activeName ? nt(_.activeName) : "",
    lost: "Lost — retrying…",
    error: "Error"
  };
  r("statusText").textContent = e[t], t !== "live" && (r("statusKg").textContent = "");
  const s = r("btnConnect");
  s.textContent = t === "live" || t === "scanning" ? "Disconnect" : "Connect scale";
}
function Es() {
  return localStorage.getItem("ufl.autoConnect") !== "0";
}
let st = !1, Ct = !1, yt = !1;
function Pt() {
  if (!Es() || !q.isNativePlatform() || _ instanceof ve || W || Ct || st && X === "error") return;
  st = !0;
  const t = new ve();
  t.onSeen = () => Rs(t), r("simPanel").classList.add("hidden"), $t(t);
}
let Zt = 0;
function $n(t) {
  if (!N.recording || !Dt()) {
    be = null;
    return;
  }
  const e = re.running ? re.current() : null;
  if (e && e.cue === "rest") {
    be = null;
    return;
  }
  const s = Je(), n = t >= s.lo && t <= s.hi, i = r("phaseBanner");
  n && be !== "in" && (be = "in", i.classList.add("inzone"), i.classList.remove("outzone"), C.say("in zone")), !n && be !== "out" && (be = "out", i.classList.add("outzone"), i.classList.remove("inzone"), t > 2 && C.say(t < s.lo ? "more" : "ease off"), V && t > 2 && Date.now() - Zt > 1500 && (z.outZone(), Zt = Date.now()));
}
let Ot = null, ke = null;
function Cn() {
  const t = Math.max(0, Math.floor(Number(r("preCount").value) || 0));
  if (!t || r("protocol").value === "offset") {
    Qt();
    return;
  }
  C.unlock(), r("btnStart").classList.add("hidden"), r("btnStop").classList.remove("hidden"), r("btnStop").textContent = "Cancel", Pe(!0);
  let e = t;
  const s = () => {
    Z("rest", "Get ready", String(e)), e > 0 && (C.say(String(e), !0), V && z.tick());
  };
  s(), ke = setInterval(() => {
    if (e--, e <= 0) {
      clearInterval(ke), ke = null, r("btnStop").textContent = "Stop", Qt();
      return;
    }
    s();
  }, 1e3);
}
function Pn() {
  return ke ? (clearInterval(ke), ke = null, r("btnStop").textContent = "Stop", r("btnStop").classList.add("hidden"), r("btnStart").classList.remove("hidden"), Pe(!1), Z("rest", "Ready", ""), !0) : !1;
}
function Qt() {
  Ot = null;
  const t = r("protocol").value;
  if (t === "offset") {
    if (!_) {
      alert("Connect the scale (or the simulator) first.");
      return;
    }
    const n = xe();
    r("summary").classList.add("hidden"), r("btnStart").classList.add("hidden"), r("btnStop").classList.remove("hidden"), Pe(!0), xn(Math.max(1, n.steady || 5), Math.max(0.1, n.tol || 1));
    return;
  }
  const e = Fe(t, xe());
  r("summary").classList.add("hidden"), N.start(), C.unlock(), Rn(), G.opts.marks = [], G.opts.peaks = [];
  const s = e.phases.length ? hs(e).reduce((n, i) => n + i.seconds, 0) : 60;
  G.opts.windowS = Math.max(10, Math.ceil(s / 10) * 10), r("btnStart").classList.add("hidden"), r("btnStop").classList.remove("hidden"), Pe(!0), e.phases.length ? (re.onPhase = Dn, re.onTick = On, re.onDone = () => Ls(), re.start(e)) : (Z("work", "Free set — go", ""), C.say("Go", !0), V && z.go());
}
function Dn(t, e, s) {
  Z(t.cue, t.name, t.seconds.toFixed(0)), t.cue === "work" ? (V && z.go(), C.say(t.name.replace(/\d+\/\d+/, ""), !0), G.opts.marks.push(N.elapsed())) : t.cue === "ramp" ? (V && z.go(), C.say("Build up", !0)) : (e > 0 && V && z.rest(), e > 0 && C.say(e === s - 1 ? "Done" : "Rest", !0));
}
let es = -1;
function On(t, e) {
  r("phaseTime").textContent = t.toFixed(t < 10 ? 1 : 0);
  const s = Math.ceil(t);
  s !== es && (es = s, s <= 3 && s > 0 && V && z.tick());
}
async function Ls() {
  if (Pn()) return;
  if (qe) {
    vs(), Z("rest", "Offset capture cancelled", "");
    return;
  }
  re.stop(), $s();
  const t = r("exercise").value, e = r("side").value, s = r("protocol").value, n = r("contraction").value, i = N.finish({ exercise: t, side: e, mode: s, contraction: n, handle: et(), links: Be(), extKg: tt(), offsetKg: fe() });
  i && i.manualReps === void 0 && (i.reps?.length ?? 0) >= 2 && (i.manualReps = i.reps.length), Ot = i, r("btnStop").classList.add("hidden"), r("btnStart").classList.remove("hidden"), Pe(!1), Z("idle", "Done", "—"), V && z.done(), i && (s === "maxtest" && i.peak > 0 && (await I.setMax(Le(t, e, n, et(), Be(), tt()), i.peak), C.say(`New max ${i.peak.toFixed(0)} kilos`, !0)), await I.saveSet(i), j.push(i), Q()?.upsertForceSet(gs(i)), await Mn(i), await T(), ne(), se());
}
function Rn() {
  $s(), mt = -1, Ye = setInterval(() => {
    if (!N.recording) return;
    const t = Math.floor(N.elapsed());
    if (t === mt || t === 0) return;
    mt = t;
    const e = re.running ? re.current() : null;
    if (e && e.cue !== "work") return;
    const s = St && !Dt() && t % Ge === 0;
    (Et && V || s && V) && z.tick();
    const n = [];
    Lt && n.push(cn(t)), s && n.push(Qe.toFixed(0)), n.length && (!s && C.speaking() || C.say(n.join(", "), s, !0));
  }, 100);
}
function $s() {
  Ye && clearInterval(Ye), Ye = null;
}
function Pe(t) {
  for (const e of ["exercise", "side", "protocol", "contraction", "handle", "links", "extKg", "offsetKg", "preCount"]) r(e).disabled = t;
}
function Z(t, e, s) {
  const n = r("phaseBanner");
  n.className = `banner ${t}`, r("phaseName").textContent = e, r("phaseTime").textContent = s;
}
async function Mn(t) {
  const e = de, s = await I.maxes(), n = t.side === "left" ? "right" : t.side === "right" ? "left" : null, i = [];
  t.extKg && i.push(R("External load", `+${t.extKg} kg (not measured by the scale)`)), t.offsetKg && i.push(R("Offset", `−${t.offsetKg} kg subtracted from every reading`)), t.low !== void 0 && t.low < 0 && i.push(R("Lowest reading", `${t.low.toFixed(1)} kg — the other arm carried ${(-t.low).toFixed(1)} kg more than the offset`)), i.push(R("Duration", `${t.durationS.toFixed(1)} s`)), i.push(R("Peak force", `${S(t.peak)} kg`, Se(t.peak, e?.peak))), i.push(R("Intensity (avg)", `${S(t.avg)} kg`, Se(t.avg, e?.avg))), i.push(R("Output (kg·s)", S(t.output), Se(t.output, e?.output))), i.push(R("Inroad", `${t.inroad.toFixed(0)}%`, t.inroad >= 30 ? '<span class="badge good">deep fatigue</span>' : t.inroad >= 15 ? '<span class="badge">moderate</span>' : '<span class="badge warn">shallow — stopped early?</span>')), he && i.push(R("vs. best output", `${(t.output / he * 100).toFixed(0)}%`, t.output > he ? '<span class="badge good">new best</span>' : "")), te && i.push(R("Peak as % of max", `${(t.peak / te * 100).toFixed(0)}%`));
  let a = "";
  if (t.reps && t.reps.length) {
    const u = Math.max(...t.reps.map((f) => f.peak));
    if (a = `<div class="muted" style="margin-top:8px">Reps: ${t.reps.length} · first ${S(t.reps[0].peak)} → last ${S(t.reps[t.reps.length - 1].peak)} kg · avg rep ${(t.reps.reduce((f, h) => f + h.durationS, 0) / t.reps.length).toFixed(1)} s</div>
      <div class="repbars">${t.reps.map((f) => `<div style="height:${Math.max(4, f.peak / u * 100)}%${f.side === "left" ? ";opacity:.75" : ""}"><span>${f.side ? f.side[0].toUpperCase() + " " : ""}${f.peak.toFixed(0)}</span></div>`).join("")}</div>`, t.sides && (t.sides.left || t.sides.right)) {
      const f = (h, p) => p ? R(h, `${p.reps} rep${p.reps === 1 ? "" : "s"} · peak <b>${S(p.peak)}</b> kg · avg ${S(p.avg)} · output ${S(p.output)}`) : "";
      if (a += '<div class="muted" style="margin-top:8px">Per side</div>' + f("Left", t.sides.left) + f("Right", t.sides.right), t.sides.left && t.sides.right) {
        const h = t.sides.left.peak, p = t.sides.right.peak, g = (Math.abs(h - p) / Math.max(h, p) * 100).toFixed(0);
        a += R("Left/right gap (this set)", `${g}% (L ${S(h)} / R ${S(p)})`, Number(g) > 10 ? '<span class="badge warn">asymmetry</span>' : '<span class="badge good">balanced</span>');
      }
    }
    const d = t.mode === "critical" ? sn(t.reps) : null;
    d && (a += R("Critical force", `${S(d)} kg${te ? ` (${(d / te * 100).toFixed(0)}% of max)` : ""}`));
  }
  let o = "";
  if (n) {
    const u = (h) => j.filter((p) => cs(p, t.exercise, h, t.contraction, t.handle, t.links, t.extKg)).reduce((p, g) => Math.max(p, g.peak), 0), d = Math.max(s[Le(t.exercise, t.side, t.contraction, t.handle, t.links, t.extKg)]?.kg ?? 0, u(t.side)) || void 0, f = Math.max(s[Le(t.exercise, n, t.contraction, t.handle, t.links, t.extKg)]?.kg ?? 0, u(n)) || void 0;
    if (d && f) {
      const h = (Math.abs(d - f) / Math.max(d, f) * 100).toFixed(0);
      o = R("Left/right gap", `${h}% (L ${S(t.side === "left" ? d : f)} / R ${S(t.side === "left" ? f : d)})`, Number(h) > 10 ? '<span class="badge warn">asymmetry</span>' : '<span class="badge good">balanced</span>');
    }
  }
  const c = r("summary");
  c.innerHTML = `<h4>${D(De(t.exercise, t.side, t.contraction, t.handle, t.links, t.extKg))} · ${t.mode}</h4>${i.join("")}${o}${a}
    ${Cs(t, "sum")}`, c.classList.remove("hidden"), Ps(t, "sum", async () => {
    await T(), ne();
  });
}
function Cs(t, e) {
  const s = Ne(ye(t));
  return `<div class="editor">
      <label>Reps <input type="number" id="${e}Reps" min="1" step="1" inputmode="numeric" placeholder="1" value="${t.manualReps ?? ""}" /></label>
      <label>Date performed <input type="date" id="${e}Date" value="${s}" max="${Ne(Date.now())}" /></label>
      <label class="grow">Note <input type="text" id="${e}Note" placeholder="optional" value="${D(t.note ?? "")}" /></label>
      <button class="sm primary" id="${e}Save" type="button">Save</button>
      <span class="muted" id="${e}Msg">${t.reps?.length ? `auto-detected ${t.reps.length} — change it if that's wrong` : "blank reps = 1"}</span>
    </div>`;
}
function Ps(t, e, s) {
  const n = async () => {
    const i = Number(r(`${e}Reps`).value);
    t.manualReps = i > 0 ? Math.round(i) : void 0;
    const a = r(`${e}Date`).value;
    if (a) {
      const [c, u, d] = a.split("-").map(Number), f = new Date(t.startedAt);
      t.performedAt = new Date(c, u - 1, d, f.getHours(), f.getMinutes(), f.getSeconds()).getTime();
    }
    t.note = r(`${e}Note`).value.trim() || void 0, await I.updateSet(t), Q()?.upsertForceSet(gs(t));
    const o = j.findIndex((c) => c.id === t.id);
    o >= 0 && (j[o] = t), r(`${e}Msg`).textContent = `saved · ${$e(t)} rep${$e(t) === 1 ? "" : "s"} · ${Ne(ye(t))}`, await s();
  };
  r(`${e}Save`).onclick = n;
  for (const i of [`${e}Reps`, `${e}Date`, `${e}Note`]) r(i).onkeydown = (a) => {
    a.key === "Enter" && n();
  };
}
function R(t, e, s = "") {
  return `<div class="fl-line"><span>${t}</span><span>${e} ${s}</span></div>`;
}
function Se(t, e) {
  if (!e) return "";
  const s = (t - e) / e * 100;
  return `<span class="${s >= 0 ? "fl-d up" : "fl-d down"}">${s >= 0 ? "+" : ""}${s.toFixed(1)}%</span>`;
}
function Ds() {
  const t = N.current(), e = N.recording ? N.elapsed() : Ot?.durationS ?? N.elapsed();
  if (r("liveKg").textContent = Qe.toFixed(1), r("elapsed").textContent = Ms(e), G.draw(t, e, Qe), N.recording && t.length > 2) {
    const s = ls(t);
    r("sPeak").textContent = S(s.peak), r("sAvg").textContent = S(s.avg), r("sOut").textContent = S(s.output), r("sInroad").textContent = `${s.inroad.toFixed(0)}%`;
    const n = de;
    r("dPeak").innerHTML = s.low < 0 ? `<span class="muted">low ${s.low.toFixed(1)} kg</span> ${Se(s.peak, n?.peak)}` : Se(s.peak, n?.peak), r("dAvg").innerHTML = Se(s.avg, n?.avg), r("dOut").innerHTML = he ? `<span class="muted">${(s.output / he * 100).toFixed(0)}% of goal</span>` : "";
    const i = r("side").value, o = bt(Xe(t, void 0, { bipolar: (i === "altLR" || i === "altRL") && fe() > 0 }), i);
    G.opts.peaks = o.map((c) => ({ t: c.peakT ?? c.startS, kg: c.peak * (c.sign ?? 1) })), r("sReps").textContent = o.length ? String(o.length) : "–", r("dReps").textContent = o.length ? `last ${o[o.length - 1].peak.toFixed(0)} kg` : "";
  }
  requestAnimationFrame(Ds);
}
let ue = null;
function ne() {
  r("tab-history").appendChild(r("histDetail"));
  const t = r("histExercise").value, e = j.filter((i) => !t || i.exercise === t).slice().sort((i, a) => ye(a) - ye(i) || a.startedAt - i.startedAt);
  r("histBody").innerHTML = e.map((i) => `<tr data-id="${i.id}" class="${ue?.id === i.id ? "sel" : ""}">
      <td>${new Date(ye(i)).toLocaleDateString(void 0, { month: "short", day: "numeric" })}</td>
      <td>${D(De(i.exercise, i.side, i.contraction, i.handle, i.links, i.extKg))}</td>
      <td>${i.mode}</td><td>${$e(i)}</td><td>${Ms(i.durationS)}</td><td>${S(i.peak)}</td><td>${S(i.avg)}</td><td>${S(i.output)}</td><td>${i.inroad.toFixed(0)}%</td>
      <td><button data-del="${i.id}">✕</button></td></tr>`).join("") || '<tr><td colspan="10" class="muted">No sets yet.</td></tr>', r("histBody").querySelectorAll("tr[data-id]").forEach((i) => {
    i.onclick = (a) => {
      a.target.dataset.del || (ue = ue?.id === i.dataset.id ? null : j.find((o) => o.id === i.dataset.id) ?? null, ne(), Tn());
    };
  });
  const s = r("histDetail"), n = ue ? r("histBody").querySelector(`tr[data-id="${ue.id}"]`) : null;
  n ? (n.insertAdjacentHTML("afterend", '<tr class="detail-row"><td colspan="10"></td></tr>'), n.nextElementSibling.firstElementChild.appendChild(s)) : r("tab-history").appendChild(s), r("histBody").querySelectorAll("button[data-del]").forEach((i) => {
    i.onclick = async () => {
      confirm("Delete this set?") && (await I.deleteSet(i.dataset.del), Q()?.removeForceSet(`fl-${i.dataset.del}`), j = j.filter((a) => a.id !== i.dataset.del), ue?.id === i.dataset.del && (ue = null), ne(), await T());
    };
  }), An(t ? e.slice().reverse() : []);
}
function Tn() {
  const t = ue, e = r("histDetail");
  if (!t) {
    e.classList.add("hidden");
    return;
  }
  e.classList.remove("hidden"), e.innerHTML = `<h4>${D(De(t.exercise, t.side, t.contraction, t.handle, t.links, t.extKg))} · ${new Date(t.startedAt).toLocaleString()}</h4>
    <div class="chartwrap small"><canvas id="histCanvas"></canvas></div>
    ${R("Peak", `${S(t.peak)} kg`)}${R("Intensity", `${S(t.avg)} kg`)}${R("Output", S(t.output))}${R("Inroad", `${t.inroad.toFixed(0)}%`)}
    ${R("Reps (logged)", String($e(t)))}
    ${t.reps?.length ? R("Auto-detected", `${t.reps.length} (${t.reps.map((n) => `${n.side ? n.side[0].toUpperCase() + " " : ""}${n.peak.toFixed(0)}`).join(", ")} kg)`) : ""}
    ${t.sides?.left ? R("Left", `${t.sides.left.reps} rep${t.sides.left.reps === 1 ? "" : "s"} · peak <b>${S(t.sides.left.peak)}</b> kg · avg ${S(t.sides.left.avg)} · output ${S(t.sides.left.output)}`) : ""}
    ${t.sides?.right ? R("Right", `${t.sides.right.reps} rep${t.sides.right.reps === 1 ? "" : "s"} · peak <b>${S(t.sides.right.peak)}</b> kg · avg ${S(t.sides.right.avg)} · output ${S(t.sides.right.output)}`) : ""}
    ${t.sides?.left && t.sides?.right ? R("Left/right gap", `${(Math.abs(t.sides.left.peak - t.sides.right.peak) / Math.max(t.sides.left.peak, t.sides.right.peak) * 100).toFixed(0)}% (L ${S(t.sides.left.peak)} / R ${S(t.sides.right.peak)})`) : ""}
    ${Cs(t, "hist")}
    <div class="actions-inline" style="margin-top:8px"><button class="sm" id="btnUseGhost">Use as ghost trace</button><button class="sm ghost" id="btnSetCsv">Export samples CSV</button></div>`, Ps(t, "hist", async () => {
    ne(), await T();
  });
  const s = new ds(r("histCanvas"));
  s.opts.windowS = Math.max(10, Math.ceil(t.durationS / 10) * 10), s.opts.peaks = Xe(t.samples).map((n) => ({ t: n.peakT ?? n.startS, kg: n.peak })), s.draw(t.samples, t.durationS, 0), r("btnUseGhost").onclick = () => {
    _e = !0, localStorage.setItem("ufl.ghostOn", "1"), r("ghostOn").checked = !0, G.opts.ghost = t.samples, Os("train");
  }, r("btnSetCsv").onclick = () => kt(`set-${t.id}.csv`, mn(t), "text/csv");
}
function An(t) {
  const e = r("progress");
  if (t.length < 2) {
    e.classList.add("hidden");
    return;
  }
  e.classList.remove("hidden");
  const s = Math.max(1, window.devicePixelRatio || 1), n = e.clientWidth - 12, i = 160;
  Me.width = n * s, Me.height = i * s, Me.style.width = `${n}px`, Me.style.height = `${i}px`;
  const a = Me.getContext("2d");
  a.setTransform(s, 0, 0, s, 0, 0), a.clearRect(0, 0, n, i);
  const o = getComputedStyle(document.getElementById("view-force") ?? document.documentElement), c = 36, u = 8, d = 10, f = 18, h = n - c - u, p = i - d - f, g = Math.max(10, ...t.map(($) => $.peak)) * 1.1, v = ($) => c + $ / Math.max(1, t.length - 1) * h, w = ($) => d + p - $ / g * p;
  a.strokeStyle = o.getPropertyValue("--grid"), a.fillStyle = o.getPropertyValue("--muted"), a.font = "10px system-ui", a.textAlign = "right";
  for (let $ = 0; $ <= 4; $++) {
    const L = g / 4 * $;
    a.beginPath(), a.moveTo(c, w(L)), a.lineTo(n - u, w(L)), a.stroke(), a.fillText(L.toFixed(0), c - 4, w(L) + 3);
  }
  const x = [["peak", o.getPropertyValue("--accent")], ["avg", o.getPropertyValue("--accent2")]];
  for (const [$, L] of x)
    a.strokeStyle = L, a.lineWidth = 2, a.beginPath(), t.forEach((F, l) => l ? a.lineTo(v(l), w(F[$])) : a.moveTo(v(l), w(F[$]))), a.stroke(), a.fillStyle = L, t.forEach((F, l) => {
      a.beginPath(), a.arc(v(l), w(F[$]), 3, 0, Math.PI * 2), a.fill();
    });
  a.fillStyle = o.getPropertyValue("--muted"), a.textAlign = "left", a.fillText("peak", c + 4, d + 10), a.fillStyle = o.getPropertyValue("--accent2"), a.fillText("intensity", c + 36, d + 10);
}
async function se() {
  const t = await I.maxes(), e = Object.entries(t).map(([s, n]) => {
    const [i, a, o, c, u, d] = s.split("|");
    return `<tr><td>${D(De(i, "both", o, c, Number((u ?? "").replace("L", "")) || 0, Number((d ?? "").replace("E", "")) || 0))}</td><td>${a}</td><td>${S(n.kg)}</td><td>${new Date(n.at).toLocaleDateString()}</td><td><button data-mdel="${D(s)}">✕</button></td></tr>`;
  });
  r("maxBody").innerHTML = e.join("") || '<tr><td colspan="5" class="muted">No maxes yet.</td></tr>', r("maxBody").querySelectorAll("button[data-mdel]").forEach((s) => s.onclick = async () => {
    await I.deleteMax(s.dataset.mdel), se(), T();
  }), r("exList").innerHTML = P.map((s) => `<span>${D(s)}<button data-xren="${D(s)}" title="Rename">✎</button><button data-xdel="${D(s)}">✕</button></span>`).join(""), r("exList").querySelectorAll("button[data-xren]").forEach((s) => s.onclick = async () => {
    const n = s.dataset.xren, i = prompt(`Rename "${n}" to:`, n);
    !i || i.trim() === n || await En(n, i.trim());
  }), r("exList").querySelectorAll("button[data-xdel]").forEach((s) => s.onclick = async () => {
    const n = Q();
    if (n) {
      if (!n.removeExercise(s.dataset.xdel)) {
        alert("Built-in Gym Log exercises can't be removed here.");
        return;
      }
      P = n.exerciseNames();
    } else
      P = P.filter((i) => i !== s.dataset.xdel), await I.saveExercises(P);
    pe(), se();
  });
}
function Os(t) {
  document.querySelectorAll(".fl-tabs button").forEach((e) => e.classList.toggle("active", e.dataset.tab === t)), document.querySelectorAll(".fl-tab").forEach((e) => e.classList.toggle("active", e.id === `tab-${t}`)), t === "train" && G.resize(), t === "history" && ne();
}
function _n() {
  document.querySelectorAll(".fl-tabs button").forEach((l) => l.onclick = () => Os(l.dataset.tab)), r("hdrExercise").onclick = () => {
    N.recording || wn(r("exercise"));
  };
  for (const l of ["exercise", "side", "protocol", "contraction", "handle", "links", "extKg"]) r(l).addEventListener("change", me);
  me();
  const t = JSON.parse(localStorage.getItem("ufl.scales") ?? "{}");
  r("scaleSel").innerHTML = '<option value="">Auto — first scale heard</option>' + Object.entries(t).map(([l, m]) => `<option value="${D(l)}">${D(nt(m))} · ${D(m)} (${D(l.slice(-5))})</option>`).join(""), r("scaleSel").value = localStorage.getItem("ufl.scaleId") ?? "", r("scaleSel").onchange = () => {
    const l = r("scaleSel").value;
    l ? localStorage.setItem("ufl.scaleId", l) : localStorage.removeItem("ufl.scaleId"), _ instanceof ve && (_.useDevice(l || null), Ie("scanning"));
  }, r("btnConnect").onclick = async () => {
    if (_ instanceof ve && (X === "live" || X === "scanning")) {
      await _.stop(), _ = null, Ie("idle"), Ct = !0;
      return;
    }
    Ct = !1, r("simPanel").classList.add("hidden"), W = null;
    const l = new ve();
    l.onSeen = () => {
      Rs(l), ss(l);
    }, l.preferredId = localStorage.getItem("ufl.scaleId") || null, l.onDevice = (m, M) => {
      r("statusText").textContent = nt(M), ss(l);
    }, $t(l);
  }, r("btnSim").onclick = () => {
    W = new Js(), W.exact = r("simExact").checked, r("simPanel").classList.remove("hidden"), $t(W);
  }, r("simExact").onchange = (l) => {
    const m = l.target.checked;
    W && (W.exact = m), r("simHelp").textContent = m ? "Reading tracks the slider exactly." : 'Slide up to "push", back to 0 to rest. Fatigue is simulated.';
  }, r("btnTare").onclick = () => _?.tare(), r("btnStart").onclick = Cn, r("camOn").checked = localStorage.getItem("ufl.camOn") === "1";
  const e = async () => {
    const l = r("camOn").checked;
    if (localStorage.setItem("ufl.camOn", l ? "1" : "0"), l) {
      if (!navigator.mediaDevices?.getUserMedia) {
        alert("Camera not available here."), r("camOn").checked = !1;
        return;
      }
      We ?? (We = new vn(r("camVideo")));
      try {
        await We.start(), r("camPip").classList.remove("hidden"), r("btnCamFlip").classList.remove("hidden");
      } catch (m) {
        alert("Camera failed: " + m.message + `
Allow the Camera permission for UY Force Lab in Android settings.`), r("camOn").checked = !1;
      }
    } else
      We?.stop(), r("camPip").classList.add("hidden"), r("btnCamFlip").classList.add("hidden");
  };
  r("camOn").onchange = e, r("camOn").checked && e(), r("btnCamFlip").onclick = () => We?.flip();
  const s = r("camPip"), n = localStorage.getItem("ufl.pipPos");
  if (n) {
    const [l, m] = n.split(",").map(Number);
    s.style.left = `${l}px`, s.style.top = `${m}px`;
  }
  let i = null;
  s.onpointerdown = (l) => {
    const m = s.getBoundingClientRect();
    i = { x: l.clientX, y: l.clientY, l: m.left, t: m.top, moved: !1 }, s.setPointerCapture(l.pointerId);
  }, s.onpointermove = (l) => {
    if (!i) return;
    const m = l.clientX - i.x, M = l.clientY - i.y;
    if (Math.abs(m) + Math.abs(M) > 6 && (i.moved = !0), !i.moved) return;
    const U = s.getBoundingClientRect(), b = Math.min(window.innerWidth - U.width, Math.max(0, i.l + m)), E = Math.min(window.innerHeight - U.height, Math.max(0, i.t + M));
    s.style.left = `${b}px`, s.style.top = `${E}px`;
  }, s.onpointerup = () => {
    if (i) {
      if (i.moved) {
        const l = s.getBoundingClientRect();
        localStorage.setItem("ufl.pipPos", `${Math.round(l.left)},${Math.round(l.top)}`);
      } else s.classList.toggle("large");
      i = null;
    }
  }, r("btnStop").onclick = Ls, r("simEffort").oninput = (l) => {
    const m = Number(l.target.value);
    W && (W.effort = m), r("simVal").textContent = String(m);
  }, r("exercise").onchange = T, gt(r("exercise"), { recent: vt, all: () => P, onCreate: Xt }), gt(r("maxExercise"), { recent: vt, all: () => P, onCreate: Xt }), gt(r("histExercise"), { recent: vt, all: () => P, allOption: { value: "", label: "All exercises" } }), r("btnNewEx").onclick = () => {
    r("newExBox").classList.remove("hidden"), r("newExName").focus();
  }, r("btnNewExCancel").onclick = () => {
    r("newExBox").classList.add("hidden"), r("newExName").value = "";
  };
  const a = async () => {
    const l = r("newExName").value.trim();
    if (l) {
      if (!P.includes(l)) {
        const m = Q();
        m ? (m.addExercise(l), P = m.exerciseNames()) : (P.push(l), await I.saveExercises(P));
      }
      pe(), r("exercise").value = l, r("newExBox").classList.add("hidden"), r("newExName").value = "", se(), await T();
    }
  };
  r("btnNewExSave").onclick = a, r("newExName").onkeydown = (l) => {
    l.key === "Enter" && a();
  }, r("side").onchange = T, r("contraction").onchange = T;
  const o = () => `ufl.repdet.${r("exercise").value}`, c = () => {
    const l = JSON.parse(localStorage.getItem(o()) ?? "{}");
    r("repStart").value = l.start ?? "", r("repEnd").value = l.end ?? "", r("repMinS").value = l.minS ?? "", r("repRef").value = l.ref ?? "set", Jt();
  }, u = () => {
    const l = { start: r("repStart").value, end: r("repEnd").value, minS: r("repMinS").value, ref: r("repRef").value };
    !l.start && !l.end && !l.minS && l.ref === "set" ? localStorage.removeItem(o()) : localStorage.setItem(o(), JSON.stringify(l)), Jt(), T();
  };
  for (const l of ["repStart", "repEnd", "repMinS"]) r(l).oninput = u;
  r("repRef").onchange = u, r("btnRepReset").onclick = () => {
    localStorage.removeItem(o()), c(), T();
  }, r("exercise").addEventListener("change", c), setTimeout(c, 0), r("zoneRef").value = localStorage.getItem("ufl.zoneRef") ?? "best", r("zoneRef").onchange = () => {
    localStorage.setItem("ufl.zoneRef", r("zoneRef").value), T();
  };
  const d = (l) => Math.max(1, Number(localStorage.getItem(`ufl.links.${l}`) ?? "1") || 1), f = () => {
    r("links").value = String(Math.min(8, d(r("exercise").value)));
  };
  r("exercise").addEventListener("change", () => {
    f(), me();
  }), r("extKg").oninput = () => {
    me(), T();
  };
  const h = (l) => Number(localStorage.getItem(`ufl.offset.${l}`) ?? "0") || 0, p = () => {
    r("offsetKg").value = String(h(r("exercise").value));
  };
  r("exercise").addEventListener("change", p), setTimeout(p, 0);
  const g = () => {
    const l = r("simEffort"), m = fe();
    l.min = m > 0 ? "-300" : "0", l.max = "300", r("simRangeNote").textContent = m > 0 ? `−300 … +300 kg relative to the ${m} kg offset (negative = the other arm unloading the scale)` : "";
  };
  g(), r("offsetKg").oninput = () => {
    localStorage.setItem(`ufl.offset.${r("exercise").value}`, String(fe())), g();
  }, r("exercise").addEventListener("change", () => setTimeout(g, 0)), r("btnOffsetNow").onclick = () => {
    if (X !== "live" && !W) {
      alert("Connect the scale (or the simulator) first, then hang from it and tap again.");
      return;
    }
    r("offsetKg").value = (Math.round(ys * 10) / 10).toFixed(1), localStorage.setItem(`ufl.offset.${r("exercise").value}`, String(fe()));
  }, r("links").onchange = () => {
    localStorage.setItem(`ufl.links.${r("exercise").value}`, String(Be())), me(), T();
  }, setTimeout(f, 0), r("preCount").value = localStorage.getItem("ufl.preCount") ?? "10", r("preCount").onchange = () => localStorage.setItem("ufl.preCount", String(Math.max(0, Number(r("preCount").value) || 0)));
  const v = r("handle"), w = localStorage.getItem("ufl.handle") ?? "";
  w && ![...v.options].some((l) => l.value === w) && v.insertAdjacentHTML("beforeend", `<option>${D(w)}</option>`), v.value = w;
  const x = JSON.parse(localStorage.getItem("ufl.handles") ?? "[]");
  for (const l of x) [...v.options].some((m) => m.value === l) || v.insertAdjacentHTML("beforeend", `<option>${D(l)}</option>`);
  v.onchange = () => {
    if (v.value === "__custom") {
      const l = (prompt("Handle / attachment name") ?? "").trim();
      if (!l) {
        v.value = localStorage.getItem("ufl.handle") ?? "";
        return;
      }
      [...v.options].some((m) => m.value === l) || (v.insertAdjacentHTML("beforeend", `<option>${D(l)}</option>`), x.push(l), localStorage.setItem("ufl.handles", JSON.stringify(x))), v.value = l;
    }
    localStorage.setItem("ufl.handle", v.value), me(), T();
  }, r("protocol").onchange = () => xs(), r("params").oninput = () => r("protocolHelp").textContent = Fe(r("protocol").value, xe()).describe;
  for (const l of ["zoneOn", "zoneLo", "zoneHi"]) r(l).oninput = T;
  r("ghostOn").checked = _e, r("ghostOn").onchange = (l) => {
    _e = l.target.checked, localStorage.setItem("ufl.ghostOn", _e ? "1" : "0"), T();
  }, r("histExercise").onchange = ne, r("btnCsv").onclick = () => kt(`uy-force-lab-${is()}.csv`, gn(j), "text/csv"), r("btnJson").onclick = () => kt(`uy-force-lab-${is()}.json`, JSON.stringify(j, null, 1), "application/json"), r("voiceOn").onchange = (l) => C.enabled = l.target.checked, r("keepAwake").checked = ks(), r("keepAwake").onchange = (l) => {
    localStorage.setItem("ufl.keepAwake", l.target.checked ? "1" : "0"), Ss();
  }, r("autoConnect").checked = Es(), r("autoConnect").onchange = (l) => {
    localStorage.setItem("ufl.autoConnect", l.target.checked ? "1" : "0"), st = !1, Pt();
  }, document.addEventListener("visibilitychange", async () => {
    if (document.visibilityState === "hidden") {
      _ instanceof ve && !N.recording && (await _.stop(), _ = null, Ie("idle"), yt = !0);
      return;
    }
    (yt || X === "idle" || X === "error") && (yt = !1, st = !1, Pt());
  }), C.rate = Number(Ce("ufl.voiceRate", "1.2")) || 1.2, C.pitch = Number(Ce("ufl.voicePitch", "1")) || 1;
  const $ = (l, m, M, U) => {
    const b = r(l);
    b.value = String(U), r(l + "Val").textContent = U.toFixed(1) + "×", b.oninput = () => {
      const E = Number(b.value);
      M(E), localStorage.setItem(m, String(E)), r(l + "Val").textContent = E.toFixed(1) + "×";
    };
  };
  $("voiceRate", "ufl.voiceRate", (l) => C.rate = l, C.rate), $("voicePitch", "ufl.voicePitch", (l) => C.pitch = l, C.pitch), r("beepOn").onchange = (l) => V = l.target.checked, r("calloutEvery").value = String(Ge), r("calloutEvery").onchange = (l) => {
    Ge = Math.max(1, Number(l.target.value) || 1), localStorage.setItem("ufl.calloutEvery", String(Ge));
  };
  const L = (l, m, M, U) => {
    const b = r(l);
    b.checked = U, b.onchange = () => {
      M(b.checked), localStorage.setItem(m, b.checked ? "1" : "0");
    };
  };
  L("calloutOn", "ufl.calloutOn", (l) => St = l, St), L("secBeep", "ufl.secBeep", (l) => Et = l, Et), L("secCount", "ufl.secCount", (l) => Lt = l, Lt);
  let F = null;
  C.onSpeak = (l) => {
    const m = r("said");
    m.textContent = `🔊 ${l}`, m.classList.add("on"), F && clearTimeout(F), F = setTimeout(() => m.classList.remove("on"), 900);
  }, document.addEventListener("pointerdown", () => C.unlock(), { once: !0 }), document.addEventListener("visibilitychange", () => {
    document.visibilityState === "visible" && C.reset();
  }), r("btnTestVoice").onclick = async () => {
    C.reset();
    const l = r("voiceStatus");
    l.textContent = await C.status(), C.say("Force lab voice check, 1, 2, 3", !0);
  }, r("btnSetMax").onclick = async () => {
    const l = Number(r("maxKg").value);
    l && (await I.setMax(Le(r("maxExercise").value, r("maxSide").value), l), r("maxKg").value = "", se(), T());
  }, r("btnAddEx").onclick = async () => {
    const l = r("newEx").value.trim();
    if (!(!l || P.includes(l))) {
      {
        const m = Q();
        m ? (m.addExercise(l), P = m.exerciseNames()) : (P.push(l), await I.saveExercises(P));
      }
      r("newEx").value = "", pe(), se();
    }
  };
}
function nt(t) {
  return /^(UY|IF_ISO)/i.test(t) ? "ESP32 scale" : t || "scale";
}
let ts = 0;
function ss(t) {
  const e = Date.now();
  if (e - ts < 1e3) return;
  ts = e;
  const s = r("scaleSel"), n = localStorage.getItem("ufl.scaleId") ?? "", i = [...t.seen.values()].filter((o) => o.kg !== null), a = JSON.parse(localStorage.getItem("ufl.scales") ?? "{}");
  for (const o of i) a[o.id] = o.name || o.id;
  localStorage.setItem("ufl.scales", JSON.stringify(a)), s.innerHTML = '<option value="">Auto — first scale heard</option>' + Object.entries(a).map(([o, c]) => `<option value="${D(o)}">${D(nt(c))} · ${D(c)} (${D(o.slice(-5))})${t.activeId === o ? " — active" : ""}</option>`).join(""), s.value = n;
}
let ns = 0;
function Rs(t) {
  const e = Date.now();
  if (e - ns < 1e3 || r("tab-settings").classList.contains("active") === !1) return;
  ns = e;
  const s = [...t.seen.values()].sort((n, i) => i.t - n.t).slice(0, 12);
  r("seenBody").innerHTML = s.map((n) => `<tr><td>${D(n.name || "(no name)")}<br><small class="muted">${D(n.id)}</small></td><td>${n.rssi}</td><td>${D(n.keys || "–")}</td><td style="white-space:normal;font-family:monospace;font-size:11px">${D(n.hex || "–")}</td><td>${n.kg === null ? "–" : n.kg.toFixed(2)}</td></tr>`).join("") || '<tr><td colspan="5" class="muted">Listening… nothing heard yet.</td></tr>';
}
function S(t) {
  return t >= 100 ? t.toFixed(0) : t.toFixed(1);
}
function Ms(t) {
  const e = Math.floor(t / 60), s = Math.floor(t % 60);
  return `${e}:${s.toString().padStart(2, "0")}`;
}
function is() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function D(t) {
  return t.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
}
Ln();
window.ForceLab = {
  onShow() {
    G.resize(), Pt();
  },
  // called by the host after it renamed an exercise in its own data
  renameExercise(t, e) {
    ws(t, e).then(async () => {
      P = Q()?.exerciseNames() ?? P, pe(), se(), ne(), await T();
    });
  }
};
async function In(t, e, s) {
  let n;
  return Promise.race([
    t,
    new Promise((i, a) => {
      n = setTimeout(() => a(s), e);
    })
  ]).finally(() => clearTimeout(n));
}
class Fn extends ce {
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
    const s = this.getFilters(e), n = await navigator.bluetooth.requestDevice({
      filters: s.length ? s : void 0,
      optionalServices: e?.optionalServices,
      acceptAllDevices: s.length === 0
    });
    return this.deviceMap.set(n.id, n), this.getBleDevice(n);
  }
  async requestLEScan(e) {
    this.requestBleDeviceOptions = e;
    const s = this.getFilters(e);
    await this.stopLEScan(), this.discoveredDevices = /* @__PURE__ */ new Map(), navigator.bluetooth.removeEventListener("advertisementreceived", this.onAdvertisementReceivedCallback), navigator.bluetooth.addEventListener("advertisementreceived", this.onAdvertisementReceivedCallback), this.scan = await navigator.bluetooth.requestLEScan({
      filters: s.length ? s : void 0,
      acceptAllAdvertisements: s.length === 0,
      keepRepeatedDevices: e?.allowDuplicates
    });
  }
  onAdvertisementReceived(e) {
    var s, n, i;
    const a = e.device.id;
    this.deviceMap.set(a, e.device);
    const o = !this.discoveredDevices.has(a);
    if (!(!((s = this.requestBleDeviceOptions) === null || s === void 0) && s.serviceData && !this.matchesServiceDataFilter(e)) && (o || !((n = this.requestBleDeviceOptions) === null || n === void 0) && n.allowDuplicates)) {
      this.discoveredDevices.set(a, !0);
      const c = this.getBleDevice(e.device), u = {
        device: c,
        localName: c.name,
        rssi: e.rssi,
        txPower: e.txPower,
        manufacturerData: Ut(e.manufacturerData),
        serviceData: Ut(e.serviceData),
        uuids: (i = e.uuids) === null || i === void 0 ? void 0 : i.map(Ks)
      };
      this.notifyListeners("onScanResult", u);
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
    var s, n;
    const i = this.getDeviceFromMap(e.deviceId);
    i.removeEventListener("gattserverdisconnected", this.onDisconnectedCallback), i.addEventListener("gattserverdisconnected", this.onDisconnectedCallback);
    const a = Symbol();
    if (i.gatt === void 0)
      throw new Error("No gatt server available.");
    try {
      const o = (s = e.timeout) !== null && s !== void 0 ? s : this.DEFAULT_CONNECTION_TIMEOUT;
      await In(i.gatt.connect(), o, a);
    } catch (o) {
      throw await ((n = i.gatt) === null || n === void 0 ? void 0 : n.disconnect()), o === a ? new Error("Connection timeout") : o;
    }
  }
  onDisconnected(e) {
    const n = `disconnected|${e.target.id}`;
    this.notifyListeners(n, null);
  }
  async createBond(e) {
    throw this.unavailable("createBond is not available on web.");
  }
  async isBonded(e) {
    throw this.unavailable("isBonded is not available on web.");
  }
  async disconnect(e) {
    var s;
    (s = this.getDeviceFromMap(e.deviceId).gatt) === null || s === void 0 || s.disconnect();
  }
  async getServices(e) {
    var s, n;
    const i = (n = await ((s = this.getDeviceFromMap(e.deviceId).gatt) === null || s === void 0 ? void 0 : s.getPrimaryServices())) !== null && n !== void 0 ? n : [], a = [];
    for (const o of i) {
      const c = await o.getCharacteristics(), u = [];
      for (const d of c)
        u.push({
          uuid: d.uuid,
          properties: this.getProperties(d),
          descriptors: await this.getDescriptors(d)
        });
      a.push({ uuid: o.uuid, characteristics: u });
    }
    return { services: a };
  }
  async getDescriptors(e) {
    try {
      return (await e.getDescriptors()).map((n) => ({
        uuid: n.uuid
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
    var s;
    const n = await ((s = this.getDeviceFromMap(e.deviceId).gatt) === null || s === void 0 ? void 0 : s.getPrimaryService(e?.service));
    return n?.getCharacteristic(e?.characteristic);
  }
  async getDescriptor(e) {
    const s = await this.getCharacteristic(e);
    return s?.getDescriptor(e?.descriptor);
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
    const s = await this.getCharacteristic(e);
    return { value: await s?.readValue() };
  }
  async write(e) {
    const s = await this.getCharacteristic(e);
    let n;
    typeof e.value == "string" ? n = Te(e.value) : n = e.value, await s?.writeValueWithResponse(rt(n));
  }
  async writeWithoutResponse(e) {
    const s = await this.getCharacteristic(e);
    let n;
    typeof e.value == "string" ? n = Te(e.value) : n = e.value, await s?.writeValueWithoutResponse(rt(n));
  }
  async readDescriptor(e) {
    const s = await this.getDescriptor(e);
    return { value: await s?.readValue() };
  }
  async writeDescriptor(e) {
    const s = await this.getDescriptor(e);
    let n;
    typeof e.value == "string" ? n = Te(e.value) : n = e.value, await s?.writeValue(rt(n));
  }
  async startNotifications(e) {
    const s = await this.getCharacteristic(e);
    s?.removeEventListener("characteristicvaluechanged", this.onCharacteristicValueChangedCallback), s?.addEventListener("characteristicvaluechanged", this.onCharacteristicValueChangedCallback), await s?.startNotifications();
  }
  onCharacteristicValueChanged(e) {
    var s, n;
    const i = e.target, a = `notification|${(s = i.service) === null || s === void 0 ? void 0 : s.device.id}|${(n = i.service) === null || n === void 0 ? void 0 : n.uuid}|${i.uuid}`;
    this.notifyListeners(a, {
      value: i.value
    });
  }
  async stopNotifications(e) {
    const s = await this.getCharacteristic(e);
    await s?.stopNotifications();
  }
  getFilters(e) {
    var s, n;
    const i = [];
    for (const a of (s = e?.services) !== null && s !== void 0 ? s : [])
      i.push({
        services: [a],
        name: e?.name,
        namePrefix: e?.namePrefix
      });
    (e?.name || e?.namePrefix) && i.length === 0 && i.push({
      name: e.name,
      namePrefix: e.namePrefix
    });
    for (const a of (n = e?.manufacturerData) !== null && n !== void 0 ? n : [])
      i.push({
        manufacturerData: [a]
      });
    return i;
  }
  matchesServiceDataFilter(e) {
    var s;
    const n = (s = this.requestBleDeviceOptions) === null || s === void 0 ? void 0 : s.serviceData;
    if (!n || n.length === 0)
      return !0;
    if (!e.serviceData)
      return !1;
    for (const i of n) {
      const a = e.serviceData.get(i.serviceUuid);
      if (!a)
        continue;
      if (!i.dataPrefix)
        return !0;
      const o = new Uint8Array(a.buffer), c = i.dataPrefix;
      if (!(o.length < c.byteLength))
        if (i.mask) {
          const u = i.mask;
          let d = !0;
          for (let f = 0; f < c.byteLength; f++)
            if ((o[f] & u.getUint8(f)) !== (c.getUint8(f) & u.getUint8(f))) {
              d = !1;
              break;
            }
          if (d)
            return !0;
        } else {
          let u = !0;
          for (let d = 0; d < c.byteLength; d++)
            if (o[d] !== c.getUint8(d)) {
              u = !1;
              break;
            }
          if (u)
            return !0;
        }
    }
    return !1;
  }
  getDeviceFromMap(e) {
    const s = this.deviceMap.get(e);
    if (s === void 0)
      throw new Error('Device not found. Call "requestDevice", "requestLEScan" or "getDevices" first.');
    return s;
  }
  getBleDevice(e) {
    var s;
    return {
      deviceId: e.id,
      // use undefined instead of null if name is not available
      name: (s = e.name) !== null && s !== void 0 ? s : void 0
    };
  }
}
const Nn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BluetoothLeWeb: Fn
}, Symbol.toStringTag, { value: "Module" }));
class Bn extends ce {
  constructor() {
    super(), this.speechSynthesis = null, "speechSynthesis" in window && (this.speechSynthesis = window.speechSynthesis, window.addEventListener("beforeunload", () => {
      this.stop();
    }));
  }
  async speak(e) {
    this.speechSynthesis || this.throwUnsupportedError(), await this.stop();
    const s = this.speechSynthesis, n = this.createSpeechSynthesisUtterance(e);
    return new Promise((i, a) => {
      n.onend = () => {
        i();
      }, n.onerror = (o) => {
        a(o);
      }, s.speak(n);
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
    const s = this.getSpeechSynthesisVoices(), n = new SpeechSynthesisUtterance(), { text: i, lang: a, rate: o, pitch: c, volume: u, voice: d } = e;
    return d !== void 0 && (n.voice = s[d]), u !== void 0 && (n.volume = u >= 0 && u <= 1 ? u : 1), o !== void 0 && (n.rate = o >= 0.1 && o <= 10 ? o : 1), c !== void 0 && (n.pitch = c >= 0 && c <= 2 ? c : 2), a && (n.lang = a), n.text = i, n;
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
const qn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  TextToSpeechWeb: Bn
}, Symbol.toStringTag, { value: "Module" }));
class jn extends ce {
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
const Un = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  KeepAwakeWeb: jn
}, Symbol.toStringTag, { value: "Module" }));
class Vn extends ce {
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
    return { keys: this.rawKeys().map((s) => s.substring(this.prefix.length)) };
  }
  async clear() {
    for (const e of this.rawKeys())
      this.impl.removeItem(e);
  }
  async migrate() {
    var e;
    const s = [], n = [], i = "_cap_", a = Object.keys(this.impl).filter((o) => o.indexOf(i) === 0);
    for (const o of a) {
      const c = o.substring(i.length), u = (e = this.impl.getItem(o)) !== null && e !== void 0 ? e : "", { value: d } = await this.get({ key: c });
      typeof d == "string" ? n.push(c) : (await this.set({ key: c, value: u }), s.push(c));
    }
    return { migrated: s, existing: n };
  }
  async removeOld() {
    const e = "_cap_", s = Object.keys(this.impl).filter((n) => n.indexOf(e) === 0);
    for (const n of s)
      this.impl.removeItem(n);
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
const Hn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  PreferencesWeb: Vn
}, Symbol.toStringTag, { value: "Module" }));
function as(t) {
  const e = t.split("/").filter((n) => n !== "."), s = [];
  return e.forEach((n) => {
    n === ".." && s.length > 0 && s[s.length - 1] !== ".." ? s.pop() : s.push(n);
  }), s.join("/");
}
function Kn(t, e) {
  t = as(t), e = as(e);
  const s = t.split("/"), n = e.split("/");
  return t !== e && s.every((i, a) => i === n[a]);
}
class it extends ce {
  constructor() {
    super(...arguments), this.DB_VERSION = 1, this.DB_NAME = "Disc", this._writeCmds = ["add", "put", "delete"], this.downloadFile = async (e) => {
      var s, n;
      const i = rs(e, e.webFetchExtra), a = await fetch(e.url, i);
      let o;
      if (!e.progress)
        o = await a.blob();
      else if (!a?.body)
        o = new Blob();
      else {
        const u = a.body.getReader();
        let d = 0;
        const f = [], h = a.headers.get("content-type"), p = parseInt(a.headers.get("content-length") || "0", 10);
        for (; ; ) {
          const { done: w, value: x } = await u.read();
          if (w)
            break;
          f.push(x), d += x?.length || 0;
          const $ = {
            url: e.url,
            bytes: d,
            contentLength: p
          };
          this.notifyListeners("progress", $);
        }
        const g = new Uint8Array(d);
        let v = 0;
        for (const w of f)
          typeof w > "u" || (g.set(w, v), v += w.length);
        o = new Blob([g.buffer], { type: h || void 0 });
      }
      return { path: (await this.writeFile({
        path: e.path,
        directory: (s = e.directory) !== null && s !== void 0 ? s : void 0,
        recursive: (n = e.recursive) !== null && n !== void 0 ? n : !1,
        data: o
      })).uri, blob: o };
    };
  }
  readFileInChunks(e, s) {
    throw this.unavailable("Method not implemented.");
  }
  async initDb() {
    if (this._db !== void 0)
      return this._db;
    if (!("indexedDB" in window))
      throw this.unavailable("This browser doesn't support IndexedDB");
    return new Promise((e, s) => {
      const n = indexedDB.open(this.DB_NAME, this.DB_VERSION);
      n.onupgradeneeded = it.doUpgrade, n.onsuccess = () => {
        this._db = n.result, e(n.result);
      }, n.onerror = () => s(n.error), n.onblocked = () => {
        console.warn("db blocked");
      };
    });
  }
  static doUpgrade(e) {
    const n = e.target.result;
    switch (e.oldVersion) {
      case 0:
      case 1:
      default:
        n.objectStoreNames.contains("FileStorage") && n.deleteObjectStore("FileStorage"), n.createObjectStore("FileStorage", { keyPath: "path" }).createIndex("by_folder", "folder");
    }
  }
  async dbRequest(e, s) {
    const n = this._writeCmds.indexOf(e) !== -1 ? "readwrite" : "readonly";
    return this.initDb().then((i) => new Promise((a, o) => {
      const d = i.transaction(["FileStorage"], n).objectStore("FileStorage")[e](...s);
      d.onsuccess = () => a(d.result), d.onerror = () => o(d.error);
    }));
  }
  async dbIndexRequest(e, s, n) {
    const i = this._writeCmds.indexOf(s) !== -1 ? "readwrite" : "readonly";
    return this.initDb().then((a) => new Promise((o, c) => {
      const h = a.transaction(["FileStorage"], i).objectStore("FileStorage").index(e)[s](...n);
      h.onsuccess = () => o(h.result), h.onerror = () => c(h.error);
    }));
  }
  getPath(e, s) {
    const n = s !== void 0 ? s.replace(/^[/]+|[/]+$/g, "") : "";
    let i = "";
    return e !== void 0 && (i += "/" + e), s !== "" && (i += "/" + n), i;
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
    const s = this.getPath(e.directory, e.path), n = await this.dbRequest("get", [s]);
    if (n === void 0)
      throw Error("File does not exist.");
    return { data: n.content ? n.content : "" };
  }
  /**
   * Write a file to disk in the specified location on device
   * @param options options for the file write
   * @return a promise that resolves with the file write result
   */
  async writeFile(e) {
    const s = this.getPath(e.directory, e.path);
    let n = e.data;
    const i = e.encoding, a = e.recursive, o = await this.dbRequest("get", [s]);
    if (o && o.type === "directory")
      throw Error("The supplied path is a directory.");
    const c = s.substr(0, s.lastIndexOf("/"));
    if (await this.dbRequest("get", [c]) === void 0) {
      const h = c.indexOf("/", 1);
      if (h !== -1) {
        const p = c.substr(h);
        await this.mkdir({
          path: p,
          directory: e.directory,
          recursive: a
        });
      }
    }
    if (!i && !(n instanceof Blob) && (n = n.indexOf(",") >= 0 ? n.split(",")[1] : n, !this.isBase64String(n)))
      throw Error("The supplied data is not valid base64 content.");
    const d = Date.now(), f = {
      path: s,
      folder: c,
      type: "file",
      size: n instanceof Blob ? n.size : n.length,
      ctime: d,
      mtime: d,
      content: n
    };
    return await this.dbRequest("put", [f]), {
      uri: f.path
    };
  }
  /**
   * Append to a file on disk in the specified location on device
   * @param options options for the file append
   * @return a promise that resolves with the file write result
   */
  async appendFile(e) {
    const s = this.getPath(e.directory, e.path);
    let n = e.data;
    const i = e.encoding, a = s.substr(0, s.lastIndexOf("/")), o = Date.now();
    let c = o;
    const u = await this.dbRequest("get", [s]);
    if (u && u.type === "directory")
      throw Error("The supplied path is a directory.");
    if (await this.dbRequest("get", [a]) === void 0) {
      const h = a.indexOf("/", 1);
      if (h !== -1) {
        const p = a.substr(h);
        await this.mkdir({
          path: p,
          directory: e.directory,
          recursive: !0
        });
      }
    }
    if (!i && !this.isBase64String(n))
      throw Error("The supplied data is not valid base64 content.");
    if (u !== void 0) {
      if (u.content instanceof Blob)
        throw Error("The occupied entry contains a Blob object which cannot be appended to.");
      u.content !== void 0 && !i ? n = btoa(atob(u.content) + atob(n)) : n = u.content + n, c = u.ctime;
    }
    const f = {
      path: s,
      folder: a,
      type: "file",
      size: n.length,
      ctime: c,
      mtime: o,
      content: n
    };
    await this.dbRequest("put", [f]);
  }
  /**
   * Delete a file from disk
   * @param options options for the file delete
   * @return a promise that resolves with the deleted file data result
   */
  async deleteFile(e) {
    const s = this.getPath(e.directory, e.path);
    if (await this.dbRequest("get", [s]) === void 0)
      throw Error("File does not exist.");
    if ((await this.dbIndexRequest("by_folder", "getAllKeys", [IDBKeyRange.only(s)])).length !== 0)
      throw Error("Folder is not empty.");
    await this.dbRequest("delete", [s]);
  }
  /**
   * Create a directory.
   * @param options options for the mkdir
   * @return a promise that resolves with the mkdir result
   */
  async mkdir(e) {
    const s = this.getPath(e.directory, e.path), n = e.recursive, i = s.substr(0, s.lastIndexOf("/")), a = (s.match(/\//g) || []).length, o = await this.dbRequest("get", [i]), c = await this.dbRequest("get", [s]);
    if (a === 1)
      throw Error("Cannot create Root directory");
    if (c !== void 0)
      throw Error("Current directory does already exist.");
    if (!n && a !== 2 && o === void 0)
      throw Error("Parent directory must exist");
    if (n && a !== 2 && o === void 0) {
      const f = i.substr(i.indexOf("/", 1));
      await this.mkdir({
        path: f,
        directory: e.directory,
        recursive: n
      });
    }
    const u = Date.now(), d = {
      path: s,
      folder: i,
      type: "directory",
      size: 0,
      ctime: u,
      mtime: u
    };
    await this.dbRequest("put", [d]);
  }
  /**
   * Remove a directory
   * @param options the options for the directory remove
   */
  async rmdir(e) {
    const { path: s, directory: n, recursive: i } = e, a = this.getPath(n, s), o = await this.dbRequest("get", [a]);
    if (o === void 0)
      throw Error("Folder does not exist.");
    if (o.type !== "directory")
      throw Error("Requested path is not a directory");
    const c = await this.readdir({ path: s, directory: n });
    if (c.files.length !== 0 && !i)
      throw Error("Folder is not empty");
    for (const u of c.files) {
      const d = `${s}/${u.name}`;
      (await this.stat({ path: d, directory: n })).type === "file" ? await this.deleteFile({ path: d, directory: n }) : await this.rmdir({ path: d, directory: n, recursive: i });
    }
    await this.dbRequest("delete", [a]);
  }
  /**
   * Return a list of files from the directory (not recursive)
   * @param options the options for the readdir operation
   * @return a promise that resolves with the readdir directory listing result
   */
  async readdir(e) {
    const s = this.getPath(e.directory, e.path), n = await this.dbRequest("get", [s]);
    if (e.path !== "" && n === void 0)
      throw Error("Folder does not exist.");
    const i = await this.dbIndexRequest("by_folder", "getAllKeys", [IDBKeyRange.only(s)]);
    return { files: await Promise.all(i.map(async (o) => {
      let c = await this.dbRequest("get", [o]);
      return c === void 0 && (c = await this.dbRequest("get", [o + "/"])), {
        name: o.substring(s.length + 1),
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
    const s = this.getPath(e.directory, e.path);
    let n = await this.dbRequest("get", [s]);
    return n === void 0 && (n = await this.dbRequest("get", [s + "/"])), {
      uri: n?.path || s
    };
  }
  /**
   * Return data about a file
   * @param options the options for the stat operation
   * @return a promise that resolves with the file stat result
   */
  async stat(e) {
    const s = this.getPath(e.directory, e.path);
    let n = await this.dbRequest("get", [s]);
    if (n === void 0 && (n = await this.dbRequest("get", [s + "/"])), n === void 0)
      throw Error("Entry does not exist.");
    return {
      name: n.path.substring(s.length + 1),
      type: n.type,
      size: n.size,
      ctime: n.ctime,
      mtime: n.mtime,
      uri: n.path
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
  async _copy(e, s = !1) {
    let { toDirectory: n } = e;
    const { to: i, from: a, directory: o } = e;
    if (!i || !a)
      throw Error("Both to and from must be provided");
    n || (n = o);
    const c = this.getPath(o, a), u = this.getPath(n, i);
    if (c === u)
      return {
        uri: u
      };
    if (Kn(c, u))
      throw Error("To path cannot contain the from path");
    let d;
    try {
      d = await this.stat({
        path: i,
        directory: n
      });
    } catch {
      const v = i.split("/");
      v.pop();
      const w = v.join("/");
      if (v.length > 0 && (await this.stat({
        path: w,
        directory: n
      })).type !== "directory")
        throw new Error("Parent directory of the to path is a file");
    }
    if (d && d.type === "directory")
      throw new Error("Cannot overwrite a directory with a file");
    const f = await this.stat({
      path: a,
      directory: o
    }), h = async (g, v, w) => {
      const x = this.getPath(n, g), $ = await this.dbRequest("get", [x]);
      $.ctime = v, $.mtime = w, await this.dbRequest("put", [$]);
    }, p = f.ctime ? f.ctime : Date.now();
    switch (f.type) {
      case "file": {
        const g = await this.readFile({
          path: a,
          directory: o
        });
        s && await this.deleteFile({
          path: a,
          directory: o
        });
        let v;
        !(g.data instanceof Blob) && !this.isBase64String(g.data) && (v = Ze.UTF8);
        const w = await this.writeFile({
          path: i,
          directory: n,
          data: g.data,
          encoding: v
        });
        return s && await h(i, p, f.mtime), w;
      }
      case "directory": {
        if (d)
          throw Error("Cannot move a directory over an existing object");
        try {
          await this.mkdir({
            path: i,
            directory: n,
            recursive: !1
          }), s && await h(i, p, f.mtime);
        } catch {
        }
        const g = (await this.readdir({
          path: a,
          directory: o
        })).files;
        for (const v of g)
          await this._copy({
            from: `${a}/${v.name}`,
            to: `${i}/${v.name}`,
            directory: o,
            toDirectory: n
          }, s);
        s && await this.rmdir({
          path: a,
          directory: o
        });
      }
    }
    return {
      uri: u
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
it._debug = !0;
const Wn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  FilesystemWeb: it
}, Symbol.toStringTag, { value: "Module" }));
class zn extends ce {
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
const Gn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ShareWeb: zn
}, Symbol.toStringTag, { value: "Module" }));
