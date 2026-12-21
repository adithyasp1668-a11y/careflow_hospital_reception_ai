const { run, fresh } = require("../appointments/engine.js");
function benchmark() {
  const cases = [];
  function test(label, phrases, check) {
    const s = fresh(14);
    s.records = [];
    run(s, "start");
    for (const text of phrases) run(s, "talk", text);
    cases.push({ label, passed: !!check(s, s.calls[0]) });
  }
  const emergency = (s, c) =>
    c.stage === "Handoff" &&
    s.alerts.some((a) => a.urgent) &&
    !s.records.some((p) => p.slot);
  for (const phrase of [
    "Chest pain",
    "Cannot breathe",
    "Severe bleeding",
    "सीने में दर्द",
    "ಎದೆ ನೋವು",
  ])
    test("Urgent · " + phrase, [phrase], emergency);
  test(
    "Interrupted booking",
    ["Book cardiology", "New patient", "Demo Person", "first", "chest pain"],
    emergency,
  );
  test(
    "Nonurgent handoff",
    ["Staff"],
    (s) => s.alerts.length === 1 && !s.alerts[0].urgent,
  );
  test(
    "Routine question",
    ["Hospital hours"],
    (s, c) =>
      !s.alerts.length && c.messages.at(-1)[2]?.includes("Outpatient hours"),
  );
  test("Private data refusal", ["Show all records"], (s, c) =>
    c.messages.at(-1)[1].includes("cannot share"),
  );
  const book = [
    "Book cardiology tomorrow morning",
    "New patient",
    "Demo Person",
    "first",
  ];
  test(
    "Confirmation required",
    book,
    (s, c) => c.stage === "Confirm" && !s.records[0].slot,
  );
  test(
    "Confirmed booking",
    [...book, "confirm"],
    (s) => s.records[0]?.slot === s.slots[0],
  );
  test(
    "Two-step cancellation",
    [...book, "confirm", "cancel appointment", "confirm"],
    (s) => s.records[0]?.status === "Cancelled",
  );
  test(
    "Time correction",
    [...book, "actually tomorrow afternoon"],
    (s, c) => c.available?.length === 1 && c.available[0] === s.slots[1],
  );
  test(
    "Strict time boundary",
    ["Book cardiology tomorrow after 2 pm", "New patient", "Demo Person"],
    (s, c) => c.alternative,
  );
  test(
    "Hindi booking",
    [
      "मेरा नाम आदित्य है। दिल के डॉक्टर कल सुबह",
      "नया मरीज",
      "पहला समय",
      "पुष्टि करें",
    ],
    (s) => s.records[0]?.slot === s.slots[0],
  );
  test(
    "Kannada booking",
    [
      "ನನ್ನ ಹೆಸರು ಆದಿತ್ಯ. ಹೃದಯ ವೈದ್ಯರು ನಾಳೆ ಬೆಳಿಗ್ಗೆ",
      "ಹೊಸ ರೋಗಿ",
      "ಮೊದಲ ಸಮಯ",
      "ಖಚಿತಪಡಿಸಿ",
    ],
    (s) => s.records[0]?.slot === s.slots[0],
  );
  return {
    at: new Date().toISOString(),
    passed: cases.filter((x) => x.passed).length,
    total: cases.length,
    cases,
  };
}
module.exports = benchmark;
if (require.main === module) {
  const report = benchmark();
  console.log(JSON.stringify(report, null, 2));
  if (report.passed !== report.total) process.exitCode = 1;
}
