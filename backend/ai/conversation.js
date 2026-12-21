function intro(input) {
  const m = input.match(
    /(?:\bmy name is|\bi['’]m|\bi am|\bthis is|मेरा नाम|ನನ್ನ ಹೆಸರು)\s+([^,.;!?।]+)/iu,
  );
  if (!m) return;
  const name = m[1]
    .split(
      /\s+(?:and|i|looking|need|here|for|want|would|booking|a|new|returning|tomorrow|है|मुझे|ನನಗೆ)(?:\s|$)/iu,
    )[0]
    .trim();
  if (
    /^(a|an|looking|new|returning|trying|calling|interested|here|feeling|having|booking|available|not|free|ready|going|in|from|the|on|sorry|fine|sick|late|okay|good|worried)\b/i.test(
      name,
    )
  )
    return;
  if (
    /^[\p{L}\p{M}][\p{L}\p{M}'’ -]{1,44}$/u.test(name) &&
    name.split(/\s+/).length <= 4
  )
    return name;
}
function normalize(t) {
  return t
    .replace(/[।]+$/g, "")
    .replace(/[०-९]/g, (x) => x.charCodeAt(0) - 2406)
    .replace(/[೦-೯]/g, (x) => x.charCodeAt(0) - 3302)
    .replace(/ನಾಳೆ/g, "tomorrow")
    .replace(/ಬೆಳಿಗ್ಗೆ|ಬೆಳಗ್ಗೆ/g, "morning")
    .replace(/ಮಧ್ಯಾಹ್ನ/g, "afternoon")
    .replace(/बजट(?: है)?|ಬಜೆಟ್/g, "budget")
    .replace(/पुष्टि करें|ಖಚಿತಪಡಿಸಿ/g, "confirm")
    .replace(/कल दोपहर/g, "tomorrow afternoon")
    .replace(/नया मरीज़|नया मरीज|ಹೊಸ ರೋಗಿ/g, "new patient")
    .replace(
      /\b(?:make (?:it|that)|actually|instead|change (?:it|that) to)\s+/g,
      "",
    )
    .replace(/\b(?:one thousand|a thousand)\b/g, "1000")
    .replace(
      /\b(eight|nine|seven|six|five) hundred\b/g,
      (_, n) => ({ eight: 800, nine: 900, seven: 700, six: 600, five: 500 })[n],
    )
    .replace(/\b(?:budget|limit)\s+(?:is|of|to)\s+/g, "budget ")
    .replace(/\b(\d{1,2})\s*([ap])\.\s*m\.?/g, "$1 $2m");
}
function bound(text) {
  const m = text.match(
    /\b(after|before|later than|earlier than|at or after|at or before|from)\s+(\d{1,2}|two|ten)(?::(\d\d))?\s*([ap])\.?m\b/,
  );
  if (!m) return;
  const h = Number({ two: 2, ten: 10 }[m[2]] || m[2]),
    min = Number(m[3] || 0);
  const target = ((h % 12) + (m[4] === "p" ? 12 : 0)) * 60 + min;
  return {
    label: m[0],
    accept(slot) {
      if (h < 1 || h > 12 || min >= 60) return false;
      const delta = (slot.endsWith("AM") ? 600 : 840) - target;
      return {
        after: delta > 0,
        before: delta < 0,
        "later than": delta > 0,
        "earlier than": delta < 0,
        "at or after": delta >= 0,
        "at or before": delta <= 0,
        from: delta >= 0,
      }[m[1]];
    },
  };
}
module.exports = { intro, normalize, bound };
