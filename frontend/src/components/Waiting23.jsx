import React from "react";

export default function Waiting23({ data: s }) {
  if (!s.waiting?.length) return null;
  return (
    <section className="waiting23" aria-live="polite">
      <h3>My waitlist</h3>
      {s.waiting.map((w) => (
        <div className="offer23" key={w.dept + w.slot}>
          <div>
            <b>
              {s.directory[w.dept].name} · {w.slot} IST
            </b>
            <small>
              {w.deadline
                ? "Reserved until " +
                  new Date(w.deadline).toLocaleTimeString("en-IN", {
                    timeZone: "Asia/Kolkata",
                  }) +
                  " IST · Confirm with Mira to book"
                : "Position " +
                  w.position +
                  " · Check here for a 10-minute offer"}
            </small>
          </div>
          {w.deadline && (
            <button
              className="primary"
              onClick={() => chooseVisit(w.dept, s.slots.indexOf(w.slot))}
            >
              Book with Mira
            </button>
          )}
          <button onClick={() => api("leave23", w.dept + ":" + w.slot)}>
            {w.deadline ? "Decline" : "Leave waitlist"}
          </button>
        </div>
      ))}
    </section>
  );
}
