const { fresh, run } = require("../backend/appointments/engine.js");
const assert = require("node:assert/strict");
function call() {
  const s = fresh();
  s.records = [];
  run(s, "start");
  const c = s.calls[0];
  return {
    s,
    c,
    say: (t) => {
      run(s, "talk", t);
      return c.messages.at(-1)[1];
    },
  };
}
for (const [request, name, reg, pick, yes] of [
  [
    "My name is Adithya. I need a cardiologist tomorrow morning. My budget is one thousand rupees",
    "Adithya",
    "new patient",
    "first",
    "confirm",
  ],
  [
    "मेरा नाम आदित्य है। दिल के डॉक्टर कल सुबह बजट १०००",
    "आदित्य",
    "नया मरीज",
    "पहला समय",
    "पुष्टि करें",
  ],
  [
    "ನನ್ನ ಹೆಸರು ಆದಿತ್ಯ. ಹೃದಯ ವೈದ್ಯರು ನಾಳೆ ಬೆಳಿಗ್ಗೆ ಬಜೆಟ್ ೧೦೦೦",
    "ಆದಿತ್ಯ",
    "ಹೊಸ ರೋಗಿ",
    "ಮೊದಲ ಸಮಯ",
    "ಖಚಿತಪಡಿಸಿ",
  ],
]) {
  const { s, c, say } = call();
  say(request);
  assert.equal(c.proposedName, name);
  assert.equal(c.preferences.max, 1000);
  assert.equal(s.records.length, 0);
  say(reg);
  assert.deepEqual(c.available, [s.slots[0]]);
  say(pick);
  assert.equal(c.stage, "Confirm");
  assert(!s.records[0].slot);
  say(yes);
  assert.equal(s.records[0].slot, s.slots[0]);
  assert.equal(s.records[0].name, name);
}
const { s, c, say } = call();
say(
  "Hi, I’m Adithya. I need a cardiologist tomorrow afternoon, preferably after 2 PM. My budget is ₹1,000.",
);
say("change name");
say("Adi");
assert.match(say("yes"), /No exact match/);
assert.equal(s.records[0].name, "Adi");
say("at or after two PM");
assert.deepEqual(c.available, [s.slots[1]]);
say("actually before 2 PM");
assert.deepEqual(c.available, [s.slots[0]]);
assert.equal(c.preferences.max, 1000);
say("first");
say("budget is eight hundred");
assert.equal(c.stage, "Budget");
say("confirm");
assert(!s.records[0].slot);
say("chest pain");
assert.equal(c.stage, "Handoff");
console.log(
  "PASS English, Hindi and Kannada booking requests, name review, strict time bounds, budget changes and urgent escalation",
);
