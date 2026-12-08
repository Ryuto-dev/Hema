import React, { useEffect } from "react";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { Link } from "react-router-dom";
import WaveBackground from "../components/WaveBackground";

const QUICK_GROUPS = ["O-", "O+", "A+", "B+", "AB+"];

export default function NotFoundPage() {
  useDocumentTitle("Page Not Found | HEMA - Blood Donor Finder", "The page you are looking for could not be found. Return to HEMA to find blood donors near you.", "/");

  // A mistyped SPA route is a soft 404: ask crawlers not to index it while the
  // page is mounted, and restore the previous robots tag on unmount (#188).
  useEffect(() => {
    const previous = document.querySelector('meta[name="robots"]');
    const previousContent = previous?.getAttribute("content") ?? null;

    let meta = previous;
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "robots");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", "noindex, follow");

    return () => {
      if (previousContent === null) {
        meta.remove();
      } else {
        meta.setAttribute("content", previousContent);
      }
    };
  }, []);
  return (
    <div
      className="page-wrapper"
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <WaveBackground variant="subtle" />
      <div style={{ textAlign: "center", padding: "80px 24px", position: "relative", zIndex: 1 }}>
        <span style={{ fontSize: "64px", display: "block", marginBottom: "24px" }}>🩸</span>
        <h1 style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "12px" }}>
          Page not found
        </h1>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "24px", fontSize: "15px" }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "12px", fontSize: "13px", fontWeight: 600 }}>
          Looking for donors? Jump straight to a blood group:
        </p>
        <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap", marginBottom: "28px" }}>
          {QUICK_GROUPS.map((group) => (
            <Link
              key={group}
              to={`/donors?group=${encodeURIComponent(group)}`}
              className="btn btn-ghost notfound-group-chip"
              style={{ padding: "8px 18px", fontSize: "13px" }}
            >
              {group}
            </Link>
          ))}
        </div>
        <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/" className="btn btn-primary" style={{ padding: "11px 28px" }}>Go Home</Link>
          <Link to="/donors" className="btn btn-ghost" style={{ padding: "11px 24px" }}>Find Donors</Link>
          <Link to="/how-it-works" className="btn btn-ghost" style={{ padding: "11px 24px" }}>How It Works</Link>
        </div>
      </div>
    </div>
  );
}