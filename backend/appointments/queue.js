function waiting(s, dept) {
  return s.records
    .filter((p) => p.dept === dept && p.status === "Checked in")
    .sort((a, b) => a.number - b.number);
}
function arrive(s, p) {
  if (!p?.slot || p.status !== "Booked") return false;
  p.visitRef = p.job;
  s.serial = Math.max(s.serial||0,s.serialBase||0)+1;
  Object.assign(p, {
    number: s.serial,
    arrival: Date.now(),
    status: "Checked in",
  });
  return true;
}
function update(s, role, action, id) {
  const p = s.records.find((r) => r.job === id && id);
  if (action === "arrive") return role === "Reception" && arrive(s, p);
  if (role !== "Doctor") return false;
  const r = s.records.find((r) => r.number && String(r.number) === id);
  if (!r) return false;
  if (
    action === "consult" &&
    waiting(s, r.dept)[0] === r &&
    !s.records.some((x) => x.dept === r.dept && x.status === "In consultation")
  ) {
    r.status = "In consultation";
    r.called = Date.now();
    return true;
  }
  if (action !== "finish" || r.status !== "In consultation") return false;
  (s.completed ??= []).unshift({
    name: r.name,
    dept: r.dept,
    number: r.number,
    arrival: r.arrival,
    called: r.called,
    end: Date.now(),
  });
  s.outbox.unshift(r.name + " · Follow-up invitation queued");
  r.status = "Visited";
  r.slot = null;
  delete r.number;
  delete r.arrival;
  delete r.called;
  return true;
}
module.exports = { update, waiting, arrive };
