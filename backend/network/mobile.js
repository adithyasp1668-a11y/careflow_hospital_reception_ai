const queue = require("../appointments/queue.js"),
  ops = require("../appointments/operations.js"),
  qr = require("qrcode");
const page = require("../assets").read("pass.html");
const passes = new Map();
function interfaces() {
  return Object.entries(require("os").networkInterfaces())
    .flatMap(([label, list]) => list.map((a) => ({ ...a, label })))
    .filter(
      (a) =>
        !a.internal &&
        a.family === "IPv4" &&
        /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a.address),
    )
    .sort((a, b) => score(b) - score(a));
}
function score(a) {
  if (a.address === process.env.MOBILE_HOST) return 10;
  if (
    /virtual|docker|vpn|vmware|vbox|hyper-v|wsl|vEthernet|tailscale/i.test(
      a.label,
    )
  )
    return -1;
  return /wi.?fi|wireless|^wl/i.test(a.label) ? 3 : 1;
}
const hosted = process.env.RENDER === "true";
const share = hosted || process.argv.includes("--share-pass");
const enabled = !share && process.argv.includes("--mobile");
let origin = hosted ? process.env.CAREFLOW_ORIGIN : "",
  state = hosted
    ? "Hosted HTTPS"
    : share
      ? "Connecting"
      : enabled
        ? "Private Wi-Fi"
        : "Laptop only";
function status() {
  return state;
}
function seen(id, code) {
  const pass = [...passes.values()].find(
    (x) => x.id === id && x.code === code && x.until > Date.now(),
  );
  return { valid: !!pass, connected: !!pass && Date.now() - pass.last < 8500 };
}
let port;
function handle(db, req, res) {
  try {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Robots-Tag", "noindex, nofollow");
    if (
      share &&
      (!origin || (req.method === "POST" && req.headers.origin !== origin))
    ) {
      res.writeHead(403);
      return res.end();
    }
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'",
    );
    function fail() {
      res.writeHead(404);
      res.end();
    }
    if (req.method === "GET" && req.url === "/health") {
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      return res.end(
        "CareFlow 27 · Phone connection OK. Scan the current visit QR code on your laptop.",
      );
    }
    if (req.method === "GET" && req.url === "/") {
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      return res.end(page);
    }
    if (req.method !== "POST" || !["/status", "/arrive"].includes(req.url))
      return fail();
    const pass = passes.get(req.headers["x-pass"]);
    if (!pass || pass.until <= Date.now()) return fail();
    pass.last = Date.now();
    const row = db.prepare("select data from demos where id=?").get(pass.id);
    if (!row) return fail();
    const s = JSON.parse(row.data);
    const hospital = require("../../database/hospital.js").forDb(db);
    hospital?.prepare(s, pass.id);
    const p = s.records.find((x) => x.code === pass.code);
    if (!p) return fail();
    if (pass.number) {
      if (
        s.completed?.some(
          (v) => v.number === pass.number && v.arrival === pass.arrival,
        )
      )
        return res.end(JSON.stringify({ status: "Visited" }));
      if (p.number !== pass.number || p.arrival !== pass.arrival) return fail();
    } else if (!p.slot || (p.number ? p.visitRef : p.job) !== pass.job)
      return fail();
    if (req.url === "/arrive" && queue.arrive(s, p)) {
      ops.sync(s);
      db.prepare("update demos set data=? where id=?").run(
        JSON.stringify(s),
        pass.id,
      );
    }
    if (p.number) {
      pass.number = p.number;
      pass.arrival = p.arrival;
    }
    const d = require("../../database/seed/directory.json")[p.dept];
    res.setHeader("Content-Type", "application/json");
    res.end(
      JSON.stringify({
        status: p.status,
        slot: p.slot,
        doctor: d.name,
        room: d.room,
        number: p.number,
        estimate: hospital
          ? require("../appointments/waitEstimate.js")(db, p)
          : null,
        position: hospital
          ? hospital.position(p)
          : queue.waiting(s, p.dept).indexOf(p) + 1,
      }),
    );
  } catch {
    if (!res.headersSent) res.writeHead(503);
    res.end();
  }
}
function listen(db, connect = require("./tunnel.js").connect) {
  let shutdown;
  const server = require("http").createServer((req, res) => {
    handle(db, req, res);
  });
  server.on("close", () => {
    shutdown?.();
    port = undefined;
    passes.clear();
  });
  server.on("error", (e) => {
    port = undefined;
    console.error(
      "Visit pass unavailable",
      e.code,
      "Set MOBILE_PORT to a free port in .env.local and restart.",
    );
  });
  server.listen(
    enabled ? Number(process.env.MOBILE_PORT || 3099) : 0,
    enabled ? "0.0.0.0" : "127.0.0.1",
    () => {
      port = server.address().port;
      if (share) {
        console.log("Connecting the visit pass listener only…");
        shutdown = connect(port, (url, message) => {
          origin = url;
          state = url ? "Temporary HTTPS" : "Offline";
          if (!url) passes.clear();
          if (message) console.log(message);
        });
        return;
      }
      console.log(
        "Visit passes · " +
          (enabled ? "Private Wi-Fi" : "Laptop only") +
          " · port " +
          port,
      );
    },
  );
  if (enabled)
    for (const a of interfaces())
      console.log(
        a.label,
        "Phone test",
        "http://" +
          a.address +
          ":" +
          (process.env.MOBILE_PORT || 3099) +
          "/health",
      );
  return server;
}
async function issue(id, p, revoke) {
  for (const [k, v] of passes)
    if (v.until <= Date.now() || (v.id === id && v.code === p.code))
      passes.delete(k);
  if (revoke) return {};
  if (share && !origin) return { unavailable: true, share, state };
  if (!hosted && !port) return { unavailable: true };
  const choices = share
    ? [{ address: new URL(origin).hostname, label: "Temporary HTTPS" }]
    : enabled
      ? interfaces()
      : [];
  const lan = choices.length > 0;
  const key = crypto.randomUUID();
  passes.set(key, {
    id,
    code: p.code,
    job: p.job,
    number: p.number,
    arrival: p.arrival,
    until: Date.now() + 1800000,
  });
  const links = await Promise.all(
    (lan ? choices : [{ address: "127.0.0.1", label: "Laptop" }]).map(
      async ({ address: host, label }) => {
        const url = share
          ? origin + (hosted ? "/pass#" : "/#") + key
          : "http://" + host + ":" + port + "/#" + key;
        return {
          host,
          label,
          url,
          image: await qr.toDataURL(url, { width: 256 }),
        };
      },
    ),
  );
  return { links, lan, enabled, share, hosted };
}
module.exports = { handle, listen, issue, seen, status };
