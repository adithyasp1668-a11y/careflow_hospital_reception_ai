const { createHash } = require("node:crypto");
const key = (id, a) =>
  createHash("sha256")
    .update(JSON.stringify([id, a.id, a.raised, a.reason, a.ack]))
    .digest("hex");
function open(db) {
  return db
    .prepare(
      "select d.id,j.value from demos d,json_each(d.data,'$.alerts') j where j.value->>'resolved' is null order by j.value->>'urgent' desc,j.value->>'raised'",
    )
    .all()
    .map(({ id, value }) => {
      const a = JSON.parse(value);
      return { id, a, ref: key(id, a) };
    });
}
function desk(db, role) {
  if (role !== "Reception") return;
  return open(db).map(({ a, ref }) => ({
    id: ref,
    patient: a.patient,
    urgent: a.urgent,
    reason: a.reason,
    stage: a.stage,
    raised: a.raised || a.id,
    ack: a.ack,
    ackAt: a.ackAt,
  }));
}
function handle(db, role, action, ref) {
  if (role !== "Reception" || !["deskAck", "deskClose"].includes(action))
    return false;
  const row = open(db).find((x) => x.ref === ref);
  if (!row || !!row.a.ack !== (action === "deskClose")) return false;
  const s = JSON.parse(
    db.prepare("select data from demos where id=?").get(row.id).data,
  );
  if (!s.calls.some((c) => c.at === row.a.id)) return false;
  require("./engine.js").run(
    s,
    action === "deskClose" ? "resolve" : "ack",
    String(row.a.id),
  );
  db.prepare("update demos set data=? where id=?").run(
    JSON.stringify(s),
    row.id,
  );
  return true;
}
function rate(s, input) {
  if (typeof input !== "string" || !/^\d{10,16}:[1-5]$/.test(input))
    return false;
  const [end, rating] = input.split(":").map(Number);
  const visit = s.completed?.find((v) => v.end === end);
  if (!visit || visit.rating) return false;
  visit.rating = rating;
  return true;
}
function summary(db, role, dept) {
  if (!role) return;
  return db
    .prepare(
      "select count(*) as votes,round(avg(j.value->>'rating'),1) as score from demos d,json_each(d.data,'$.completed') j where j.value->>'rating' between 1 and 5 and (? is null or j.value->>'dept'=?)",
    )
    .get(dept, dept);
}
module.exports = { desk, handle, rate, summary };
