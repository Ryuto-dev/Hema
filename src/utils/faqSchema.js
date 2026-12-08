// FAQPage Schema.org structured data built from the same FAQ array the
// accordion on HowItWorksPage renders, so the JSON-LD and the visible
// questions can never drift apart (issue #207).
export function buildFaqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
