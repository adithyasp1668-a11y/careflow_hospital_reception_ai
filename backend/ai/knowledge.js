const { embed } = require("./semantic.js");
const cache = new Map();
async function lookup(list, text) {
  if (!list?.length) return null;
  const exact = list.find(
    (x) => x.question.toLowerCase() === text.toLowerCase().trim(),
  );
  if (exact) return exact;
  if (!/[a-z]/i.test(text)) return null;
  const query = await embed(text);
  let best = 0.73,
    match = null;
  for (const row of list) {
    if (!cache.has(row.id)) {
      if (cache.size >= 150) cache.clear();
      cache.set(row.id, await embed(row.question));
    }
    const vector = cache.get(row.id);
    const score = query.reduce((n, v, i) => n + v * vector[i], 0);
    if (score > best) {
      best = score;
      match = row;
    }
  }
  return match;
}
function publish(s, doc) {
  if (
    !doc ||
    typeof doc.title !== "string" ||
    !doc.title.trim() ||
    doc.title.length > 60 ||
    typeof doc.body !== "string" ||
    doc.body.length > 7000
  )
    throw Error("Invalid document");
  const lines = doc.body.split(/\r?\n/).filter((x) => x.trim());
  s.library ??= [];
  if (!lines.length || s.library.length + lines.length > 30)
    throw Error("Maximum 30 approved questions");
  const rows = lines.map((line) => {
    const [question, answer, extra] = line.split("|").map((t) => t.trim());
    if (
      extra !== undefined ||
      !question ||
      !answer ||
      question.length > 150 ||
      answer.length > 260
    )
      throw Error("Check each question and answer");
    return {
      id: crypto.randomUUID(),
      title: doc.title.trim(),
      question,
      answer,
    };
  });
  s.library.unshift(...rows);
}
module.exports = { lookup, publish };
