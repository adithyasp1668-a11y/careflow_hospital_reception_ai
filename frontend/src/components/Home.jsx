import React from "react";
import {
  AudioLines,
  ArrowUpRight,
  CalendarPlus,
  Stethoscope,
  CalendarDays,
  Clock3,
  MapPin,
  ClipboardList,
  ArrowRight,
  QrCode,
  HeartPulse,
} from "lucide-react";
import Wayfinder from "./Wayfinder.jsx";
import Tour20 from "./Tour20.jsx";

export default function Home({ data, active, activity }) {
  const upcoming = data.records
    .filter((p) => p.slot)
    .sort((a, b) => data.slots.indexOf(a.slot) - data.slots.indexOf(b.slot))[0];
  return (
    <div className="front">
      <div className="welcome">
        <div className="words">
          <div className="kicker">
            <i />
            Lotus Hospital &nbsp; / &nbsp; Patient services
          </div>
          <h1>
            Your visit,
            <br />
            <em>step by step.</em>
          </h1>
          <p>
            Speak with Mira to book a time, check your place in line or find the
            right room at Lotus Hospital.
          </p>
          <div className="choices">
            <button onClick={openCall}>
              <AudioLines />
              {active ? "Resume call" : "Talk to Mira"}
            </button>
            <button onClick={typeToMira}>
              Type a message <ArrowRight />
            </button>
          </div>
        </div>
        <Wayfinder data={data} initial={upcoming?.dept ?? 0} />
      </div>
      <Tour20 data={data} />
      <div className="shortcuts">
        {[
          [
            CalendarPlus,
            "Book a visit",
            "Choose a time with Mira",
            () => journey(0),
          ],
          [
            Stethoscope,
            "Find a doctor",
            "Explore departments",
            () => navigate("doctors"),
          ],
          [
            CalendarDays,
            "My appointments",
            "View passes & make changes",
            () => navigate("visits"),
          ],
        ].map(([I, title, sub, fn]) => (
          <button onClick={fn} key={title}>
            <span>
              <I />
            </span>
            <div>
              {title}
              <small>{sub}</small>
            </div>
            <ArrowUpRight />
          </button>
        ))}
      </div>
      {upcoming && (
        <div className="next13">
          <div>
            <Clock3 />
            Next visit
          </div>
          <b>{upcoming.slot} IST</b>
          <span>
            {data.directory[upcoming.dept].name} ·{" "}
            {data.directory[upcoming.dept].dept}
          </span>
          <button onClick={() => openPass(upcoming.code)}>
            <QrCode />
            Visit pass
          </button>
        </div>
      )}
      <div className="help13">
        <h2>Before you arrive</h2>
        {[
          [Clock3, "Outpatient hours", "Hospital hours"],
          [MapPin, "Directions & parking", "Parking"],
          [ClipboardList, "What to bring", "Preparation"],
        ].map(([I, label, q]) => (
          <button
            key={q}
            onClick={() => {
              navigate("call");
              talk(q);
            }}
          >
            <I />
            {label}
            <ArrowUpRight />
          </button>
        ))}
        <button onClick={() => journey(2)}>
          <HeartPulse />
          Urgent help demo
          <ArrowUpRight />
        </button>
      </div>
    </div>
  );
}
