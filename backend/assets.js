const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "../frontend");
const files = {
  "login.html": "pages/login.html",
  "pass.html": "pages/pass.html",
  "index.html": "pages/index.html",
  "login.js": "dist/login.js",
  "studio.js": "dist/studio.js",
  "icons.js": "assets/icons.js",
  "style.css": "styles/style.css",
  "studio.css": "styles/studio.css",
  "font.ttf": "assets/font.ttf",
};
const mime = {
  "login.js": "text/javascript",
  "studio.js": "text/javascript",
  "studio.css": "text/css",
  "index.html": "text/html",
  "app.js": "text/javascript",
  "icons.js": "text/javascript",
  "font.ttf": "font/ttf",
  "style.css": "text/css",
};
// Classic scripts share browser globals. Preserve their order and load once per process.
const parts = [
  "navigation",
  "staffAccess",
  "administration",
  "staffQueue",
  "patientPortal",
  "speech",
  "api",
  "microphone",
  "practice",
  "render",
  "reception",
  "visitPass",
  "notifications",
];
let portal;
function read(file) {
  if (file === "app.js")
    return (portal ??= parts
      .map((name) =>
        fs.readFileSync(path.join(root, "src/portal", name + ".js"), "utf8"),
      )
      .join("\n"));
  if (!Object.hasOwn(files, file)) throw Error("Unknown asset");
  return fs.readFileSync(path.join(root, files[file]));
}
module.exports = { read, mime };
