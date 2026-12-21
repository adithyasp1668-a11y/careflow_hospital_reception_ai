// Store only the scheduling fields supplied during this call.
function parse(text) {
  const out = {};
  const day = text.match(
    /day after tomorrow|tomorrow|कल|monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekend|weekday|any day/,
  );
  const time = text.match(
    /morning|afternoon|सुबह|दोपहर|after lunch|before lunch|evening|any time|\b(?:\d{1,2}|ten|two)\s*(?::\d\d)?\s*[ap]\.?m\b/,
  );
  const budget = text.match(
    /\b(under|below|less than|up to|at most|within|budget(?: of)?|maximum(?: of)?)\s*(?:₹|rs\.?|inr)?\s*(\d[\d,]*)\b/,
  );
  if (day) out.day = day[0] === "any day" ? "" : day[0];
  if (require("../ai/conversation.js").bound(text))
    out.time = require("../ai/conversation.js").bound(text).label;
  else if (time) out.time = time[0] === "any time" ? "" : time[0];
  if (budget) {
    const limit = Number(budget[2].replaceAll(",", ""));
    const strict = /under|below|less than/.test(budget[1]);
    out.max = strict ? limit - 1 : limit;
    out.budget = (strict ? "Under " : "Up to ") + "₹" + limit;
  }
  if (/any fee|no budget limit|remove budget/.test(text)) {
    out.max = null;
    out.budget = "";
  }
  return out;
}
function remember(c, fields) {
  const m = (c.preferences = { ...c.preferences, ...fields });
  return [m.day, m.time].filter(Boolean).join(" ");
}
module.exports = { parse, remember };
