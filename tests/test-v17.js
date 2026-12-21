const { DatabaseSync } = require("node:sqlite");
const assert = require("node:assert/strict");
const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE demos(id TEXT PRIMARY KEY,data TEXT)");
const h = require("../database/hospital.js").setup(db);
const make = (name) => {
  const s = require("../backend/appointments/engine.js").fresh();
  s.records[0].name = name;
  require("../backend/appointments/operations.js").sync(s);
  return s;
};
const a = make("Alice"),
  b = make("Bob");
const save = (id, s) =>
  db.prepare("replace into demos values(?,?)").run(id, JSON.stringify(s));
const read = (id) =>
  JSON.parse(db.prepare("select data from demos where id=?").get(id).data);
save("a", a);
assert.throws(() => save("b", b), /slot conflict/);
b.records[0].slot = b.slots[3];
require("../backend/appointments/operations.js").sync(b);
save("b", b);
const stale = read("b");
stale.records[0].slot = a.records[0].slot;
assert.throws(() => save("b", stale), /slot conflict/);
assert.equal(read("b").records[0].slot, b.slots[3]);
const scoped = h.view(b, "b", null);
assert(!JSON.stringify(scoped).includes("Alice"));
assert(scoped.blocks.includes("0:2"));
assert.equal(h.view(b, "b", "Reception").board.length, 2);
assert(!h.staff("Reception", "block", "1:2:hold", a.slots));
assert(h.staff("Doctor", "block", "1:2:hold", a.slots));
assert(h.view(b, "b", null).blocks.includes("1:2"));
assert(h.staff("Doctor", "block", "1:2:open", a.slots));
assert(!h.staff(null, "arrive", a.records[0].job));
assert(h.staff("Reception", "arrive", a.records[0].job));
assert(h.staff("Reception", "arrive", b.records[0].job));
assert.equal(h.position(read("b").records[0]), 2);
assert(!h.staff("Doctor", "consult", "2"));
assert(h.staff("Doctor", "consult", "1"));
assert(!h.staff("Doctor", "consult", "2"));
assert(!h.staff("Reception", "finish", "1"));
assert(h.staff("Doctor", "finish", "1"));
assert(h.staff("Doctor", "consult", "2"));
assert(!h.view(b, "b", null).blocks.includes("0:2"));
console.log(
  "PASS two accounts, slot lock, rollback, private views, doctor holds and shared queue",
);
(async () => {
  process.env.FIREBASE_PROJECT_ID = "mock";
  const d = new DatabaseSync(":memory:");
  d.exec("CREATE TABLE demos(id TEXT PRIMARY KEY,data TEXT)");
  require("../database/hospital.js").setup(d);
  const cloud = require("../database/cloud.js")(d, {
    list: async () =>
      ["one", "two"].map((id) => ({ id, data: () => ({ visits: make(id) }) })),
  });
  await cloud.bootstrap();
  await cloud.bootstrap();
  assert.equal(d.prepare("select count(*) n from roster17").get().n, 1);
  assert.equal(d.prepare("select count(*) n from original17").get().n, 2);
  assert.equal(
    d
      .prepare(
        "select count(*) n from demos where data like '%Needs rebooking%'",
      )
      .get().n,
    1,
  );
  cloud.close();
  console.log("PASS V16 restore and repeated startup");
})();
