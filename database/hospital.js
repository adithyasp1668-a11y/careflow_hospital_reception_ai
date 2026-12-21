const instances = new WeakMap();
function setup(db) {
  require("./schema.js")(db, "roster");
  const waiting = require("../backend/appointments/waitlist.js")(db);
  function blocks(s, id) {
    const blocked = db
      .prepare(
        "select dept,slot from holds17 union select dept,slot from roster17 where owner<>? union select dept,slot from waiting23 where owner<>? and deadline is not null",
      )
      .all(id, id)
      .filter((x) => s.slots.includes(x.slot))
      .map((x) => x.dept + ":" + s.slots.indexOf(x.slot));
    require("./seed/directory.json").forEach((d, i) => {
      if (d.hours && d.hours !== "both")
        s.slots.forEach((v, j) => {
          if (!v.endsWith(d.hours)) blocked.push(i + ":" + j);
        });
    });
    return [...new Set(blocked)];
  }
  function prepare(s, id) {
    Object.defineProperties(s, {
      blocks: { value: blocks(s, id), configurable: true },
      serialBase: {
        value: db.prepare("select serial from counter17").get().serial,
        configurable: true,
      },
      positionOf: { value: position, configurable: true },
    });
  }
  function position(p) {
    if (p.status !== "Checked in") return 0;
    return (
      1 +
      db
        .prepare(
          "select count(*) n from roster17 where status='Checked in' and dept=? and number<?",
        )
        .get(p.dept, p.number).n
    );
  }
  function staff(role, action, input, slots, scope = null) {
    if (!role || typeof input !== "string") return false;
    if (action === "block") {
      if (role !== "Doctor" || !/^\d+:\d+:(hold|open)$/.test(input))
        return false;
      const [d, n, op] = input.split(":");
      if (scope !== null && scope !== +d) return false;
      if (!require("./seed/directory.json")[+d] || !slots[+n]) return false;
      const sql =
        op === "hold"
          ? "INSERT OR IGNORE INTO holds17 VALUES(?,?)"
          : "DELETE FROM holds17 WHERE dept=? AND slot=?";
      return !!db.prepare(sql).run(+d, slots[+n]).changes;
    }
    const row =
      action === "arrive"
        ? db
            .prepare("select owner,dept from roster17 where entry->>'job'=?")
            .get(input)
        : db
            .prepare("select owner,dept from roster17 where number=?")
            .get(input);
    if (!row || (scope !== null && row.dept !== scope)) return false;
    if (action === "consult") {
      const next = db
        .prepare(
          "select number from roster17 where dept=? and status='Checked in' order by number limit 1",
        )
        .get(row.dept);
      if (
        String(next?.number) !== input ||
        db
          .prepare(
            "select 1 from roster17 where dept=? and status='In consultation'",
          )
          .get(row.dept)
      )
        return false;
    }
    const s = JSON.parse(
      db.prepare("select data from demos where id=?").get(row.owner).data,
    );
    prepare(s, row.owner);
    if (
      !require("../backend/appointments/queue.js").update(
        s,
        role,
        action,
        input,
      )
    )
      return false;
    require("../backend/appointments/operations.js").sync(s);
    db.prepare("update demos set data=? where id=?").run(
      JSON.stringify(s),
      row.owner,
    );
    return true;
  }
  function view(s, id, role, scope = null) {
    return {
      blocks: blocks(s, id),
      records: s.records.map((p) => ({
        ...p,
        estimate: require("../backend/appointments/waitEstimate.js")(db, p),
        position: position(p),
      })),
      board: role
        ? db
            .prepare(
              "select entry from roster17 where (? is null or dept=?) order by slot,dept",
            )
            .all(scope, scope)
            .map((r) => {
              const p = JSON.parse(r.entry);
              return {
                ...p,
                estimate: require("../backend/appointments/waitEstimate.js")(
                  db,
                  p,
                ),
              };
            })
        : undefined,
      completed: role
        ? db
            .prepare(
              "select j.value from demos d,json_each(d.data,'$.completed') j where (? is null or j.value->>'dept'=?) order by j.value->>'end' desc limit 100",
            )
            .all(scope, scope)
            .map((r) => JSON.parse(r.value))
        : undefined,
    };
  }
  const api = { waiting, staff, prepare, view, position };
  instances.set(db, api);
  return api;
}
module.exports = { setup, forDb: (db) => instances.get(db) };
