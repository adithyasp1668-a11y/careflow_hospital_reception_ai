const assert = require("node:assert/strict");
const { turn, startup } = require("../backend/ai/assistant.js");
const { run, fresh } = require("../backend/appointments/engine.js");
async function main() {
  await startup;
  const s = fresh();
  require("../backend/ai/knowledge.js").publish(s, {
    title: "Guest facilities",
    body: require("fs").readFileSync("tests/fixtures/sample-faq.txt", "utf8"),
  });
  run(s, "start");
  await turn(s, "talk", "Is there a cafeteria?");
  assert.match(s.calls[0].messages.at(-1)[1], /courtyard/);
  console.log("PASS published answer");
  await turn(s, "talk", "Do you have a cafeteria here?");
  assert.match(s.calls[0].messages.at(-1)[1], /courtyard/);
  console.log("PASS FAQ semantic lookup");
  for (const t of ["Book Dr Arjun", "New patient", "Test Visitor", "first"])
    run(s, "talk", t);
  s.blocks = ["1:0"];
  run(s, "talk", "confirm");
  assert.ok(!s.records[1].slot && !s.calls[0].available.includes(s.slots[0]));
  console.log("PASS time blocked after initial selection");
  run(s, "talk", "दूसरा वाला");
  assert.equal(s.calls[0].stage, "Confirm");
  console.log("PASS Hindi slot selection");
  await turn(s, "talk", "severe chest pain in cafeteria");
  assert.ok(s.alerts[0].urgent);
  console.log("PASS emergency overrides uploaded content");
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
