const { DatabaseSync } = require("node:sqlite");
const assert = require("node:assert/strict");
const { setup, measure } = require("../backend/reports/metrics.js");
const db = new DatabaseSync(":memory:");
db.exec("create table demos(id text primary key,data text)");
const stats = setup(db);
assert.equal(stats("Administrator").all.average, null);
assert.equal(stats("Doctor"), undefined);
assert.equal(stats(null), undefined);
const now = Date.now();
const calls = [
  {
    at: now,
    active: true,
    request25: true,
    converted25: true,
    intent: "book",
    dept: 1,
    name: "private",
    messages: [["Caller", "private"]],
    log: [[now, "Schedule updated • Booked"]],
    events: [
      { route: "GPT unsure · Clarification", ms: 30 },
      { route: "Workflow", ms: 10 },
    ],
  },
  {
    at: now - 9 * 86400000,
    active: false,
    events: [{ route: "Staff handoff", ms: 20 }],
  },
];
db.prepare("insert into demos values(?,?)").run(
  "private",
  JSON.stringify({
    calls,
    alerts: [{ id: calls[1].at, urgent: true, reason: "private" }],
  }),
);
const { all, week } = stats("Administrator");
assert.equal(all.average, 20);
assert.equal(all.p95, 30);
assert.equal(all.converted, 1);
assert.equal(all.urgent, 1);
assert.equal(all.bookings, 1);
assert.equal(week.calls, 1);
assert.equal(week.fallbacks, 1);
assert.equal(all.routes.Clarification, 1);
assert.equal(stats("Reception")[1].state, "Urgent review");
for (const role of ["Administrator", "Reception"])
  assert(!JSON.stringify(stats(role)).includes("private"));
const report = require("../backend/reports/benchmark.js")();
assert.equal(report.passed, report.total);
assert.equal(stats("Administrator").all.calls, 2);
console.log(
  "PASS role isolation, redaction, latency, IST periods, fallbacks, conversion and independent text scenarios",
);
