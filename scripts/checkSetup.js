const { existsSync, readFileSync } = require("node:fs");
const e = process.env;
function check(label, ok) {
  console.log(ok ? "PASS" : "CHECK", label);
  if (!ok) process.exitCode = 1;
}
check(
  "React bundles",
  existsSync("frontend/dist/studio.js") && existsSync("frontend/dist/login.js"),
);
const ports = [Number(e.PORT || 3000), Number(e.MOBILE_PORT || 3099)];
check(
  "Distinct laptop and mobile ports",
  ports[0] !== ports[1] &&
    ports.every((x) => Number.isInteger(x) && x > 0 && x <= 65535),
);
const mode = e.AUTH_MODE || "email";
check(
  "Patient access mode",
  mode === "firebase" ||
    (mode === "demo" && e.MAIL_MODE !== "smtp") ||
    (mode === "email" && e.MAIL_MODE === "smtp"),
);
if (mode === "firebase") {
  check(
    "Firebase web settings",
    e.FIREBASE_PROJECT_ID && e.FIREBASE_API_KEY && e.FIREBASE_APP_ID,
  );
  if (e.GOOGLE_APPLICATION_CREDENTIALS) {
    let valid = false;
    try {
      const key = JSON.parse(
        readFileSync(e.GOOGLE_APPLICATION_CREDENTIALS, "utf8").replace(
          /^\uFEFF/,
          "",
        ),
      );
      valid =
        key.type === "service_account" &&
        key.project_id === e.FIREBASE_PROJECT_ID &&
        key.private_key &&
        key.client_email;
    } catch {}
    check("Admin credential file and project match", valid);
  } else console.log("Using application default credentials");
}
if (e.MAIL_MODE === "smtp")
  check(
    "SMTP settings",
    e.SMTP_HOST && e.SMTP_USER && e.SMTP_PASS && e.MAIL_TEST_TO,
  );
if (e.EMAIL_REMINDERS === "true")
  check(
    "Reminder test recipient and Firebase mode",
    mode === "firebase" && e.MAIL_TEST_TO,
  );
const named = [1, 2, 3]
  .map((i) => e["DOCTOR_" + i + "_PASSWORD"])
  .filter(Boolean);
const passwords = [
  e.ADMIN_PASSWORD,
  e.RECEPTION_PASSWORD,
  ...(named.length ? named : [e.DOCTOR_PASSWORD]),
].filter(Boolean);
check(
  "Distinct configured staff passwords",
  new Set(passwords).size === passwords.length,
);
console.log("Named doctors configured", named.length);
console.log(
  "Local configuration only. Run check-firebase and check-grants for connectivity.",
);
