const { fresh, run } = require("../backend/appointments/engine.js"),
  assert = require("node:assert/strict");
const s = fresh();
run(s, "start");
const c = s.calls[0];
function say(text) {
  run(s, "talk", text);
  return c.messages.at(-1)[1];
}
say("Book a cardiologist tomorrow afternoon if the fee is under ₹1,000");
say("New patient");
say("Riya Sen");
assert.deepEqual(c.available, [s.slots[1]]);
say("first");
say("actually make it the day after tomorrow");
assert.deepEqual(c.available, [s.slots[3]]);
assert.match(say("recap"), /₹850/);
say("first");
say("under 850");
say("confirm");
assert.equal(c.stage, "Budget");
assert(!s.records[1].slot);
say("up to ₹850");
assert.deepEqual(c.available, [s.slots[3]]);
say("first");
say("where is parking?");
s.blocks = ["1:3"];
say("confirm");
assert(!s.records[1].slot);
assert(!c.available.includes(s.slots[3]));
say("any day any time");
say("first");
say("yes please");
assert.equal(s.records[1].slot, s.slots[0]);
assert(!c.preferences);
say("chest pain tomorrow morning");
assert(s.alerts[0].urgent);
console.log(
  "PASS remembered time, corrections, fee boundaries, recap, slot conflict and urgent override",
);
