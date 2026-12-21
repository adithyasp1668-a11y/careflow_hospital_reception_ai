import React from "react";
import { CalendarDays, QrCode } from "lucide-react";
import Wayfinder from "./Wayfinder.jsx";
import Waiting23 from "./Waiting23.jsx";
import PatientAccount from "./PatientAccount.jsx";

export default function Visits({ data: s }) {
  return (
    <>
      <div className="heading">
        <h1>Appointments</h1>
        <small className="live18">Connecting</small>
        <button className="primary" onClick={() => journey(0)}>
          Book a visit
        </button>
      </div>
      <PatientAccount profile={s.patient} />
      <Waiting23 data={s} />
      {!s.records.length && !s.waiting.length && (
        <p className="panel">
          No visits yet. Select Book a visit to start with Mira.
        </p>
      )}
      {s.records.some((p) => p.slot) && (
        <details className="tour20">
          <summary>Directions from reception</summary>
          <Wayfinder data={s} initial={s.records.find((p) => p.slot).dept} />
        </details>
      )}
      {s.records.map((p) => (
        <div className="panel visit" key={p.code}>
          <span>
            <CalendarDays />
          </span>
          <div>
            <h3>
              {p.name} · {p.status}
            </h3>
            {p.slot && p.fee != null
              ? p.slot + " · ₹" + p.fee
              : p.slot || "No upcoming appointment"}{" "}
            · {s.directory[p.dept]?.dept || "Registration"}
            <br />
            Demo code {p.code}
            {p.slot && (
              <>
                <div className="downloads">
                  <a download href={"/ticket-" + p.code + ".pdf"}>
                    Download PDF
                  </a>
                  {p.status === "Booked" && (
                    <>
                      <a download href={"/ticket-" + p.code + ".ics"}>
                        Add to calendar ↓
                      </a>
                      <a download href={"/ticket-" + p.code + ".eml"}>
                        Email draft ↓
                      </a>
                    </>
                  )}
                  <button className="primary" onClick={() => openPass(p.code)}>
                    <QrCode />
                    Visit pass · QR
                  </button>
                </div>
                {p.number && (
                  <p className="qtag">
                    {"Q" +
                      p.number +
                      " · " +
                      (p.called
                        ? "Please proceed to room " + s.directory[p.dept].room
                        : "Waiting position " +
                          (p.position || 1) +
                          " · " +
                          p.estimate)}
                  </p>
                )}
              </>
            )}
          </div>
          <div>
            {(p.number
              ? []
              : p.slot
                ? ["Reschedule", "Cancel appointment"]
                : ["Follow-up"]
            ).map((a) => (
              <button key={a} onClick={() => manage(p.code, a)}>
                {a}
              </button>
            ))}
          </div>
        </div>
      ))}
      {s.history?.length > 0 && (
        <section className="panel history18">
          <h3>Visit history</h3>
          {s.history.map((v, i) => (
            <article key={i}>
              <b>
                {v.name} · {s.directory[v.dept]?.name}
              </b>
              <p>
                {s.directory[v.dept]?.dept} ·{" "}
                {new Date(v.end).toLocaleDateString("en-IN", {
                  timeZone: "Asia/Kolkata",
                  dateStyle: "medium",
                })}{" "}
                · Q{v.number}
              </p>
              <div>
                {[
                  ["Checked in", v.arrival],
                  ["Called", v.called],
                  ["Completed", v.end],
                ].map(([label, t]) => (
                  <span key={label}>
                    {label}{" "}
                    <b>
                      {new Date(t).toLocaleTimeString("en-IN", {
                        timeZone: "Asia/Kolkata",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}{" "}
                      IST
                    </b>
                  </span>
                ))}
              </div>
              <div className="rate19">
                {v.rating ? (
                  <b>Your rating · {v.rating}/5</b>
                ) : (
                  <>
                    <strong>Rate this visit</strong>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        aria-label={"Rate " + n + " out of 5"}
                        onClick={() => api("rate", v.end + ":" + n)}
                      >
                        {n} ★
                      </button>
                    ))}
                  </>
                )}
              </div>
            </article>
          ))}
        </section>
      )}
      <h3>Reminder centre</h3>
      <p>In-app reminders · Remove outdated calendar events after changes.</p>
      {s.jobs.map((j) => (
        <div className="panel reminder" key={j.id}>
          <div>
            <b>
              {s.directory[j.dept].name} · {j.slot}
            </b>
            <br />
            <small>
              {j.state === "Scheduled"
                ? "Due " +
                  new Date(j.due).toLocaleString("en-IN", {
                    timeZone: "Asia/Kolkata",
                  }) +
                  " IST"
                : j.state}
            </small>
          </div>
          {j.state === "Scheduled" && (
            <button onClick={() => api("remind", j.id)}>
              Show reminder now
            </button>
          )}
        </div>
      ))}
    </>
  );
}
