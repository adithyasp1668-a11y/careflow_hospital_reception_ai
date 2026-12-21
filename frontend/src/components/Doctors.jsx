import React, { useState } from "react";
import { MapPin, Languages, Search } from "lucide-react";
import Waiting23 from "./Waiting23.jsx";

export default function Doctors({ data: s }) {
  const [day, select] = useState(0),
    [query, search] = useState("");
  const [period, setPeriod] = useState("Any time");
  const unavailable = (i, j) =>
    s.blocks?.includes(i + ":" + j) ||
    s.records.some((p) => p.dept === i && p.slot === s.slots[j]);
  const match = (d) =>
    Object.values(d)
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase());
  const picks = s.directory
    .flatMap((d, i) => {
      if (!match(d)) return [];
      const j = s.slots.findIndex(
        (slot, j) =>
          !unavailable(i, j) &&
          (period === "Any time" || slot.endsWith(period)),
      );
      return j < 0 ? [] : [{ i, j, d }];
    })
    .sort((a, b) => a.j - b.j || a.d.fee - b.d.fee);
  return (
    <>
      <div className="heading">
        <div>
          <h1>Find a doctor</h1>
          <p>Choose a time to continue with Mira. All times in IST.</p>
        </div>
        <label className="search13">
          <Search />
          <input
            type="search"
            placeholder="Doctor, specialty or language"
            aria-label="Search doctors"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <Waiting23 data={s} />
      <section className="suggest19">
        <header>
          <div>
            <h3>Earliest openings</h3>
            <small>
              Matches your search · Lower fee first at the same time
            </small>
          </div>
          <select
            aria-label="Preferred time"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            {["Any time", "10 AM", "2 PM"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </header>
        <div>
          {picks.map(({ i, j, d }) => (
            <button key={i} onClick={() => chooseVisit(i, j)}>
              <small>
                {d.dept} · ₹{d.fee}
              </small>
              <strong>{d.name}</strong>
              <span>{s.slots[j]} ↗</span>
            </button>
          ))}
          {!picks.length && (
            <p>No openings match. Try another time or search.</p>
          )}
        </div>
      </section>
      <h3>Next 14 days</h3>
      <p>
        Choose a date. Join a booked slot’s waitlist for a chance to take a
        cancellation.
      </p>
      <div className="week">
        {s.slots
          .filter((_, i) => i % 2 === 0)
          .map((slot, i) => (
            <button
              key={slot}
              aria-pressed={day === i}
              onClick={() => select(i)}
            >
              {slot.split(",")[0]}
              <b>{slot.split(" · ")[0].split(", ")[1]}</b>
              <small>
                {s.directory.reduce(
                  (n, d, k) =>
                    n +
                    (match(d)
                      ? 2 -
                        Number(unavailable(k, i * 2)) -
                        Number(unavailable(k, i * 2 + 1))
                      : 0),
                  0,
                )}{" "}
                open
              </small>
            </button>
          ))}
      </div>
      <div className="profiles">
        {s.directory.map(
          (d, i) =>
            match(d) && (
              <div className="profile panel" key={d.name}>
                <div className="dochead">
                  <strong>
                    {d.name
                      .split(" ")
                      .slice(1)
                      .map((x) => x[0])
                      .join("")}
                  </strong>
                  <div>
                    <h3>{d.name}</h3>
                    {d.dept}
                  </div>
                </div>
                <div className="docline">
                  <Languages />
                  {d.languages}
                </div>
                <div className="docline">
                  <MapPin />
                  Room {d.room}
                  <b>₹{d.fee} / visit</b>
                </div>
                <div className="times">
                  {[2 * day, 2 * day + 1].map((j) => {
                    const slot = s.slots[j],
                      taken =
                        (d.hours === "both" || slot.endsWith(d.hours)) &&
                        s.taken.some((x) => x.dept === i && x.slot === slot),
                      joined = s.waiting.some(
                        (x) => x.dept === i && x.slot === slot,
                      );
                    return (
                      <button
                        key={slot}
                        className={taken ? "join23" : ""}
                        disabled={joined || (!taken && unavailable(i, j))}
                        onClick={() =>
                          taken
                            ? api("join23", i + ":" + slot)
                            : chooseVisit(i, j)
                        }
                      >
                        {slot.split(" · ")[1]}
                        {joined
                          ? " · On waitlist"
                          : taken
                            ? " · Join waitlist"
                            : unavailable(i, j)
                              ? " · Unavailable"
                              : ""}
                      </button>
                    );
                  })}
                </div>
              </div>
            ),
        )}
      </div>
      {!s.directory.some(match) && (
        <button onClick={() => search("")}>No matches. Clear search</button>
      )}
      <div className="guideBox">
        <h3>Ask Mira about your visit</h3>
        {[
          "Is there wheelchair access?",
          "Do you accept UPI?",
          "What are visiting hours?",
          "Where can I collect reports?",
        ].map((q) => (
          <button
            key={q}
            onClick={() => {
              navigate("call");
              talk(q);
            }}
          >
            {q} ↗
          </button>
        ))}
      </div>
    </>
  );
}
