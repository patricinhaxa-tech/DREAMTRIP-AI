import { useState } from "react";
import { TRAVEL_GUIDES } from "@/src/data/guides";
import type { TravelGuide } from "@/src/types/travel";
import { GuideCard } from "@/src/components/GuideCard";

const CATEGORIES: Array<"All" | TravelGuide["category"]> = [
  "All",
  "Europe",
  "Tropical",
  "Budget",
  "Solo Travel",
];

export function GuidesPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const visible =
    category === "All"
      ? TRAVEL_GUIDES
      : TRAVEL_GUIDES.filter((g) => g.category === category);

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 pb-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold tracking-[0.12em] text-[#B9975B]">
            EDITORIAL GUIDES
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3rem)] font-bold tracking-[-0.025em] text-[#142B45]">
            Travel Inspiration & Guides
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-[#64748B]">
            Thoughtful essays, budgeting frameworks, and seasonal planning advice written for curious travelers.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0E1B2C] text-white"
                    : "bg-white text-[#64748B] shadow-sm hover:text-[#142B45]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {visible.map((guide, idx) => (
            <div
              key={guide.slug}
              className={idx === 0 && category === "All" ? "md:col-span-2" : ""}
            >
              <GuideCard guide={guide} featured={idx === 0 && category === "All"} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
