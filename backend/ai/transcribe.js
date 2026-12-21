const key = process.env.OPENAI_API_KEY?.trim();
const enabled = Boolean(key);
let calls = [];
async function transcribe(req, res) {
  const fail = (code, error) => {
    res.writeHead(code, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error }));
  };
  if (
    !enabled ||
    req.method !== "POST" ||
    req.headers["x-careflow"] !== "voice" ||
    req.headers["sec-fetch-site"] !== "same-origin" ||
    (process.env.CAREFLOW_ORIGIN
      ? req.headers.origin !== process.env.CAREFLOW_ORIGIN
      : !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(
          req.headers.origin || "",
        ))
  )
    return fail(403, "Use the local server with a configured key.");
  const type = req.headers["content-type"]?.split(";")[0];
  if (!["audio/mp4", "audio/webm", "audio/ogg"].includes(type))
    return fail(415, "Unsupported recording format.");
  calls = calls.filter((t) => Date.now() - t < 60000);
  if (calls.length >= 20)
    return fail(429, "Wait one minute before speaking again.");
  calls.push(Date.now());
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 2000000) return fail(413, "Please record a shorter message.");
    chunks.push(chunk);
  }
  if (size < 100) return fail(400, "No audio captured.");
  const form = new FormData();
  form.append(
    "file",
    new Blob(chunks, { type }),
    "speech." + type.split("/")[1],
  );
  form.append("model", process.env.OPENAI_TRANSCRIBE_MODEL || "gpt-transcribe");
  try {
    const result = await fetch(
      "https://api.openai.com/v1/audio/transcriptions",
      {
        method: "POST",
        headers: { Authorization: "Bearer " + key },
        body: form,
        signal: AbortSignal.timeout(20000),
      },
    );
    if (!result.ok)
      return fail(
        502,
        {
          401: "Check the server API key.",
          429: "Check API billing or rate limits.",
          404: "Check transcription model access.",
        }[result.status] || "Transcription unavailable. Try browser speech.",
      );
    const { text } = await result.json();
    if (!text?.trim() || text.length > 360)
      return fail(422, "Please repeat in a short sentence.");
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ text: text.trim() }));
  } catch {
    return fail(502, "Cannot reach transcription service. Try browser speech.");
  }
}
module.exports = { transcribe, enabled };
