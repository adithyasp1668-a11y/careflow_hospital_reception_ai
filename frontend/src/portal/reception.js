function liveStatus() {
  document
    .querySelectorAll(".live18")
    .forEach(
      (el) =>
        (el.textContent =
          changes18.readyState === 1 ? "● Live updates" : "Periodic updates"),
    );
}
changes18.onopen = changes18.onerror = liveStatus;
changes18.onmessage = () => {
  pending18 = true;
};
setInterval(() => {
  if (pending18 && !busy) {
    pending18 = false;
    api();
  }
  liveStatus();
}, 250);
setInterval(() => api(), 5000);
setInterval(() => {
  $("timer").textContent = c?.active
    ? new Date(Date.now() - c.at).toISOString().slice(14, 19)
    : "00:00";
}, 1000);
api();
var chosenDay;
function capacity() {
  const days = [...new Set(s.slots.map((x) => x.split(" · ")[0]))];
  const day = days.includes(chosenDay) ? chosenDay : days[0];
  let free = 0,
    held = 0,
    taken = 0;
  const rows = s.directory
    .map(
      (d, i) =>
        `<div class="shift"><div><strong>${esc(d.name)}</strong><br><small>${esc(d.dept)} · ${esc(d.room)}</small></div>${s.slots
          .map((slot, n) => {
            if (slot.split(" · ")[0] !== day) return "";
            const p = (s.board || s.records).find(
              (r) => r.dept === i && r.slot === slot,
            );
            const off = s.blocks?.includes(i + ":" + n);
            if (p) taken++;
            else if (off) held++;
            else free++;
            return `<div class="${p ? "reserved" : off ? "held" : "available"}"><small>${slot.split(" · ")[1]}</small><br><strong>${p ? esc(p.name) : off ? "Blocked" : "Open"}</strong></div>`;
          })
          .join("")}</div>`,
    )
    .join("");
  return `<section class="panel capacity"><div class="sectionTitle"><h3>Hospital schedule</h3><small>Live · IST</small></div><div class="dates">${days.map((d, i) => `<button aria-pressed="${d === day}" onclick="chosenDay=s.slots[${2 * i}].split(' · ')[0]; render()">${esc(d)}</button>`).join("")}</div><p>${free} open &nbsp; · &nbsp; ${taken} assigned &nbsp; · &nbsp; ${held} blocked</p>${rows}</section>`;
}
function desk() {
  const done = s.completed || [];
  const active = (s.board || s.records)
    .filter((p) => p.number)
    .sort((a, b) => a.number - b.number);
  const doctor = s.role === "Doctor";
  const list = doctor
    ? active
    : [
        ...active,
        ...(s.board || s.records).filter((p) => p.status === "Booked"),
      ];
  const minutes = (t) => Math.round(t / 60000) + " min";
  const mean = done.length
    ? minutes(done.reduce((a, r) => a + r.called - r.arrival, 0) / done.length)
    : "—";
  const button = (label, action, id) =>
    `<button class="primary" onclick="api('${action}','${id}')">${label}</button>`;
  const rows = list
    .map((p) => {
      const d = s.directory[p.dept];
      const next = !active.some(
        (x) =>
          x.dept === p.dept && x !== p && (x.called || x.number < p.number),
      );
      const control = !p.number
        ? button("Check in", "arrive", p.job)
        : !doctor
          ? esc(p.status)
          : p.called
            ? button("Complete visit", "finish", p.number)
            : next
              ? button("Call patient", "consult", p.number)
              : "Waiting";
      return `<div class="qrow"><span>${p.number ? "Q" + p.number : icon("calendar-days")}</span><div><b>${esc(p.name)}</b><small>${esc(p.slot)} IST</small></div><div>${esc(d.name)}<small>${esc(d.dept)} · Room ${esc(d.room)}</small></div><div>${p.number ? `<small>${p.called ? "Called" : "Arrived"} ${new Date(p.called || p.arrival).toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" })} IST</small>` : ""}${control}${p.estimate ? "<small>" + esc(p.estimate) + "</small>" : ""}</div></div>`;
    })
    .join("");
  return `<section class="panel desk"><div class="sectionTitle"><h3>${doctor ? "Consultation queue" : "Patient arrivals"}</h3><small>Recent · ${done.length} completed · Avg wait ${mean}</small></div><p>${doctor ? "Call the first waiting patient for each doctor. The room appears in Appointments." : "Confirm the patient and appointment before check-in. Early arrivals are enabled for this demo."}</p>${rows || (doctor ? "<p>No patients waiting. Check in from the phone pass or Reception. Bookings appear here after check-in.</p>" : "<p>No upcoming arrivals.</p>")}${done.length ? `<details><summary>Completed visits (${done.length})</summary>${done.map((r) => `<p>Q${r.number} · ${esc(r.name)} · ${esc(s.directory[r.dept].dept)} · Wait ${minutes(r.called - r.arrival)} · Consultation ${minutes(r.end - r.called)}</p>`).join("")}</details>` : ""}</section>`;
}
