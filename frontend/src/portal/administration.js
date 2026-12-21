let period25 = "week",
  result25 = null;
function download25(evaluation = false) {
  const m = s.metrics25[period25];
  const rows = evaluation
    ? [
        ["Scenario", "Result", "Test run UTC"],
        ...result25.cases.map((x) => [
          x.label,
          x.passed ? "PASS" : "FAIL",
          result25.at,
        ]),
      ]
    : [
        ["CareFlow V25", "Value", "Period IST", "Exported UTC"],
        ...Object.entries({
          ...m,
          routes: undefined,
          conversionPercent: m.requests
            ? ((100 * m.converted) / m.requests).toFixed(1)
            : null,
          ...m.routes,
        })
          .filter(([, v]) => v !== undefined)
          .map(([k, v]) => [
            k,
            v ?? "No data",
            period25,
            new Date().toISOString(),
          ]),
      ];
  const csv = rows
    .map((row) =>
      row.map((x) => '"' + String(x).replaceAll('"', '""') + '"').join(","),
    )
    .join("\r\n");
  const a = document.createElement("a");
  a.download = evaluation
    ? "CareFlow-scenarios.csv"
    : "CareFlow-performance-" + period25 + ".csv";
  a.href = URL.createObjectURL(
    new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
async function evaluate25() {
  try {
    const r = await fetch("/api", {
      method: "POST",
      headers: { "X-CareFlow": "grant", "X-Session": staffToken },
      body: JSON.stringify({ action: "benchmark25" }),
    });
    if (!r.ok) throw Error();
    result25 = await r.json();
    if (admin && s.role === "Administrator") panel24();
  } catch {
    notice("Evaluation unavailable. Check administrator access.", true);
  }
}
function readiness26() {
  const h = s.health26;
  if (!h) return "";
  return `<section class="ready26"><div><small>SYSTEM STATUS · V28</small>
  <h2>Service health</h2><span>Running for ${Math.floor(h.uptime / 60)} min · ${esc(h.mode)} sign-in · ${h.proxy ? "HTTPS proxy" : "Local server"}</span></div>
  <ul>${[
    ["Hospital database", "Readable"],
    ["Visit passes", h.passes27],
    ["Local AI", h.model ? "Ready" : "Starting / unavailable"],
    ["GPT", h.chat ? "Configured" : "Off"],
    ["Smallest AI", h.voice ? "Configured" : "Off"],
  ]
    .map(([k, v]) => `<li>${k}<strong>${v}</strong></li>`)
    .join("")}</ul>
  <small>Provider status reflects configuration. Run npm run check-grants for a live connection test.</small></section>`;
}
function performance25() {
  const m = s.metrics25[period25];
  const percent = (n, d) => (d ? +((100 * n) / d).toFixed(1) + "%" : "—");
  const time = (v) => (v == null ? "—" : v + " ms");
  const stats = [
    ["Conversations", m.calls, m.open + " open · " + m.ended + " ended"],
    [
      "Booking conversion",
      percent(m.converted, m.requests),
      m.converted + " of " + m.requests + " requests · V25",
    ],
    ["Mean processing", time(m.average), "95th percentile · " + time(m.p95)],
    ["Staff handoffs", m.handoffs, m.urgent + " flagged urgent"],
  ];
  return `<section class="insights25"><header><h2>Mira performance</h2><select aria-label="Reporting period" onchange="period25=this.value;panel24()">${[
    ["today", "Today"],
    ["week", "Last 7 days"],
    ["all", "All time"],
  ]
    .map(
      ([v, t]) =>
        `<option value="${v}" ${v === period25 ? "selected" : ""}>${t}</option>`,
    )
    .join(
      "",
    )}</select><button onclick="download25()">Download CSV ↓</button></header>
 <div class="stats25">${stats.map(([k, v, sub]) => `<div><small>${k}</small><b>${v}</b><small>${sub}</small></div>`).join("")}</div>
 <div class="plots25"><div><h3>How Mira handled ${m.turns} turns</h3>${Object.entries(
   m.routes,
 )
   .map(
     ([key, n]) =>
       `<div class="bar25"><span>${key}</span><div><i style="width:${(100 * n) / (m.turns || 1)}%"></i></div><b>${n}</b></div>`,
   )
   .join("")}</div>
 <div><h3>Conversation outcomes</h3>${[
   ["Confirmed slots, including moves", m.bookings],
   ["Cancellations", m.cancellations],
   ["GPT fallback turns", m.fallbacks],
   ["Clarification rate", percent(m.clarifications, m.turns)],
   ["Timed turns", m.timed],
 ]
   .map(([k, v]) => `<div class="row">${k}<b>${v}</b></div>`)
   .join("")}</div></div>
 <p>Local call history · Start dates in IST · Processing time excludes speech capture and playback.</p>
 <div class="bench25"><div><b>Scripted text evaluation</b><p>${result25 ? result25.passed + " / " + result25.total + " checks passed · " + new Date(result25.at).toLocaleString() : "Use isolated examples to check bookings, handoffs and privacy."}</p></div><button class="primary" onclick="evaluate25()">Run checks</button>${result25 ? '<button onclick="download25(true)">Results CSV ↓</button>' : ""}</div>
 ${result25 ? `<details><summary>View scenarios · Excluded from live metrics</summary>${result25.cases.map((x) => `<div class="row">${esc(x.label)}<b>${x.passed ? "PASS" : "FAIL"}</b></div>`).join("")}</details>` : ""}</section>`;
}
function summaries25() {
  if (s.role !== "Reception") return "";
  return `<section class="panel summaries25"><h3>Recent conversation summaries</h3><p>Based on recorded workflow steps · Latest 15 starts across the hospital</p>${s.metrics25.length ? s.metrics25.map((x) => `<div class="summary25"><span>${new Date(x.at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} IST<br/>${x.turns} turns</span><b>${esc(x.topic)}<small>${esc(x.clinic)}</small></b><span>${esc(x.state)}<small>${esc(x.next)}</small></span></div>`).join("") : "No conversations yet."}</section>`;
}
function panel24() {
  const { clinics, staff, activity } = s.admin24;
  const sum = (k) => clinics.reduce((a, d) => a + d[k], 0);
  const roles = ["Reception", "doctor-0", "doctor-1", "doctor-2"];
  const label = (k) =>
    k.startsWith("doctor-") ? s.directory[Number(k.slice(7))].name : k;
  $("consoleView").innerHTML =
    `<div id="panel24"><div class="heading"><h1>Hospital administration</h1><button onclick="signOut()">Sign out</button></div>
 <section class="overview24">${[
   ["Booked · 14 days", sum("booked")],
   ["Open appointments", sum("open")],
   ["Completed · all time", sum("finished")],
   ["Patient rating", s.feedback?.score ? s.feedback.score + " / 5" : "—"],
 ]
   .map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`)
   .join("")}</section>
 ${readiness26()} ${performance25()}
 <h2>Clinic settings</h2><p>Changes apply to future bookings. Existing visits keep their time.</p>
 <section class="cards24">${s.directory
   .map(
     (
       d,
       i,
     ) => `<form class="panel" data-index="${i}"><small>${esc(d.dept)} · Room ${esc(d.room)}</small><h3>${esc(d.name)}</h3>
 <label>Consultation fee (₹)<input required type="number" name="fee" min="0" max="100000" value="${d.fee}"></label>
 <label>Languages<input required maxlength="80" name="languages" value="${esc(d.languages)}"></label>
 <label>Daily availability (IST)<select name="hours">${[
   ["both", "10 AM and 2 PM"],
   ["AM", "10 AM only"],
   ["PM", "2 PM only"],
 ]
   .map(
     ([v, t]) =>
       `<option value="${v}" ${v === d.hours ? "selected" : ""}>${t}</option>`,
   )
   .join("")}</select></label>
 <p>${clinics[i].open} open · ${clinics[i].booked} booked · ${clinics[i].wait ?? "—"} min avg. wait</p>
 <button class="primary">Save clinic</button></form>`,
   )
   .join("")}</section>
 <div class="bottom24"><section class="panel"><h3>Staff access</h3>
 ${s.identity24 ? `<form id="grant24"><label>Firebase user UID<input required name="uid" placeholder="Paste UID from Authentication" pattern="[A-Za-z0-9_\\-]{3,128}"></label><label>Role<select name="account">${roles.map((k) => `<option value="${k}">${esc(label(k))}</option>`).join("")}</select></label><button class="primary">Assign role</button></form>${staff.map((a, i) => `<div class="row"><div>${esc(label(a.account))}<br><small>${esc(a.uid)}</small></div><button data-revoke="${i}">Remove</button></div>`).join("")}` : "<p>Local staff passwords are active. To assign verified accounts, set ADMIN_FIREBASE_UID in Firebase mode. See V24.md.</p>"}</section>
 <section class="panel"><h3>Activity log</h3><small>Latest 40 events · India time</small><div class="events24">${activity.map((a) => `<div><b>${esc(a.event)}</b><br><small>${esc(label(a.role))} · ${esc(a.actor)} · ${new Date(a.at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</small></div>`).join("")}</div></section></div></div>`;
  document.querySelectorAll("[data-index]").forEach(
    (f) =>
      (f.onsubmit = (e) => {
        e.preventDefault();
        const dept = +f.dataset.index;
        save24("clinic24", {
          dept,
          revision: s.directory[dept].revision,
          fee: Number(f.fee.value),
          languages: f.languages.value.trim(),
          hours: f.hours.value,
        });
      }),
  );
  if ($("grant24"))
    $("grant24").onsubmit = (e) => {
      e.preventDefault();
      save24("staff24", Object.fromEntries(new FormData(e.currentTarget)));
    };
  document.querySelectorAll("[data-revoke]").forEach(
    (b) =>
      (b.onclick = () => {
        if (confirm("Remove this staff assignment?"))
          save24("staff24", {
            uid: staff[+b.dataset.revoke].uid,
            account: "Remove",
          });
      }),
  );
}
