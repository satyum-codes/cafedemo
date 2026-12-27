/* Data layer used by both websites.
   "server" mode: server.js holds the data, so all devices share it.
   "local" mode (files opened directly, or a static host): data stays in this browser. */
window.Store = (() => {
  "use strict";

  const KEY = "juniper2_state";
  const PIN_KEY = "juniper2_pin";
  const TOKEN_KEY = "juniper2_token";
  const CLIENT_KEY = "juniper2_client";

  const get = (k) => {
    try { return localStorage.getItem(k); } catch { return null; }
  };
  const set = (k, v) => {
    try {
      if (v === null) localStorage.removeItem(k);
      else localStorage.setItem(k, v);
      return true;
    } catch { return false; }
  };

  let clientId = get(CLIENT_KEY);
  if (!clientId) {
    clientId = `c-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    set(CLIENT_KEY, clientId);
  }

  let role = "guest";
  let token = get(TOKEN_KEY);
  let context = () => ({ table: 1, mode: "Dine-in" });
  let listener = () => {};
  let sequence = 0;

  const store = {
    mode: "local",
    online: true,
    clientId,
    view: null,
    get signedIn() {
      return Boolean(token);
    },
  };

  function localState() {
    try {
      const s = JSON.parse(get(KEY));
      if (s && s.settings && s.menu) return s;
    } catch {
      // fall through to a fresh state
    }
    return Core.createState();
  }

  async function api(path, body) {
    const headers = {};
    if (role === "staff" && token) headers.Authorization = `Bearer ${token}`;
    if (body) headers["Content-Type"] = "application/json";
    let res;
    try {
      res = await fetch(path, { method: body ? "POST" : "GET", headers, body: body && JSON.stringify(body), cache: "no-store" });
    } catch {
      throw new Error("Can't reach the café server. Check your connection.");
    }
    const data = await res.json().catch(() => ({}));
    if (res.status === 401 && token) {
      token = null;
      set(TOKEN_KEY, null);
    }
    if (!res.ok) throw new Error(data.error || "Something went wrong.");
    return data;
  }

  store.refresh = async () => {
    const mine = ++sequence;
    let view = null;
    let online = true;
    if (store.mode === "local") {
      const state = localState();
      if (role === "guest") view = Core.publicView(state, { ...context(), clientId });
      else if (token) view = state;
    } else {
      try {
        const q = new URLSearchParams({ ...context(), clientId });
        if (role === "guest") view = await api(`api/state?${q}`);
        else if (token) view = await api("api/staff/state");
      } catch {
        online = false;
        view = role === "staff" && !token ? null : store.view;
      }
    }
    if (mine !== sequence) return; // a newer refresh has already started
    store.online = online;
    store.view = view;
    listener();
  };

  store.act = async (name, payload = {}) => {
    let result;
    if (store.mode === "local") {
      const done = Core.apply(localState(), name, payload, { staff: role === "staff" && Boolean(token), clientId });
      if (!set(KEY, JSON.stringify(done.state))) throw new Error("This browser can't save data.");
      result = done.result;
    } else {
      result = (await api(role === "staff" ? "api/staff/action" : "api/action", { name, payload, clientId })).result;
    }
    await store.refresh();
    return result;
  };

  store.login = async (pin) => {
    if (store.mode === "local") {
      if (pin !== (get(PIN_KEY) || "1234")) throw new Error("Incorrect PIN.");
      token = "local";
    } else {
      token = (await api("api/login", { pin })).token;
    }
    set(TOKEN_KEY, token);
    await store.refresh();
  };

  store.logout = async () => {
    if (store.mode === "server") await api("api/staff/logout", {}).catch(() => {});
    token = null;
    set(TOKEN_KEY, null);
    await store.refresh();
  };

  store.changePin = async (oldPin, newPin) => {
    if (!/^\d{4,8}$/.test(newPin)) throw new Error("The new PIN must be 4 to 8 digits.");
    if (store.mode === "local") {
      if (oldPin !== (get(PIN_KEY) || "1234")) throw new Error("Current PIN is wrong.");
      set(PIN_KEY, newPin);
    } else {
      await api("api/staff/pin", { oldPin, newPin });
    }
  };

  store.init = async (opts) => {
    role = opts.role;
    context = opts.context || context;
    listener = opts.onChange;

    // Only a clear "no server here" answer selects local mode. A network failure must not,
    // or an order could be saved on the phone and never reach the kitchen.
    if (location.protocol.startsWith("http")) {
      try {
        const res = await fetch("api/health", { cache: "no-store" });
        const data = await res.json().catch(() => null);
        store.mode = data?.juniper || res.status >= 500 ? "server" : "local";
      } catch {
        store.mode = "server";
      }
    }

    if (store.mode === "server") {
      const events = new EventSource("api/events");
      events.onmessage = () => store.refresh();
      events.onopen = () => store.refresh();
      setInterval(() => store.refresh(), 20000); // backup if the live connection drops
    } else {
      window.addEventListener("storage", (e) => {
        if (e.key === TOKEN_KEY) token = e.newValue;
        if (e.key === KEY || e.key === TOKEN_KEY) store.refresh();
      });
    }
    await store.refresh();
  };

  return store;
})();
