import React, { useCallback, useEffect, useRef, useState } from "react";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { Link } from "react-router-dom";
import { ChevronDown, Droplets, Heart } from "lucide-react";
import WaveBackground from "../components/WaveBackground";
import CompatibilityModal from "../components/CompatibilityModal";
import EmergencyBanner from "../components/EmergencyBanner";
import { buildFaqSchema } from "../utils/faqSchema";
import EligibilityCheck from "../components/EligibilityCheck";

const steps = [
  {
    num: "1",
    title: "Search for a Donor",
    desc: "Start by visiting our Find Donors page. Use the blood type filter pills to narrow down donors to your required blood group. Use the city search to find donors near you. You'll instantly see a live grid of registered donors sorted by availability.",
  },
  {
    num: "2",
    title: "Review Donor Profiles",
    desc: "Click on any donor card to view their full profile - blood type, city, donation history, current availability, and status. Each profile shows whether the donor has already been contacted or is ready to respond.",
  },
  {
    num: "3",
    title: "Send a Request",
    desc: "Hit the 'Request Donor' button to dispatch an in-browser request. In this demonstration application, requests update the local session state with instant confirmation toast feedback without dispatching real-world alerts.",
  },
  {
    num: "4",
    title: "Coordinate the Donation",
    desc: "In a live deployment, the donor connects with you directly to arrange the donation at a mutually convenient hospital or blood bank. Hema facilitates the connection - the rest is handled with warmth and care by both parties.",
  },
  {
    num: "5",
    title: "Register as a Donor Yourself",
    desc: "Want to give back? Register your profile on our 'Become a Donor' page. It takes under two minutes to test the registration workflow and explore donor readiness.",
  },
];

const faqs = [
  {
    q: "Is Hema free to use?",
    a: "Yes, completely free. Hema is a community platform and will always be free for donors and recipients.",
  },
  {
    q: "How is my privacy protected?",
    a: "Donor contact details (phone numbers and emails) are kept private and are never rendered on public profile cards or modal dialogs. The current application is a demonstration with simulated donor data.",
  },
  {
    q: "How often can I donate blood?",
    a: "Whole blood can be donated every 56 days (8 weeks). Platelets can be donated up to 24 times per year. Plasma every 28 days.",
  },
  {
    q: "What are the basic eligibility requirements?",
    a: "Generally: age 18-65, weight above 50 kg, haemoglobin above 12.5 g/dL, no recent illness, tattoos, or surgeries. Your local blood bank will conduct a full screening before each donation.",
  },
  {
    q: "What should I do on the day of my donation?",
    a: "Drink at least 500ml (2 glasses) of water before your appointment, eat a healthy meal rich in iron (avoid fatty foods right before donating), get 7-8 hours of sleep, and avoid strenuous exercise or alcohol for 24 hours prior. Wear comfortable clothing with sleeves that roll up easily.",
  },
  {
    q: "Can I update my availability status?",
    a: "Yes. After registration you can update your availability at any time. This immediately reflects in the donor directory so requestors see accurate information.",
  },
  {
    q: "What if I need blood urgently?",
    a: "Use the 'Available Only' filter on the donors page and search by your city. Select your blood type to narrow results. For real-world medical emergencies, always contact emergency medical services or your nearest hospital directly first.",
  },
];

