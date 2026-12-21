// One FIFO per clinic and slot. Server time controls offers.
function setup(db) {
  require("../../database/schema.js")(db,"waitlist");
  
  function tick(slots, now = Date.now()) {
    const rows = db.prepare("select * from waiting23 order by seq").all();
    const seen = new Set();
    for (const w of rows) {
      const key = w.dept + "|" + w.slot;
      if (!slots.includes(w.slot) || (w.deadline && w.deadline <= now)) {
        db.prepare("delete from waiting23 where seq=?").run(w.seq);
        continue;
      }
      if (seen.has(key)) continue;
      seen.add(key);
      if (
        w.deadline ||
        db
          .prepare("select 1 from roster17 where dept=? and slot=?")
          .get(w.dept, w.slot)
      )
        continue;
      db.prepare("update waiting23 set deadline=? where seq=?").run(
        now + 600000,
        w.seq,
      );
    }
  }
  function change(owner, action, input, slots) {
    if (typeof input !== "string") return false;
    const dept = Number(input[0]),
      slot = input.slice(2);
    if (!/^[012]:/.test(input) || !slots.includes(slot)) return false;
    if (action === "leave23")
      return !!db
        .prepare("delete from waiting23 where owner=? and dept=? and slot=?")
        .run(owner, dept, slot).changes;
    if (
      action !== "join23" ||
      !db
        .prepare("select 1 from roster17 where owner<>? and dept=? and slot=?")
        .get(owner, dept, slot)
    )
      return false;
    return !!db
      .prepare("insert or ignore into waiting23(owner,dept,slot) values(?,?,?)")
      .run(owner, dept, slot).changes;
  }
  function view(owner, role, scope) {
    const waiting = db
      .prepare(
        "select dept,slot,deadline,(select count(*) from waiting23 b where b.dept=a.dept and b.slot=a.slot and b.seq<=a.seq) position from waiting23 a where owner=? order by deadline desc,seq",
      )
      .all(owner);
    const taken = db
      .prepare("select dept,slot from roster17 where owner<>?")
      .all(owner);
    const demand = role
      ? db
          .prepare(
            "select dept,slot,count(*) n,max(deadline) deadline from waiting23 where (? is null or dept=?) group by dept,slot order by min(seq)",
          )
          .all(scope, scope)
      : undefined;
    return { waiting, taken, demand };
  }
  return { tick, change, view };
}
module.exports = setup;
