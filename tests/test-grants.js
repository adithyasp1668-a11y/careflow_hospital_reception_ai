const assert = require("node:assert/strict");
process.env.OPENAI_API_KEY = "dummy";
process.env.SMALLEST_API_KEY = "dummy";
const { turn, startup } = require("../backend/ai/assistant.js");
const { fresh } = require("../backend/appointments/engine.js");
const grants = require("../backend/ai/grants.js");
let calls = 0,
  label = "Arrival & parking";
global.fetch = async (url, options) => {
  calls++;
  if (url === "https://api.smallest.ai/waves/v1/tts")
    return new Response("RIFF" + "0".repeat(76));
  assert.equal(url, "https://api.openai.com/v1/responses");
  assert.equal(JSON.parse(options.body).store, false);
  if (!label) return new Response("", { status: 403 });
  return Response.json({
    output: [{ content: [{ type: "output_text", text: label }] }],
  });
};
async function main() {
  await startup;
  const s = fresh();
  await turn(s, "start");
  const c = s.calls[0];
  const ask = (t) => turn(s, "talk", t, false, true);
  await ask("Where can I leave my automobile?");
  assert.match(c.trace.route, /OpenAI/);
  label = "Cancel appointment";
  await ask("I no longer need my visit");
  assert.ok(c.options.includes(label));
  assert.ok(s.records[0].slot);
  label = null;
  await ask("Where can I leave my automobile?");
  assert.match(c.trace.route, /HTTP 403.*Semantic/);
  await ask("Book Dr Arjun");
  await ask("New patient");
  await ask("Riya Sen");
  label = s.slots[5];
  await ask("Two days after the earliest date, later in the day");
  assert.equal(c.options[0], label);
  assert.equal(c.stage, "Availability");
  assert.ok(!s.records[1].slot);
  await ask(label);
  assert.equal(c.stage, "Confirm");
  await ask("yes please");
  assert.equal(s.records[1].slot, label);
  assert.ok(c.events[0].actions.includes("Schedule updated"));
  const n = calls;
  await ask("severe chest pain");
  assert.equal(calls, n);
  assert.equal(c.stage, "Handoff");
  assert.equal((await grants.speak("Hello")).length, 80);
  console.log("Grant mock checks passed");
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
