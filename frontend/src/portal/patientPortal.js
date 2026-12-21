function portal() {
  const r = location.hash.slice(1);
  $("directory").hidden = r !== "doctors";
  $("doctors").className = r === "doctors" ? "active" : "";
  $("home").hidden = !!r;
  $("visits").hidden = r !== "visits";
  $("overview").className = !r ? "active" : "";
  $("appointments").className = r === "visits" ? "active" : "";
  window.paintPortal(
    r,
    s,
    !!c?.active,
    () => !!mic || !!player || !!speech?.speaking,
  );
  const memory = $("memory14");
  const m = c?.preferences || {};
  const d = s.directory[c?.dept];
  const registering = c?.stage === "Registration";
  memory.hidden = !(
    c?.active &&
    d &&
    (["Availability", "Budget", "Confirm"].includes(c.stage) ||
      (registering && c.proposedName))
  );
  if (!memory.hidden) {
    const rows = [
      ["Patient", c.name || c.proposedName],
      ["Clinic", d.dept + " · ₹" + d.fee],
      [
        "Requested",
        c.slot || [m.day, m.time].filter(Boolean).join(" ") || "Any time",
      ],
      ["Budget", m.budget || "No limit"],
    ];
    memory.innerHTML =
      '<div class="details21">' +
      rows
        .map(
          ([k, v]) =>
            "<div><small>" +
            k +
            "</small><b>" +
            esc(v || "Pending") +
            "</b></div>",
        )
        .join("") +
      '</div><div class="edit21"><strong>' +
      (c.stage === "Budget"
        ? "Above budget"
        : c.alternative
          ? "Alternatives · No exact match"
          : c.stage === "Confirm"
            ? "Review before booking"
            : "Your preferences") +
      "</strong></div>";
    if (!registering)
      for (const [label, command] of [
        ["Morning", "morning"],
        ["Afternoon", "afternoon"],
        ["All times", "Any day any time"],
        ["Recap", "Recap"],
      ]) {
        const b = document.createElement("button");
        b.textContent = label;
        b.onclick = () => talk(command);
        memory.lastElementChild.append(b);
      }
  }
  const steps = [
    "Registration",
    "Intake",
    "Availability",
    "Confirm",
    "Services",
  ];
  const idx = steps.indexOf(
    c?.stage === "Verification" || c?.stage === "Name"
      ? "Registration"
      : c?.stage,
  );
  $("progress").innerHTML =
    c?.active && idx >= 0
      ? steps
          .map(
            (v, i) =>
              `<span class="${i <= idx ? "done" : ""}">${icon(i < idx ? "check-circle" : "circle")}${["Patient", "Department", "Time", "Confirm", "Visit"][i]}</span>`,
          )
          .join("")
      : "";
}

