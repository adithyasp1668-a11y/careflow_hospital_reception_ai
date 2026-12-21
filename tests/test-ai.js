const { turn, startup, isReady } = require("../backend/ai/assistant.js");
const { fresh } = require("../backend/appointments/engine.js");
const assert = require("node:assert/strict");
async function main() {
  await startup;
  assert.ok(isReady());
  const s = fresh();
  await turn(s, "start");
  const c = s.calls[0];
  async function check(text, route, stage) {
    await turn(s, "talk", text);
    assert.ok(c.trace.route.includes(route), text + " " + c.trace.route);
    assert.equal(c.stage, stage);
    console.log("PASS", text, "→", c.trace.route);
  }
  for (const [text, route] of [
    ["Can I use cash", "Payment methods"],
    ["Where can I leave my automobile", "Arrival"],
    ["When do you close", "Outpatient"],
    ["What paperwork is needed", "First visit"],
    ["I need to see a physician", "Suggested action"],
    ["How is the weather", "Clarification"],
  ])
    await check(text, route, "Welcome");
  assert.equal(s.records.length, 1);
  await check("Book Dr Meera kal subah", "Workflow", "Registration");
  await check("pehli baar", "Workflow", "Name");
  await check("Riya Sen", "Workflow", "Availability");
  await check("I'll take the first one", "Workflow", "Confirm");
  await check("Is there a ramp for my dad", "Access services", "Confirm");
  assert.ok(!s.records[1].slot);
  await check("confirm", "Workflow", "Services");
  assert.equal(s.records[1].slot, s.slots[0]);
  await check("Chest pain and need a ramp", "Staff handoff", "Handoff");
  assert.ok(s.alerts[0].urgent);
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
