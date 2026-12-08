import React from "react";
import { MapPin, CheckCircle2, Eye, Bookmark } from "lucide-react";

function getInitials(name) {
  return name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase();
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
          {donor.isNew && <span className="badge badge-new">New</span>}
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
