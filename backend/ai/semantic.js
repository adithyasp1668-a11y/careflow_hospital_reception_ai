// Quantized all-MiniLM-L6-v2. CPU inference, no remote calls.
const ort = require("onnxruntime-node");
const guide = require("../../database/seed/guide.json");
const vocab = new Map(
  require("fs")
    .readFileSync(require("node:path").join(__dirname, "model/vocab.txt"), "utf8")
    .split(/\r?\n/)
    .map((w, i) => [w, i]),
);
const examples = [
  ["Where can I leave my vehicle?", "How do I get into the building by car?"],
  [
    "When does the outpatient desk close?",
    "What time can I come to the clinic?",
  ],
  [
    "What paperwork do I need for my first visit?",
    "How early should I arrive?",
  ],
  [
    "Is there a ramp for people who cannot use stairs?",
    "Do you offer mobility assistance?",
  ],
  [
    "Where can I check my health plan coverage?",
    "Will my policy cover this visit?",
  ],
  ["Can I settle the invoice in cash?", "Which forms of payment are accepted?"],
  [
    "Can relatives see someone admitted in the ward?",
    "When can family members visit patients?",
  ],
  ["How do I pick up a printed copy of my results?"],
  ["I need to see a doctor", "Schedule a consultation for me"],
  [
    "Can we move my visit to a different date?",
    "I need to postpone my visit",
    "Postpone my consultation",
    "Move my appointment to another day",
  ],
  ["I need to call off my visit", "I no longer want my scheduled visit"],
  ["Let me speak to a person", "Can somebody take over this conversation?"],
];
const actions = [
  "Book an appointment",
  "Reschedule",
  "Cancel appointment",
  "Staff",
];
let model,
  index = [];
function tokens(text) {
  const ids = [101];
  for (const word of text.toLowerCase().match(/[a-z0-9]+|[^\s\w]/g) || []) {
    let part = word,
      pieces = [];
    while (part) {
      let i = part.length,
        key;
      for (; i > 0; i--) {
        key = (pieces.length ? "##" : "") + part.slice(0, i);
        if (vocab.has(key)) break;
      }
      if (!i) {
        pieces = [100];
        break;
      }
      pieces.push(vocab.get(key));
      part = part.slice(i);
    }
    ids.push(...pieces);
    if (ids.length >= 62) break;
  }
  return [...ids.slice(0, 63), 102];
}
async function embed(text) {
  const ids = tokens(text),
    n = ids.length;
  const tensor = (a) =>
    new ort.Tensor("int64", BigInt64Array.from(a, BigInt), [1, n]);
  const {
    last_hidden_state: { data },
  } = await model.run({
    input_ids: tensor(ids),
    attention_mask: tensor(ids.map(() => 1)),
    token_type_ids: tensor(ids.map(() => 0)),
  });
  const vector = new Float32Array(384);
  for (let i = 0; i < data.length; i++) vector[i % 384] += data[i];
  const norm = Math.hypot(...vector);
  return vector.map((x) => x / norm);
}
async function init() {
  model = await ort.InferenceSession.create(require("node:path").join(__dirname, "model/model.onnx"), {
    intraOpNumThreads: 2,
  });
  for (const [i, qs] of examples.entries()) {
    for (const q of [...qs, ...(guide[i] ? [guide[i][2]] : [])])
      index.push([i, await embed(q)]);
  }
}
async function match(text) {
  const v = await embed(text);
  const scores = examples.map(() => -1);
  for (const [id, w] of index)
    scores[id] = Math.max(
      scores[id],
      v.reduce((a, b, j) => a + b * w[j], 0),
    );
  const score = Math.max(...scores),
    id = scores.indexOf(score);
  const margin = score - Math.max(...scores.filter((_, i) => i !== id));
  if (score < 0.54 || margin < 0.055) return null;
  return {
    section: guide[id],
    action: actions[id - guide.length],
    score: Math.round(score * 100),
  };
}
module.exports = { match, init, embed };
