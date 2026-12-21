const fs = require("node:fs"),
  path = require("node:path"),
  { DatabaseSync } = require("node:sqlite"),
  assert = require("node:assert/strict");
const { discover, filename, upgrade } = require("../scripts/upgrade.js");
const root = fs.mkdtempSync(path.join(require("node:os").tmpdir(), "upgrade-"));
function folder(name) {
  const p = path.join(root, name);
  fs.mkdirSync(p);
  return p;
}
const a = folder("CareFlow-v19"),
  b = folder("CareFlow-v20"),
  c = folder("settings");
for (const name of ["engine.js", "server.js", ".env.local"])
  fs.writeFileSync(path.join(a, name), "AUTH_MODE=demo");
assert.deepEqual(discover(root), [a]);
upgrade(a, c, true);
assert(fs.existsSync(path.join(c, ".env.local")));
const f = filename({ AUTH_MODE: "demo" });
const db = new DatabaseSync(path.join(a, f));
db.exec("create table demos(id text primary key,data text)");
require("../database/hospital.js").setup(db);
const n = Date.now();
const s = {
  records: [{ slot: "one", number: 1, status: "Checked in", dept: 1 }],
  completed: [],
};
const save = () =>
  db.prepare("replace into demos values('a',?)").run(JSON.stringify(s));
save();
const eta = require("../backend/appointments/waitEstimate.js");
const p = { dept: 1, status: "Checked in", number: 2 };
assert.match(eta(db, p), /15 min/);
assert.equal(eta(db, { ...p, dept: 2 }), "Next in line");
s.completed = [1, 2, 3].map((k) => ({
  dept: 1,
  end: n - k,
  called: n - k - 600000,
}));
save();
assert.match(eta(db, p), /10 min/);
db.close();
upgrade(a, b, false);
assert(!fs.existsSync(path.join(b, "database", "data", f)));
upgrade(a, b, true);
assert.throws(() => upgrade(a, b, true), /protected/);
const restored = new DatabaseSync(path.join(b, "database", "data", f), {
  readOnly: true,
});
assert.equal(restored.prepare("select number from roster17").get().number, 1);
restored.close();
console.log(
  "PASS upgrade discovery, settings-only fallback, SQLite snapshot, overwrite protection and wait estimation",
);
const next = folder("CareFlow-v28");
upgrade(b, next, true);
const migrated = new DatabaseSync(path.join(next, "database", "data", f), {
  readOnly: true,
});
assert.equal(migrated.prepare("select number from roster17").get().number, 1);
migrated.close();
console.log("PASS upgrade from nested database layout");
