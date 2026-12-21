const grants = require("./grants.js");
const { run } = require("../appointments/engine.js");
const model = require("./semantic.js");
let ready = false;
const startup = model
  .init()
  .then(() => (ready = true))
  .catch((e) => console.error("Guide fallback", e.message));
async function turn(s, action, input, hi, cloud = false) {
  const start = performance.now();
  const before = s.calls[0]?.stage;
  const logBefore = s.calls[0]?.log.length || 0;
  run(s, action, input, hi);
  const c = s.calls[0];
  if (action !== "talk" || !c?.active || !input?.trim() || c.taken) return;
  let route =
    c.stage === "Handoff"
      ? "Staff handoff"
      : c.messages.at(-1)[2]
        ? "Guide lookup"
        : "Workflow";
  if (
    c.unmatched &&
    s.library?.length &&
    !["Name", "Verification"].includes(c.stage)
  ) {
    const hit = await require("./knowledge.js")
      .lookup(s.library, input)
      .catch(() => null);
    if (hit) {
      c.messages[c.messages.length - 1] = [
        "Mira",
        hit.answer,
        "Approved FAQ · " + hit.title,
      ];
      route = "Approved FAQ";
      c.log.unshift([Date.now(), route]);
      delete c.unmatched;
    }
  }
  if (c.unmatched) {
    route = "Clarification";
    {
      let m,
        source = "Semantic search",
        fallback = "";
      if (
        cloud &&
        grants.services.chat &&
        !["Name", "Verification"].includes(c.stage) &&
        !/[0-9]{4}|@|sk-/.test(input)
      ) {
        try {
          const slots = ["Availability", "Confirm"].includes(c.stage)
            ? s.slots.filter(
                (slot) =>
                  !s.blocks?.includes(c.dept + ":" + s.slots.indexOf(slot)) &&
                  !s.records.some((p) => p.dept === c.dept && p.slot === slot),
              )
            : [];
          m = await grants.interpret(
            input,
            c.stage,
            hi,
            slots,
            c.stage === "Confirm" ? c.slot : null,
          );
          if (m) source = "OpenAI";
          else fallback = "GPT unsure · ";
        } catch (e) {
          fallback =
            "GPT " +
            (/^HTTP \d+$/.test(e.message) ? e.message : "unavailable") +
            " · ";
        }
      }
      if (!m && ready && /[a-z]/i.test(input) && input.length <= 180)
        m = await model.match(input).catch(() => null);
      if (!m) route = fallback + "Clarification";
      if (m) {
        const msg = c.messages.at(-1);
        if (m.slot) {
          c.available = [m.slot];
          c.options = [m.slot, "Other times"];
          c.slot = null;
          c.stage = "Availability";
          msg[1] =
            (hi ? "क्या यह समय सही है? " : "Would this time work for you? ") +
            m.slot;
          route = "OpenAI · Time suggestion";
        } else if (m.section) {
          const [name, , en, hindi] = m.section;
          msg[1] = hi ? hindi : en;
          msg[2] = "Lotus demo guide · " + name;
          route = fallback + source + " · " + name;
        } else {
          msg[1] = hi
            ? "क्या आपका मतलब यह है? " + m.action + "?"
            : "Did you mean “" + m.action + "”?";
          c.options = [...new Set([m.action, ...c.options])];
          route =
            fallback +
            (source === "OpenAI" ? "OpenAI · " : "") +
            "Suggested action · " +
            m.action;
        }
        c.log.unshift([Date.now(), route]);
      }
    }
    delete c.unmatched;
  }
  if (c.stage === "Confirm" && route.includes("Clarification")) {
    c.stage = "Availability";
    c.slot = null;
    c.available = s.slots.filter(
      (slot) =>
        !s.blocks?.includes(c.dept + ":" + s.slots.indexOf(slot)) &&
        !s.records.some((p) => p.dept === c.dept && p.slot === slot),
    );
    c.options = c.available.slice(0, 4);
  }
  if (
    cloud &&
    grants.services.chat &&
    route === "Workflow" &&
    before !== c.stage &&
    c.messages.at(-1)?.[0] === "Mira"
  ) {
    const msg = c.messages.at(-1);
    if (!/no match|not available|उपलब्ध नहीं|exists|already/i.test(msg[1])) {
      try {
        const question = await grants.compose(c.stage, hi);
        if (question) {
          const doctor = require("../../database/seed/directory.json")[c.dept];
          const prefix =
            c.stage === "Confirm"
              ? doctor.name + " · " + c.slot + ". "
              : c.stage === "Availability"
                ? doctor.name +
                  " · " +
                  c.available.slice(0, 2).join(hi ? " या " : " or ") +
                  ". "
                : "";
          msg[1] = prefix + question;
          route = "OpenAI · Guided dialogue";
        }
      } catch {
        route = "Workflow · Local fallback";
      }
    }
  }
  c.trace = { route, ms: Math.round((performance.now() - start) * 10) / 10 };
  c.events ??= [];
  c.events.unshift({
    ...c.trace,
    at: Date.now(),
    before,
    stage: c.stage,
    actions: c.log
      .slice(0, c.log.length - logBefore)
      .map((x) => x[1].split(" • ")[0]),
  });
}
module.exports = { turn, startup, isReady: () => ready };
