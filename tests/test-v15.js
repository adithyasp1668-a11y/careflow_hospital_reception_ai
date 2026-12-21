const assert = require("node:assert/strict");
const { DatabaseSync } = require("node:sqlite");
const ops = require("../backend/appointments/operations.js");
process.env.MAIL_MODE = "preview";
const create = require("../backend/access/patient.js");
async function test() {
  let now = Date.now();
  const messages = [];
  const service = create(
    new DatabaseSync(":memory:"),
    async (m) => {
      messages.push(m);
    },
    () => now,
  );
  const start = () =>
    service.auth("request15", "guest", null, "student@example.test");
  const check = (code) => service.auth("verify15", "guest", null, code);
  let first = await start();
  assert((await start()).error);
  now += 301000;
  assert((await check(first.preview)).error);
  first = await start();
  for (let i = 0; i < 5; i++) assert((await check("000000")).error);
  assert((await check(first.preview)).error);
  now += 61000;
  const otp = (await start()).preview;
  const { session } = await check(otp);
  assert((await check(otp)).error);
  const a = service.get(session);
  assert(a);
  const s = require("../backend/appointments/engine.js").fresh();
  ops.sync(s);
  await service.notify(a, null, s);
  await service.notify(a, null, s);
  assert.equal(service.profile(a).history.length, 1);
  s.jobs[0].state = "In-app reminder";
  let old = structuredClone(s);
  s.records[0].slot = s.slots[1];
  ops.sync(s);
  await service.notify(a, old, s);
  const last = messages.at(-1);
  assert.match(last.subject, /rescheduled/);
  assert(last.attachments[0].content.toString().startsWith("%PDF"));
  assert(
    last.attachments[1].content
      .toString()
      .includes(
        "DTSTART:" +
          new Date(s.jobs[0].start)
            .toISOString()
            .replace(/[-:]/g, "")
            .split(".")[0] +
          "Z",
      ),
  );
  assert.notEqual(old.jobs[0].start, s.jobs[0].start);
  old = structuredClone(s);
  Object.assign(s.records[0], { slot: null, status: "Cancelled" });
  ops.sync(s);
  await service.notify(a, old, s);
  assert.match(messages.at(-1).subject, /cancelled/);
  assert.equal(service.profile(a).history.length, 3);
  now += 3600001;
  assert(!service.get(session));
  console.log(
    "PASS OTP cooldown, expiry, attempts, replay, session expiry, duplicate prevention, PDF, reschedule calendar and cancellation",
  );
}
test().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
