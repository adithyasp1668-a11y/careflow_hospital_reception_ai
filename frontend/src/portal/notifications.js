function notice(text, error = false) {
  const id = error ? "netError" : "result12";
  $(id)?.remove();
  const toast = document.createElement("div");
  toast.id = id;
  toast.className = "toast12";
  toast.setAttribute("role", "status");
  toast.textContent = text;
  document.body.append(toast);
  setTimeout(() => toast.remove(), 4600);
}

function visitLinks(p) {
  if (p?.status !== "Booked" || !p.job) return "";
  return `<div class="downloads"><a download href="/ticket-${p.code}.ics">Add to calendar ↓</a><a download href="/ticket-${p.code}.eml">Email draft ↓</a></div>`;
}
function typeToMira() {
  navigate("call");
  input.focus({ preventScroll: true });
  input.scrollIntoView({ block: "center" });
}

window.addEventListener("keydown", (event) => {
  if (
    event.code !== "Space" ||
    event.repeat ||
    event.ctrlKey ||
    event.altKey ||
    event.metaKey ||
    location.hash !== "#call" ||
    !c?.active ||
    c.stage === "Handoff" ||
    event.target.closest(
      "button,input,select,textarea,a,dialog,[contenteditable]",
    )
  )
    return;
  event.preventDefault();
  listen();
});

async function leavePortal() {
  stop();
  const r = await fetch("/api", {
    method: "POST",
    headers: { "X-CareFlow": "grant" },
    body: JSON.stringify({ action: "signout15" }),
  });
  if (!r.ok) return notice("Unable to sign out. Please retry.", true);
  sessionStorage.removeItem("careflowStaff");
  location.reload();
}
window.addEventListener("pageshow", (e) => {
  if (e.persisted) location.reload();
});

function hospitalBanner() {
  const all = s.board || [];
  const done = s.completed || [];
  const wait = done.length
    ? Math.round(
        done.reduce((a, p) => a + p.called - p.arrival, 0) /
          60000 /
          done.length,
      ) + " min"
    : "—";
  const duration = done.length
    ? Math.round(
        done.reduce((a, p) => a + p.end - p.called, 0) / 60000 / done.length,
      ) + " min"
    : "—";
  return `<section class="hospital17"><div><b>${s.doctorIndex == null ? "Hospital overview" : "My clinic"}</b><small class="live18">Connecting</small></div>${s.directory
    .map((d, i) => {
      if (s.doctorIndex != null && s.doctorIndex !== i) return "";
      const list = all.filter((r) => r.dept === i);
      return `<div><b>${esc(d.dept)}</b><small>${list.filter((p) => p.status === "Booked").length} booked · ${list.filter((p) => p.status === "Checked in").length} waiting</small><span>${list.some((p) => p.called) ? "In consultation" : "Room " + esc(d.room)}</span><meter min="0" max="${s.slots.length}" value="${list.filter((p) => s.slots.includes(p.slot)).length}" aria-label="Reserved slots"></meter></div>`;
    })
    .join(
      "",
    )}</section><div class="trend18"><b>${done.length ? "Recent completions · " + done.length : "No completed visits yet"}</b><span>Average wait <strong>${wait}</strong></span><span>Average consultation <strong>${duration}</strong></span><span>In consultation <strong>${all.filter((p) => p.called).length}</strong></span></div>`;
}
