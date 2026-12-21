module.exports = function estimate(db, p) {
  if (p.status !== "Checked in") return null;
  const row = db
    .prepare(
      "select count(*) n,max(entry->>'called') called from roster17 where dept=? and ((status='Checked in' and number<?) or status='In consultation')",
    )
    .get(p.dept, p.number);
  if (!row.n) return "Next in line";
  const recent = db
    .prepare(
      "select (j.value->>'end')-(j.value->>'called') ms from demos d,json_each(d.data,'$.completed') j where j.value->>'dept'=? and (j.value->>'end')-(j.value->>'called') between 60000 and 7200000 order by j.value->>'end' desc limit 20",
    )
    .all(p.dept);
  const minutes =
    recent.length >= 3
      ? recent.reduce((a, b) => a + b.ms, 0) / recent.length / 60000
      : 15;
  const elapsed = row.called
    ? Math.max(0, (Date.now() - row.called) / 60000)
    : 0;
  const eta = Math.max(
    1,
    Math.ceil(minutes * row.n - Math.min(elapsed, minutes - 1)),
  );
  return (
    "About " +
    eta +
    " min · " +
    (recent.length >= 3 ? "recent clinic average" : "15 min demo average")
  );
};
