function authPanel() {
  if (s.identity24) return identityPanel24();
  $("consoleView").innerHTML =
    `<div class="panel sign"><div class="lock">${icon("lock-keyhole")}</div><h1>Staff sign-in</h1><p>Use the temporary password printed by <b>npm start</b> or the password you set in .env.local.</p><form id="auth" onsubmit="signIn(event)"><label>Role<select name="account"><option>Reception</option><option>Administrator</option>${s.namedDoctors?.length ? s.namedDoctors.map((i) => '<option value="doctor-' + i + '">' + esc(s.directory[i].name) + "</option>").join("") : "<option>Doctor</option>"}</select></label><label>Password<input name="password" type="password" required autocomplete="current-password"></label><button class="primary">Sign in ${icon("arrow-right")}</button><small id="loginError" role="alert"></small></form></div>`;
  lucide.createIcons();
}
function queuePanel() {
  const alerts = (s.deskAlerts || s.alerts)
    .filter((x) => !x.resolved)
    .sort((a, b) => Number(b.urgent) - Number(a.urgent));
  if (!alerts.length) return "";
  return alerts
    .map(
      (a) =>
        `<div class="panel incident ${a.urgent ? "alert" : ""}"><div><b>${a.urgent ? "Urgent · Triage desk" : "Front desk"} · ${esc(a.patient)}</b><p>${esc(a.reason)}</p><small>${esc(a.stage)} · ${a.ack ? "Acknowledged in " + Math.ceil((a.ackAt - (a.raised || a.id)) / 1000) + "s" : '<span class="age" data-at="' + (a.raised || a.id) + '"></span>'}</small></div><button class="primary" onclick="api('${s.deskAlerts ? (a.ack ? "deskClose" : "deskAck") : a.ack ? "resolve" : "ack"}','${a.id}')">${a.ack ? "Close request" : "Acknowledge"}</button></div>`,
    )
    .join("");
}
setInterval(
  () =>
    document.querySelectorAll(".age").forEach((el) => {
      const seconds = Math.max(
        0,
        Math.floor((Date.now() - Number(el.dataset.at)) / 1000),
      );
      el.textContent =
        (seconds >= 30 ? "Supervisor review overdue · " : "Awaiting staff · ") +
        seconds +
        "s";
    }),
  500,
);

