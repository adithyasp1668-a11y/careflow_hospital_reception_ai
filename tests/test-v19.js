const assert = require("node:assert/strict");
const { fresh, run } = require("../backend/appointments/engine.js");
const svc = require("../backend/appointments/handoffs.js");
const db = new (require("node:sqlite").DatabaseSync)(":memory:");
db.exec(
  "create table demos(id text primary key,data text);create table sync16(id text,email text)",
);
const s = fresh();
s.records = [];
run(s, "start");
for (const x of [
  "ಹೃದಯ ವೈದ್ಯರು",
  "ಹೊಸ ರೋಗಿ",
  "Riya Sen",
  "ಮೊದಲ ಸಮಯ",
  "ಖಚಿತಪಡಿಸಿ",
])
  run(s, "talk", x);
assert.equal(s.records[0].status, "Booked");
run(s, "talk", "ಎದೆ ನೋವು");
assert(s.alerts[0].urgent);
const end = Date.now();
s.completed = [{ end, dept: 1 }];
assert(!svc.rate(s, end + ":6"));
assert(svc.rate(s, end + ":4"));
assert(!svc.rate(s, end + ":5"));
assert(!svc.rate(fresh(), end + ":5"));
s.records[0].job = "demo";
s.jobs = [
  {
    id: "demo",
    slot: s.records[0].slot,
    state: "In-app reminder",
    start: end + 60000,
  },
];
db.prepare("insert into demos values(?,?)").run("abc", JSON.stringify(s));
assert.equal(svc.summary(db, "Doctor", 0).votes, 0);
assert.equal(svc.summary(db, "Reception", null).score, 4);
assert.equal(svc.desk(db, "Doctor"), undefined);
const ref = svc.desk(db, "Reception")[0].id;
assert(!svc.handle(db, "Doctor", "deskAck", ref));
assert(svc.handle(db, "Reception", "deskAck", ref));
assert(!svc.handle(db, "Reception", "deskAck", ref));
assert(
  svc.handle(db, "Reception", "deskClose", svc.desk(db, "Reception")[0].id),
);
assert.equal(svc.desk(db, "Reception").length, 0);
process.env.MAIL_MODE = "preview";
process.env.MAIL_TEST_TO = "demo@example.test";
db.exec("insert into sync16 values('abc','demo@example.test')");
let calls = 0;
const m = require("../backend/access/patient.js")(db, async () => {
  calls++;
  return {};
});
(async () => {
  process.env.EMAIL_REMINDERS = "false";
  await m.reminders();
  assert.equal(calls, 0);
  process.env.EMAIL_REMINDERS = "true";
  await Promise.all([m.reminders(), m.reminders()]);
  assert.equal(calls, 1);
  console.log(
    "PASS Kannada booking, rating ownership, scoped feedback, shared handoff and mock reminder deduplication",
  );
})();
