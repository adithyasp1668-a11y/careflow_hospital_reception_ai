const { spawn } = require("node:child_process");
function connect(port, report, launch = spawn) {
  const local = "http://127.0.0.1:" + port;
  const child = launch(
    "cloudflared",
    ["tunnel", "--no-autoupdate", "--url", local],
    { stdio: ["ignore", "pipe", "pipe"], windowsHide: true },
  );
  let done = false,
    published = false;
  const timer = setTimeout(() => {
    if (!published) stop();
  }, 60000);
  function stop() {
    if (done) return;
    done = true;
    clearTimeout(timer);
    process.off("exit", stop);
    if (child.pid && child.exitCode === null) child.kill();
    report(
      "",
      "Visit tunnel offline. Check cloudflared --version and your internet connection, then restart npm run share-pass.",
    );
  }
  process.once("exit", stop);
  for (const stream of [child.stdout, child.stderr]) {
    let pending = "";
    stream.on("data", (chunk) => {
      if (done || published) return;
      const lines = (pending + chunk).split(/[\r\n]/);
      pending = lines.pop().slice(-2000);
      for (const line of lines) {
        const match = line.match(
          /https:\/\/[a-z0-9-]+\.trycloudflare\.com(?=\s|$)/,
        );
        if (match) {
          published = true;
          clearTimeout(timer);
          report(
            match[0],
            "Temporary visit address created. Test on mobile data at " +
              match[0] +
              "/health",
          );
          return;
        }
      }
    });
  }
  child.once("error", stop);
  child.once("exit", stop);
  return stop;
}
module.exports = { connect };
