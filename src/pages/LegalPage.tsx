interface LegalPageProps {
  doc: "privacy" | "terms" | "cookies";
}

const LEGAL_COPY = {
  privacy: {
    eyebrow: "PRIVACY POLICY",
    title: "Privacy Policy",
    updated: "Updated December 2026",
    sections: [
      {
        heading: "Information handled in this workspace",
        body: "When you generate a travel itinerary, your trip preferences (destination, dates, budget, currency, travelers, and style preferences) are sent to our server endpoint solely to produce your itinerary. Saved itineraries, packing lists, and local preview account profiles remain in your browser storage.",
      },
      {
        heading: "No selling of personal travel plans",
        body: "DREAMTRIP AI does not sell personal travel requests, email addresses, or saved itineraries to third-party data brokers.",
      },
      {
        heading: "External services & future updates",
        body: "As optional cloud accounts, mapping services, or affiliate booking partners are introduced in future releases, this policy will be updated clearly prior to activation.",
      },
    ],
  },
  terms: {
    eyebrow: "TERMS OF SERVICE",
    title: "Terms of Service",
    updated: "Updated December 2026",
    sections: [
      {
        heading: "Planning guidance only",
        body: "Itineraries, neighborhood suggestions, transit notes, and estimated budgets produced by DREAMTRIP AI are informational planning tools. They do not represent live flight availability, hotel inventory, price guarantees, or confirmed travel bookings.",
      },
      {
        heading: "Verify details before traveling",
        body: "Always confirm official visa rules, health advisories, venue opening hours, seasonal conditions, and live fares with primary providers prior to departure.",
      },
      {
        heading: "Acceptable use",
        body: "You may save, print, and download personal PDF copies of itineraries created for your own trips. Automated scraping or abusive use of the itinerary generation endpoint is not permitted.",
      },
    ],
  },
  cookies: {
    eyebrow: "COOKIE POLICY",
    title: "Cookie Policy",
    updated: "Updated December 2026",
    sections: [
      {
        heading: "Essential browser storage",
        body: "DREAMTRIP AI uses lightweight browser local storage to remember your saved itineraries, packing checklist checkmarks, and optional local account session so your work persists across refreshes.",
      },
      {
        heading: "Advertising & analytics readiness",
        body: "No third-party advertising trackers or Google AdSense scripts are active in this MVP release. If optional analytics or ad placements are added later, appropriate consent controls will be presented first.",
      },
    ],
  },
};

export function LegalPage({ doc }: LegalPageProps) {
  const content = LEGAL_COPY[doc];

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 pb-24">
      <div className="mx-auto max-w-[780px] px-6 lg:px-8">
        <p className="text-[12px] font-semibold tracking-[0.12em] text-[#B9975B]">
          {content.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-bold tracking-[-0.025em] text-[#142B45]">
          {content.title}
        </h1>
        <p className="mt-2 text-[14px] text-[#64748B]">{content.updated}</p>

        <div className="mt-10 space-y-8 rounded-[24px] bg-white p-8 shadow-card sm:p-10">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-[20px] font-bold text-[#142B45]">
                {section.heading}
              </h2>
              <p className="mt-2.5 text-[15.5px] leading-[1.75] text-[#64748B]">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
