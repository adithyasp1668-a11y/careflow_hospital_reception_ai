const assert = require("node:assert/strict");
const { fresh } = require("../backend/appointments/engine.js");
const { sync } = require("../backend/appointments/operations.js");
const visit = require("../backend/appointments/visit.js");
async function test() {
  const state = fresh();
  sync(state);
  const j = state.jobs[0],
    p = state.records[0];
  const download = (type) =>
    visit({ setHeader() {}, end: (x) => x }, p, j, type);
  const ics = await download("ics");
  assert(
    ics.includes(
      "DTSTART:" +
        new Date(j.start).toISOString().replace(/[-:]/g, "").split(".")[0] +
        "Z",
    ),
  );
  assert(!ics.includes(p.name));
  const draft = await download("eml");
  assert(draft.includes("X-Unsent: 1"));
  assert(draft.includes("JVBER"));
  assert(draft.includes("Visit.ics"));
  console.log("PASS visit calendar and unsent email with PDF");
}
test().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
