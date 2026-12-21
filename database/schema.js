const fs = require("node:fs");
const path = require("node:path");

// Called at startup by each feature, in dependency order.
module.exports = function initialize(db, section) {
  db.exec(
    fs.readFileSync(path.join(__dirname, "schema", section + ".sql"), "utf8"),
  );
};
