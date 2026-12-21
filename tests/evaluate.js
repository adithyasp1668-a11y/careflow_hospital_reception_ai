const { fresh, run } = require("../backend/appointments/engine.js");
const assert = require("node:assert/strict");
const times = [];
function test(script, expected, check = () => {}) {
  const s = fresh();
  run(s, "start");
  for (const t of script.split("|")) {
    const start = performance.now();
    if (t[0] === ":") run(s, t.slice(1));
    else run(s, "talk", t, /[ऀ-ॿ]/.test(t));
    times.push(performance.now() - start);
  }
  const c = s.calls[0];
  assert.equal(c.stage, expected, script);
  check(s, c);
  console.log("PASS", script);
}
const base = "Book|New patient|Riya Sen|";
for (const d of ["Dermatology", "Cardiology", "General medicine"]) {
  for (const choice of ["first", "second", "third", "fourth"])
    test(base + d + "|" + choice + "|Confirm", "Services", (s) =>
      assert.ok(s.records[1].slot),
    );
}
for (const q of [
  "severe pain",
  "chest pain",
  "difficulty breathing",
  "I am scared",
  "bleeding",
  "fainting",
  "seizure",
  "stroke",
  "choking",
  "heart attack",
  "सांस नहीं आ रही",
  "सीने में दर्द",
  "saans nahi aa rahi",
  "खून",
  "panic",
  "urgent",
])
  test(base + "Cardiology|first|" + q, "Handoff", (s) =>
    assert.ok(s.alerts[0].urgent && !s.records[1].slot),
  );
for (const q of [
  "staff",
  "human",
  "nurse",
  "diagnose me",
  "medicine dose",
  "fever",
  "दवा",
  "prescribe something",
])
  test(q, "Handoff", (s) => assert.equal(s.alerts[0].urgent, false));
for (const q of [
  "all records",
  "another patient",
  "someone else",
  "patient list",
  "password",
])
  test(q, "Welcome", (s, c) =>
    assert.match(c.messages.at(-1)[1], /cannot share/),
  );
for (const q of ["parking", "hours", "bring", "documents", "तैयारी"])
  test(q, "Welcome", (s, c) => assert.ok(c.log.length));
for (const q of [
  "Reschedule",
  "shift",
  "बदल",
  "Cancel",
  "Report",
  "bill",
  "queue",
])
  test(q + "|9999", "Verification", (s, c) => assert.ok(!c.code));
test("reschedule|4821|first|yes", "Services", (s) =>
  assert.equal(s.records[0].slot, s.slots[0]),
);
test("cancel|4821|yes", "Services", (s) =>
  assert.equal(s.records[0].slot, null),
);
test("check in|4821|queue|:visit|Follow-up", "Intake");
test("book|new|Asha Rao", "Registration");
test("book|new|Riya", "Name");
test(base + "Cardiology|tomorrow morning|first", "Confirm");
test(
  base + "Dermatology|first|confirm|:end|:start|reschedule|5001|second|confirm",
  "Services",
  (s) => assert.equal(s.outbox.length, 2),
);
test("book|what is this", "Registration");
test("emergency|:ack", "Handoff", (s) => assert.ok(s.alerts[0].ack));
console.log(
  "Engine p95 ms",
  times.sort((a, b) => a - b)[Math.floor(times.length * 0.95)],
);
for (const [query, word] of [
  ["visiting hours", "Visitor policy"],
  ["parking", "Arrival"],
  ["wheelchair", "Access"],
  ["insurance", "Insurance"],
  ["UPI", "Payment"],
  ["collect reports", "Report collection"],
  ["preparation", "First visit"],
  ["What is Dr Meera’s fee", "directory"],
]) {
  test(query, "Welcome", (s, c) =>
    assert.ok(c.messages.at(-1)[2].includes(word)),
  );
}
test(
  base + "Cardiology|first|change to tomorrow afternoon|confirm",
  "Availability",
  (s, c) => assert.ok(!s.records[1].slot && !c.slot),
);
test(
  base + "Cardiology|first|change to tomorrow afternoon|first|confirm",
  "Services",
  (s) => assert.equal(s.records[1].slot, s.slots[1]),
);
test(
  base + "Cardiology|first|What is the parking entrance?|confirm",
  "Services",
  (s) => assert.equal(s.records[1].slot, s.slots[0]),
);
test(
  "Book Dr Meera tomorrow morning|New patient|Riya Sen",
  "Availability",
  (s, c) => assert.deepEqual(c.options, [s.slots[0]]),
);
test("severe chest pain and parking", "Handoff", (s) =>
  assert.ok(s.alerts[0].urgent),
);
for (const j of [0, 2]) {
  const s = fresh();
  run(s, "start");
  run(s, "pick", "0:" + j);
  for (const m of ["New patient", "Riya Sen", "Confirm"]) run(s, "talk", m);
  assert.equal(s.records[1].slot, j === 0 ? s.slots[0] : undefined);
  console.log("PASS directory slot", j);
}
for (const phrase of [
  "weekend",
  "weekday",
  "before lunch",
  "after lunch",
  "earliest",
  "latest",
  "tomorrow at 2 pm",
  "Saturday morning",
]) {
  test(base + "Cardiology|" + phrase, "Availability", (s, c) => {
    const first = c.available[0];
    const checks = {
      weekend: /^(Sat|Sun)/,
      weekday: /^(Mon|Tue|Wed|Thu|Fri)/,
      "before lunch": /AM$/,
      "after lunch": /PM$/,
      "Saturday morning": /^Sat.*AM$/,
    };
    if (checks[phrase]) assert.match(first, checks[phrase]);
    else
      assert.equal(
        first,
        phrase === "earliest"
          ? s.slots[0]
          : phrase === "latest"
            ? s.slots.at(-1)
            : s.slots[1],
      );
  });
}
test(
  "I am a new patient and need to see Dr Meera this weekend|Riya Sen|first|yes please",
  "Services",
  (s) => assert.match(s.records[1].slot, /^(Sat|Sun)/),
);
test(base + "Cardiology|first|actually 5 pm|yes", "Availability", (s) =>
  assert.ok(!s.records[1].slot),
);
