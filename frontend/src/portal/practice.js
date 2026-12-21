let clinician = 0,
  faqDraft = null;
function demand23() {
  const list = s.demand || [];
  return (
    `<section class="line22"><div><small>WAITLIST · LIVE</small><h3>${list.reduce((a, w) => a + w.n, 0)} requests · ${list.filter((w) => w.deadline).length} active offers</h3><span>Openings are offered in order for 10 minutes each.</span></div></section>` +
    list
      .map(
        (w) =>
          `<div class="row"><span>${esc(s.directory[w.dept].dept)} · ${esc(w.slot)}</span><b>${w.n} waiting · ${w.deadline ? "Offer active" : "Booked"}</b></div>`,
      )
      .join("")
  );
}
function day23(n, op) {
  api("day23", [clinician, n, op, s.slots[n]].join(":"));
}
function practicePanel() {
  if (s.role !== "Doctor") return "";
  if (s.doctorIndex != null) clinician = s.doctorIndex;
  const d = s.directory[clinician];
  const items = s.slots.map((slot, i) => {
    const booking = (s.board || s.records).find(
      (p) => p.slot === slot && p.dept === clinician,
    );
    if (!booking && d.hours !== "both" && !slot.endsWith(d.hours))
      return `<button class="slot8 closed" disabled><b>${slot.split(" · ")[1]}</b><small>Off duty</small></button>`;
    const key = clinician + ":" + i,
      closed = s.blocks?.includes(key);
    return `<button class="slot8 ${booking ? "booked" : closed ? "closed" : ""}" ${booking ? "disabled" : ""} onclick="api('block','${key}:${closed ? "open" : "hold"}')"><b>${slot.split(" · ")[1]}</b><small>${booking ? esc(booking.name) : closed ? "Reopen" : "Block time"}</small></button>`;
  });
  return `<div class="panel clinic8"><div class="heading"><h3>Clinic schedule</h3><select ${s.doctorIndex != null ? "disabled" : ""} aria-label="Choose clinician" onchange="clinician=this.selectedIndex;render()">${s.directory.map((x, i) => `<option ${i === clinician ? "selected" : ""}>${x.name}</option>`).join("")}</select></div>
 <p>${d.dept} · Room ${d.room} · IST</p><div class="days8">${s.slots
   .filter((_, i) => i % 2 === 0)
   .map(
     (v, i) =>
       `<div><b>${v.split(" · ")[0]}</b>${items[2 * i]}${items[2 * i + 1]}<button class="day23" onclick="day23(${2 * i},'hold')">Hold day</button><button class="day23" onclick="day23(${2 * i},'open')">Reopen day</button></div>`,
   )
   .join("")}</div></div>`;
}
async function reviewFAQ(file) {
  if (!file) return;
  if (file.size > 7000 || !file.name.endsWith(".txt"))
    return alert("Choose a .txt file up to 7 KB.");
  const body = await file.text();
  const rows = body.split(/\r?\n/).filter((t) => t.trim());
  if (
    !rows.length ||
    rows.length + (s.library || []).length > 30 ||
    rows.some((line) => {
      const parts = line.split("|").map((x) => x.trim());
      return (
        parts.length !== 2 ||
        !parts[0] ||
        !parts[1] ||
        parts[0].length > 150 ||
        parts[1].length > 260
      );
    })
  )
    return alert(
      "Use one question | answer per line. Limit 30 total, 150 characters per question and 260 per answer.",
    );
  faqDraft = { title: file.name.slice(0, 60), body };
  render();
}
function libraryPanel() {
  return `<div class="panel library8"><h3>Hospital knowledge</h3><p>Upload a reviewed .txt file with one question | answer per line. Use administrative information only. Exclude patient data and clinical advice.</p>
 <input aria-label="FAQ document" type="file" accept=".txt" onchange="reviewFAQ(this.files[0])">
 ${faqDraft ? `<pre>${esc(faqDraft.body)}</pre><button class="primary" onclick="api('publish',faqDraft)">Approve and publish</button><button onclick="faqDraft=null;render()">Discard</button>` : ""}
 ${(s.library || []).map((x) => `<div class=row><div><small>${esc(x.title)}</small><br>${esc(x.question)}</div><button onclick="api('removeFAQ','${x.id}')">Remove</button></div>`).join("")}</div>`;
}

function dashboard() {
  const events = s.calls.flatMap((x) => x.events || []);
  const sorted = events.map((e) => e.ms).sort((a, b) => a - b);
  const selected = c?.dept != null ? s.directory[c.dept] : null;
  const activity = c?.events || [];
  const counts = s.directory.map(
    (d, i) => s.records.filter((p) => p.slot && p.dept === i).length,
  );
  const changes = events.filter((e) =>
    e.actions.includes("Schedule updated"),
  ).length;
  const pct = (n) => Math.round((n * 100) / s.slots.length);
  const person = s.records.find((p) => p.code === c?.code);
  return `<div class="ops">
 <div class="panel">
 <div class="sectionTitle"><h3>Current journey</h3><span>${c?.active ? "● In call" : "No active call"}</span></div>
 <div class="facts">${[
   ["Request", c?.intent || c?.stage],
   ["Doctor", selected?.name],
   ["Proposed time", c?.stage === "Confirm" ? c.slot : null],
   ["Saved booking", person?.slot],
 ]
   .map(
     ([name, val]) =>
       `<div><small>${name}</small><b>${esc(val || "—")}</b></div>`,
   )
   .join("")}</div>
 <h3>Turn history</h3>
 <div class="timeline">${activity.map((e) => `<div><small>${new Date(e.at).toLocaleTimeString()}</small><div><b>${esc(e.before)} → ${esc(e.stage)}</b><small>${esc(e.route)}${e.actions.length ? " · " + esc(e.actions.join(", ")) : ""}</small></div><small>${e.ms} ms</small></div>`).join("") || "Start a conversation to see each decision here."}</div>
 </div>
 <div class="panel">
 <h3>Seven-day schedule</h3>
 ${s.directory.map((d, i) => `<div class="fillrow"><span>${d.dept}</span><b>${counts[i]} / ${s.slots.length} booked</b></div><div class="track"><div style="width:${pct(counts[i])}%"></div></div>`).join("")}
 <div class="facts"><div><small>Schedule changes</small><b>${changes}</b></div><div><small>Server p95 · ${events.length} turns</small><b>${sorted.length ? sorted[Math.ceil(sorted.length * 0.95) - 1] + " ms" : "—"}</b></div></div>
 <button class="find" onclick="exportStats()" ${events.length ? "" : "disabled"}>${icon("download")} Download turn metrics</button>
 </div></div>`;
}
function exportStats() {
  const rows = s.calls.flatMap((call, i) =>
    (call.events || []).map((e) => [
      s.calls.length - i,
      new Date(e.at).toISOString(),
      e.before,
      e.stage,
      e.route,
      e.ms,
      e.actions.join(" / "),
    ]),
  );
  const csv = [
    ["call", "utc", "from", "to", "route", "server_ms", "actions"],
    ...rows,
  ]
    .map((r) =>
      r.map((x) => '"' + String(x).replaceAll('"', '""') + '"').join(","),
    )
    .join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "careflow-turns.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

