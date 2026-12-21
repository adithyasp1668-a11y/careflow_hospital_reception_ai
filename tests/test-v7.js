const assert = require("node:assert/strict");
process.env.OPENAI_API_KEY = "dummy";
process.env.WHATSAPP_ENABLED = "true";
Object.assign(process.env, {
  WHATSAPP_PHONE_ID: "1",
  WHATSAPP_TOKEN: "dummy",
  WHATSAPP_VERSION: "v23.0",
  WHATSAPP_TEMPLATE: "visit",
  WHATSAPP_TEST_TO: "919999999999",
  DOCTOR_PASSWORD: "doctor-test",
});
const ops = require("../backend/appointments/operations.js"),
  { fresh, run } = require("../backend/appointments/engine.js"),
  { turn, startup } = require("../backend/ai/assistant.js");
const { DatabaseSync } = require("node:sqlite");
async function main() {
  await startup;
  let count = 0;
  global.fetch = async (url, options) => {
    if (url.includes("graph.facebook.com")) {
      count++;
      assert.equal(
        JSON.parse(options.body).template.components[0].parameters.length,
        1,
      );
      return Response.json({ messages: [{ id: "demo" }] });
    }
    return Response.json({
      output: [
        {
          content: [
            { type: "output_text", text: "Is this your first visit here?" },
          ],
        },
      ],
    });
  };
  const s = fresh();
  run(s, "start");
  await turn(s, "talk", "Book Dr Meera", false, true);
  assert.equal(s.calls[0].messages.at(-1)[1], "Is this your first visit here?");
  console.log("PASS generated booking question");
  for (const text of ["New patient", "Riya Sen", "first"]) run(s, "talk", text);
  const slot = s.calls[0].slot;
  run(s, "end");
  run(s, "start");
  for (const text of ["Resume visit", "5001", "confirm"]) run(s, "talk", text);
  assert.equal(s.records[1].slot, slot);
  console.log("PASS verified resume and confirm");
  ops.sync(s);
  const old = s.records[1].job;
  for (const text of ["Reschedule", "first", "confirm"]) run(s, "talk", text);
  ops.sync(s);
  assert.equal(s.jobs.find((j) => j.id === old).state, "Cancelled");
  assert.notEqual(old, s.records[1].job);
  console.log("PASS replacement reminder");
  const session = ops.login("1", "Doctor", "doctor-test");
  assert.equal(ops.access("1", session), "Doctor");
  assert.equal(ops.access("2", session), null);
  ops.logout(session);
  assert.equal(ops.access("1", session), null);
  console.log("PASS staff session isolation and logout");
  run(s, "talk", "severe chest pain");
  run(s, "ack");
  run(s, "resolve", String(s.calls[0].at));
  assert.ok(s.alerts[0].resolved && !s.calls[0].active);
  console.log("PASS emergency acknowledgement and closure");
  const db = new DatabaseSync(":memory:");
  db.exec("CREATE TABLE demos(id TEXT PRIMARY KEY,data TEXT)");
  for (const j of s.jobs) j.due = 0;
  s.jobs[0].optIn = true;
  db.prepare("INSERT INTO demos VALUES(?,?)").run("1", JSON.stringify(s));
  const tick = ops.worker(db);
  await new Promise((r) => setTimeout(r, 5350));
  clearInterval(tick);
  assert.equal(count, 1);
  const jobs = JSON.parse(db.prepare("SELECT data FROM demos").get().data).jobs;
  assert.equal(jobs[0].state, "WhatsApp accepted");
  assert.ok(jobs.some((j) => j.state === "In-app reminder"));
  console.log("PASS mock WhatsApp opt-in and in-app fallback");
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
