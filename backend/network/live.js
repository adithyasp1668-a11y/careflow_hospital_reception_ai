// Send invalidations only. The authenticated API returns the permitted records.
module.exports = function live(db) {
  const clients = new Map();
  const changes = db.prepare("SELECT total_changes() AS n");
  let last = 0,
    beat = 0;
  setInterval(() => {
    if (!clients.size) return;
    const n = changes.get().n;
    const heartbeat = ++beat % 40 === 0;
    if (n === last && !heartbeat) return;
    for (const [res, valid] of clients) {
      if (!valid()) {
        clients.delete(res);
        res.end();
        continue;
      }
      if (!res.writableNeedDrain)
        res.write(n === last ? ": ping\n\n" : "data: refresh\n\n");
    }
    last = n;
  }, 350).unref();
  return (res, valid) => {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "X-Accel-Buffering": "no",
    });
    res.write("retry: 4000\ndata: refresh\n\n");
    clients.set(res, valid);
    res.on("close", () => clients.delete(res));
  };
};
