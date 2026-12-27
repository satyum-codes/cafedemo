/* Juniper café server. No packages to install: run "node server.js". */
"use strict";

process.env.TZ = process.env.TZ || "Asia/Kolkata";

const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");
const zlib = require("zlib");
const Core = require("./public/js/core.js");

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");
const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, "data.json");
const SESSION_MS = 12 * 60 * 60 * 1000;

/* ---------- data ---------- */
const hashPin = (pin, salt) => crypto.scryptSync(String(pin), salt, 32).toString("hex");
const makePin = (pin) => {
  const salt = crypto.randomBytes(16).toString("hex");
  return { salt, hash: hashPin(pin, salt) };
};

let db;
if (fs.existsSync(DATA_FILE)) {
  // A damaged file should stop the server, not be silently replaced with an empty one
  db = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
} else {
  db = { pin: makePin(process.env.STAFF_PIN || "1234"), state: Core.createState() };
  save();
}

// Forgotten PIN: stop the server, then run "node server.js --reset-pin"
if (process.argv.includes("--reset-pin")) {
  db.pin = makePin("1234");
  save();
  console.log("Staff PIN reset to 1234. Change it after signing in.");
}

function save() {
  fs.writeFileSync(`${DATA_FILE}.tmp`, JSON.stringify(db));
  fs.renameSync(`${DATA_FILE}.tmp`, DATA_FILE);
}

const pinMatches = (pin) => crypto.timingSafeEqual(Buffer.from(hashPin(pin, db.pin.salt), "hex"), Buffer.from(db.pin.hash, "hex"));

/* ---------- sessions, limits, live updates ---------- */
const sessions = new Map(); // token -> expiry time
const streams = new Set();
const hits = new Map();

function limited(key, max) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < 60000);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > max;
}

function staffToken(req) {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  return sessions.get(token) > Date.now() ? token : null;
}

const broadcast = () => streams.forEach((res) => res.write("data: changed\n\n"));
setInterval(() => streams.forEach((res) => res.write(": ping\n\n")), 25000).unref();

/* ---------- http helpers ---------- */
function send(res, status, body) {
  const headers = { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
  let out = JSON.stringify(body);
  // Compress large replies, such as months of bills for the staff site
  if (out.length > 4000 && /gzip/.test(res.req.headers["accept-encoding"] || "")) {
    out = zlib.gzipSync(out);
    headers["Content-Encoding"] = "gzip";
  }
  res.writeHead(status, headers);
  res.end(out);
}

function readBody(req, max) {
  return new Promise((resolve, reject) => {
    // Requiring JSON means another website can't post here with a plain form
    if (!String(req.headers["content-type"]).startsWith("application/json")) return reject(new Error("Bad request."));
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > max) {
        reject(new Error("Request too large."));
        req.destroy();
      } else chunks.push(c);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}") || {});
      } catch {
        reject(new Error("Bad request."));
      }
    });
    req.on("error", reject);
  });
}

function runAction(body, ctx) {
  const done = Core.apply(db.state, String(body.name), body.payload, ctx);
  db.state = done.state;
  save();
  broadcast();
  return done.result;
}

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".txt": "text/plain; charset=utf-8" };

function serveFile(res, urlPath) {
  const route = urlPath === "/" ? "/index.html" : urlPath === "/staff" ? "/staff.html" : urlPath;
  const file = path.join(PUBLIC_DIR, path.normalize(route));
  if (!file.startsWith(PUBLIC_DIR + path.sep)) return send(res, 404, { error: "Not found" });
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, { error: "Not found" });
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-cache", "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY" });
    res.end(data);
  });
}

/* ---------- routes ---------- */
const server = http.createServer(async (req, res) => {
  const ip = req.socket.remoteAddress;
  try {
    const url = new URL(req.url, "http://localhost");
    const route = `${req.method} ${url.pathname}`;

    if (route === "GET /api/health") return send(res, 200, { juniper: true });

    if (route === "GET /api/events") {
      res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" });
      res.write(": connected\n\n");
      streams.add(res);
      req.on("close", () => streams.delete(res));
      return;
    }

    if (route === "GET /api/state") return send(res, 200, Core.publicView(db.state, Object.fromEntries(url.searchParams)));

    if (route === "POST /api/action") {
      if (limited(`a${ip}`, 120)) return send(res, 429, { error: "Too many requests. Please wait a minute." });
      const body = await readBody(req, 50000);
      if (!Core.isPublic(String(body.name))) return send(res, 403, { error: "Not allowed." });
      return send(res, 200, { result: runAction(body, { staff: false, clientId: body.clientId }) });
    }

    if (route === "POST /api/login") {
      if (limited(`l${ip}`, 8)) return send(res, 429, { error: "Too many tries. Wait a minute." });
      const { pin } = await readBody(req, 1000);
      if (!pinMatches(pin)) return send(res, 403, { error: "Incorrect PIN." });
      const token = crypto.randomBytes(24).toString("hex");
      sessions.set(token, Date.now() + SESSION_MS);
      return send(res, 200, { token });
    }

    if (url.pathname.startsWith("/api/staff/")) {
      const token = staffToken(req);
      if (!token) return send(res, 401, { error: "Please sign in again." });
      if (route === "GET /api/staff/state") return send(res, 200, db.state);
      if (route === "POST /api/staff/action") {
        const body = await readBody(req, 5e7);
        return send(res, 200, { result: runAction(body, { staff: true, clientId: body.clientId }) });
      }
      if (route === "POST /api/staff/pin") {
        if (limited(`p${ip}`, 8)) return send(res, 429, { error: "Too many tries. Wait a minute." });
        const { oldPin, newPin } = await readBody(req, 1000);
        if (!pinMatches(oldPin)) return send(res, 403, { error: "Current PIN is wrong." });
        if (!/^\d{4,8}$/.test(newPin)) return send(res, 400, { error: "The new PIN must be 4 to 8 digits." });
        db.pin = makePin(newPin);
        save();
        sessions.forEach((_, t) => t !== token && sessions.delete(t));
        return send(res, 200, {});
      }
      if (route === "POST /api/staff/logout") {
        sessions.delete(token);
        return send(res, 200, {});
      }
    }

    if (url.pathname.startsWith("/api/") || req.method !== "GET") return send(res, 404, { error: "Not found" });
    return serveFile(res, decodeURIComponent(url.pathname));
  } catch (err) {
    if (!res.headersSent) send(res, 400, { error: err.message });
  }
});

server.listen(PORT, () => {
  const lan = Object.values(os.networkInterfaces()).flat().filter((n) => n && n.family === "IPv4" && !n.internal).map((n) => n.address);
  console.log("\nJuniper is running.\n");
  for (const host of ["localhost", ...lan]) {
    console.log(`  Customer site:  http://${host}:${PORT}/`);
    console.log(`  Staff site:     http://${host}:${PORT}/staff\n`);
  }
  if (pinMatches("1234")) console.log("  WARNING: the staff PIN is still 1234. Change it in Staff > Settings.\n");
});
