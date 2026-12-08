import React from "react";
import { MapPin, CheckCircle2, Copy, Eye, Bookmark } from "lucide-react";
import { addToast } from "../utils/toast";

function getInitials(name) {
  return name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase();
}

// Same summary format the donor modal copies, so a coordinator gets the
// identical text from the grid without opening the modal first (#227).
async function copyDonorSummary(donor) {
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
}

export default function DonorCard({ donor, onRequest, onCancel, onViewDetails, isSaved = false, onToggleSave, style }) {
  const handleCardKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onViewDetails(donor);
    }
  };

  return (
    <article
      className={`donor-card${!donor.available ? " unavailable" : ""}`}
      style={style}
      onClick={() => onViewDetails(donor)}
      role="button"
      tabIndex={0}
      aria-label={`View profile of ${donor.name}`}
      onKeyDown={handleCardKeyDown}
    >
      <div className="donor-card-top">
        <div className="donor-avatar">{getInitials(donor.name)}</div>
        <div className="donor-badges">
          <span className="badge badge-blood">{donor.bloodGroup}</span>
          <span className={`badge ${donor.available ? "badge-available" : "badge-unavailable"}`}>
            {donor.available ? "Available" : "Unavailable"}
          </span>
        </div>
      </div>

      <div className="donor-name">{donor.name}</div>
      <div className="donor-city">
        <MapPin size={13} />
        {donor.city}
      </div>

      <div
        className="donor-card-footer"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        {donor.requested ? (
          <>
            <div className="btn-requested">
              <CheckCircle2 size={14} />
              Request Sent
            </div>
            <button
              className="btn btn-ghost"
              style={{ padding: "5px 10px", fontSize: "12px" }}
              onClick={(e) => { e.stopPropagation(); onCancel(donor.id); }}
              aria-label={`Undo request to ${donor.name}`}
            >
              Undo
            </button>
          </>
        ) : (
          <button
            className="btn btn-primary btn-request"
            disabled={!donor.available}
            onClick={(e) => { e.stopPropagation(); onRequest(donor.id); }}
            aria-label={`Request ${donor.name}`}
          >
            {donor.available ? "Request Donor" : "Unavailable"}
          </button>
        )}
        <button
          type="button"
          className="btn btn-ghost donor-card-copy"
          onClick={(e) => { e.stopPropagation(); void copyDonorSummary(donor); }}
          aria-label={`Copy details for ${donor.name}`}
          title="Copy donor info"
        >
          <Copy size={14} />
        </button>
        {onToggleSave && (
          <button
            type="button"
            className={`btn-save-donor${isSaved ? " saved" : ""}`}
            onClick={(e) => { e.stopPropagation(); onToggleSave(donor.id); }}
            aria-label={`${isSaved ? "Remove" : "Save"} ${donor.name} ${isSaved ? "from" : "to"} shortlist`}
            aria-pressed={isSaved}
            title={isSaved ? "Remove from saved" : "Save donor"}
          >
            <Bookmark size={15} fill={isSaved ? "currentColor" : "none"} />
          </button>
        )}
        <button
          className="btn-view-details"
          onClick={(e) => { e.stopPropagation(); onViewDetails(donor); }}
          aria-label="View details"
          title="View profile"
        >
          <Eye size={15} />
        </button>
      </div>
    </article>
  );
}
