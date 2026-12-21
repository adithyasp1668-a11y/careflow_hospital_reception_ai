import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Tour20({ data }) {
  const [step, go] = useState(Number(sessionStorage.getItem("tour20")) || 0);
  const steps = [
    [
      "Choose a doctor",
      "Try the earliest available slot. Register a fictional patient with Mira and confirm the time.",
      "doctors",
    ],
    [
      "Show your visit pass",
      "Open the appointment and show the PDF, calendar file and check-in QR code.",
      "visits",
    ],
    [
      "Check in",
      "Use the Reception password in the staff console. Check the patient in and show their queue number.",
      "staff",
    ],
    [
      "Call the patient",
      "Sign out of Reception. Sign in as Doctor, call the patient and complete the consultation.",
      "staff",
    ],
    [
      "Rate the visit",
      "Open the completed visit, give it a rating and check the staff dashboard.",
      "visits",
    ],
  ];
  const [label, info, route] = steps[step];
  return (
    <details className="tour20">
      <summary>Guided demo · Five steps</summary>
      <div>
        <div>
          {steps.map(([title], j) => (
            <button
              key={j}
              aria-pressed={step === j}
              onClick={() => {
                go(j);
                sessionStorage.setItem("tour20", j);
              }}
            >
              {j + 1}. {title}
            </button>
          ))}
        </div>
        <p>{info}</p>
        <button className="primary" onClick={() => navigate(route)}>
          {label} <ArrowRight size={16} />
        </button>
      </div>
    </details>
  );
}
