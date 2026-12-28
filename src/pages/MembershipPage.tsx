import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const TIERS = [
  {
    name: "Explorer",
    label: "COMPLIMENTARY",
    description:
      "Immediate access to intelligent itinerary drafting, curated destination notes, and downloadable PDF trip plans.",
    features: [
      "Personalized multi-day itinerary planning",
      "Estimated category budgets in 7 currencies",
      "Clean PDF & print exports",
      "Local workspace trip saving",
    ],
    ctaLabel: "Start Planning",
    ctaTo: "/planner",
    dark: false,
  },
  {
    name: "Private Atelier",
    label: "BY REQUEST",
    description:
      "For travelers who want AI-paced drafts paired with dedicated human refinement, private transfer logic, and bespoke villa sourcing guidance.",
    features: [
      "Everything in Explorer membership",
      "Tailored multi-base coastal & island routing",
      "Dining, wine grove & private boat notes",
      "Priority concierge inquiry response",
    ],
    ctaLabel: "Request Introduction",
    ctaTo: "/contact",
    dark: true,
  },
];

export function MembershipPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-20 pb-24">
      <div className="mx-auto max-w-[1160px] px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9975B]">
            MEMBERSHIP
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,4vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#0E1B2C]">
            Travel, thoughtfully curated from first draft to return.
          </h1>
          <p className="mt-5 text-[16px] leading-relaxed text-[#5C636C]">
            Whether you plan independently with our intelligent concierge or prefer human-refined guidance for milestone escapes, DREAMTRIP AI adapts to your rhythm.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col rounded-[26px] p-9 lg:p-11 shadow-soft ${
                tier.dark
                  ? "bg-[#0E1B2C] text-[#F4EFE7]"
                  : "border border-[#DDD4C6] bg-[#F4EFE7] text-[#0E1B2C]"
              }`}
            >
              <p
                className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                  tier.dark ? "text-[#B9975B]" : "text-[#8A7345]"
                }`}
              >
                {tier.label}
              </p>
              <h2 className="mt-3 font-display text-[36px] font-medium leading-none tracking-[-0.01em]">
                {tier.name}
              </h2>
              <p
                className={`mt-4 text-[15px] leading-relaxed ${
                  tier.dark ? "text-[#F4EFE7]/75" : "text-[#5C636C]"
                }`}
              >
                {tier.description}
              </p>

              <ul
                className={`mt-8 space-y-3.5 border-t pt-7 text-[14.5px] ${
                  tier.dark
                    ? "border-[#F4EFE7]/15 text-[#F4EFE7]/88"
                    : "border-[#DDD4C6] text-[#16202C]"
                }`}
              >
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B9975B]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={tier.ctaTo}
                className={`mt-10 inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-medium transition-colors ${
                  tier.dark
                    ? "bg-[#F4EFE7] text-[#0E1B2C] hover:bg-white"
                    : "bg-[#0E1B2C] text-[#F4EFE7] hover:bg-[#192D48]"
                }`}
              >
                <span>{tier.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
