import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Circle, RotateCcw } from "lucide-react";

const CRITERIA = [
  { id: "age", label: "I am between 18 and 65 years old" },
  { id: "weight", label: "I weigh at least 50 kg" },
  { id: "interval", label: "At least 90 days have passed since my last whole-blood donation" },
  { id: "health", label: "I feel healthy and fever-free today" },
];

// Interactive pre-check for the eligibility rules the registration form
// enforces: four yes/no criteria with instant feedback and a direct CTA,
// keyboard-first and screen-reader labeled (#176).
export default function EligibilityCheck() {
  const [checked, setChecked] = useState({});

  const yesCount = CRITERIA.filter((c) => checked[c.id]).length;
  const allYes = yesCount === CRITERIA.length;
  const started = yesCount > 0;

  const toggle = (id) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  const reset = () => setChecked({});

  return (
    <div className="eligibility-check">
      <div className="eligibility-progress" aria-hidden="true">
        {CRITERIA.map((c) => (
          <span key={c.id} className={`eligibility-dot ${checked[c.id] ? "done" : ""}`} />
        ))}
      </div>

      <fieldset className="eligibility-list">
        <legend>Check what applies to you today</legend>
        {CRITERIA.map((c) => {
          const yes = checked[c.id] === true;
          return (
            <label key={c.id} className={`eligibility-item ${yes ? "yes" : ""}`}>
              <input
                type="checkbox"
                checked={yes}
                onChange={() => toggle(c.id)}
              />
              {yes ? <CheckCircle2 size={18} aria-hidden="true" /> : <Circle size={18} aria-hidden="true" />}
              <span>{c.label}</span>
            </label>
          );
        })}
      </fieldset>

      <div className="eligibility-result" role="status" aria-live="polite">
        {!started && (
          <p className="eligibility-note">
            Tick the statements above — your result updates as you go.
          </p>
        )}
        {started && !allYes && (
          <p className="eligibility-note">
            Some boxes are still unticked. If one does not apply to you today — for example, fewer than 90 days since
            your last whole-blood donation — wait until it does, then come back.
          </p>
        )}
        {allYes && (
          <div className="eligibility-success">
            <p><strong>You look eligible to donate!</strong> The registration form asks the same questions with your
              details — it takes about a minute.</p>
            <Link to="/become-donor" className="btn btn-primary">Become a Donor</Link>
          </div>
        )}
      </div>

      <button
        type="button"
        className="btn btn-ghost eligibility-reset"
        onClick={reset}
        disabled={!started}
      >
        <RotateCcw size={14} aria-hidden="true" />
        Reset
      </button>
    </div>
  );
}
