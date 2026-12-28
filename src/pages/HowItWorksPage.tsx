import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Tell us your dream.",
    description:
      "Enter any destination in the world along with your dates or ideal trip length, preferred currency, total budget, travel companions, and up to four travel styles.",
  },
  {
    number: "02",
    title: "Let AI create your itinerary.",
    description:
      "DREAMTRIP AI organizes each day geographically around realistic pacing—pairing morning highlights, neighborhood dining, quiet cultural stops, stay areas, and estimated expenses.",
  },
  {
    number: "03",
    title: "Pack your bags and explore.",
    description:
      "Save itineraries to your workspace, fine-tune individual days with custom prompts, track your packing list, and download a crisp PDF to carry offline anywhere.",
  },
];

const FAQS = [
  {
    q: "Are the budget numbers and prices live booking quotes?",
    a: "No. Every cost inside DREAMTRIP AI is an estimated planning range intended to help you organize your trip realistically. We never invent fake flight availability, hotel room inventories, or booking confirmation numbers—please verify live fares and opening hours before booking.",
  },
  {
    q: "Can I adjust a single day after generating my itinerary?",
    a: "Yes. Open any generated itinerary, select a day, and click 'Adjust this day' to request changes such as a slower pace, vegetarian dining spots, indoor rainy-day ideas, or quieter neighborhoods.",
  },
  {
    q: "How does PDF export work?",
    a: "Click 'Download PDF' on any itinerary page to generate a cleanly formatted multi-page travel document with daily schedules, estimated category expenses, recommended stay neighborhoods, and essential travel tips—all created directly in your browser.",
  },
  {
    q: "Where are my saved trips and account stored?",
    a: "During this MVP release, saved itineraries, packing checklists, and local account profiles are stored directly in your browser so you can plan immediately with no friction. The architecture is prepared for cloud sync and authentication in upcoming releases.",
  },
];

export function HowItWorksPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 pb-24">
      <div className="mx-auto max-w-[1160px] px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold tracking-[0.12em] text-[#B9975B]">
            HOW IT WORKS
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3rem)] font-bold tracking-[-0.025em] text-[#142B45]">
            Your journey starts in three simple steps.
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-[#64748B]">
            Thoughtful AI planning built to save hours of research while keeping you fully in control of pace, budget, and bookings.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.number} className="rounded-[24px] bg-white p-8 shadow-card">
              <span className="font-display text-[15px] font-bold tracking-[0.08em] text-[#B9975B] tabular-nums">
                {step.number}
              </span>
              <h2 className="mt-5 font-display text-[22px] font-bold text-[#142B45]">
                {step.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#64748B]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <section className="mt-20">
          <h2 className="font-display text-[28px] font-bold tracking-tight text-[#142B45]">
            Frequently asked questions
          </h2>
          <div className="mt-6 divide-y divide-[#142B45]/10 rounded-[24px] bg-white px-6 shadow-card sm:px-8">
            {FAQS.map((faq, idx) => {
              const open = openIdx === idx;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    aria-expanded={open}
                  >
                    <span className="font-display text-[17px] font-semibold text-[#142B45]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#64748B]">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-[#0E1B2C] p-9 text-white sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-[26px] font-bold">Ready to plan your next trip?</h2>
            <p className="mt-1.5 text-[15px] text-white/75">
              Start with your destination and preferred budget—your draft takes seconds.
            </p>
          </div>
          <Link
            to="/planner"
            className="inline-flex items-center gap-2 rounded-full bg-[#0E1B2C] px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-[#192D48] transition-colors shrink-0 whitespace-nowrap"
          >
            <span>Open trip planner</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
