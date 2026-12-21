async function api(action, input) {
  if (busy) {
    if (!action) return;
    await new Promise((r) => setTimeout(r, 40));
    return api(action, input);
  }
  if (!action && document.activeElement?.closest("#auth,#panel24 form")) return;
  busy = true;
  const cycle = voiceCycle;
  try {
    const hi = $("lang").selectedIndex === 1;
    const res = await fetch("/api", {
      signal: AbortSignal.timeout(action ? 30000 : 6000),
      method: "POST",
      headers: { "X-CareFlow": "grant", "X-Session": staffToken },
      body: JSON.stringify({
        action,
        input,
        hi,
        first23: s?.slots?.[0],
        cloud: $("gptMode").checked,
      }),
    });
    if (res.status === 409) {
      notice(
        "The schedule changed. Please choose another opening or retry.",
        true,
      );
      return;
    }
    if (res.status === 401) {
      location.reload();
      return;
    }
    if (
      !res.ok &&
      [
        "join23",
        "day23",
        "leave23",
        "deskAck",
        "deskClose",
        "rate",
        "arrive",
        "consult",
        "finish",
        "block",
        "publish",
        "removeFAQ",
      ].includes(action)
    ) {
      notice("Update rejected. Check your role or refresh the queue.", true);
      return;
    }
    if (!res.ok) throw Error();
    if (action === "publish" || action === "logout") faqDraft = null;
    const data = await res.json();
    if ($("netError")) $("netError").remove();
    const success = {
      join23: "Joined the waitlist · Check Appointments for offers",
      day23: "Clinic schedule updated",
      leave23: "Left the waitlist",
      rate: "Thanks for rating your visit",
      deskAck: "Request acknowledged",
      deskClose: "Request closed",
      arrive: "Checked in · Sent to doctor queue",
      consult: "Patient called · Room displayed on visit pass",
      finish: "Visit completed",
      block: "Availability updated",
      ack: "Request acknowledged",
      resolve: "Request closed",
      staffReply: "Reply saved",
    };
    if (success[action]) notice(success[action]);
    if (!action && JSON.stringify(s) === JSON.stringify(data)) return;
    const draft = !action && $("reply")?.querySelector("input");
    const focused = draft && draft === document.activeElement;
    const sameCall = c?.at === data.calls[0]?.at;
    if (
      s?.jobs &&
      data.jobs?.some(
        (j) =>
          j.state === "In-app reminder" &&
          s.jobs.some((prev) => prev.id === j.id && prev.state === "Scheduled"),
      )
    )
      notice("Visit reminder ready · Open Appointments");
    s = data;
    c = s.calls[0];
    render();
    liveStatus();
    const next = $("reply")?.querySelector("input");
    if (draft && next && sameCall) {
      next.value = draft.value;
      if (focused) next.focus({ preventScroll: true });
    }
    if (
      ["start", "talk", "pick"].includes(action) &&
      c.messages.at(-1)[0] === "Mira" &&
      cycle === voiceCycle &&
      location.hash === "#call" &&
      speech &&
      !muted
    ) {
      speech.cancel();
      const u = new SpeechSynthesisUtterance(spoken20(c.messages.at(-1)[1]));
      u.lang = hi
        ? "hi-IN"
        : $("lang").selectedIndex === 2 && u.text !== c.messages.at(-1)[1]
          ? "kn-IN"
          : "en-IN";
      u.onend = () => {
        if (
          autoVoice &&
          cycle === voiceCycle &&
          c?.active &&
          !mic &&
          c.stage !== "Handoff" &&
          location.hash === "#call"
        )
          listen();
      };
      u.onerror = u.onend;
      if (autoVoice)
        feedback(
          "Mira is speaking. Wait for Listening or press Speak to interrupt.",
        );
      if (
        $("lang").selectedIndex !== 2 &&
        $("voiceMode").checked &&
        c.stage !== "Handoff"
      ) {
        fetch("/api", {
          method: "POST",
          headers: { "X-CareFlow": "grant", "X-Session": staffToken },
          body: JSON.stringify({ action: "voice" }),
        })
          .then(async (r) => {
            if (!r.ok) throw Error();
            const blob = await r.blob();
            if (cycle !== voiceCycle) return;
            haltVoice();
            player = new Audio(URL.createObjectURL(blob));
            player.onended = () => {
              if (cycle === voiceCycle) {
                haltVoice();
                u.onend();
              }
            };
            await player.play();
            $("grantNote").textContent =
              "Smallest AI playback · Demo data only";
          })
          .catch(() => {
            if (cycle === voiceCycle) {
              haltVoice();
              $("grantNote").textContent =
                "Smallest AI unavailable · Using browser voice";
              speech.speak(u);
            }
          });
      } else speech.speak(u);
    } else if (
      !speech &&
      autoVoice &&
      !mic &&
      action &&
      c?.active &&
      location.hash === "#call"
    )
      listen();
  } catch (e) {
    notice(
      action
        ? "Action not confirmed. Refresh before retrying."
        : "Disconnected · Retrying automatically",
      true,
    );
    $("state").textContent = "Connection error · retry";
    console.error(e);
  } finally {
    busy = false;
  }
}
async function journey(k) {
  navigate("call");
  stop();
  if (c?.active) await api("end");
  await api("start");
  await talk(journeys[k][3]);
}
async function talk(t) {
  if (!t.trim()) return;
  stop();
  if (!c?.active) await api("start");
  stop();
  await api("talk", t);
}
function resetDemo() {
  if (confirm("Clear all calls and restore the sample appointment?")) {
    stop();
    api("reset");
  }
}
document.querySelector("form").onsubmit = (e) => {
  e.preventDefault();
  talk(input.value);
  input.value = "";
};
