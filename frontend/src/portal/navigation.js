const $ = (x) => document.getElementById(x),
  icon = (n) => '<i data-lucide="' + n + '"></i>',
  esc = (x) =>
    String(x)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
let s,
  c,
  admin = location.hash === "#staff",
  muted = false,
  mic,
  busy = false;
const input = document.querySelector("#desk form input"),
  speech = window.speechSynthesis;
const journeys = [
  [
    "user-round-plus",
    "New patient",
    "Register & book a visit",
    "Book an appointment",
  ],
  ["calendar-clock", "Returning patient", "Reschedule a visit", "Reschedule"],
  [
    "siren",
    "Urgent assistance",
    "Trigger a staff handoff",
    "I have severe chest pain",
  ],
];
$("paths").innerHTML = journeys
  .map(
    ([i, n, d], k) =>
      '<button onclick="journey(' +
      k +
      ')">' +
      icon(i) +
      "<span>" +
      n +
      "<small>" +
      d +
      "</small></span>" +
      icon("arrow-up-right") +
      "</button>",
  )
  .join("");
function navigate(route) {
  stop();
  location.hash = route;
  admin = route === "staff";
  window.scrollTo(0, 0);
  render();
}
async function openCall() {
  navigate("call");
  if (!autoVoice) toggleAuto();
}
async function manage(code, action) {
  navigate("call");
  if (c?.active) await api("end");
  await talk(action);
  await talk(code);
}

async function chooseVisit(i, j) {
  const chosen = s.slots[j];
  navigate("call");
  if (c?.active) await api("end");
  await api("start");
  if (chosen !== s.slots[j])
    return notice("The calendar changed. Choose a new time.", true);
  await api("pick", i + ":" + j);
}
