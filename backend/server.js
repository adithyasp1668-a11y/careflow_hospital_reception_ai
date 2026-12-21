const assets = require("./assets");
process.env.WHATSAPP_ENABLED = "false";
const service = require("./appointments/handoffs.js");

const ops = require("./appointments/operations.js");
const grants = require("./ai/grants.js");
const audio = require("./ai/transcribe.js");
const { turn, isReady } = require("./ai/assistant.js");
const { fresh, run, directory } = require("./appointments/engine.js"),
  fs = require("fs"),
  { DatabaseSync } = require("node:sqlite");
const storage26 = require("../database/recovery.js");
const db = new DatabaseSync(storage26.location());
const render = process.env.RENDER === "true";
const external = process.env.CAREFLOW_ORIGIN || "";
if (render && !external)
  throw Error("Set CAREFLOW_ORIGIN to your Vercel HTTPS origin");
if (
  external &&
  (process.env.AUTH_MODE !== "firebase" ||
    !process.env.ADMIN_FIREBASE_UID?.trim() ||
    !external.startsWith("https://") ||
    new URL(external).origin !== external)
)
  throw Error(
    "HTTPS proxy mode needs a canonical HTTPS origin, Firebase and administrator UID",
  );
const secure = external ? "; Secure" : "";
require("../database/schema.js")(db, "sessions");

const hospital = require("../database/hospital.js").setup(db);
console.log(
  "Grant configuration (not a connection test) · GPT",
  grants.services.chat ? "loaded" : "missing",
  "· Smallest AI",
  grants.services.voice ? "loaded" : "missing",
);
if (!fs.existsSync(".env.local"))
  console.log(
    "Missing .env.local beside package.json. Run npm run restore-grants to import settings from your previous CareFlow folder.",
  );
const patients = require("./access/patient.js")(db);
const mode = process.env.AUTH_MODE || "email";
if (!["email", "firebase", "demo"].includes(mode))
  throw Error("Invalid AUTH_MODE");
if (mode === "email" && process.env.MAIL_MODE !== "smtp")
  throw Error(
    "Set MAIL_MODE=smtp for Gmail, AUTH_MODE=firebase for Firebase or explicitly AUTH_MODE=demo for local testing.",
  );
if (mode === "demo" && process.env.MAIL_MODE === "smtp")
  throw Error("For local demo set MAIL_MODE=preview");
const firebase =
  mode === "firebase" ? require("../database/cloud.js")(db) : null;