export default function HowItWorksPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [compatOpen, setCompatOpen] = useState(false);
  const closeCompat = useCallback(() => setCompatOpen(false), []);
  const compatTriggerRef = useRef(null);

  useDocumentTitle("How It Works | HEMA - Blood Donor Finder", "Learn how HEMA connects patients with compatible blood donors, from searching to sending a request.");

  // FAQPage structured data for rich search snippets. The tag is mounted
  // here and removed on unmount, so it never duplicates across navigations.
  useEffect(() => {
    if (typeof document === "undefined") return;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-schema", "hema-faq");
    script.textContent = JSON.stringify(buildFaqSchema(faqs));
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);
  return (
    <div className="page-wrapper">
      <div className="container" style={{ marginTop: 16 }}>
        <EmergencyBanner />
      </div>

      {/* Page Hero */}
      <section className="page-hero">
        <WaveBackground variant="subtle" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <span className="page-hero-eyebrow">
            <Heart size={11} fill="currentColor" style={{ display: "inline" }} /> Process
          </span>
          <h1 className="page-hero-title">How Hema Works</h1>
          <p className="page-hero-sub">
            From searching for a donor to making a life-saving connection - here's exactly
            how it works, step by step.
          </p>
        </div>
      </section>

      {/* Eligibility Quick-Check */}
      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="section-header">
            <span className="section-eyebrow">Quick-Check</span>
            <h2 className="section-title">Am I eligible to donate today?</h2>
          </div>
          <EligibilityCheck />
        </div>
      </section>

      {/* Steps + Sidebar */}
      <section className="section">
        <div className="container">
          <div className="hiw-layout">
            {/* Steps */}
            <div className="hiw-steps">
              {steps.map((s) => (
                <div className="hiw-step" key={s.num}>
                  <div className="hiw-num">{s.num}</div>
                  <div className="hiw-content">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="hiw-sidebar">
              <div className="card-base">
                <span style={{ fontSize: "32px", marginBottom: "16px", display: "block" }}>🩸</span>
                <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-primary)", marginBottom: "10px" }}>
                  Need blood now?
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-secondary)", marginBottom: "20px", lineHeight: 1.65 }}>
                  Search our directory of available donors filtered by your blood type and city.
                </p>
                <Link
                  to="/donors"
                  className="btn btn-primary"
                  style={{ width: "100%", padding: "12px", justifyContent: "center", fontSize: "14px" }}
                >
                  Find a Donor
                </Link>
              </div>

              <div className="card-base">
                <span style={{ fontSize: "32px", marginBottom: "16px", display: "block" }}>❤️</span>
                <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-primary)", marginBottom: "10px" }}>
                  Want to donate?
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-secondary)", marginBottom: "20px", lineHeight: 1.65 }}>
                  Join our network of community donors. Registration takes under two minutes.
                </p>
                <Link
                  to="/become-donor"
                  className="btn btn-secondary"
                  style={{ width: "100%", padding: "12px", justifyContent: "center", fontSize: "14px" }}
                >
                  Register as Donor
                </Link>
              </div>

              <div className="card-base">
                <Droplets
                  size={32}
                  aria-hidden="true"
                  style={{ color: "var(--color-primary)", marginBottom: "16px", display: "block" }}
                />
                <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-primary)", marginBottom: "10px" }}>
                  Who can you donate to?
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-secondary)", marginBottom: "20px", lineHeight: 1.65 }}>
                  See which blood types you can give to and receive from.
                </p>
                <button
                  ref={compatTriggerRef}
                  type="button"
                  className="btn btn-ghost"
                  aria-haspopup="dialog"
                  onClick={() => setCompatOpen(true)}
                  style={{ width: "100%", padding: "12px", justifyContent: "center", fontSize: "14px" }}
                >
                  Check Compatibility
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="how-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Common Questions</span>
            <h2 className="section-title">Frequently asked questions</h2>
          </div>

          <div className="faq-list" style={{ maxWidth: "720px", margin: "0 auto" }}>
            {faqs.map((f, i) => (
              <div className={`faq-item ${openFaq === i ? "open" : ""}`} key={i}>
                <button
                  className="faq-question"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  {f.q}
                  <ChevronDown size={18} className="faq-chevron" />
                </button>
                {openFaq === i && (
                  <div className="faq-answer">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-strip">
        <div className="container">
          <h2>Ready to get started?</h2>
          <p>Find a donor in seconds or join our network - it's free, fast, and life-saving.</p>
          <div className="cta-strip-actions">
            <Link to="/donors"       className="btn btn-cta-white">Find a Donor</Link>
            <Link to="/become-donor" className="btn btn-cta-outline">Become a Donor</Link>
          </div>
        </div>
      </section>

      {compatOpen && <CompatibilityModal onClose={closeCompat} returnFocusRef={compatTriggerRef} />}
    </div>
  );
}
