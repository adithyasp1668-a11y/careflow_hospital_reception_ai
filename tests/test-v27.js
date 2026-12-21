process.argv.push("--share-pass");
const assert = require("node:assert/strict");
const { DatabaseSync } = require("node:sqlite");
const { EventEmitter, once } = require("node:events");
const { PassThrough } = require("node:stream");
const mobile = require("../backend/network/mobile.js");
const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE demos(id TEXT PRIMARY KEY,data TEXT)");
require("../database/hospital.js").setup(db);
const p = {
  name: "Hidden Patient",
  code: "test",
  job: "demo",
  slot: "Monday",
  status: "Booked",
  dept: 0,
};
db.prepare("insert into demos values(?,?)").run(
  "id",
  JSON.stringify({ records: [p], slots: ["Monday"] }),
);
const mock = Object.assign(new EventEmitter(), {
  stdout: new PassThrough(),
  stderr: new PassThrough(),
});
const server = mobile.listen(db, (port, report) =>
  require("../backend/network/tunnel.js").connect(port, url=>report(url), (cmd, args) => {
    assert.equal(cmd, "cloudflared");
    assert.equal(args.at(-1), "http://127.0.0.1:" + port);
    return mock;
  }),
);
async function run() {
  await once(server, "listening");
  const base = "http://127.0.0.1:" + server.address().port;
  const origin = "https://example-test.trycloudflare.com";
  assert.equal((await mobile.issue("id", p)).unavailable, true);
  mock.stderr.write(" | https://example-test.trycloud");
  mock.stderr.write("flare.com |\n");
  const issue = async () => new URL((await mobile.issue("id", p)).links[0].url);
  const link = await issue();
  assert.equal(link.origin, origin);
  assert.equal(link.pathname + link.search, "/");
  const call = (path, key = link.hash.slice(1), o = origin) =>
    fetch(base + path, {
      method: "POST",
      headers: { origin: o, "X-Pass": key },
    });
  assert.equal((await fetch(base + "/api")).status, 404);
  assert.equal((await fetch(base + "/health")).status, 200);
  assert.equal((await call("/status", "invalid")).status, 404);
  assert.equal(
    (await call("/arrive", undefined, "https://example.org")).status,
    403,
  );
  const status = await (await call("/status")).json();
  assert.equal(status.status, "Booked");
  assert.ok(!JSON.stringify(status).includes(p.name));
  for (let i = 0; i < 2; i++)
    assert.equal((await (await call("/arrive")).json()).number, 1);
  assert.equal(
    db.prepare("select status from roster17").get().status,
    "Checked in",
  );
  const next = await issue();
  assert.equal((await call("/status")).status, 404);
  await mobile.issue("id", p, true);
  assert.equal((await call("/status", next.hash.slice(1))).status, 404);
  mock.emit("exit");
  assert.equal(mobile.status(), "Offline");
  assert.ok((await mobile.issue("id", p)).unavailable);
  console.log(
    "PASS simulated tunnel, pass-only routing, check-in, duplicate prevention, revocation and disconnect",
  );
}
run().finally(() => {
  server.close();
  db.close();
});
