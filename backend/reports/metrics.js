// Summarize structured state only. Never send the full hospital transcript to the browser.
const labels = {
  book: "Booking",
  cancel: "Cancellation",
  move: "Rescheduling",
  check: "Check-in",
  queue: "Queue enquiry",
  report: "Reports",
  bill: "Billing",
  review: "Review",
  resume: "Returning visit",
};
function summarize(c, alerts) {
  const a = alerts.find((a) => a.id === c.at);
  const booked = (c.log || []).some(
    (x) => x[1] === "Schedule updated • Booked",
  );
  const cancelled = (c.log || []).some(
    (x) => x[1] === "Schedule updated • Cancelled",
  );
  const complete =
    c.outcome25 || (cancelled ? "Cancelled" : booked ? "Booked" : null);
  const state = a
    ? a.resolved
      ? "Handoff closed"
      : a.ack
        ? "Acknowledged"
        : a.urgent
          ? "Urgent review"
          : "Staff requested"
    : complete || (!c.active ? "Ended" : c.stage);
  const next =
    a && !a.resolved
      ? a.ack
        ? "Review and close the request"
        : "Acknowledge in staff queue"
      : !c.active
        ? "Call closed"
        : complete
          ? "Visit updated"
          : c.stage === "Confirm"
            ? "Awaiting confirmation"
            : c.stage === "Budget"
              ? "Review fee limit"
              : c.stage === "Availability"
                ? "Awaiting time choice"
                : "Continue with Mira";
  return {
    at: c.at,
    topic: labels[c.intent] || "General enquiry",
    clinic: require("../../database/seed/directory.json")[c.dept]?.dept || "Unassigned",
    state,
    next,
    urgent: !!a?.urgent && !a.resolved,
    open: !!c.active,
    turns: (c.events || []).length,
  };
}
function measure(calls) {
  const m = {
    calls: 0,
    open: 0,
    ended: 0,
    requests: 0,
    converted: 0,
    bookings: 0,
    cancellations: 0,
    changes: 0,
    handoffs: 0,
    urgent: 0,
    turns: 0,
    fallbacks: 0,
    clarifications: 0,
    average: null,
    p95: null,
    routes: {
      Workflow: 0,
      Knowledge: 0,
      OpenAI: 0,
      Clarification: 0,
      Handoff: 0,
      Other: 0,
    },
  };
  const times = [];
  for (const { call: c, alert } of calls) {
    m.calls++;
    if (c.active) m.open++;
    else m.ended++;
    if (c.request25) {
      m.requests++;
      if (c.converted25) m.converted++;
    }
    if (alert) {
      m.handoffs++;
      if (alert.urgent) m.urgent++;
    }
    for (const [, line] of c.log || []) {
      if (line === "Schedule updated • Booked") m.bookings++;
      if (line === "Schedule updated • Cancelled") m.cancellations++;
    }
    m.changes += c.moves25 || 0;
    for (const e of c.events || []) {
      const r = e.route || "";
      m.turns++;
      if (/GPT (?:unsure|HTTP|unavailable)|Local fallback/.test(r))
        m.fallbacks++;
      const category = /Clarification/.test(r)
        ? "Clarification"
        : /Staff handoff/.test(r)
          ? "Handoff"
          : /OpenAI/.test(r)
            ? "OpenAI"
            : /Workflow/.test(r)
              ? "Workflow"
              : /guide|semantic|FAQ/i.test(r)
                ? "Knowledge"
                : "Other";
      m.routes[category]++;
      if (Number.isFinite(e.ms) && e.ms >= 0) times.push(e.ms);
    }
  }
  m.clarifications = m.routes.Clarification;
  m.timed = times.length;
  if (times.length) {
    times.sort((a, b) => a - b);
    m.average = +(times.reduce((a, b) => a + b, 0) / times.length).toFixed(2);
    m.p95 = times[Math.ceil(times.length * 0.95) - 1];
  }
  return m;
}
function setup(db) {
  let cached = null,
    last = -1,
    day;
  return (role) => {
    if (!["Reception", "Administrator"].includes(role)) return;
    const now = Math.floor((Date.now() + 19800000) / 86400000);
    const n = db.prepare("select total_changes() n").get().n;
    if (!cached || last !== n || day !== now) {
      const calls = [];
      for (const { data } of db.prepare("select data from demos").iterate()) {
        const s = JSON.parse(data);
        const alerts = new Map((s.alerts || []).map((a) => [a.id, a]));
        for (const call of s.calls || [])
          calls.push({ call, alert: alerts.get(call.at) });
      }
      calls.sort((a, b) => b.call.at - a.call.at);
      const since = (days) =>
        measure(
          calls.filter(
            (x) => x.call.at >= (now - days + 1) * 86400000 - 19800000,
          ),
        );
      cached = {
        Reception: calls
          .slice(0, 15)
          .map((x) => summarize(x.call, x.alert ? [x.alert] : [])),
        Administrator: { today: since(1), week: since(7), all: measure(calls) },
      };
      last = n;
      day = now;
    }
    return cached[role];
  };
}
module.exports = { setup, measure, summarize };
