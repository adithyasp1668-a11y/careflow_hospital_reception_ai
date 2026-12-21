const assert = require("node:assert/strict");
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync(":memory:");
db.exec("create table demos(id text primary key,data text)");
const h = require("../database/hospital.js").setup(db),
  q = h.waiting;
const s = require("../backend/appointments/engine.js").fresh(14),
  slots = s.slots;
assert.equal(slots.length, 28);
const slot = s.records[0].slot,
  key = "0:" + slot;
const save = (owner, records) =>
  db
    .prepare("replace into demos values(?,?)")
    .run(owner, JSON.stringify({ records, slots }));
save("patient", s.records);
for (const id of ["one", "two", "three"]) {
  assert(q.change(id, "join23", key, slots));
  assert(!q.change(id, "join23", key, slots));
}
assert(!q.change("patient", "join23", key, slots));
assert.equal(q.view("two").waiting[0].position, 2);
assert.equal(q.view("two").demand, undefined);
assert.equal(q.view("doc", "Doctor", 1).demand.length, 0);
save("patient", s.records);
save("patient", []);
q.tick(slots, 1000);
assert.equal(q.view("one").waiting[0].deadline, 601000);
assert.throws(() => save("two", s.records), /slot conflict/);
assert.throws(
  () => h.staff("Doctor", "block", "0:2:hold", slots),
  /slot conflict/,
);
assert(h.view(s, "two").blocks.includes("0:2"));
assert(!h.view(s, "one").blocks.includes("0:2"));
q.tick(slots, 601000);
assert.equal(q.view("one").waiting.length, 0);
assert(q.view("two").waiting[0].deadline);
assert(q.change("two", "leave23", key, slots));
q.tick(slots, 602000);
assert(q.view("three").waiting[0].deadline);
save("three", s.records);
assert.equal(q.view("three").waiting.length, 0);
assert(q.change("two", "join23", key, slots));
q.tick(slots.slice(4));
assert.equal(q.view("two").waiting.length, 0);
console.log(
  "PASS 14-day slots, FIFO waitlist, privacy, reserved offer, timeout, decline, rebooking and rollover",
);
