const assert = require("node:assert/strict");
const { DatabaseSync } = require("node:sqlite");
const setup = require("../database/cloud.js");
process.env.FIREBASE_PROJECT_ID = "demo-test";
const docs = new Map();
let fail = false;
const provider = {
  verify: async (uid) => ({
    uid,
    email: uid + "@example.test",
    email_verified: uid !== "pending",
    auth_time: Date.now() / 1000,
  }),
  doc: (key) => ({
    get: async () => ({ data: () => docs.get(key) }),
    set: async (fields) => {
      if (fail) throw Error("offline");
      docs.set(key, structuredClone({ ...docs.get(key), ...fields }));
    },
  }),
};
function make() {
  const db = new DatabaseSync(":memory:");
  db.exec("CREATE TABLE demos (id TEXT PRIMARY KEY,data TEXT)");
  return { db, cloud: setup(db, provider) };
}
async function run() {
  const { db, cloud } = make();
  await assert.rejects(cloud.login("pending"));
  const token = await cloud.login("patient1");
  const a = cloud.get(token);
  const b = cloud.get(await cloud.login("patient2"));
  assert.notEqual(a.id, b.id);
  const state = require("../backend/appointments/engine.js").fresh();
  state.calls = [{ messages: ["private transcript"] }];
  db.prepare("INSERT INTO demos VALUES(?,?)").run(a.id, JSON.stringify(state));
  fail = true;
  await cloud.sync(a.id);
  assert.equal(cloud.status(a.id), "Pending retry");
  fail = false;
  await cloud.sync(a.id);
  assert.equal(cloud.status(a.id), "Synced");
  assert(!docs.get("patient2").visits);
  assert(!JSON.stringify(docs.get("patient1")).includes("private transcript"));
  cloud.logout(token);
  assert(!cloud.get(token));
  const restore = make();
  await restore.cloud.login("patient1");
  const saved = JSON.parse(
    restore.db.prepare("SELECT data FROM demos WHERE id=?").get(a.id).data,
  );
  assert.deepEqual(saved.records, state.records);
  restore.cloud.close();
  cloud.close();
  console.log(
    "PASS mock Firebase verification, account isolation, Firestore retry, transcript exclusion, logout and restore",
  );
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
