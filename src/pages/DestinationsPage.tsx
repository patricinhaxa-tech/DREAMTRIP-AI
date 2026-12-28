import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { DESTINATIONS } from "@/src/data/destinations";
import type { TravelStyle } from "@/src/types/travel";
import { DestinationCard } from "@/src/components/DestinationCard";

const REGIONS = ["All", "Europe", "Asia", "Middle East", "Indian Ocean", "Africa"] as const;
const STYLES: Array<"All" | TravelStyle> = [
  "All",
  "Relaxation",
  "Cultural",
  "Romantic",
  "Nature",
  "Luxury",
  "Food & Experiences",
  "Adventure",
];

interface DestinationsPageProps {
  mode?: "explore" | "destinations";
}

export function DestinationsPage({ mode = "destinations" }: DestinationsPageProps) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("All");
  const [style, setStyle] = useState<(typeof STYLES)[number]>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESTINATIONS.filter((dest) => {
      const matchesQuery =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.country.toLowerCase().includes(q) ||
        dest.shortDescription.toLowerCase().includes(q);
      const matchesRegion = region === "All" || dest.region === region;
      const matchesStyle = style === "All" || dest.styles.includes(style);
      return matchesQuery && matchesRegion && matchesStyle;
    });
  }, [query, region, style]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 pb-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold tracking-[0.12em] text-[#B9975B]">
            {mode === "explore" ? "EXPLORE WORLDWIDE" : "CURATED DESTINATIONS"}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3rem)] font-bold tracking-[-0.025em] text-[#142B45]">
            {mode === "explore"
              ? "Discover places worth slowing down for."
              : "Explore the world, your way."}
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-[#64748B]">
            Browse curated destination notes, realistic estimated budgets, and best seasonal windows—then send any city straight into the AI trip planner.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="mt-10 rounded-3xl bg-white p-5 shadow-card border border-[#142B45]/6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cities or countries…"
                className="w-full rounded-2xl border border-[#142B45]/12 bg-[#FAF7F2] py-3 pl-11 pr-4 text-[14px] text-[#142B45] placeholder:text-[#64748B] focus:border-[#B9975B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by region">
              {REGIONS.map((item) => {
                const active = region === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setRegion(item)}
                    className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? "bg-[#0E1B2C] text-white"
                        : "bg-[#F5F6F8] text-[#64748B] hover:text-[#142B45]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#142B45]/6 pt-4">
            <span className="mr-1 text-[12px] font-medium text-[#64748B]">Travel style:</span>
            {STYLES.map((item) => {
              const active = style === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setStyle(item)}
                  className={`rounded-lg px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? "bg-[#EFE8DB] text-[#B9975B]"
                      : "text-[#64748B] hover:bg-[#F5F6F8] hover:text-[#142B45]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="mt-14 rounded-3xl bg-white p-14 text-center shadow-card">
            <h2 className="font-display text-[22px] font-bold text-[#142B45]">
              No matching curated destinations
            </h2>
            <p className="mt-2 text-[15px] text-[#64748B]">
              You can still plan a custom trip anywhere in the world inside our AI trip planner.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setRegion("All");
                  setStyle("All");
                }}
                className="rounded-full border border-[#142B45]/15 px-5 py-2.5 text-[14px] font-medium text-[#142B45] cursor-pointer"
              >
                Reset filters
              </button>
              <Link
                to={`/planner${query.trim() ? `?destination=${encodeURIComponent(query.trim())}` : ""}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0E1B2C] px-6 py-2.5 text-[14px] font-semibold text-white"
              >
                <span>Plan custom trip</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
