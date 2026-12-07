import React, { useEffect, useRef } from "react";
import { X, MapPin, CheckCircle2, Copy, Printer } from "lucide-react";
import { addToast } from "../utils/toast";

function getInitials(name) {
  return name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase();
}

export default function DonorModal({ donor, onClose, onRequest, onCancel }) {
  const closeRef = useRef(null);
  const modalRef = useRef(null);

  // Everything a keyboard user can reach inside the dialog, in DOM order.
  const focusables = () =>
    modalRef.current?.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    ) ?? [];

  const handleCopySummary = async () => {
    const summary = `Donor: ${donor.name} | Blood Type: ${donor.bloodGroup} | City: ${donor.city} | Status: ${donor.available ? "Available" : "Unavailable"}`;
    if (!navigator.clipboard?.writeText) {
      addToast({ type: "error", title: "Copy failed", message: "Clipboard access is not available here.", duration: 3000 });
      return;
    }
    try {
      await navigator.clipboard.writeText(summary);
      addToast({ type: "success", title: "Copied!", message: "Donor summary copied to clipboard.", duration: 3000 });
    } catch {
      addToast({ type: "error", title: "Copy failed", message: "Please copy details manually.", duration: 3000 });
    }
  };

  useEffect(() => {
    // The trigger (a donor card's button) holds focus when this mounts; keep
    // it so closing the dialog can hand focus straight back to it (#132).
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();
    const handler = (e) => {
      if (e.key === "Escape") { onClose(); return; }
      // Tab and Shift+Tab cycle strictly inside the dialog (#132).
      if (e.key !== "Tab" || !modalRef.current) return;
      const list = focusables();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement;
      const outside = !modalRef.current.contains(active);
      if (e.shiftKey ? active === first || outside : active === last || outside) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener("keydown", handler);
    return () => {
      document.removeEventListener("keydown", handler);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  useEffect(() => {
    if (!donor) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [donor]);

  if (!donor) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-name"
    >
      <div className="modal" ref={modalRef}>
        <div className="modal-header">
          <div>
            <div className="modal-avatar">{getInitials(donor.name)}</div>
            <h2 className="modal-name" id="modal-name">{donor.name}</h2>
            <div className="modal-badges">
              <span className="badge badge-blood">{donor.bloodGroup}</span>
              <span className={`badge ${donor.available ? "badge-available" : "badge-unavailable"}`}>
                {donor.available ? "Available" : "Unavailable"}
              </span>
            </div>
          </div>
          <button ref={closeRef} className="btn btn-icon" onClick={onClose} aria-label="Close" style={{ marginTop: 0, flexShrink: 0 }}>
            <X size={15} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-info-grid">
            <div className="modal-info-cell">
              <div className="modal-info-label">Blood Type</div>
              <div className="modal-info-value" style={{ color: "var(--color-primary)", fontSize: "20px" }}>{donor.bloodGroup}</div>
            </div>
            <div className="modal-info-cell">
              <div className="modal-info-label">City</div>
              <div className="modal-info-value">
                <MapPin size={13} style={{ display: "inline", marginRight: "4px", verticalAlign: "middle", color: "var(--color-text-muted)" }} />
                {donor.city}
              </div>
            </div>
            <div className="modal-info-cell">
              <div className="modal-info-label">Donations</div>
              <div className="modal-info-value">{donor.donationCount} total</div>
            </div>
            <div className="modal-info-cell">
              <div className="modal-info-label">Last Donated</div>
              <div className="modal-info-value">{donor.lastDonated}</div>
            </div>
          </div>

          <div className="modal-note">
            In this demonstration platform, clicking <strong>Send Request</strong> records an in-memory request for your active session and displays a confirmation toast.
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button type="button" className="btn btn-ghost" onClick={handleCopySummary} aria-label="Copy donor summary">
            <Copy size={14} style={{ marginRight: "6px" }} />
            Copy Info
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => window.print()} aria-label="Print donor summary">
            <Printer size={14} style={{ marginRight: "6px" }} />
            Print
          </button>
          {donor.requested ? (
            <>
              <div className="btn-requested" style={{ flex: 1, padding: "12px", borderRadius: "var(--radius-md)" }}>
                <CheckCircle2 size={15} />
                Request Sent
              </div>
              <button type="button" className="btn btn-ghost" onClick={() => onCancel(donor.id)}>
                Undo Request
              </button>
            </>
          ) : (
            <button
              className="btn btn-primary"
              disabled={!donor.available}
              onClick={() => { onRequest(donor.id); onClose(); }}
            >
              {donor.available ? "Send Request" : "Not Available"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
