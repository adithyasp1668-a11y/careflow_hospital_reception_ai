function render() {
  if (!s) return;
  portal();
  $("workspace12").textContent = "V25 · Demo " + s.workspace;
  $("desk").hidden = location.hash !== "#call";
  $("consoleView").hidden = !admin;
  $("patient").className = location.hash === "#call" ? "active" : "";
  $("staff").className = admin ? "active" : "";
  const pending = (s?.deskAlerts || s?.alerts)?.filter((a) => !a.ack) || [];
  $("count").textContent = pending.length || "";
  const live = c?.active;
  if (!live || location.hash !== "#call" || c.stage === "Handoff") {
    if (mic && (!mic.test || location.hash !== "#call")) stop();
    if (!busy || live) autoVoice = false;
  }
  $("gptMode").disabled = !s.grants?.chat;
  $("voiceMode").disabled = !s.grants?.voice;
  const missing = [
    !s.grants?.chat && "OPENAI_API_KEY",
    !s.grants?.voice && "SMALLEST_API_KEY",
  ].filter(Boolean);
  $("grantNote").textContent =
    s.demo21 && missing.length === 2
      ? "Local demo · Browser speech and local booking enabled"
      : missing.length
        ? "Missing " +
          missing.join(" and ") +
          ". Check .env.local beside package.json, then restart npm start."
        : "Both keys loaded · Run npm run check-grants to verify. External services use credits.";
  $("provider").options[1].disabled = !s.transcription;
  $("provider").options[1].textContent = s.transcription
    ? "OpenAI · paid"
    : "OpenAI · key required";
  $("autoVoice").setAttribute("aria-pressed", String(autoVoice));
  $("autoVoice").disabled = live && c.stage === "Handoff";
  $("insights").innerHTML =
    "<div>" +
    icon("brain-circuit") +
    "<b>" +
    (c?.trace?.route?.startsWith("OpenAI")
      ? "GPT assistance"
      : c?.trace?.route?.includes("Semantic search")
        ? "Local AI · MiniLM"
        : "CareFlow") +
    "</b></div><span>" +
    esc(c?.trace?.route || "Try asking “Is there a ramp for my dad?”") +
    "</span>" +
    (c?.trace
      ? "<small>" + c.trace.ms + " ms · server processing</small>"
      : "");
  const messages = c?.messages
    .map(
      ([who, t, source]) =>
        '<div class="bubble ' +
        who +
        '"><small>' +
        who +
        "</small>" +
        esc(t) +
        (source ? "<small class=source>" + esc(source) + "</small>" : "") +
        "</div>",
    )
    .join("");
  if (admin && s.role === "Administrator") return panel24();
  if (admin && !s.role) return authPanel();
  if (admin) {
    const panel = (name, content) =>
      "<div class=panel><h3>" + name + "</h3>" + content + "</div>";
    const row = (a, b) =>
      "<div class=row>" + esc(a) + "<b>" + esc(b) + "</b></div>";
    const button = (label, action) =>
      "<button class=primary onclick=\"api('" +
      action +
      "')\">" +
      label +
      "</button>";
    $("consoleView").innerHTML =
      "<div class=heading><h1>" +
      (s.doctorIndex != null
        ? esc(s.directory[s.doctorIndex].name)
        : s.role === "Doctor"
          ? "Doctor workspace"
          : "Reception desk") +
      "</h1><button onclick='signOut()'>Sign out</button><span>Demo · " +
      s.calls.length +
      " calls</span></div>" +
      '<div class="stats">' +
      [
        ["phone-call", "Calls", s.calls.length],
        [
          "calendar-check",
          "Scheduled",
          (s.board || s.records).filter((p) => p.slot).length,
        ],
        [
          "users",
          "Checked in",
          (s.board || s.records).filter((p) => p.status === "Checked in")
            .length,
        ],
        ["bell", "Pending alerts", pending.length],
      ]
        .map(([i, k, n]) => "<div>" + icon(i) + k + "<b>" + n + "</b></div>")
        .join("") +
      "</div>" +
      demand23() +
      queuePanel() +
      summaries25() +
      hospitalBanner() +
      `<div class="quality19"><strong>Patient experience</strong><b>${s.feedback.score == null ? "No ratings yet" : s.feedback.score + " / 5"}</b><span>${s.feedback.votes} responses · ${s.doctorIndex == null ? "Hospital" : "My clinic"}</span></div>` +
      desk() +
      (s.doctorIndex == null ? capacity() : "") +
      practicePanel() +
      dashboard() +
      "<div class=columns><div>" +
      panel(
        live ? "Live call · " + c.stage : "Latest call",
        c
          ? row(c.name || "Unverified", c.language) +
              (messages || "") +
              (live && c.taken
                ? '<form id="reply"><input required maxlength=180 aria-label="Staff reply" placeholder="Reply as staff…"><button>Send</button></form>'
                : "")
          : "Waiting for a call",
      ) +
      panel(
        "Call history",
        s.calls
          .map(
            (x) =>
              "<details><summary>" +
              new Date(x.at).toLocaleTimeString() +
              " · " +
              esc(x.stage) +
              "</summary>" +
              x.messages.map((m) => row(...m)).join("") +
              "</details>",
          )
          .join("") || "No calls yet",
      ) +
      "</div><div>" +
      panel(
        "Patient journeys",
        s.records
          .map((p) =>
            row(p.name + " · " + p.code, p.status + " " + (p.slot || "")),
          )
          .join(""),
      ) +
      panel(
        "Activity log",
        s.calls
          .flatMap((x) =>
            x.log.map(([time, t]) =>
              row(new Date(time).toLocaleTimeString(), t),
            ),
          )
          .join("") || "No actions yet",
      ) +
      libraryPanel() +
      panel(
        "Simulated notifications",
        s.outbox.map((t) => row(t, "Queued")).join("") || "No messages queued",
      ) +
      "</div></div>";
  } else {
    $("state").textContent = mic
      ? "Listening…"
      : live
        ? c.stage
        : "Ready to call";
    $("sound").innerHTML = icon(muted ? "volume-x" : "volume-2");
    $("controls").innerHTML = live
      ? '<button onclick="listen()">' +
        icon(mic ? "square" : "mic") +
        (mic ? "Stop" : "Speak") +
        '</button><button class=help title="Request staff" onclick="talk(\'Staff\')">' +
        icon("user-round") +
        '</button><button class=end title="End call" onclick="stop();api(\'end\')">' +
        icon("phone-off") +
        "</button>"
      : '<button onclick="toggleAuto()">' +
        icon("phone") +
        "Start call</button>";
    $("messages").innerHTML =
      messages ||
      "<div class=empty>" +
        icon("audio-lines") +
        "<b>Your conversation will appear here</b>Start a call or try a patient journey below.</div>";
    if (
      live &&
      c.stage === "Services" &&
      s.records.some((p) => p.code === c.code && p.slot)
    )
      $("messages").insertAdjacentHTML(
        "beforeend",
        '<a class="ticketLink" download href="/ticket-' +
          c.code +
          '.pdf">Download appointment PDF ↓</a>' +
          visitLinks(s.records.find((p) => p.code === c.code)),
      );
    $("messages").scrollTop = $("messages").scrollHeight;
    $("options").replaceChildren();
    if (live)
      for (const t of c.options) {
        const b = document.createElement("button");
        b.textContent = t;
        b.onclick = () => talk(t);
        $("options").append(b);
      }
  }
  if ($("reply"))
    $("reply").onsubmit = (e) => {
      e.preventDefault();
      api("staffReply", e.target.querySelector("input").value);
    };
  lucide.createIcons();
}
const changes18 = new EventSource("/events");
let pending18 = false;
