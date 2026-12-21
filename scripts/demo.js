process.env.CAREFLOW_ORIGIN = "";
Object.assign(process.env, {
  AUTH_MODE: "demo",
  MAIL_MODE: "preview",
  PORT: process.env.DEMO_PORT || "3020",
  OPENAI_API_KEY: "",
  SMALLEST_API_KEY: "",
  SMALLEST_AI_API_KEY: "",
  EMAIL_REMINDERS: "false",
  ADMIN_PASSWORD: "",
  DOCTOR_PASSWORD: "",
  RECEPTION_PASSWORD: "",
  DOCTOR_1_PASSWORD: "",
  DOCTOR_2_PASSWORD: "",
  DOCTOR_3_PASSWORD: "",
});
require("../backend/server.js");
