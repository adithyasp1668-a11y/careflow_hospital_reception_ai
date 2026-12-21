const { DatabaseSync } = require("node:sqlite"),
  assert = require("node:assert/strict");
const { fresh, run, directory } = require("../backend/appointments/engine.js");
const ops = require("../backend/appointments/operations.js");
const db = new DatabaseSync(":memory:");
db.exec("create table demos(id text primary key,data text)");
const h = require("../database/hospital.js").setup(db);
const m = require("../backend/access/staff.js")(db, directory, "owner123");
const patient = { id: "workspace", uid: "uid123" };
const grant = { uid: patient.uid, account: "doctor-1" };
for (const role of [null, "Reception", "Doctor"]) {
  assert(!m.update(role, "x", "staff24", grant));
  assert(
    !m.update(role, "x", "clinic24", {
      dept: 1,
      fee: 0,
      hours: "AM",
      languages: "Hindi",
      revision: 0,
    }),
  );
  assert(!m.dashboard(role, []));
}
assert(!m.login(ops, patient, "Administrator", ""));
assert(
  !m.update("Administrator", "x", "staff24", {
    ...grant,
    account: "Administrator",
  }),
);
assert(m.update("Administrator", "x", "staff24", grant));
const token = m.login(ops, patient, "doctor-1");
assert.equal(m.access(ops, patient, token), "Doctor");
assert.equal(ops.department(patient.id, token), 1);
assert(
  m.update("Administrator", "x", "staff24", { ...grant, account: "Remove" }),
);
assert.equal(m.access(ops, patient, token), null);
assert(!ops.access(patient.id, token));
const s = fresh(14);
s.records = [];
h.prepare(s, "p");
run(s, "start");
for (const t of ["book cardiology", "new patient", "Riya Sen", "first"])
  run(s, "talk", t);
assert.equal(s.calls[0].stage, "Confirm");
const profile = {
  dept: 1,
  fee: 720,
  languages: "Hindi, English",
  hours: "AM",
  revision: 0,
};
assert(m.update("Administrator", "x", "clinic24", profile));
assert(!m.update("Administrator", "x", "clinic24", profile));
h.prepare(s, "p");
assert(s.blocks.includes("1:1"));
run(s, "talk", "confirm");
assert(!s.records[0].slot);
run(s, "talk", "confirm");
assert.equal(s.records[0].fee, 720);
assert.equal(m.dashboard("Administrator", s.slots).clinics[1].open, 14);
console.log(
  "PASS Firebase UID assignment and revocation, admin isolation, clinic hours, stale revision and fee reconfirmation",
);
