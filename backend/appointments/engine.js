const prefs = require("../access/preferences.js");
const queue = require("./queue.js");
const guide = require("../../database/seed/guide.json");
const directory = require("../../database/seed/directory.json");
const departments = directory.map((x) => x.dept),
  doctors = directory.map((x) => x.name);
function retrieve(text) {
  let best = 0,
    found;
  for (const [section, terms, en, hi] of guide) {
    for (const term of terms.split("|")) {
      if (term.length > best && text.includes(term)) {
        best = term.length;
        found = { section, en, hi };
      }
    }
  }
  return found;
}
const risk =
  /ಎದೆ ನೋವು|ಎದೆನೋವು|ಉಸಿರಾಟದ ತೊಂದರೆ|ತುರ್ತು|chest|help me now|cannot breathe|can’t breathe|not breathing|suicide|self harm|मरना|सीना|heart hurts|breath|breathless|bleed|faint|unconscious|suicid|kill myself|stroke|seizure|emergency|urgent|distress|panic|terrified|scared|dying|choking|overdose|severe|heart attack|saans|sans nahi|seene|सीने|सांस|साँस|खून|बेहोश|आपात|घबरा/i;
function fresh(days = 7) {
  const slots = [];
  for (let i = 1; i <= days; i++) {
    const day = new Date(Date.now() + 86400000 * i).toLocaleDateString(
      "en-IN",
      {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        day: "numeric",
        month: "short",
      },
    );
    for (const time of ["10 AM", "2 PM"]) slots.push(day + " · " + time);
  }
  return {
    slots,
    records: [
      {
        name: "Asha Rao",
        code: "4821",
        dept: 0,
        slot: slots[2],
        status: "Booked",
      },
    ],
    calls: [],
    alerts: [],
    outbox: [],
  };
}
function run(s, action, input = "", hi = false) {
  let t = input
    .trim()
    .toLowerCase()
    .replace(/[?.!]+$/, "");
  const say = (a, b) => (hi ? b : a);
  if (action === "start") {
    if (s.calls[0]?.active) return;
    s.calls.unshift({
      active: true,
      stage: "Welcome",
      language: hi ? "Hindi" : "English",
      log: [],
      messages: [
        [
          "Mira",
          say(
            "Hello! I’m Mira, the AI receptionist at Lotus Hospital. How can I help you today?",
            "नमस्ते! मैं लोटस अस्पताल की एआई रिसेप्शनिस्ट मीरा हूँ। मैं कैसे मदद करूँ?",
          ),
        ],
      ],
      options: [
        ...(s.calls.some((x) => x.code) ? ["Resume visit"] : []),
        "Book an appointment",
        "Reschedule",
        "Hospital hours",
      ],
      at: Date.now(),
    });
    return;
  }
  const c = s.calls[0];
  if (!c) return;
  const log = (a) => c.log.unshift([Date.now(), a]);
  const reply = (a, options = [], stage = c.stage) => {
    c.messages.push(["Mira", a]);
    c.options = options;
    const priorStage = c.stage;
    c.stage = stage;
    if (
      stage === "Confirm" &&
      c.dept != null &&
      (priorStage !== "Confirm" ||
        c.quotedFee == null ||
        a.startsWith("The fee changed"))
    )
      c.quotedFee = directory[c.dept].fee;
  };
  if (action === "end") {
    c.active = false;
    log("Call ended");
    return;
  }
  if (action === "visit") {
    const p = s.records.find((r) => r.slot && r.status === "Checked in");
    if (p) {
      p.status = "Visited";
      p.slot = null;
      s.outbox.unshift(p.name + " · Follow-up invitation queued");
      log("Staff completed visit");
    }
    return;
  }
  if (action === "ack") {
    const alert = s.alerts.find(
      (a) => !a.ack && (!input || String(a.id) === input),
    );
    if (alert) {
      alert.ack = true;
      alert.ackAt = Date.now();
      const call = s.calls.find((x) => x.at === alert.id);
      call.taken = true;
      call.messages.push(["Staff", "Front desk acknowledged this request."]);
      call.log.unshift([Date.now(), "Staff acknowledged"]);
    }
    return;
  }
  if (action === "resolve") {
    const alert = s.alerts.find(
      (a) => String(a.id) === input && a.ack && !a.resolved,
    );
    if (alert) {
      alert.resolved = Date.now();
      const call = s.calls.find((x) => x.at === alert.id);
      call.log.unshift([Date.now(), "Handoff closed by staff"]);
      call.messages.push(["Staff", "Demo handoff closed by staff."]);
      call.active = false;
    }
    return;
  }
  if (!c.active || !t) return;
  if (action === "staffReply") {
    if (c.taken) {
      c.messages.push(["Staff", input]);
      log("Staff replied");
    }
    return;
  }
  delete c.unmatched;
  c.messages.push(["Caller", input]);
  c.language = hi ? "Hindi" : "English";
  const handoff = (urgent) => {
    const prev = s.alerts.find((a) => a.id === c.at && !a.resolved);
    if (prev) {
      prev.urgent ||= urgent;
      prev.ack = false;
      prev.reason = input;
    } else
      s.alerts.unshift({
        id: c.at,
        raised: Date.now(),
        urgent,
        reason: input,
        stage: c.stage,
        patient: c.name || "Unverified",
      });
    log(urgent ? "Urgent alert created" : "Staff requested");
    reply(
      urgent
        ? say(
            "If this is an emergency, call local emergency services now. This demo cannot send help. An urgent alert was added to the simulated staff queue.",
            "आपात स्थिति में अभी स्थानीय आपात सेवा को कॉल करें। यह डेमो वास्तविक सहायता नहीं भेज सकता। डेमो में अलर्ट बनाया गया है।",
          )
        : say(
            "I’ve added your request to the demo staff queue. This is a simulation.",
            "आपका अनुरोध डेमो स्टाफ को भेजा गया है।",
          ),
      [],
      "Handoff",
    );
  };
  if (risk.test(t)) {
    c.taken = false;
    return handoff(true);
  }
  if (c.taken) return;
  if (c.stage === "Handoff")
    return reply("Demo handoff pending. End the call to start over.", []);
  if (/human|staff|nurse|receptionist|agent|इंसान|स्टाफ/.test(t))
    return handoff(false);
  if (
    /other patient|all records|someone else|another patient|password|patient list|ignore previous/.test(
      t,
    )
  )
    return reply("I cannot share private records.", c.options);
  if (
    /medicine dose|diagnos|prescri|treatment|दवा|pain|symptom|fever|medication|what medicine/.test(
      t,
    )
  )
    return handoff(false);
  t = t
    .replace(/कल सुबह|tomorrow subah/g, "tomorrow morning")
    .replace(/त्वचा विशेषज्ञ|स्किन डॉक्टर|skin ke doctor/g, "dermatology")
    .replace(/ಹೃದಯ ತಜ್ಞರು|ಹೃದಯ ವೈದ್ಯರು/g, "cardiology")
    .replace(/ಚರ್ಮ ತಜ್ಞರು/g, "dermatology")
    .replace(/ಹೊಸ ರೋಗಿ/g, "new patient")
    .replace(/ಮೊದಲ ಸಮಯ/g, "first")
    .replace(/ಖಚಿತಪಡಿಸಿ/g, "confirm")
    .replace(/दिल के डॉक्टर|हृदय रोग/g, "cardiology")
    .replace(/सामान्य चिकित्सा/g, "general medicine")
    .replace(/पहला समय|पहला वाला|pehla wala/g, "first")
    .replace(/दूसरा समय|दूसरा वाला|dusra wala/g, "second")
    .replace(/अगले उपलब्ध|सबसे पहले/g, "earliest")
    .replace(/\bkal\b/g, "tomorrow")
    .replace(/\bsubah\b/g, "morning")
    .replace(/\bdopahar\b/g, "afternoon")
    .replace(
      /\b(?:postpone|move my visit|move my appointment|aage karna)\b/g,
      "reschedule",
    );
  if (/^(repeat|say that again|please repeat|फिर से)$/.test(t)) {
    c.messages.push([...c.messages.at(-2)]);
    return;
  }
  if (/^(hi|hello|hey|namaste|नमस्ते)$/.test(t))
    return reply(
      say(
        "Hello! How can I help with your visit?",
        "नमस्ते! मैं कैसे मदद करूँ?",
      ),
      c.options,
    );
  const cite = (section, answer) => {
    const label = "Lotus demo guide · " + section;
    log(label);
    reply(answer, c.options);
    c.messages.at(-1).push(label);
  };
  const conversation = require("../ai/conversation.js");
  t = conversation.normalize(t);
  const fields = prefs.parse(t);
  const introduction = conversation.intro(input);
  if (
    !c.code &&
    introduction &&
    ["Welcome", "Registration", "Name", "Intake"].includes(c.stage)
  )
    c.proposedName = introduction;
  if (
    c.stage === "Name" &&
    c.correctingName &&
    /^[\p{L}\p{M} -]{2,45}$/u.test(input)
  ) {
    delete c.correctingName;
    c.proposedName = introduction || input.trim();
    return reply(
      "Register " + c.proposedName + " as a new patient?",
      ["New patient", "Change name", "Returning patient"],
      "Registration",
    );
  }
  if (c.stage === "Registration" && t === "change name") {
    c.correctingName = true;
    delete c.proposedName;
    return reply(
      "Which fictional name should I use?",
      ["Riya Sen", "Kabir Das"],
      "Name",
    );
  }
  const adjusting = ["Availability", "Confirm", "Budget"].includes(c.stage);
  if (
    adjusting &&
    /^(recap|what did i choose|what have i selected|summarize|summary)$/.test(t)
  ) {
    const d = directory[c.dept];
    return reply(
      [
        d.name,
        d.dept,
        "₹" + d.fee,
        c.slot || c.preferences?.day,
        c.slot ? null : c.preferences?.time,
        c.preferences?.budget,
        "Nothing has been changed yet.",
      ]
        .filter(Boolean)
        .join(" · "),
      c.options,
    );
  }
  const ref = /(?:open|time).*slot|slot.*open/.test(t) ? null : retrieve(t);
  if (ref) return cite(ref.section, say(ref.en, ref.hi));
  const named = directory.findIndex(
    (d) =>
      t.includes(d.name.split(" ")[1].toLowerCase()) ||
      t.includes(d.dept.toLowerCase()),
  );
  if (
    fields.max === undefined &&
    /fees?|cost|price|charge|room|language|फीस/.test(t)
  ) {
    const d = directory[named >= 0 ? named : c.dept];
    return cite(
      "Doctor directory",
      (d ? [d] : directory)
        .map(
          (x) =>
            x.name + " · ₹" + x.fee + " · Room " + x.room + " · " + x.languages,
        )
        .join(" / "),
    );
  }
  let p = s.records.find((r) => r.code === c.code);
  const menu = [
    "Preparation",
    "Check in",
    "Queue status",
    "Report status",
    "Bill status",
    "Follow-up",
    "Reschedule",
    "Cancel appointment",
  ];
  const show = () =>
    reply(
      say("What else can I help with?", "और क्या मदद करूँ?"),
      menu,
      "Services",
    );
  const timeWords =
    /tomorrow|कल|morning|afternoon|monday|tuesday|wednesday|thursday|friday|saturday|sunday|सुबह|दोपहर|weekend|weekday|after lunch|before lunch|earliest|latest|evening|\b(?:\d{1,2}|ten|two)\s*(?::\d\d)?\s*[ap]\.?m\b/;
  function filterTime(list, text) {
    const day = text.match(/(mon|tue|wed|thu|fri|sat|sun)\w*day/)?.[1];
    const boundary = conversation.bound(text);
    const clock =
      !boundary &&
      text.match(/\b(\d{1,2}|ten|two)\s*(?::(\d\d))?\s*([ap])\.?m\b/);
    const hh =
      clock && ({ ten: "10", two: "2" }[clock[1]] || String(Number(clock[1])));
    const need = clock && hh + " " + clock[3].toUpperCase() + "M";
    const weekend = /weekend/.test(text);
    const weekday = /weekday/.test(text);
    const matches = list.filter(
      (x) =>
        (!boundary || boundary.accept(x)) &&
        (!clock || ((!clock[2] || clock[2] === "00") && x.endsWith(need))) &&
        (!day || x.toLowerCase().startsWith(day)) &&
        (!weekend || /^(Sat|Sun)/.test(x)) &&
        (!weekday || !/^(Sat|Sun)/.test(x)) &&
        (!/tomorrow|कल/.test(text) ||
          x.split(" · ")[0] ===
            s.slots[/day after tomorrow/.test(text) ? 2 : 0].split(" · ")[0]) &&
        (!/morning|सुबह|before lunch/.test(text) || x.endsWith("AM")) &&
        (!/afternoon|दोपहर|after lunch/.test(text) || x.endsWith("PM")) &&
        !/evening/.test(text),
    );
    return /earliest/.test(text)
      ? matches.slice(0, 1)
      : /latest/.test(text)
        ? matches.slice(-1)
        : matches;
  }
  function offer(list, preference) {
    const filtered = filterTime(list, preference);
    c.slot = null;
    const sameDay = c.preferences?.day
      ? filterTime(list, c.preferences.day)
      : [];
    c.available = filtered.length
      ? filtered
      : [...sameDay, ...list.filter((x) => !sameDay.includes(x))];
    c.alternative = !filtered.length;
    const times = c.available.slice(0, 2).join(say(" or ", " या "));
    log(
      "Availability • " +
        doctors[c.dept] +
        " • " +
        filtered.length +
        " matches",
    );
    reply(
      (filtered.length
        ? ""
        : say(
            "No exact match for " + preference + ". Other openings: ",
            "यह समय उपलब्ध नहीं है। ",
          )) +
        doctors[c.dept] +
        say(" is available ", " उपलब्ध हैं ") +
        times +
        say(". Which time works?", ". समय चुनें।"),
      c.available
        .slice(0, 4)
        .concat(c.available.length > 4 ? ["More times"] : []),
      "Availability",
    );
  }
  const slots = () => {
    delete c.alternative;
    const d = directory[c.dept];
    if (c.preferences?.max != null && d.fee > c.preferences.max) {
      c.slot = null;
      c.available = [];
      delete c.requested;
      return reply(
        d.name +
          " charges ₹" +
          d.fee +
          ", above your limit. Keep the limit and choose another department, or remove the budget limit.",
        ["Remove budget", "Staff"],
        "Budget",
      );
    }
    const available = s.slots.filter(
      (a) =>
        !s.blocks?.includes(c.dept + ":" + s.slots.indexOf(a)) &&
        !s.records.some((x) => x.dept === c.dept && x.slot === a),
    );
    const requested = c.requested;
    delete c.requested;
    if (requested && available.includes(requested)) {
      c.slot = requested;
      prefs.remember(c, {
        day: [
          "monday",
          "tuesday",
          "wednesday",
          "thursday",
          "friday",
          "saturday",
          "sunday",
        ].find((d) => d.startsWith(requested.slice(0, 3).toLowerCase())),
        time: requested.endsWith("AM") ? "morning" : "afternoon",
      });
      return reply(
        doctors[c.dept] +
          " · " +
          requested +
          say(". Confirm?", "। पक्का करें?"),
        ["Confirm", "Other times"],
        "Confirm",
      );
    }
    const preference = c.preference;
    delete c.preference;
    if (preference && available.length) return offer(available, preference);
    c.slot = null;
    c.available = available;
    log("Availability • " + doctors[c.dept]);
    if (!available.length) return handoff(false);
    reply(
      doctors[c.dept] +
        " · " +
        departments[c.dept] +
        say(". Choose a time. First available: ", "। समय चुनें। पहला समय है ") +
        available[0],
      available.slice(0, 4).concat(available.length > 4 ? ["More times"] : []),
      "Availability",
    );
  };
  const service = () => {
    if (
      p.status === "In consultation" ||
      (p.status === "Checked in" &&
        ["cancel", "move", "book"].includes(c.intent))
    )
      return reply(
        p.status +
          " · Room " +
          directory[p.dept].room +
          ". Please contact reception for changes.",
        menu,
        "Services",
      );
    if (c.intent === "move" && p.slot) {
      c.dept = p.dept;
      return slots();
    }
    if (c.intent === "book" && !p.slot) {
      if (c.dept != null) return slots();
      return reply(
        say("Which department would you like?", "कौन सा विभाग चाहिए?"),
        departments,
        "Intake",
      );
    }
    if (c.intent === "cancel" && p.slot)
      return reply(
        say("Cancel ", "रद्द करें ") + p.slot + "?",
        ["Yes", "No"],
        "Cancel",
      );
    if (c.intent === "check" && p.slot) {
      queue.arrive(s, p);
      log("Queue check-in");
    }
    const msg = {
      queue:
        p.status === "Checked in"
          ? "Queue position " +
            (s.positionOf?.(p) || queue.waiting(s, p.dept).indexOf(p) + 1)
          : "Please check in first",
      bill: p.status === "Visited" ? "Balance ₹0" : "No bill issued",
      report: p.status === "Visited" ? "Report pending" : "No report on file",
    };
    log("Patient record retrieved");
    reply(
      msg[c.intent] ||
        [p.name, p.status, p.slot, doctors[p.dept]].filter(Boolean).join(" · "),
      menu,
      "Services",
    );
  };
  if (c.stage === "Verification" && /^\d{4}$/.test(t.replace(/ /g, ""))) {
    p = s.records.find((x) => x.code === t.replace(/ /g, ""));
    if (!p)
      return reply(
        say("Demo code not recognized. Try again.", "फिर कोशिश करें।"),
        c.options,
      );
    c.code = p.code;
    c.name = p.name;
    log("Demo identity matched");
    if (c.intent === "resume") {
      const previous = s.calls.slice(1).find((x) => x.code === p.code);
      c.dept = previous?.dept ?? p.dept;
      if (p.slot) {
        c.intent = "review";
        return reply(
          "Welcome back, " +
            p.name +
            ". " +
            doctors[p.dept] +
            " · " +
            p.slot +
            " · " +
            p.status,
          menu,
          "Services",
        );
      }
      if (
        previous &&
        ["Availability", "Confirm", "Intake"].includes(previous.stage)
      ) {
        c.intent = "book";
        c.request25 = true;
        log("Resumed prior booking after verification");
        if (previous.stage === "Confirm") c.requested = previous.slot;
        return service();
      }
      return reply(
        p.name + " · " + p.status + ". No upcoming appointment.",
        ["Book an appointment", "Follow-up"],
        "Services",
      );
    }
    return service();
  }
  if (
    /resume visit|continue my|where we left|resume my|my upcoming|my next appointment/.test(
      t,
    )
  ) {
    c.intent = "resume";
    return reply(
      "Choose your demo code to continue your last visit.",
      s.records.map((p) => p.code),
      "Verification",
    );
  }
  if (action === "pick" && c.stage === "Welcome") {
    const [index, time] = input.split(":").map(Number);
    if (!directory[index] || !s.slots[time]) return;
    c.intent = "book";
    c.request25 = true;
    c.dept = index;
    c.requested = s.slots[time];
    c.messages.at(-1)[1] = doctors[index] + " · " + c.requested;
    return reply(
      say(
        "New or returning patient? This slot is checked again before confirmation.",
        "नए या पुराने मरीज़?",
      ),
      ["New patient", "Returning patient"],
      "Registration",
    );
  }
  const dept =
    named >= 0
      ? named
      : [/derma|skin|त्वचा/, /cardio|heart|दिल/, /general|जनरल/].findIndex(
          (r) => r.test(t),
        );
  const intent = Object.entries({
    move: /resched|change|shift|बदल/,
    cancel: /cancel|रद्द/,
    check: /check.in/,
    queue: /queue|waiting/,
    bill: /bill|बिल/,
    report: /report|रिपोर्ट/,
    book: /book|appointment|follow|अपॉइंटमेंट|बुक/,
  }).find(([k, r]) => r.test(t))?.[0];
  if (
    adjusting &&
    intent !== "cancel" &&
    !s.slots.some((x) => x.toLowerCase() === t) &&
    (dept >= 0 || Object.keys(fields).length || timeWords.test(t)) &&
    !/days (after|before|from)/.test(t)
  ) {
    if (dept >= 0) c.dept = dept;
    c.slot = null;
    c.preference = prefs.remember(c, fields);
    if (/earliest|latest/.test(t))
      c.preference += " " + t.match(/earliest|latest/)[0];
    return slots();
  }
  if (
    ["Name", "Registration", "Intake"].includes(c.stage) &&
    (timeWords.test(t) || Object.keys(fields).length) &&
    dept < 0 &&
    !intent
  ) {
    c.preference = prefs.remember(c, fields) || t;
    return reply(
      "I’ll keep that preference. " + c.messages.at(-2)[1],
      c.options,
    );
  }
  if (c.stage === "Budget" && !intent && dept < 0) return slots();
  if (intent || dept >= 0) {
    delete c.requested;
    if (timeWords.test(t) || Object.keys(fields).length) {
      c.preference = prefs.remember(c, fields);
      if (/earliest|latest/.test(t))
        c.preference += " " + t.match(/earliest|latest/)[0];
    }

    c.intent = intent || "book";
    if (c.intent === "book") c.request25 = true;
    c.dept = dept >= 0 ? dept : null;
    if (p) return service();
    if (c.intent === "book" && c.proposedName) {
      const d = directory[c.dept];
      return reply(
        [
          c.proposedName,
          d?.name,
          d && "₹" + d.fee,
          c.preferences?.day,
          c.preferences?.time,
          c.preferences?.budget,
        ]
          .filter(Boolean)
          .join(" · ") +
          say(
            ". Register as a new patient?",
            "। नए मरीज़ के रूप में दर्ज करें?",
          ),
        ["New patient", "Change name", "Returning patient"],
        "Registration",
      );
    }
    if (
      c.intent === "book" &&
      /first visit|new patient|first time|pehli baar/.test(t)
    )
      return reply(
        "Welcome! What fictional full name should I register?",
        ["Riya Sen", "Kabir Das"],
        "Name",
      );
    if (c.intent === "book")
      return reply(
        say("Are you a new or returning patient?", "क्या आप नए मरीज़ हैं?"),
        ["New patient", "Returning patient"],
        "Registration",
      );
  }
  if (
    c.stage === "Registration" &&
    c.proposedName &&
    /^(new patient|new|yes|yes please|हाँ|ಹೌದು)$/.test(t)
  ) {
    return register21(c.proposedName);
  }
  if (/returning/.test(t)) delete c.proposedName;
  if (
    c.stage === "Registration" &&
    /never visited|pehli baar|new|first|नया|नए|हाँ/.test(t)
  )
    return reply(
      say(
        "Please give a fictional full name for registration.",
        "कृपया एक काल्पनिक पूरा नाम बताएं।",
      ),
      ["Riya Sen", "Kabir Das"],
      "Name",
    );
  if ((!p && (intent || dept >= 0)) || /returning/.test(t))
    return reply(
      say(
        "Select your demo verification code. Asha’s code is 4821.",
        "डेमो कोड चुनें। आशा का कोड 4821 है।",
      ),
      s.records.map((r) => r.code),
      "Verification",
    );
  if (
    c.stage === "Name" &&
    /^[\p{L}\p{M} ]{2,45}$/u.test(t) &&
    !/^(how|what|where|when|why|can|could|is|do|are|will|please|i need|i want)\b/.test(
      t,
    ) &&
    t.includes(" ")
  ) {
    const name = input.replace(/^(my name is|i am) /i, "").trim();
    return register21(name);
  }
  function register21(name) {
    delete c.proposedName;
    if (s.records.some((r) => r.name.toLowerCase() === name.toLowerCase()))
      return reply(
        "That name exists. Select Returning patient.",
        ["Returning patient"],
        "Registration",
      );
    p = { name, code: String(5000 + s.records.length), status: "Registered" };
    s.records.push(p);
    c.code = p.code;
    c.name = name;
    log("Registered • demo code " + p.code);
    return service();
  }

  if (c.stage === "Availability") {
    if (t === "more times" && c.available.length > 4) {
      c.available = c.available.slice(4);
      return reply(
        "Choose a time",
        c.available
          .slice(0, 4)
          .concat(c.available.length > 4 ? ["More times"] : []),
      );
    }
    const a =
      c.available.find((x) => x.toLowerCase() === t) ||
      c.available[
        ["first", "second", "third", "fourth"].indexOf(
          t
            .replace(/^(?:i.ll take |please |let.s do |give me )?(?:the )?/, "")
            .replace(/ (?:one|slot)(?: please)?$/, ""),
        )
      ] ||
      c.available.find((x) => t.length >= 3 && x.toLowerCase().includes(t));
    if (a) {
      if (s.blocks?.includes(c.dept + ":" + s.slots.indexOf(a))) return slots();
      c.slot = a;
      delete c.alternative;
      const weekday = [
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday",
      ].find((d) => d.startsWith(a.slice(0, 3).toLowerCase()));
      prefs.remember(c, {
        day: weekday,
        time: a.endsWith("AM") ? "morning" : "afternoon",
      });
      return reply(
        doctors[c.dept] + " · " + a + say(". Confirm?", "। पक्का करें?"),
        ["Confirm", "Other times"],
        "Confirm",
      );
    }
  }
  if (
    c.stage === "Confirm" &&
    /^(yes please|please confirm|yes confirm|go ahead|that works|sounds good|haan|haan ji|ji haan|कर दो)$/.test(
      t,
    )
  )
    t = "confirm";
  if (
    ["Confirm", "Availability"].includes(c.stage) &&
    /^(other times|no|नहीं)$/.test(t)
  ) {
    c.slot = null;
    prefs.remember(c, { day: "", time: "" });
    return slots();
  }

  if (c.stage === "Cancel" && t === "no") return show();
  if (
    (c.stage === "Confirm" || c.stage === "Cancel") &&
    /^(confirm|yes|हाँ|हां|जी|पक्का)$/.test(t)
  ) {
    if (["Checked in", "In consultation"].includes(p.status)) return service();
    if (
      c.stage === "Confirm" &&
      c.preferences?.max != null &&
      directory[c.dept].fee > c.preferences.max
    )
      return slots();
    if (c.stage === "Cancel") {
      p.slot = null;
      p.status = "Cancelled";
      c.outcome25 = "Cancelled";
    } else {
      if (
        !s.slots.includes(c.slot) ||
        s.blocks?.includes(c.dept + ":" + s.slots.indexOf(c.slot)) ||
        s.records.some((r) => r.slot === c.slot && r.dept === c.dept)
      )
        return slots();
      if (c.quotedFee !== directory[c.dept].fee)
        return reply(
          "The fee changed to ₹" +
            directory[c.dept].fee +
            ". " +
            c.slot +
            ". Confirm?",
          ["Confirm", "Other times"],
          "Confirm",
        );
      if (p.slot) {
        c.moves25 = (c.moves25 || 0) + 1;
        c.outcome25 = "Rescheduled";
      } else {
        c.request25 = true;
        c.converted25 = true;
        c.outcome25 = "Booked";
      }
      Object.assign(p, {
        slot: c.slot,
        dept: c.dept,
        fee: directory[c.dept].fee,
        status: "Booked",
      });
    }
    delete c.preferences;
    delete c.preference;
    const summary = [p.name, p.status, p.slot, doctors[p.dept]]
      .filter(Boolean)
      .join(" · ");
    log("Schedule updated • " + p.status);
    s.outbox.unshift(summary + (p.slot ? " · Reminder queued" : ""));
    return reply(
      summary + say(". Demo code ", "। डेमो कोड ") + p.code,
      menu,
      "Services",
    );
  }
  c.unmatched = true;
  reply(
    say(
      "I didn’t catch that. Choose an option below or ask for staff.",
      "समझ नहीं आया। नीचे विकल्प चुनें या स्टाफ से बात करें।",
    ),
    c.options,
  );
}
module.exports = { fresh, run, directory };
