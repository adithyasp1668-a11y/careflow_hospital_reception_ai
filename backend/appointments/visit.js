const { PassThrough } = require("node:stream");
const { buffer } = require("node:stream/consumers");
const ticket = require("../reports/ticket.js");
const stamp = (t) =>
  new Date(t).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
const encode = (x) =>
  Buffer.from(x)
    .toString("base64")
    .match(/.{1,76}/g)
    .join("\r\n");
module.exports = async function visit(res, p, j, type) {
  const room = require("../../database/seed/directory.json")[p.dept].room;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//CareFlow//Visits 9//EN",
    "BEGIN:VEVENT",
    "UID:" + j.id + "@careflow.local",
    "DTSTAMP:" + stamp(Date.now()),
    "DTSTART:" + stamp(j.start),
    "DURATION:PT30M",
    "SUMMARY:Lotus Hospital appointment",
    "LOCATION:Lotus Hospital room " + room,
    "DESCRIPTION:Demo visit. Please check in 15 minutes early.",
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "DESCRIPTION:Appointment in one hour",
    "TRIGGER:-PT1H",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="CareFlow-visit.' + type + '"',
  );
  if (type === "ics") {
    res.setHeader("Content-Type", "text/calendar; charset=utf-8");
    return res.end(ics);
  }
  const stream = new PassThrough(),
    data = buffer(stream);
  ticket(stream, p);
  const boundary = "cf_" + j.id;
  const part = (mime, name, content) => [
    "--" + boundary,
    "Content-Type: " + mime,
    "Content-Transfer-Encoding: base64",
    ...(name
      ? ['Content-Disposition: attachment; filename="' + name + '"']
      : []),
    "",
    encode(content),
  ];
  res.setHeader("Content-Type", "message/rfc822");
  return res.end(
    [
      "X-Unsent: 1",
      "Subject: Lotus Hospital | Appointment confirmation (demo)",
      "Date: " + new Date().toUTCString(),
      "MIME-Version: 1.0",
      'Content-Type: multipart/mixed; boundary="' + boundary + '"',
      "",
      ...part(
        "text/plain; charset=utf-8",
        "",
        `Dear ${p.name},\r\n\r\nYour appointment is confirmed for ${p.slot.replace(" · ", ", " + p.year + " at ")} IST at Lotus Hospital, room ${room}. Please arrive 15 minutes early for check-in.\r\n\r\nYour visit confirmation and calendar event are attached. If you reschedule, remove the previous event before importing the new one.\r\n\r\nLotus Hospital Reception\r\nCareFlow demonstration only`,
      ),
      ...part("application/pdf", "Confirmation.pdf", await data),
      ...part("text/calendar", "Visit.ics", ics),
      "--" + boundary + "--",
      "",
    ].join("\r\n"),
  );
};
