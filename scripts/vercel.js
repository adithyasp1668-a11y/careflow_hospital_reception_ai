const fs = require("node:fs");
const assets = require("../backend/assets");
const origin = process.env.RENDER_ORIGIN || "";
if (!/^https:\/\/[a-z0-9-]+\.onrender\.com$/.test(origin))
  throw Error(
    "Set RENDER_ORIGIN to your https://name.onrender.com URL without a trailing slash",
  );
const dir = ".vercel/output";
fs.mkdirSync(dir + "/static", { recursive: true });
for (const name of Object.keys(assets.mime)) {
  if (name !== "index.html")
    fs.writeFileSync(dir + "/static/" + name, assets.read(name));
}
const routes = [
  { src: "^/$", dest: origin + "/" },
  {
    src: "^/(api|access|health|events|transcribe|ticket-[0-9]+[.](?:pdf|ics|eml)|pass|status|arrive)$",
    dest: origin + "/$1",
  },
  { handle: "filesystem" },
];
fs.writeFileSync(
  dir + "/config.json",
  JSON.stringify({ version: 3, routes }, null, 2),
);
