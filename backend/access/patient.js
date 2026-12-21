const { randomInt, randomUUID } = require("node:crypto");
const { PassThrough } = require("node:stream");
const { buffer } = require("node:stream/consumers");
const mail = require("nodemailer");
const env = process.env;
const live = env.MAIL_MODE === "smtp";
function transport() {
  if (!live)
    return mail.createTransport({ streamTransport: true, buffer: true });
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS || !env.MAIL_TEST_TO)
    throw Error("Missing settings");
  const port = Number(env.SMTP_PORT || 465);
  return mail.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: true,
    connectionTimeout: 10000,
    socketTimeout: 15000,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  });
}
if (require.main === module)
  (async () => {
    if (!live) return console.log("Preview mode. No network or mail delivery.");
    try {
      await transport().verify();
      console.log("SMTP login passed. No message sent.");
    } catch {
      console.error(
        "SMTP verification failed. Check account, app password, host, port and MAIL_TEST_TO.",
      );
      process.exitCode = 1;
    }
  })();
function create(
  db,
  send = (msg) => transport().sendMail(msg),
  clock = Date.now,
) {
  require("../../database/schema.js")(db,"mail");
  
  const pending = new Map(),
    sessions = new Map(),
    last = new Map();
  const mode = live ? "smtp" : "preview";
  const get = (token) => {
    const a = sessions.get(token);
    return a?.until > clock() ? a : null;
  };
  function profile(a) {
    return {
      mode,
      email: a?.email,
      history: a
        ? db
            .prepare(
              "SELECT kind,state,at FROM mail15 WHERE id=? ORDER BY at DESC LIMIT 12",
            )
            .all(a.id)
        : [],
    };
  }
  const wrap = (email, subject, body, attachments = []) => ({
    from: live ? env.SMTP_USER : "demo@example.invalid",
    to: email,
    subject: "CareFlow demo | " + subject,
    text: subject + "\n\n" + body,
    html:
      '<div style="max-width:520px;margin:auto;font:16px/1.6 Arial;color:#153c36;border:1px solid #caded7"><div style="background:#055c4f;color:white;padding:22px;font-size:20px">CareFlow &nbsp; / &nbsp; Lotus Hospital</div><div style="padding:28px"><h2>' +
      subject +
      "</h2><p>" +
      body +
      "</p><hr><small>Fictional appointment service · Demo only</small></div></div>",
    attachments,
  });
  async function auth(action, guest, token, input) {
    const now = clock();
    for (const map of [pending, sessions])
      for (const [k, v] of map) if (v.until <= now) map.delete(k);
    for (const [k, v] of last) if (v <= now) last.delete(k);
    if (action === "signout15") {
      sessions.delete(token);
      pending.delete(guest);
      return { clear: true };
    }
    if (action === "request15") {
      const email = String(input).trim().toLowerCase();
      if (
        email.length > 200 ||
        !/^[-a-z0-9._+]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email)
      )
        return { error: "Enter a valid email address." };
      if (live && email !== env.MAIL_TEST_TO?.trim().toLowerCase())
        return {
          error: "Use the consenting test address configured in MAIL_TEST_TO.",
        };
      if (last.has(email) || last.has(guest))
        return { error: "Wait 60 seconds between requests." };
      last.set(email, now + 60000);
      last.set(guest, now + 60000);
      const code = String(randomInt(100000, 1000000));
      const challenge = { email, code, until: now + 300000, left: 5 };
      pending.set(guest, challenge);
      try {
        await send(
          wrap(
            email,
            "Your sign-in code",
            code + " · Expires in 5 minutes. Do not share this code.",
          ),
        );
      } catch {
        pending.delete(guest);
        return {
          error:
            "Email failed. Run npm run check-mail and retry after a minute.",
        };
      }
      return { ok: true, preview: live ? undefined : code };
    }
    const challenge = pending.get(guest);
    if (!challenge)
      return { error: "Code expired or already used. Request a new one." };
    if (input !== challenge.code) {
      if (!--challenge.left) pending.delete(guest);
      return {
        error: challenge.left
          ? "Incorrect code. " + challenge.left + " attempts left."
          : "Too many attempts. Request a new code.",
      };
    }
    pending.delete(guest);
    const session = randomUUID();
    sessions.set(session, {
      id:
        "patient:" +
        mode +
        ":" +
        require("node:crypto")
          .createHash("sha256")
          .update(challenge.email)
          .digest("hex"),
      email: challenge.email,
      until: now + 3600000,
    });
    return { session };
  }
  async function notify(a, before, s) {
    if (!a) return;
    for (const p of s.records) {
      const old = before?.records.find((x) => x.code === p.code);
      const cancel = p.status === "Cancelled" && old?.slot;
      if (!cancel && !(p.status === "Booked" && p.job && old?.job !== p.job))
        continue;
      const kind = cancel
        ? "Appointment cancelled"
        : old?.slot
          ? "Appointment rescheduled"
          : "Appointment confirmed";
      const event = (cancel ? "cancel:" : "book:") + (cancel ? old.job : p.job);
      if (
        !db
          .prepare("INSERT OR IGNORE INTO mail15 VALUES(?,?,?,?,?)")
          .run(a.id, event, kind, "Preparing", clock()).changes
      )
        continue;
      let state = "Failed";
      try {
        let attachments = [];
        if (!cancel) {
          const job = s.jobs.find((x) => x.id === p.job);
          const stream = new PassThrough(),
            pdf = buffer(stream);
          require("../reports/ticket.js")(stream, p);
          const ics = await require("../appointments/visit.js")(
            { setHeader() {}, end: (x) => x },
            p,
            job,
            "ics",
          );
          attachments = [
            { filename: "Confirmation.pdf", content: await pdf },
            { filename: "Visit.ics", content: Buffer.from(ics) },
          ];
        }
        const details = cancel
          ? "Your visit on " +
            old.slot +
            " IST has been cancelled. Remove it from your calendar."
          : p.slot +
            " IST · Room " +
            require("../../database/seed/directory.json")[p.dept].room +
            ". Please arrive 15 minutes early. " +
            (old?.slot
              ? "Remove your old calendar event before importing this one."
              : "");
        const info = await send(wrap(a.email, kind, details, attachments));
        state = live
          ? info.accepted?.length
            ? "Accepted by SMTP"
            : "Failed"
          : "Preview only";
      } catch {}
      db.prepare("UPDATE mail15 SET state=? WHERE id=? AND event=?").run(
        state,
        a.id,
        event,
      );
    }
  }
  async function reminders() {
    const email = env.MAIL_TEST_TO?.trim().toLowerCase();
    if (!email || env.EMAIL_REMINDERS !== "true") return;
    const rows = db
      .prepare(
        "select d.id,j.value from demos d join sync16 u on u.id=d.id,json_each(d.data,'$.jobs') j where u.email=? and j.value->>'state'='In-app reminder' and j.value->>'start'>?",
      )
      .all(email, clock());
    for (const { id, value } of rows) {
      const j = JSON.parse(value),
        event = "reminder:" + j.id;
      const current = JSON.parse(
        db.prepare("select data from demos where id=?").get(id).data,
      );
      if (
        !current.records.some(
          (p) => p.job === j.id && p.status === "Booked" && p.slot === j.slot,
        ) ||
        j.start <= clock()
      )
        continue;
      const kind = "Appointment reminder";
      if (
        !db
          .prepare("insert or ignore into mail15 values(?,?,?,?,?)")
          .run(id, event, kind, "Preparing", clock()).changes
      )
        continue;
      let state = "Failed";
      try {
        const info = await send(
          wrap(
            email,
            kind,
            "Your demo visit is scheduled for " +
              j.slot +
              " IST. Open CareFlow to review your booking.",
            [],
          ),
        );
        state = !live
          ? "Preview only"
          : info.accepted?.length
            ? "Accepted by SMTP"
            : "Failed";
      } catch {}
      db.prepare("update mail15 set state=? where id=? and event=?").run(
        state,
        id,
        event,
      );
    }
  }
  return { auth, get, profile, notify, reminders };
}
module.exports = create;
