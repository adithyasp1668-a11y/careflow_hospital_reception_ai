const fs = require("node:fs"),
  path = require("node:path"),
  { parseEnv } = require("node:util"),
  { DatabaseSync } = require("node:sqlite");
const cwd = process.cwd();
function discover(root) {
  const found = [];
  function visit(p, depth) {
    if (depth > 4 || path.resolve(p) === cwd) return;
    let entries;
    try {
      entries = fs.readdirSync(p, { withFileTypes: true });
    } catch {
      return;
    }
    if (
      entries.some((e) => e.name === ".env.local" && e.isFile()) &&
      ((fs.existsSync(path.join(p, "server.js")) &&
        fs.existsSync(path.join(p, "engine.js"))) ||
        fs.existsSync(path.join(p, "backend", "server.js")))
    )
      found.push(p);
    for (const e of entries)
      if (
        e.isDirectory() &&
        !e.isSymbolicLink() &&
        /^(careflow|downloads)/i.test(e.name)
      )
        visit(path.join(p, e.name), depth + 1);
  }
  visit(root, 0);
  return found;
}
const { filename } = require("../database/recovery.js");
function upgrade(src, dest, apply) {
  const env = path.join(src, ".env.local"),
    target = path.join(dest, ".env.local");
  if (!fs.statSync(env).isFile() || fs.lstatSync(env).isSymbolicLink())
    throw Error("Choose an extracted project with .env.local");
  const file = filename(parseEnv(fs.readFileSync(env, "utf8")));
  const from = fs.existsSync(path.join(src, "database", "data", file))
      ? path.join(src, "database", "data", file)
      : path.join(src, file),
    to = path.join(dest, "database", "data", file);
  const exists = fs.existsSync(from);
  console.log(
    "Source",
    src,
    exists
      ? "• matching database found"
      : "• settings only, no matching database",
  );
  if (!apply) return;
  if (
    fs.existsSync(target) ||
    ["", "-wal", "-shm", "-journal"].some((x) => fs.existsSync(to + x))
  )
    throw Error(
      "Existing destination files protected. Use a fresh V28 folder.",
    );
  fs.mkdirSync(path.dirname(to), { recursive: true });
  if (exists) {
    const db = new DatabaseSync(from, { readOnly: true });
    try {
      if (db.prepare("pragma quick_check").get().quick_check !== "ok")
        throw Error("Database check failed");
      db.prepare("select id,data from demos limit 1").get();
      db.prepare("VACUUM INTO ?").run(to);
    } finally {
      db.close();
    }
  }
  fs.copyFileSync(env, target, fs.constants.COPYFILE_EXCL);
  console.log(
    "Settings copied.",
    exists
      ? "Database snapshot saved."
      : "Firebase can restore synced visits on startup if configured.",
  );
}
if (require.main === module) {
  try {
    const args = process.argv.slice(2),
      src = args.find((x) => !x.startsWith("--"));
    if (src) upgrade(path.resolve(src), cwd, args.includes("--apply"));
    else {
      const dirs = new Set(
        [
          path.resolve("..", ".."),
          path.join(require("node:os").homedir(), "Downloads"),
        ].flatMap(discover),
      );
      for (const p of dirs) {
        upgrade(p, cwd, false);
        console.log('npm run upgrade -- "' + p + '" --apply');
      }
      if (!dirs.size)
        console.log(
          "No earlier settings found. Specify the previous careflow folder as an argument.",
        );
    }
  } catch (e) {
    console.error("Upgrade stopped.", e.code || e.message);
    process.exitCode = 1;
  }
}
module.exports = { upgrade, discover, filename };
