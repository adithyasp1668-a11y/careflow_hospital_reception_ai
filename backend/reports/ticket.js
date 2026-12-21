const PDF = require("pdfkit");
const directory = require("../../database/seed/directory.json");
const months =
  "January February March April May June July August September October November December".split(
    " ",
  );
function ticket(res, p) {
  const d = directory[p.dept];
  const [short, clock] = p.slot.split(" · ");
  const [wd, day, month] = short.split(" ");
  const date =
    {
      Mon: "Monday",
      Tue: "Tuesday",
      Wed: "Wednesday",
      Thu: "Thursday",
      Fri: "Friday",
      Sat: "Saturday",
      Sun: "Sunday",
    }[wd.replace(",", "")] +
    ", " +
    day +
    " " +
    months.find((m) => m.startsWith(month)) +
    (p.year ? " " + p.year : "");
  const time = clock.replace(" ", ":00 "),
    arrive = clock === "10 AM" ? "9:45 AM" : "1:45 PM";
  const doc = new PDF({
    size: "A4",
    margin: 0,
    info: {
      Title: "Appointment confirmation | Lotus Hospital",
      Author: "CareFlow",
    },
  });
  if (res.writeHead)
    res.writeHead(200, {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="CareFlow-visit.pdf"',
    });
  doc.pipe(res);
  const ink = "#102f37",
    teal = "#00756b",
    muted = "#47626a",
    line = "#d5e5e3",
    pale = "#e6f5ef";
  doc.registerFont("reg", require("node:path").join(__dirname, "regular.ttf")).registerFont("bold", require("node:path").join(__dirname, "bold.ttf"));
  const rect = (x, y, w, h, color, r = 0) =>
    doc.roundedRect(x, y, w, h, r).fill(color);
  const txt = (
    str,
    x,
    y,
    sz = 11,
    col = ink,
    b = false,
    width = 510,
    align = "left",
  ) => {
    doc
      .font(b ? "bold" : "reg")
      .fontSize(sz)
      .fillColor(col);
    if (doc.widthOfString(str) > width)
      doc.fontSize((sz * width) / doc.widthOfString(str));
    doc.text(str, x, y, { width, align, lineBreak: false });
  };
  const label = (str, x, y) => txt(str, x, y, 9, teal, true);
  const rule = (y) => rect(44, y, 507, 1, line);
  rect(0, 0, 596, 7, teal);
  rect(44, 36, 34, 34, teal, 10);
  doc.save().translate(61, 53);
  for (let i = 0; i < 4; i++) {
    doc.rotate(45);
    rect(-2, -11, 4, 22, "white", 2);
  }
  doc.restore();
  txt("CareFlow", 87, 37, 21, ink, true);
  txt("LOTUS HOSPITAL", 373, 38, 12, ink, true, 178, "right");
  txt("Outpatient services", 373, 55, 10, muted, false, 178, "right");
  rule(90);
  txt("Appointment confirmation", 44, 112, 29, ink, true);
  rect(457, 119, 94, 26, pale, 13);
  doc.circle(472, 132, 3).fill(teal);
  txt("Confirmed", 481, 124, 10, teal, true);
  txt(
    "You have an outpatient appointment at Lotus Hospital.",
    45,
    163,
    12,
    muted,
  );
  rect(44, 199, 507, 125, ink, 14);
  txt("APPOINTMENT DATE", 64, 218, 9, "#99ded0", true);
  txt(date, 64, 238, 18, "white", true, 273);
  txt("TIME", 358, 218, 9, "#99ded0", true);
  txt(time + " IST", 358, 238, 18, "white", true);
  rect(64, 274, 464, 0.6, "#446268");
  doc.circle(72, 298, 7).lineWidth(1.2).stroke("#99ded0");
  doc.moveTo(72, 294).lineTo(72, 298).lineTo(75, 300).stroke("#99ded0");
  txt(
    "Please arrive by " + arrive + " IST to allow 15 minutes for check-in.",
    88,
    289,
    11,
    "white",
  );
  label("PATIENT", 45, 350);
  txt(p.name, 45, 367, 16, ink, true, 225);
  label("CONSULTING DOCTOR", 312, 350);
  txt(d.name, 312, 367, 16, ink, true, 235);
  rule(404);
  label("DEPARTMENT", 45, 423);
  txt(d.dept, 45, 440, 14, ink, true);
  label("LOCATION", 312, 423);
  txt("Room " + d.room, 312, 440, 14, ink, true);
  rule(477);
  label("CONSULTATION FEE", 45, 496);
  txt("INR " + (p.fee ?? d.fee), 45, 513, 14, ink, true);
  txt(
    "This confirmation does not indicate payment.",
    230,
    515,
    10,
    muted,
    false,
    321,
    "right",
  );
  rule(551);
  txt("Before your visit", 44, 573, 17, ink, true);
  const notes = [
    "Bring your ID and a printed or digital copy of this confirmation.",
    "Enter through Lobby A. If you are driving, use the east gate for parking.",
    "Check in at reception before going to Room " + d.room + ".",
  ];
  notes.forEach((note, i) => {
    const y = 615 + i * 32;
    doc.circle(55, y + 6, 10).fill(pale);
    txt(String(i + 1), 52, y - 1, 10, teal, true);
    txt(note, 76, y - 2, 11, ink, false, 471);
  });
  rect(44, 718, 507, 61, pale, 11);
  txt("Need to change your appointment?", 60, 728, 12, teal, true);
  txt(
    "Open Appointments in CareFlow and choose Reschedule or Cancel appointment.",
    60,
    749,
    10,
    ink,
    false,
    474,
  );
  txt(
    "DEMO DOCUMENT    /    Not valid for medical care",
    45,
    802,
    9,
    muted,
    true,
  );
  txt("1  /  1", 490, 802, 9, muted, true, 60, "right");
  doc.end();
}
module.exports = ticket;
