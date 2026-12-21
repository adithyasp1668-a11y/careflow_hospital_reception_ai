const { randomUUID, createHash } = require("node:crypto");
const env = process.env;
function connect() {
  const {
    initializeApp,
    applicationDefault,
    cert,
  } = require("firebase-admin/app");
  const { getFirestore } = require("firebase-admin/firestore");
  const { getAuth } = require("firebase-admin/auth");
  const projectId = env.FIREBASE_PROJECT_ID;
  if (!projectId || !env.FIREBASE_API_KEY || !env.FIREBASE_APP_ID)
    throw Error("Missing Firebase settings. See FIREBASE.md.");
  const path = env.GOOGLE_APPLICATION_CREDENTIALS;
  const key =
    path &&
    JSON.parse(
      require("node:fs")
        .readFileSync(path, "utf8")
        .replace(/^\uFEFF/, ""),
    );
  if (key?.type === "service_account" && key.project_id !== projectId)
    throw Object.assign(Error("Project mismatch"), {
      code: "PROJECT_MISMATCH",
    });
  const credential =
    key?.type === "service_account" ? cert(key) : applicationDefault();
  const app = initializeApp({ projectId, credential });
  const firestore = getFirestore(app);
  return {
    list: async () =>
      (await firestore.collection("careflowPatients").select("visits").get())
        .docs,
    verify: (token) => getAuth(app).verifyIdToken(token, true),
    doc: (uid) => firestore.collection("careflowPatients").doc(uid),
  };
}
const hash = (x) => createHash("sha256").update(x).digest("hex");
function setup(db, provider = connect()) {
  db.exec(
    "CREATE TABLE IF NOT EXISTS sync16 (id TEXT PRIMARY KEY,uid TEXT,email TEXT,name TEXT,digest TEXT,project TEXT)",
  );
  const sessions = new Map(),
    state = new Map(),
    busy = new Set();
  const project = env.FIREBASE_PROJECT_ID;
  const user = (id) => db.prepare("SELECT * FROM sync16 WHERE id=?").get(id);
  const data = (id) =>
    db.prepare("SELECT data FROM demos WHERE id=?").get(id)?.data;
  function snapshot(raw) {
    const { records, jobs, completed, serial, slots } = JSON.parse(raw);
    return {
      records,
      jobs: jobs || [],
      completed: completed || [],
      serial: serial || 0,
      slots,
    };
  }
  async function sync(id) {
    if (busy.has(id)) return;
    const account = user(id),
      raw = data(id);
    if (!account || !raw || account.project !== project) return;
    const visits = snapshot(raw),
      digest = hash(JSON.stringify(visits));
    if (account.digest === digest) {
      state.set(id, "Synced");
      return;
    }
    busy.add(id);
    state.set(id, "Saving");
    try {
      await provider
        .doc(account.uid)
        .set({ visits, updatedAt: new Date() }, { merge: true });
      db.prepare("UPDATE sync16 SET digest=? WHERE id=?").run(digest, id);
      state.set(id, "Synced");
    } catch {
      state.set(id, "Pending retry");
    } finally {
      busy.delete(id);
    }
  }
  const timer = setInterval(() => {
    for (const { id } of db
      .prepare("SELECT id FROM sync16 WHERE project=?")
      .all(project))
      void sync(id);
    for (const [token, a] of sessions)
      if (a.until <= Date.now()) sessions.delete(token);
  }, 5000);
  timer.unref();
  function restore(id, saved) {
    if (!data(id) && saved) {
      const s = require("../backend/appointments/engine.js").fresh();
      Object.assign(s, {
        records: saved.records,
        completed: saved.completed,
        jobs: saved.jobs,
        serial: saved.serial,
      });
      const h = require("./hospital.js").forDb(db);
      if (h) {
        h.prepare(s, id);
        const queue = db
          .prepare("SELECT number,dept,status FROM roster17")
          .all();
        s.serial = Math.max(
          s.serial || 0,
          s.serialBase,
          ...s.records.map((p) => p.number || 0),
        );
        for (const p of s.records) {
          if (!p.slot) continue;
          if (
            db
              .prepare(
                "SELECT 1 FROM roster17 WHERE dept=? AND slot=? UNION SELECT 1 FROM holds17 WHERE dept=? AND slot=?",
              )
              .get(p.dept, p.slot, p.dept, p.slot)
          ) {
            p.previousSlot = p.slot;
            p.slot = null;
            p.status = "Needs rebooking";
            delete p.number;
            delete p.arrival;
            delete p.called;
          } else if (p.number) {
            if (queue.some((q) => q.number === p.number)) p.number = ++s.serial;
            if (
              p.status === "In consultation" &&
              queue.some((q) => q.status === p.status && q.dept === p.dept)
            ) {
              p.status = "Checked in";
              delete p.called;
            }
          }
        }
        for (const job of s.jobs || [])
          if (
            job.state === "Scheduled" &&
            !s.records.some((p) => p.slot && p.job === job.id)
          )
            job.state = "Cancelled";
        for (const p of s.records) if (!p.slot) delete p.job;
      }
      db.prepare("INSERT OR IGNORE INTO demos VALUES(?,?)").run(
        id,
        JSON.stringify(s),
      );
    }
  }
  async function bootstrap() {
    db.exec(
      "CREATE TABLE IF NOT EXISTS original17(id TEXT PRIMARY KEY, snapshot TEXT)",
    );
    const docs = await provider.list();
    db.exec("BEGIN IMMEDIATE");
    try {
      let count = 0;
      for (const doc of docs) {
        const uid = doc.id,
          id = "firebase:" + hash(project + "|" + uid),
          saved = doc.data()?.visits;
        if (!Array.isArray(saved?.records) || data(id)) continue;
        db.prepare("INSERT INTO original17 VALUES(?,?)").run(
          id,
          JSON.stringify(saved),
        );
        restore(id, saved);
        db.prepare("INSERT INTO sync16 VALUES(?,?,?,?,?,?)").run(
          id,
          uid,
          "",
          "",
          hash(JSON.stringify(snapshot(data(id)))),
          project,
        );
        count++;
      }
      db.exec("COMMIT");
      console.log("Imported Firebase visit histories", count);
    } catch (e) {
      db.exec("ROLLBACK");
      throw e;
    }
  }
  async function login(token) {
    const claim = await provider.verify(token);
    if (
      !claim.email_verified ||
      !claim.email ||
      !claim.uid ||
      claim.auth_time < Date.now() / 1000 - 300
    )
      throw Error("Verification required");
    const uid = claim.uid,
      id = "firebase:" + hash(project + "|" + uid),
      email = claim.email.toLowerCase(),
      name = String(claim.name || "").slice(0, 80);
    const doc = provider.doc(uid);
    const saved = (await doc.get()).data()?.visits;
    await doc.set(
      { email, displayName: name, lastLogin: new Date() },
      { merge: true },
    );
    restore(id, saved);
    db.prepare(
      "INSERT INTO sync16 VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET email=excluded.email,name=excluded.name",
    ).run(id, uid, email, name, "", project);
    const session = randomUUID();
    sessions.set(session, {
      id,
      uid,
      email,
      name,
      until: Date.now() + 3600000,
    });
    return session;
  }
  return {
    bootstrap,
    login,
    get: (t) => {
      const a = sessions.get(t);
      return a?.until > Date.now() ? a : null;
    },
    logout: (t) => sessions.delete(t),
    sync,
    status: (id) => state.get(id) || "Connected",
    close: () => clearInterval(timer),
  };
}
module.exports = setup;
if (require.main === module)
  (async () => {
    try {
      const provider = connect();
      await provider.doc("_connection_check").get();
      console.log(
        "Firestore read passed. No records created. Test authentication in the browser.",
      );
    } catch (error) {
      console.error("Firebase error code", error.code ?? error.name);
      console.error(
        "Firebase check failed. Check project, credentials and default Firestore database. See FIREBASE.md.",
      );
      process.exitCode = 1;
    }
  })();
