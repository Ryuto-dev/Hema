import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import {
  BLOOD_GROUPS,
  COMPATIBLE_DONORS_FOR,
  COMPATIBLE_RECIPIENTS_FOR,
} from "../utils/compatibility";

const COMPATIBILITY_TAGS = {
  "O-": "Universal Red Cell Donor",
  "O+": "High Demand Type",
  "A-": "Rare Group",
  "A+": "Common Type",
  "B-": "Rare Group",
  "B+": "High Prevalence",
  "AB-": "Universal Plasma Donor",
  "AB+": "Universal Red Cell Recipient",
};

const BLOOD_TYPES = BLOOD_GROUPS;
const COMPATIBILITY_RULES = Object.fromEntries(
  BLOOD_TYPES.map((bloodType) => [
    bloodType,
    {
      donateTo: COMPATIBLE_RECIPIENTS_FOR[bloodType],
      receiveFrom: COMPATIBLE_DONORS_FOR[bloodType],
      tag: COMPATIBILITY_TAGS[bloodType],
    },
  ]),
);

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function describeList(types) {
  return types.length === BLOOD_TYPES.length ? "all 8 blood types" : types.join(", ");
}

function CompatGrid({ selected, matches }) {
  return (
    <ul className="compat-grid" aria-hidden="true">
      {BLOOD_TYPES.map((type) => {
        const isMatch = matches.includes(type);
        const classes = ["compat-cell", isMatch ? "is-match" : "is-nomatch"];
        if (type === selected) classes.push("is-selected");
        return (
          <li key={type} className={classes.join(" ")}>
            {type}
          </li>
        );
      })}
    </ul>
  );
}

export default function CompatibilityModal({ onClose, returnFocusRef }) {
  const [selected, setSelected] = useState("O-");
  const modalRef = useRef(null);
  const closeRef = useRef(null);
  const navigate = useNavigate();
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // On open: remember the trigger, focus the close button. On close: give focus back,
  // preferring the trigger ref (Safari does not focus buttons on mouse click).
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const returnTarget = returnFocusRef?.current;
    closeRef.current?.focus();
    return () => {
      const target = returnTarget ?? previouslyFocused;
      if (target && typeof target.focus === "function") {
        target.focus();
      }
    };
  }, [returnFocusRef]);

  // Escape closes; Tab and Shift+Tab stay inside the dialog.
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !modalRef.current) return;
      const focusable = modalRef.current.querySelectorAll(FOCUSABLE_SELECTOR);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const outside = !modalRef.current.contains(active);
      if (e.shiftKey && (active === first || outside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || outside)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const rule = COMPATIBILITY_RULES[selected];
  const summary =
    `${selected}, ${rule.tag}. ` +
    `Can give red cells to ${describeList(rule.donateTo)}. ` +
    `Can receive red cells from ${describeList(rule.receiveFrom)}.`;

  return (
    <div
      className="modal-overlay compat-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="compat-title"
    >
      <div className="modal compat-modal" ref={modalRef}>
        <div className="modal-header">
          <div>
            <h2 className="modal-name" id="compat-title">Blood Compatibility</h2>
            <p className="compat-sub">Pick a blood type to see who it can give to and receive from.</p>
            <div className="compat-badges">
              <span className="badge badge-blood">{selected}</span>
              <span className="compat-tag">{rule.tag}</span>
            </div>
          </div>
          <button ref={closeRef} className="btn btn-icon" onClick={onClose} aria-label="Close" style={{ marginTop: 0, flexShrink: 0 }}>
            <X size={15} />
          </button>
        </div>

        <div className="modal-body">
          <div className="blood-pills compat-pills" role="group" aria-label="Select a blood type">
            <span className="pills-label">Type:</span>
            {BLOOD_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                className={`pill ${selected === type ? "active" : ""}`}
                onClick={() => setSelected(type)}
                aria-pressed={selected === type}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="compat-results" aria-live="polite">
            <p className="sr-only">{summary}</p>

            <section className="compat-section">
              <h3 className="compat-heading">
                Can give to <span className="compat-count">{rule.donateTo.length} of 8</span>
              </h3>
              <CompatGrid selected={selected} matches={rule.donateTo} />
            </section>

            <section className="compat-section">
              <h3 className="compat-heading">
                Can receive from <span className="compat-count">{rule.receiveFrom.length} of 8</span>
              </h3>
              <CompatGrid selected={selected} matches={rule.receiveFrom} />
            </section>
          </div>

          <div className="modal-note compat-note">
            This shows <strong>red blood cell</strong> compatibility only. Plasma and platelet rules differ.
            Always confirm with a doctor or blood bank.
          </div>
        </div>

        <div className="modal-footer compat-footer">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onClose();
              navigate(`/donors?group=${encodeURIComponent(selected)}&compatible=1`);
            }}
          >
            Find {selected} Donors
          </button>
        </div>
      </div>
    </div>
  );
}
