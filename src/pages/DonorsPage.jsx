import React, { useState, useRef, useEffect, useMemo } from "react";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { Search, SlidersHorizontal, ChevronDown, X } from "lucide-react";
import { useDonors } from "../context/useDonors";
import { useDebounce } from "../hooks/useDebounce";
import { getTopCities } from "../utils/topCities";
import DonorCard from "../components/DonorCard";
import SkeletonCard from "../components/SkeletonCard";
import DonorModal from "../components/DonorModal";
import WaveBackground from "../components/WaveBackground";
import { isCompatibleDonor } from "../utils/compatibility";
import { isSearchFocusShortcut, isTypingTarget, handleSearchEscape } from "../utils/searchShortcut";
import { countAvailableByGroup } from "../utils/donorCounts";

const BLOOD_GROUPS = ["All", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const GROUP_STORAGE_KEY = "hema-selected-group";
const SORT_COMPARATORS = {
  availability: (a, b) => b.available - a.available,
  donations: (a, b) => b.donationCount - a.donationCount,
  name: (a, b) => a.name.localeCompare(b.name),
};

export default function DonorsPage() {
  const { donors, loading, requestDonor, cancelRequest, savedIds, toggleSaveDonor } = useDonors();
  const [selectedGroup, setSelectedGroup] = useState(() => {
    try {
      // A ?group= query wins (the 404 page's quick chips land here, #188),
      // then the saved preference.
      const fromQuery = new URLSearchParams(window.location.search).get("group");
      if (BLOOD_GROUPS.includes(fromQuery)) return fromQuery;
      const saved = sessionStorage.getItem(GROUP_STORAGE_KEY);
      return BLOOD_GROUPS.includes(saved) ? saved : "All";
    } catch {
      return "All";
    }
  });
  const [searchCity, setSearchCity] = useState("");
  const [showAvailOnly, setShowAvailOnly] = useState(false);
  const [showRequestedOnly, setShowRequestedOnly] = useState(false);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [sortBy, setSortBy] = useState("availability");
  const [includeCompatible, setIncludeCompatible] = useState(() => {
    try {
      // ?compatible=1 comes from the CompatibilityModal "Find donors" CTA.
      return new URLSearchParams(window.location.search).get("compatible") === "1";
    } catch {
      return false;
    }
  });
  const [selectedDonor, setSelectedDonor] = useState(null);
  const searchInputRef = useRef(null);
  const modalOpenRef = useRef(false);
  const debouncedCity = useDebounce(searchCity, 150);
  // Top 5 cities by donor count, offered as one-tap filter chips.
  const topCities = useMemo(() => getTopCities(donors, 5), [donors]);
  // Clearing the search bypasses the debounce so results reset immediately.
  const cityQuery = searchCity === "" ? "" : debouncedCity;

  useEffect(() => {
    modalOpenRef.current = selectedDonor !== null;
  }, [selectedDonor]);

  useEffect(() => {
    try {
      sessionStorage.setItem(GROUP_STORAGE_KEY, selectedGroup);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [selectedGroup]);

  const filtered = donors
    .filter((d) =>
      selectedGroup === "All" ||
      (includeCompatible ? isCompatibleDonor(selectedGroup, d.bloodGroup) : d.bloodGroup === selectedGroup)
    )
    .filter((d) => d.city.toLowerCase().includes(cityQuery.toLowerCase()))
    .filter((d) => !showAvailOnly || d.available)
    .filter((d) => !showRequestedOnly || d.requested)
    .filter((d) => !showSavedOnly || savedIds.includes(d.id))
    .sort(SORT_COMPARATORS[sortBy]);

  // Live count of available donors per blood group, shown on each type pill.
  const availableByGroup = useMemo(() => countAvailableByGroup(donors, BLOOD_GROUPS), [donors]);

  const requestedCount = donors.filter((d) => d.requested).length;
  const savedCount = donors.filter((d) => savedIds.includes(d.id)).length;

  const clearFilters = () => {
    setSelectedGroup("All");
    setSearchCity("");
    setShowAvailOnly(false);
    setShowRequestedOnly(false);
    setShowSavedOnly(false);
    setSortBy("availability");
    setIncludeCompatible(false);
  };

  // "/" or Ctrl+K / Cmd+K jumps to the city search, but never while typing or while the donor dialog is open.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!isSearchFocusShortcut(event)) return;
      // Keep keyboard focus inside the aria-modal dialog while a donor is selected.
      if (modalOpenRef.current) return;
      if (isTypingTarget(document.activeElement)) return;
      event.preventDefault();
      searchInputRef.current?.focus();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useDocumentTitle("Find Blood Donors | HEMA - Blood Donor Finder", "Search and filter available blood donors by blood group and city on HEMA.");
  return (
    <div className="page-wrapper">
      {/* Page Hero */}
      <section className="page-hero">
        <WaveBackground variant="subtle" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <span className="page-hero-eyebrow">🩸 Find Donors</span>
          <h1 className="page-hero-title">Blood Donor Directory</h1>
          <p className="page-hero-sub">
            Browse our community of registered blood donors. Filter by blood type or city to find the right match.
          </p>
        </div>
      </section>

      {/* Sticky Filters */}
      <div className="filter-section">
        <div className="container">
          <div className="filter-top">
            <h2 className="filter-heading">Donors</h2>
            <div className="filter-controls">
              {/* City Search */}
              <div className="search-wrap">
                <Search size={15} className="icon-left" />
                <input
                  ref={searchInputRef}
                  className="input"
                  type="text"
                  placeholder="Search by city…"
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  onKeyDown={(e) => handleSearchEscape(e, searchCity, () => setSearchCity(""))}
                  aria-label="Search by city"
                />
                {!searchCity && (
                  <kbd className="search-kbd" aria-hidden="true">/</kbd>
                )}
                {searchCity && (
                  <button
                    className="search-clear"
                    type="button"
                    onClick={() => {
                      setSearchCity("");
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Clear city search"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                )}
              </div>
              {/* Sort selector */}
              <select
                className="input select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort donors by"
              >
                <option value="availability">Available First</option>
                <option value="donations">Most Donations</option>
                <option value="name">Name (A-Z)</option>
              </select>
              {/* Available toggle */}
              <button
                className={`toggle-btn ${showAvailOnly ? "on" : ""}`}
                onClick={() => setShowAvailOnly(!showAvailOnly)}
              >
                <SlidersHorizontal size={14} />
                {showAvailOnly ? "Available Only" : "Show All"}
              </button>
              {/* Requested toggle */}
              <button
                className={`toggle-btn ${showRequestedOnly ? "on" : ""}`}
                onClick={() => setShowRequestedOnly(!showRequestedOnly)}
                aria-pressed={showRequestedOnly}
              >
                Requested Only
                {requestedCount > 0 && <span className="badge badge-blood" style={{ marginLeft: "6px" }}>{requestedCount}</span>}
              </button>
              {/* Saved shortlist toggle */}
              <button
                className={`toggle-btn ${showSavedOnly ? "on" : ""}`}
                onClick={() => setShowSavedOnly(!showSavedOnly)}
                aria-pressed={showSavedOnly}
              >
                Saved
                <span className="badge badge-blood" style={{ marginLeft: "6px" }}>{savedCount}</span>
              </button>
              {/* Compatible-donor toggle (only meaningful when a blood type is selected) */}
              <button
                className={`toggle-btn ${includeCompatible ? "on" : ""}`}
                onClick={() => setIncludeCompatible(!includeCompatible)}
                disabled={selectedGroup === "All"}
                aria-pressed={includeCompatible}
              >
                Include Compatible
              </button>
            </div>
          </div>

          {/* Quick city chips */}
          {topCities.length > 0 && (
            <div className="city-chips" role="group" aria-label="Quick city filters">
              <span className="pills-label">City:</span>
              {topCities.map((city) => {
                const active = searchCity.toLowerCase() === city.toLowerCase();
                return (
                  <button
                    key={city}
                    type="button"
                    className={`pill ${active ? "active" : ""}`}
                    aria-pressed={active}
                    onClick={() => setSearchCity(active ? "" : city)}
                  >
                    {city}
                  </button>
                );
              })}
            </div>
          )}

          {/* Blood type pills */}
          <div className="blood-pills" role="group" aria-label="Filter by blood type">
            <span className="pills-label">Type:</span>
            {BLOOD_GROUPS.map((bg) => {
              const count = availableByGroup[bg];
              const spoken = bg === "All" ? "All blood types" : bg.replace("+", " positive").replace("-", " negative");
              return (
                <button
                  key={bg}
                  className={`pill ${selectedGroup === bg ? "active" : ""}`}
                  onClick={() => {
                    setSelectedGroup(bg);
                    if (bg === "All") setIncludeCompatible(false);
                  }}
                  aria-pressed={selectedGroup === bg}
                  aria-label={loading ? spoken : `${spoken}, ${count} ${count === 1 ? "donor" : "donors"} available`}
                >
                  {bg}
                  {!loading && <span className="pill-count" aria-hidden="true">{count}</span>}
                </button>
              );
            })}
          </div>

          {/* Results info */}
          <div className="results-bar" style={{ marginTop: "14px" }}>
            <p className="results-text">
              Showing <strong>{filtered.length}</strong> of {donors.length} donors
              {selectedGroup !== "All" && <> · Blood type <strong>{selectedGroup}</strong>{includeCompatible && <> (incl. compatible)</>}</>}
              {cityQuery && <> · City contains <strong>"{cityQuery}"</strong></>}
              {showAvailOnly && <> · <strong>Available only</strong></>}
              {showRequestedOnly && <> · <strong>Requested only</strong></>}
              {showSavedOnly && <> · <strong>Saved only</strong></>}
            </p>
            {(selectedGroup !== "All" || searchCity || showAvailOnly || showRequestedOnly || showSavedOnly || includeCompatible) && (
              <button className="btn btn-ghost" style={{ padding: "5px 14px", fontSize: "12px" }} onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="donors-section">
        <div className="container">
          <div className="donor-grid">
            {loading ? (
              Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)
            ) : filtered.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">🔍</span>
                <h3>No donors found</h3>
                <p>Try a different blood type or city to find donors near you.</p>
                <div className="empty-state-actions">
                  {searchCity && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setSearchCity("")}
                    >
                      Search All Cities
                    </button>
                  )}
                  {selectedGroup !== "All" && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setSelectedGroup("All")}
                    >
                      All Blood Types
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={clearFilters}
                  >
                    Clear all filters
                  </button>
                </div>
              </div>
            ) : (
              filtered.map((donor, i) => (
                <DonorCard
                  key={donor.id}
                  donor={donor}
                  onRequest={requestDonor}
                  onCancel={cancelRequest}
                  onViewDetails={setSelectedDonor}
                  isSaved={savedIds.includes(donor.id)}
                  onToggleSave={toggleSaveDonor}
                  style={{ animationDelay: `${Math.min(i * 35, 280)}ms` }}
                />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedDonor && (
        <DonorModal
          donor={donors.find((d) => d.id === selectedDonor.id) || selectedDonor}
          onClose={() => setSelectedDonor(null)}
          onRequest={(id) => { requestDonor(id); setSelectedDonor(null); }}
          onCancel={cancelRequest}
        />
      )}
    </div>
  );
}
