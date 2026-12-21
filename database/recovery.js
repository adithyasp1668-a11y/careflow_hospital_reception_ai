const fs = require("node:fs");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");
const { createHash } = require("node:crypto");
function filename(env = process.env) {
  const scope =
    env.AUTH_MODE === "firebase"
      ? "firebase-" +
        createHash("sha256")
          .update(env.FIREBASE_PROJECT_ID || "")
          .digest("hex")
          .slice(0, 16)
      : env.AUTH_MODE === "demo"
        ? "demo"
        : "email";
  return "hospital17-" + scope + ".db";
}
function verify(file) {
  const db = new DatabaseSync(file, { readOnly: true });
  try {
    if (db.prepare("PRAGMA integrity_check").get().integrity_check !== "ok")
      throw Error("Integrity check failed");
    db.prepare("SELECT id,data FROM demos LIMIT 1").get();
    return db.prepare("SELECT count(*) n FROM roster17").get().n;
  } finally {
    db.close();
  }
}
function backup(file) {
  fs.mkdirSync("database/backups", { recursive: true, mode: 0o700 });
  const dir = fs.mkdtempSync(
    path.join(
      "database/backups",
      new Date().toISOString().replace(/[:.]/g, "-") + "-",
    ),
  );
  const target = path.join(dir, path.basename(file));
  const db = new DatabaseSync(file, { readOnly: true });
  try {
    db.prepare("VACUUM INTO ?").run(target);
  } finally {
    db.close();
  }
  const rows = verify(target);
  fs.writeFileSync(target + ".sha256", hash(target));
  return { target, rows };
}
function hash(file) {
  return createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}
function recover(file, source) {
  if (!source || path.basename(source) !== file)
    throw Error("Choose a matching database file from backups");
  if (hash(source) !== fs.readFileSync(source + ".sha256", "utf8"))
    throw Error("Backup checksum mismatch");
  verify(source);
  const target = path.join(fs.mkdtempSync("database/recovered-"), file);
  fs.copyFileSync(source, target, fs.constants.COPYFILE_EXCL);
  return { target, rows: verify(target) };
}
function location() {
  const dir = path.join("database", "data");
  fs.mkdirSync(dir, { recursive: true });
  return path.join(dir, filename());
}
module.exports = { location, filename, backup, recover, verify };
if (require.main === module) {
  const file = filename();
  const result =
    process.argv[2] === "recover"
      ? recover(file, process.argv[3])
      : backup(location());
  console.log("Verified", result.rows, "roster rows in", result.target);
  console.log("Keep this private. Only local SQLite data is included.");
}
