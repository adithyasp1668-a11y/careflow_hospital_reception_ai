const directory = require("../../database/seed/directory.json");
const env = process.env;
const passwords = {
  Administrator:
    env.ADMIN_PASSWORD || crypto.randomUUID().replaceAll("-", "").slice(0, 16),
  Doctor: env.DOCTOR_PASSWORD || crypto.randomUUID().slice(0, 8),
  Reception: env.RECEPTION_PASSWORD || crypto.randomUUID().slice(0, 8),
};
const doctors = directory.map((_, i) => env["DOCTOR_" + (i + 1) + "_PASSWORD"]);
const named = doctors.flatMap((p, i) => (p ? [i] : []));
if (named.length) {
  delete passwords.Doctor;
  for (const index of named) passwords["doctor-" + index] = doctors[index];
  if (new Set(Object.values(passwords)).size !== Object.keys(passwords).length)
    throw Error("Choose unique staff passwords");
}
if (new Set(Object.values(passwords)).size !== Object.keys(passwords).length)
  throw Error("Choose distinct staff passwords");
const sessions = new Map(),
  attempts = new Map();
function announce() {
  if (env.AUTH_MODE === "firebase" && env.ADMIN_FIREBASE_UID?.trim()) return;
  for (const role in passwords)
    if (
      !role.startsWith("doctor-") &&
      !(role === "Administrator"
        ? env.ADMIN_PASSWORD
        : env[role.toUpperCase() + "_PASSWORD"])
    )
      console.log(
        "Temporary " + role + " password (this run only): " + passwords[role],
      );
}
function login(id, role, password, verified = false) {
  const now = Date.now(),
    recent = (attempts.get(id) || []).filter((x) => now - x < 60000);
  if (recent.length >= 8) return null;
  attempts.set(id, [...recent, now]);
  if (
    !verified &&
    (typeof role !== "string" ||
      !Object.hasOwn(passwords, role) ||
      password !== passwords[role])
  )
    return null;
  const token = crypto.randomUUID();
  const dept = role.startsWith("doctor-") ? Number(role.slice(7)) : null;
  sessions.set(token, {
    id,
    dept,
    role: dept === null ? role : "Doctor",
    expires: now + 3600000,
  });
  return token;
}
function access(id, token) {
  const a = sessions.get(token);
  return a?.id === id && a.expires > Date.now() ? a.role : null;
}
const ticket = require("../reports/ticket.js");
const wa = require("../network/whatsapp.js").ready;
async function send(slot) {
  if (!wa) throw Error("disabled");
  const r = await fetch(
    "https://graph.facebook.com/" +
      env.WHATSAPP_VERSION +
      "/" +
      env.WHATSAPP_PHONE_ID +
      "/messages",
    {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: "Bearer " + env.WHATSAPP_TOKEN,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: env.WHATSAPP_TEST_TO,
        type: "template",
        template: {
          name: env.WHATSAPP_TEMPLATE,
          language: { code: env.WHATSAPP_LANGUAGE || "en_US" },
          components: [
            {
              type: "body",
              parameters: [{ type: "text", text: slot + " IST" }],
            },
          ],
        },
      }),
    },
  );
  if (!r.ok || !(await r.json()).messages?.[0]?.id) throw Error("unconfirmed");
}
function sync(s, now = Date.now()) {
  s.jobs ??= [];
  for (const j of s.jobs)
    if (
      j.state === "Scheduled" &&
      !s.records.some(
        (p) =>
          p.slot === j.slot &&
          p.code === j.code &&
          p.status === "Booked" &&
          j.dept === p.dept,
      )
    )
      j.state = "Cancelled";
  for (const p of s.records) {
    if (!p.slot || p.status !== "Booked") {
      delete p.job;
      continue;
    }
    if (
      s.jobs.some(
        (j) =>
          j.id === p.job &&
          j.slot === p.slot &&
          j.dept === p.dept &&
          j.state !== "Cancelled",
      )
    )
      continue;
    const [date, time] = p.slot.split(" · ");
    const [_, day, month] = date.split(" ");
    const today = new Date(now + 19800000);
    const m = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec"
      .split(" ")
      .indexOf(month.slice(0, 3));
    const year =
      today.getUTCFullYear() + (today.getUTCMonth() === 11 && m === 0 ? 1 : 0);
    const start =
      Date.UTC(year, m, +day, time === "10 AM" ? 10 : 14) - 19800000;
    p.year = year;
    p.job = crypto.randomUUID();
    s.jobs.unshift({
      id: p.job,
      code: p.code,
      slot: p.slot,
      dept: p.dept,
      start,
      due: Math.max(start - 86400000, now),
      state: "Scheduled",
      optIn: false,
    });
  }
}
function worker(db) {
  require("../../database/schema.js")(db,"dispatch");
  
  async function tick() {
    for (const { id, data } of db
      .prepare("SELECT id,data FROM demos WHERE data LIKE '%Scheduled%'")
      .all()) {
      const s = JSON.parse(data);
      for (const j of s.jobs || []) {
        if (j.state !== "Scheduled" || j.due > Date.now()) continue;
        if (j.start <= Date.now()) {
          j.state = "Expired";
          continue;
        }
        j.state = "In-app reminder";
        if (
          wa &&
          j.optIn &&
          db
            .prepare("INSERT OR IGNORE INTO dispatch VALUES (?,?)")
            .run(j.id, "Pending").changes
        ) {
          send(j.slot).then(
            () => finish("WhatsApp accepted"),
            () => finish("WhatsApp unconfirmed"),
          );
          function finish(result) {
            db.prepare("UPDATE dispatch SET result=? WHERE id=?").run(
              result,
              j.id,
            );
            const row = db.prepare("SELECT data FROM demos WHERE id=?").get(id);
            if (!row) return;
            const fresh = JSON.parse(row.data),
              job = fresh.jobs?.find((x) => x.id === j.id);
            if (job) {
              job.state = result;
              db.prepare("UPDATE demos SET data=? WHERE id=?").run(
                JSON.stringify(fresh),
                id,
              );
            }
          }
        }
      }
      if (JSON.stringify(s) !== data)
        db.prepare("UPDATE demos SET data=? WHERE id=?").run(
          JSON.stringify(s),
          id,
        );
    }
  }
  return setInterval(tick, 5000).unref();
}
module.exports = {
  announce,
  named,
  department: (id, t) => (access(id, t) ? sessions.get(t).dept : null),
  login,
  access,
  logout: (t) => sessions.delete(t),
  ticket,
  wa,
  sync,
  worker,
};
