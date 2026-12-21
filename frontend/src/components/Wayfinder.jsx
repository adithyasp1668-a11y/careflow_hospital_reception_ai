import React, { useState } from "react";
import { MapPin } from "lucide-react";

export default function Wayfinder({ data, initial = 0 }) {
  const [i, set] = useState(initial);
  const d = data.directory[i];
  const x = [102, 438, 270][i];
  return (
    <section className="way20">
      <header>
        <b>
          <MapPin size={17} /> Find your room
        </b>
        <small>LEVEL 01 · DEMO</small>
      </header>
      <svg
        viewBox="0 0 540 280"
        role="img"
        aria-label={"Route from reception to " + d.room}
      >
        <defs>
          <pattern
            id="grid20"
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M18 0H0V18"
              fill="none"
              stroke="#c9e6db"
              strokeOpacity=".13"
            />
          </pattern>
        </defs>
        <rect width="540" height="280" fill="url(#grid20)" />
        <path
          d="M24 32H516V184H366V253H174V184H24Z"
          stroke="#a7d6ca"
          strokeWidth="2"
          fill="#134e48"
        />
        <path
          d="M25 125H515M190 184H350"
          stroke="#427b70"
          strokeDasharray="4 5"
        />
        {[0, 2, 1].map((k, n) => (
          <g key={k} transform={"translate(" + (35 + 168 * n) + " 44)"}>
            <rect y="6" width="134" height="71" rx="6" fill="#073933" />
            <rect
              width="134"
              height="71"
              rx="6"
              fill={k === i ? "#bcf4cc" : "#31675e"}
              stroke={k === i ? "#e7fff0" : "#6e9d92"}
            />
            <g fill={k === i ? "#093f36" : "#f0fcf5"} textAnchor="middle">
              <text x="67" y="32" fontSize="21" fontWeight="bold">
                {data.directory[k].room}
              </text>
              <text x="67" y="53" fontSize="13">
                {data.directory[k].dept}
              </text>
            </g>
          </g>
        ))}
        <path
          d={"M270 210V154H" + x + "V122"}
          stroke="#e1f79d"
          fill="none"
          strokeWidth="5"
          strokeLinejoin="round"
          className="path20"
        />
        <circle cx={x} cy="122" r="7" fill="#e1f79d" />
        <circle
          cx="270"
          cy="210"
          r="7"
          stroke="white"
          strokeWidth="3"
          fill="#188566"
        />
        <text x="270" y="238" textAnchor="middle" fill="white" fontSize="15">
          Reception
        </text>
      </svg>
      <label>
        Destination
        <select
          aria-label="Destination"
          value={i}
          onChange={(e) => set(+e.target.value)}
        >
          {data.directory.map((v, j) => (
            <option key={j} value={j}>
              {v.dept} · {v.room}
            </option>
          ))}
        </select>
      </label>
      <p aria-live="polite">
        {
          [
            "Turn left at the corridor, then right into A 104.",
            "Turn right at the corridor, then left into B 203.",
            "Go straight across the corridor to A 108.",
          ][i]
        }
      </p>
    </section>
  );
}
