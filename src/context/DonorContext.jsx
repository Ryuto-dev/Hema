import React, { useEffect, useState, useCallback } from "react";
import { addToast } from "../utils/toast";
import { playSuccessChime } from "../utils/feedback";
import { DonorContext } from "./context";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const SAVED_DONORS_KEY = "hema-saved-donors";

function readSavedIds() {
  try {
    const parsed = JSON.parse(localStorage.getItem(SAVED_DONORS_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function DonorProvider({ children }) {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savedIds, setSavedIds] = useState(readSavedIds);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_DONORS_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [savedIds]);

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://jsonplaceholder.typicode.com/users", { signal: controller.signal })
      .then((r) => r.json())
      .then((data) => {
        const mapped = data.map((u) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          city: u.address.city,
          phone: u.phone,
          company: u.company.name,
          bloodGroup: BLOOD_GROUPS[Math.floor(Math.random() * BLOOD_GROUPS.length)],
          available: Math.random() > 0.3,
          requested: false,
          donationCount: Math.floor(Math.random() * 15) + 1,
          lastDonated: `${Math.floor(Math.random() * 11) + 1} months ago`,
        }));
        setDonors(mapped);
        setLoading(false);
        const avail = mapped.filter((d) => d.available).length;
        setTimeout(() => {
          addToast({ type: "info", title: "Donors loaded", message: `${avail} donors available in your area`, duration: 4000 });
        }, 700);
      })
      .catch((e) => {
        if (e.name !== "AbortError") {
          setLoading(false);
          addToast({ type: "error", title: "Failed to load donors", message: "Please refresh the page.", duration: 6000 });
        }
      });
    return () => controller.abort();
  }, []);

  const requestDonor = useCallback((id) => {
    const donor = donors.find((d) => d.id === id);
    if (!donor || !donor.available || donor.requested) return;
    setDonors((prev) => prev.map((d) => d.id === id ? { ...d, requested: true } : d));
    // Sensory confirmation that the dispatch went out: a soft chime and a
    // 15 ms pulse, both silently skipped where unsupported (#67).
    playSuccessChime();
    addToast({ type: "success", title: "Request sent!", message: `Demonstration request to ${donor.name} recorded.`, duration: 4500 });
  }, [donors]);

  const cancelRequest = useCallback((id) => {
    const donor = donors.find((d) => d.id === id);
    setDonors((prev) => prev.map((d) => (d.id === id ? { ...d, requested: false } : d)));
    addToast({ type: "info", title: "Request cancelled", message: `Request to ${donor?.name} withdrawn.`, duration: 3500 });
  }, [donors]);

  const toggleSaveDonor = useCallback((id) => {
    const donor = donors.find((d) => d.id === id);
    const isSaved = savedIds.includes(id);
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    addToast(isSaved
      ? { type: "info", title: "Removed from saved", message: `${donor?.name ?? "Donor"} removed from your shortlist.`, duration: 3000 }
      : { type: "success", title: "Donor saved", message: `${donor?.name ?? "Donor"} added to your shortlist.`, duration: 3000 });
  }, [donors, savedIds]);

  const addDonor = useCallback((donorData) => {
    const newDonor = {
      id: Date.now(),
      name: donorData.name.trim(),
      email: donorData.email.trim(),
      city: donorData.city,
      phone: donorData.phone.trim(),
      company: "Community Volunteer",
      bloodGroup: donorData.bloodGroup,
      available: donorData.availability === "available",
      requested: false,
      donationCount: 0,
      lastDonated: "New donor",
    };
    setDonors((prev) => [newDonor, ...prev]);
  }, []);

  return (
    <DonorContext.Provider value={{ donors, loading, requestDonor, cancelRequest, addDonor, savedIds, toggleSaveDonor }}>
      {children}
    </DonorContext.Provider>
  );
}