const metrics25 = require("./reports/metrics.js").setup(db);
const management = require("./access/staff.js")(
  db,
  directory,
  firebase ? process.env.ADMIN_FIREBASE_UID?.trim() : "",
);
console.log("Patient access · " + mode);
function start() {
  const stream = require("./network/live.js")(db);
  ops.announce();
  ops.worker(db);
  if (firebase && process.env.EMAIL_REMINDERS === "true")
    setInterval(
      () =>
        patients
          .reminders()
          .catch(() => console.error("Reminder check failed")),
      30000,
    ).unref();
  let currentDay, slots;
  function calendar() {
    const day = Math.floor((Date.now() + 19800000) / 86400000);
    if (currentDay !== day) {
      currentDay = day;
      slots = fresh(14).slots;
    }
    return slots;
  }
  const wait = hospital.waiting;
  setInterval(() => wait.tick(calendar()), 5000).unref();
  const mobile = require("./network/mobile.js");
  if (!render) mobile.listen(db);
  require("http")
    .createServer(async (req, res) => {
      try {
        const route = req.url.split("?")[0];
        const file = route === "/" ? "index.html" : route.slice(1);
        const session15 = req.headers.cookie?.match(
          /(?:^|; )patient15=([a-f0-9-]{36})/,
        )?.[1];
        const patient = (firebase || patients).get(session15);
        res.setHeader("Cache-Control", "private, no-store");
        res.setHeader("X-Frame-Options", "DENY");
        res.setHeader("Referrer-Policy", "no-referrer");
        res.setHeader("X-Content-Type-Options", "nosniff");
        res.setHeader(
          "Permissions-Policy",
          "camera=(), geolocation=(), microphone=(self)",
        );
        if (file === "health" && req.method === "GET") {
          res.setHeader("Content-Type", "application/json");
          try {
            db.prepare("SELECT id FROM demos LIMIT 1").get();
            db.prepare("SELECT owner FROM roster17 LIMIT 1").get();
            return res.end('{"status":"ready"}');
          } catch {
            res.writeHead(503);
            return res.end('{"status":"unavailable"}');
          }
        }
        const host = req.headers.host || "";
        const expected = external || "http://" + host;
        if (
          external
            ? host !==
                (render
                  ? process.env.RENDER_EXTERNAL_HOSTNAME
                  : new URL(external).host) ||
              req.headers["x-forwarded-proto"] !== "https"
            : !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)
        )
          return deny();
        if (
          !["GET", "POST"].includes(req.method) ||
          (req.method === "POST" && req.headers.origin !== expected)
        )
          return deny();
        if (render && ["pass", "status", "arrive"].includes(file)) {
          req.url = file === "pass" ? "/" : "/" + file;
          return mobile.handle(db, req, res);
        }
        if (file === "events" && patient && req.method === "GET")
          return stream(res, () => !!(firebase || patients).get(session15));
        if (file === "access")
          return res.end(
            JSON.stringify({
              mode: process.env.MAIL_MODE,
              firebase: firebase
                ? {
                    apiKey: process.env.FIREBASE_API_KEY,
                    projectId: process.env.FIREBASE_PROJECT_ID,
                    appId: process.env.FIREBASE_APP_ID,
                    authDomain:
                      process.env.FIREBASE_PROJECT_ID + ".firebaseapp.com",
                  }
                : null,
            }),
          );
        if (!patient && file === "index.html") {
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          return res.end(assets.read("login.html"));
        }
        if (!patient && !["api", "login.js", "font.ttf"].includes(file)) {
          res.writeHead(401);
          return res.end();
        }
        const mime = assets.mime;
        res.setHeader("Cache-Control", "no-store");
        if (Object.hasOwn(mime, file)) {
          res.setHeader("Content-Type", mime[file]);
          return res.end(assets.read(file));
        }
        if (file === "transcribe") return await audio.transcribe(req, res);
        if (file !== "api" && !/^ticket-\d+\.(pdf|ics|eml)$/.test(file)) {
          res.writeHead(404);
          return res.end();
        }
        let body = "";
        for await (const chunk of req) {
          body += chunk;
          if (body.length > 12000) throw Error();
        }
        const guest =
          req.headers.cookie?.match(/(?:^|; )demo=([a-f0-9-]{36})/)?.[1] ||
          crypto.randomUUID();
        res.setHeader(
          "Set-Cookie",
          "demo=" +
            guest +
            "; HttpOnly; SameSite=Strict; Max-Age=2592000; Path=/" +
            secure,
        );
        const { action, input, hi, cloud, account, first23 } = JSON.parse(
          body || "{}",
        );
        const id = patient?.id || guest;
        if (
          ["request15", "verify15", "signout15", "firebase16"].includes(action)
        ) {
          if (file !== "api") return deny();
          if (
            req.method !== "POST" ||
            req.headers["x-careflow"] !== "grant" ||
            !(req.headers.origin === expected)
          )
            return deny();
          let result;
          if (firebase) {
            if (action === "signout15") {
              firebase.logout(session15);
              result = { clear: true };
            } else if (action === "firebase16" && typeof input === "string") {
              try {
                result = { session: await firebase.login(input) };
              } catch {
                return deny();
              }
            } else return deny();
          } else {
            if (action === "firebase16") return deny();
            result = await patients.auth(action, guest, session15, input);
          }
          if (result.session || result.clear)
            res.setHeader("Set-Cookie", [
              "demo=" +
                guest +
                "; HttpOnly; SameSite=Strict; Max-Age=2592000; Path=/" +
                secure,
              "patient15=" +
                (result.session || "") +
                "; HttpOnly; SameSite=Strict; Path=/; Max-Age=" +
                (result.clear ? 0 : 3600) +
                secure,
            ]);
          delete result.session;
          return res.end(JSON.stringify(result));
        }
        if (!patient) {
          res.writeHead(401);
          return res.end();
        }
        if (patient && action === "reset") return deny();
        const dates = calendar();
        if (
          ["pick", "block"].includes(action) &&
          first23 &&
          first23 !== dates[0]
        ) {
          res.writeHead(409);
          return res.end();
        }
        wait.tick(dates);
        const token = req.headers["x-session"];
        let role = management.access(ops, patient, token);
        if (action === "benchmark25") {
          if (
            role !== "Administrator" ||
            req.method !== "POST" ||
            file !== "api" ||
            req.headers["x-careflow"] !== "grant"
          )
            return deny();
          res.setHeader("Content-Type", "application/json");
          return res.end(JSON.stringify(require("./reports/benchmark.js")()));
        }
        const scope18 = ops.department(id, token);
        const assigned = management.account(patient.uid);
        const staffKey =
          role === "Doctor" && scope18 !== null ? "doctor-" + scope18 : role;

        const revision = directory.map((d) => d.revision).join(",");
        if (["clinic24", "staff24"].includes(action)) {
          if (
            file !== "api" ||
            req.method !== "POST" ||
            req.headers["x-careflow"] !== "grant" ||
            !management.update(role, id, action, input)
          )
            return deny();
          return res.end(JSON.stringify({ ok: true }));
        }
        if (["arrive", "consult", "finish", "block"].includes(action)) {
          if (
            file !== "api" ||
            req.headers["x-careflow"] !== "grant" ||
            req.method !== "POST"
          )
            return deny();
          const current = db
            .prepare("select data from demos where id=?")
            .get(id);
          if (!current || !hospital.staff(role, action, input, dates, scope18))
            return deny();
        }
        if (["deskAck", "deskClose"].includes(action)) {
          if (
            file !== "api" ||
            req.method !== "POST" ||
            req.headers["x-careflow"] !== "grant" ||
            !service.handle(db, role, action, input)
          )
            return deny();
        }
        const data = db.prepare("select data from demos where id=?").get(id);
        const s = data && action !== "reset" ? JSON.parse(data.data) : fresh();
        if (patient && !data) s.records = [];
        s.slots = dates;
        hospital.prepare(s, id);
        function deny() {
          res.writeHead(403);
          res.end();
        }
        if (file !== "api") {
          const p = s.records.find(
            (p) => p.code === file.slice(7, -4) && p.slot,
          );
          if (!p) return deny();
          if (file.endsWith(".pdf")) return ops.ticket(res, p);
          const job = s.jobs?.find(
            (j) => j.id === p.job && j.slot === p.slot && j.dept === p.dept,
          );
          if (!job || p.status !== "Booked" || !Number.isFinite(job.start))
            return deny();
          return await require("./appointments/visit.js")(
            res,
            p,
            job,
            file.slice(-3),
          );
        }
        if (action && req.headers["x-careflow"] !== "grant") return deny();
        if (action === "passStatus")
          return res.end(JSON.stringify(mobile.seen(id, input)));
        if (["mobile", "revoke"].includes(action)) {
          const p = s.records.find((r) => r.code === input);
          if (!p || !p.slot || (!p.job && !p.number)) return deny();
          return res.end(
            JSON.stringify(await mobile.issue(id, p, action === "revoke")),
          );
        }
        if (
          action === "rate" &&
          (req.method !== "POST" || !service.rate(s, input))
        )
          return deny();
        if (action === "login") {
          if (req.method !== "POST") return deny();
          const session = management.login(ops, patient, account, input);
          management.audit(
            id,
            session ? account : "Guest",
            session ? "Staff signed in" : "Staff access denied",
          );
          if (!session) return deny();
          res.setHeader("Content-Type", "application/json");
          return res.end(JSON.stringify({ session }));
        }
        if (action === "logout") {
          if (role) management.audit(id, staffKey, "Staff signed out");
          ops.logout(token);
          role = null;
        }
        if (["ack", "staffReply", "resolve"].includes(action) && !role)
          return deny();
        if (
          action &&
          ![
            "arrive",
            "consult",
            "finish",
            "join23",
            "day23",
            "leave23",
            "rate",
            "deskAck",
            "deskClose",
            "logout",
            "start",
            "end",
            "talk",
            "pick",
            "ack",
            "staffReply",
            "resolve",

            "reset",
            "voice",
            "remind",
            "optin",
            "block",
            "publish",
            "removeFAQ",
          ].includes(action)
        )
          return deny();
        if (["join23", "leave23"].includes(action)) {
          if (action === "join23" && typeof input === "string") {
            const h = directory[+input[0]]?.hours;
            if (h !== "both" && !input.endsWith(h)) return deny();
          }
          if (req.method !== "POST" || !wait.change(id, action, input, dates))
            return deny();
          wait.tick(dates);
        }
        if (action === "day23") {
          if (
            req.method !== "POST" ||
            role !== "Doctor" ||
            typeof input !== "string"
          )
            return deny();
          const [d, n, op, label] = input.split(":");
          if (
            !/^[012]$/.test(d) ||
            !/^\d+$/.test(n) ||
            +n % 2 ||
            !dates[+n] ||
            dates[+n] !== label ||
            !["hold", "open"].includes(op) ||
            (scope18 != null && +d !== scope18)
          )
            return deny();
          db.exec("begin immediate");
          try {
            for (const slot of dates.slice(+n, +n + 2)) {
              if (op === "open")
                db.prepare("delete from holds17 where dept=? and slot=?").run(
                  +d,
                  slot,
                );
              else
                db.prepare("insert or ignore into holds17 values(?,?)").run(
                  +d,
                  slot,
                );
            }
            db.exec("commit");
          } catch (e) {
            db.exec("rollback");
            throw e;
          }
        }
        if (["publish", "removeFAQ"].includes(action)) {
          if (!role) return deny();
          if (action === "publish")
            require("./ai/knowledge.js").publish(s, input);
          else s.library = (s.library || []).filter((x) => x.id !== input);
        }
        ops.sync(s);
        if (["remind", "optin"].includes(action)) {
          const job = s.jobs.find(
            (j) => j.id === input && j.state === "Scheduled",
          );
          if (!job) return deny();
          if (action === "remind") job.due = Date.now();
          else if (ops.wa) job.optIn = !job.optIn;
        }
        const local =
          req.method === "POST" &&
          req.headers["sec-fetch-site"] === "same-origin" &&
          req.headers.origin === expected &&
          req.headers["x-careflow"] === "grant";
        if (action === "voice") {
          const call = s.calls[0],
            msg = call?.messages.at(-1);
          if (
            !local ||
            !grants.services.voice ||
            !call?.active ||
            call.stage === "Handoff" ||
            msg[0] !== "Mira"
          ) {
            res.writeHead(403);
            return res.end();
          }
          try {
            const audio = await grants.speak(msg[1]);
            res.setHeader("Content-Type", "audio/wav");
            return res.end(audio);
          } catch {
            res.writeHead(502);
            return res.end();
          }
        }
        if (action) {
          if (
            action !== "publish" &&
            input !== undefined &&
            (typeof input !== "string" ||
              input.length > (action === "talk" ? 360 : 180))
          )
            throw Error("Invalid input");
          if (
            ![
              "arrive",
              "consult",
              "finish",
              "join23",
              "day23",
              "leave23",
              "rate",
              "deskAck",
              "deskClose",
              "logout",
              "remind",
              "optin",
              "block",
              "publish",
              "removeFAQ",
            ].includes(action)
          )
            await turn(s, action, input, hi, local && cloud === true);
          if (revision !== directory.map((d) => d.revision).join(",")) {
            res.writeHead(409);
            return res.end();
          }
          ops.sync(s);
          if (
            data?.data !==
            db.prepare("select data from demos where id=?").get(id)?.data
          ) {
            res.writeHead(409);
            return res.end();
          }
        }
        wait.tick(dates);
        if (!data || action || JSON.stringify(s) !== data.data)
          db.prepare("replace into demos values(?,?)").run(
            id,
            JSON.stringify(s),
          );
        wait.tick(dates);
        if (
          role &&
          [
            "consult",
            "finish",
            "arrive",
            "block",
            "day23",
            "deskAck",
            "deskClose",
            "publish",
            "removeFAQ",
            "staffReply",
            "resolve",
            "ack",
          ].includes(action)
        )
          management.audit(
            id,
            staffKey,
            action + (["day23", "block"].includes(action) ? " · " + input : ""),
          );
        if (firebase && action) void firebase.sync(id);
        if (
          patient &&
          action === "talk" &&
          (!firebase ||
            patient.email === process.env.MAIL_TEST_TO?.trim().toLowerCase())
        )
          void patients
            .notify(patient, JSON.parse(data?.data || "null"), s)
            .catch(() => console.error("Notification unavailable"));
        res.setHeader("Content-Type", "application/json");
        res.end(
          JSON.stringify({
            ...s,
            patient: {
              ...patients.profile(patient),
              name: patient.name,
              firestore: firebase?.status(id),
              mailAllowed:
                !firebase ||
                patient.email ===
                  process.env.MAIL_TEST_TO?.trim().toLowerCase(),
            },
            workspace: require("node:crypto")
              .createHash("sha256")
              .update(id)
              .digest("hex")
              .slice(0, 6)
              .toUpperCase(),
            ...hospital.view(
              s,
              id,
              role === "Administrator" ? null : role,
              scope18,
            ),
            role,
            metrics25: metrics25(role),
            health26:
              role === "Administrator"
                ? {
                    uptime: Math.floor(process.uptime()),
                    mode,
                    proxy: !!external,
                    passes27: mobile.status(),
                    model: !!isReady(),
                    chat: !!grants.services.chat,
                    voice: !!grants.services.voice,
                  }
                : undefined,
            admin24: management.dashboard(role, dates),
            identity24: management.secure ? assigned || "unassigned" : null,
            deskAlerts: service.desk(db, role),
            feedback: service.summary(db, role, scope18),
            demo21: mode === "demo",
            namedDoctors: ops.named,
            doctorIndex: role ? scope18 : null,
            history: (s.completed || []).slice(0, 50),

            library: role ? s.library : undefined,
            ...wait.view(id, role, scope18),
            whatsapp: ops.wa,
            waLast: ops.wa ? process.env.WHATSAPP_TEST_TO.slice(-4) : null,
            calls: role
              ? s.calls
              : s.calls.slice(0, 1).map(({ log, events, ...rest }) => ({
                  ...rest,
                  events: [],
                  log: [],
                })),
            alerts: role
              ? s.alerts
              : s.alerts.filter((a) => !a.ack).map(() => ({ ack: false })),
            outbox: role ? s.outbox : [],
            directory,
            semantic: isReady(),
            transcription: audio.enabled,
            grants: grants.services,
          }),
        );
      } catch (e) {
        if (e.message === "slot conflict") {
          res.writeHead(409);
          return res.end();
        }
        console.error(e);
        res.writeHead(400);
        res.end();
      }
    })
    .on("error", (e) => {
      console.error(
        "CareFlow failed to start",
        e.code,
        "Stop older copies with Ctrl+C or change PORT in .env.local.",
      );
      process.exit(1);
    })
    .listen(process.env.PORT || 3000, render ? "0.0.0.0" : "127.0.0.1", () =>
      console.log(
        external
          ? "CareFlow 29 · " + external
          : "CareFlow 29 · Laptop http://127.0.0.1:" +
              (process.env.PORT || 3000) +
              "/#visits",
      ),
    );
}
if (firebase)
  firebase
    .bootstrap()
    .then(start)
    .catch((e) => {
      console.error("Could not load shared Firebase visits", e.code || e.name);
      process.exit(1);
    });
else start();
