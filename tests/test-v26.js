const assert = require("node:assert/strict");
const fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os");
const { spawn } = require("node:child_process");
const { backup, recover, filename } = require("../database/recovery.js");
async function run() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "careflow26-"));
  const prev = process.cwd();
  let child;
  try {
    process.chdir(tmp);
    const port = 33000 + Math.floor(Math.random() * 10000);
    const base = "http://127.0.0.1:" + port;
    child = spawn(process.execPath, [path.join(__dirname, "../scripts/demo.js")], {
      env: {
        PATH: process.env.PATH,
        SystemRoot: process.env.SystemRoot || "",
        DEMO_PORT: String(port),
      },
    });
    let log = "";
    child.stdout.on("data", (b) => (log += b));
    child.stderr.on("data", (b) => (log += b));
    for (
      let i = 0;
      i < 150 && child.exitCode === null && !log.includes("Laptop");
      i++
    )
      await new Promise((r) => setTimeout(r, 100));
    assert.ok(log.includes("Laptop"), "Demo startup failed");
    assert.equal(
      (await (await fetch(base + "/health")).json()).status,
      "ready",
    );
    let cookie = "",
      session = "";
    async function api(action, input, account, origin = base, status = 200) {
      const r = await fetch(base + "/api", {
        method: "POST",
        headers: {
          origin,
          cookie,
          "x-careflow": "grant",
          "x-session": session,
        },
        body: JSON.stringify({ action, input, account }),
      });
      assert.equal(r.status, status, action);
      if (status !== 200) return;
      cookie = r.headers
        .getSetCookie()
        .map((x) => x.split(";")[0])
        .join("; ");
      return r.json();
    }
    await api(
      "request15",
      "demo@example.test",
      null,
      "https://example.org",
      403,
    );
    const code = (await api("request15", "demo@example.test")).preview;
    assert.ok(code);
    await api("verify15", code);
    const cookies = cookie;
    await api("benchmark25", null, null, base, 403);
    session = (
      await api(
        "login",
        log.match(/Temporary Administrator password .*?: (\w+)/)[1],
        "Administrator",
      )
    ).session;
    cookie = cookies;
    assert.equal((await api("")).health26.mode, "demo");
    cookie = cookies;
    const result = await api("benchmark25");
    assert.equal(result.passed, 16);
    const db = filename({ AUTH_MODE: "demo" });
    const b = backup(path.join("database","data",db));
    const copy = recover(db, b.target);
    assert.equal(copy.rows, b.rows);
    assert.deepEqual(fs.readFileSync(copy.target), fs.readFileSync(b.target));
    fs.appendFileSync(b.target, "bad");
    assert.throws(() => recover(db, b.target), /checksum/);
    console.log(
      "PASS readiness, origin check, demo login, role checks, 16 scenarios, online backup, recovery and corruption rejection",
    );
  } finally {
    process.chdir(prev);
    if (child && child.exitCode === null) {
      child.kill();
      await new Promise((r) => child.once("exit", r));
    }
    fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5 });
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
