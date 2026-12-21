const e = process.env;
const required = ["VERSION", "PHONE_ID", "TOKEN", "TEMPLATE", "TEST_TO"];
const problems = required
  .filter((k) => !e["WHATSAPP_" + k]?.trim())
  .map((k) => "WHATSAPP_" + k);
if (e.WHATSAPP_VERSION && !/^v\d+\.\d+$/.test(e.WHATSAPP_VERSION))
  problems.push("Use v followed by the Graph version, including its decimal");
if (e.WHATSAPP_PHONE_ID && !/^\d+$/.test(e.WHATSAPP_PHONE_ID))
  problems.push("Use the numeric Phone Number ID");
if (e.WHATSAPP_TEST_TO && !/^\d{8,15}$/.test(e.WHATSAPP_TEST_TO))
  problems.push("Use recipient digits with country code, no plus or spaces");
if (e.WHATSAPP_TEMPLATE && !/^[a-z0-9_]+$/.test(e.WHATSAPP_TEMPLATE))
  problems.push("Use a lowercase template name");
const ready = !problems.length && e.WHATSAPP_ENABLED === "true";
module.exports = { ready, problems };
if (require.main === module)
  (async () => {
    if (problems.length) {
      console.error("Check these settings:", problems.join(", "));
      process.exitCode = 1;
      return;
    }
    const url =
      "https://graph.facebook.com/" +
      e.WHATSAPP_VERSION +
      "/" +
      e.WHATSAPP_PHONE_ID +
      "?fields=id,display_phone_number";
    try {
      const r = await fetch(url, {
        headers: { Authorization: "Bearer " + e.WHATSAPP_TOKEN },
        signal: AbortSignal.timeout(12000),
        redirect: "error",
      });
      const body = await r.json();
      if (!r.ok || body.id !== e.WHATSAPP_PHONE_ID) {
        console.error(
          "Meta check failed. HTTP",
          r.status,
          "Meta error",
          body.error?.code || "unknown",
          "Check token, version, number ID and management access.",
        );
        process.exitCode = 1;
        return;
      }
      console.log(
        "PASS: Meta returned the sender number ID. No message sent. Template approval, recipient and delivery are untested.",
      );
      console.log(
        ready
          ? "Enabled. Opt in on an appointment."
          : "Disabled. Set WHATSAPP_ENABLED=true and restart for sending.",
      );
    } catch {
      console.error("Unable to reach Meta. Nothing sent.");
      process.exitCode = 1;
    }
  })();
