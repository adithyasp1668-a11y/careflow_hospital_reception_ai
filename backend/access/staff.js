const { createHash } = require("node:crypto");
const hash = (v) => createHash("sha256").update(v).digest("hex").slice(0, 12);
function setup(db, directory, root = "") {
  require("../../database/schema.js")(db,"staff");
  
  directory.forEach((d, i) => {
    const row = db
      .prepare("select fee,languages,hours,revision from clinic24 where dept=?")
      .get(i);
    Object.assign(d, row || { hours: "both", revision: 0 });
  });
  function audit(id, role, event) {
    db.prepare("insert into audit24(at,actor,role,event) values(?,?,?,?)").run(
      Date.now(),
      hash(id),
      role,
      event,
    );
  }
  function account(uid) {
    if (!root || !uid) return null;
    return uid === root
      ? "Administrator"
      : db.prepare("select account from staff24 where uid=?").get(uid)
          ?.account || null;
  }
  function update(role, id, action, x) {
    if (role !== "Administrator" || !x || typeof x !== "object") return false;
    if (action === "staff24") {
      if (
        !root ||
        typeof x.uid !== "string" ||
        !/^[-_A-Za-z0-9]{3,128}$/.test(x.uid) ||
        x.uid === root ||
        !["Reception", "doctor-0", "doctor-1", "doctor-2", "Remove"].includes(
          x.account,
        )
      )
        return false;
      if (x.account === "Remove")
        db.prepare("delete from staff24 where uid=?").run(x.uid);
      else
        db.prepare("insert or replace into staff24 values(?,?)").run(
          x.uid,
          x.account,
        );
      audit(id, role, x.account + " · UID " + hash(x.uid));
      return true;
    }
    if (action !== "clinic24" || !Number.isInteger(x.dept)) return false;
    const d = directory[x.dept];
    if (
      !d ||
      d.revision !== x.revision ||
      !Number.isInteger(x.fee) ||
      x.fee < 0 ||
      x.fee > 100000 ||
      typeof x.languages !== "string" ||
      !/^\p{L}[\p{L}\p{M} ,.-]{1,79}$/u.test(x.languages) ||
      !["both", "AM", "PM"].includes(x.hours)
    )
      return false;
    if (
      x.hours !== "both" &&
      db
        .prepare("select 1 from waiting23 where dept=? and slot not like ?")
        .get(x.dept, "%" + x.hours)
    )
      return false;
    const revision = d.revision + 1;
    db.prepare("insert or replace into clinic24 values(?,?,?,?,?)").run(
      x.dept,
      x.fee,
      x.languages,
      x.hours,
      revision,
    );
    audit(
      id,
      role,
      d.dept +
        " · ₹" +
        d.fee +
        " → ₹" +
        x.fee +
        " · " +
        x.hours +
        " · " +
        x.languages,
    );
    Object.assign(d, {
      fee: x.fee,
      hours: x.hours,
      languages: x.languages,
      revision,
    });
    return true;
  }
  function dashboard(role, slots) {
    if (role !== "Administrator") return;
    const activity = db
      .prepare(
        "select at,actor,role,event from audit24 order by seq desc limit 40",
      )
      .all();
    const staff = root
      ? db.prepare("select uid,account from staff24 order by account").all()
      : [];
    const clinics = directory.map((d, i) => {
      const bookings = db
        .prepare("select slot from roster17 where dept=?")
        .all(i);
      const holds = db
        .prepare(
          "select slot from holds17 where dept=? union select slot from waiting23 where dept=? and deadline is not null",
        )
        .all(i, i);
      const used = new Set([...bookings, ...holds].map((p) => p.slot));
      const open = slots.filter(
        (t) => !used.has(t) && (d.hours === "both" || t.endsWith(d.hours)),
      ).length;
      const done = db
        .prepare(
          "select count(*) as finished,round(avg((j.value->>'called')-(j.value->>'arrival'))/60000,1) as wait from demos d,json_each(d.data,'$.completed') j where j.value->>'dept'=?",
        )
        .get(i);
      return {
        ...done,
        open,
        booked: bookings.filter((p) => slots.includes(p.slot)).length,
      };
    });
    return { activity, staff, clinics };
  }
  function login(ops, patient, key, password) {
    if (!root) return ops.login(patient.id, key, password);
    const allowed = account(patient.uid);
    return allowed && key === allowed
      ? ops.login(patient.id, allowed, null, true)
      : null;
  }
  function access(ops, patient, token) {
    const role = ops.access(patient.id, token),
      dept = ops.department(patient.id, token);
    const key = role === "Doctor" && dept !== null ? "doctor-" + dept : role;
    if (root && role && account(patient.uid) !== key) {
      ops.logout(token);
      return null;
    }
    return role;
  }
  return { account, audit, update, dashboard, login, access, secure: !!root };
}
module.exports = setup;
