import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Bookmark } from "lucide-react";
import type { Itinerary, TravelStyle } from "@/src/types/travel";
import { TripPlannerForm } from "@/src/components/TripPlannerForm";
import { SAMPLE_ITINERARIES } from "@/src/data/sampleItineraries";
import { formatMoney } from "@/src/services/currencyService";

interface PlannerPageProps {
  savedTrips: Itinerary[];
}

export function PlannerPage({ savedTrips }: PlannerPageProps) {
  const [searchParams] = useSearchParams();
  const initialDestination = searchParams.get("destination") || "";
  const styleParam = searchParams.get("style") as TravelStyle | null;
  const budgetParam = Number(searchParams.get("budget"));

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 pb-24">
      <div className="mx-auto max-w-[1160px] px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold tracking-[0.12em] text-[#B9975B]">
            AI TRIP PLANNER
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3rem)] font-bold tracking-[-0.025em] text-[#142B45]">
            Design your ideal itinerary.
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-[#64748B]">
            Share your destination, budget, and travel style to build a complete day-by-day plan with neighborhood guidance, estimated expenses, and downloadable PDF output.
          </p>
        </div>

        <div className="mt-10">
          <TripPlannerForm
            initialDestination={initialDestination}
            initialStyle={styleParam || undefined}
            initialBudget={Number.isFinite(budgetParam) && budgetParam >= 100 ? budgetParam : 2200}
          />
        </div>

        {/* Saved or Sample Previews */}
        <div className="mt-16">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[22px] font-bold tracking-tight text-[#142B45]">
              {savedTrips.length > 0 ? "Your recent itineraries" : "Preview a sample itinerary"}
            </h2>
            {savedTrips.length > 0 && (
              <Link
                to="/trips"
                className="text-[14px] font-semibold text-[#B9975B] hover:text-[#8A6D39]"
              >
                View all
              </Link>
            )}
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(savedTrips.length > 0 ? savedTrips.slice(0, 3) : SAMPLE_ITINERARIES).map(
              (trip) => (
                <Link
                  key={trip.id}
                  to={`/itineraries/${trip.id}`}
                  className="group flex flex-col rounded-2xl bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-nav"
                >
                  <div className="flex items-center justify-between text-[12px] text-[#64748B]">
                    <span>
                      {trip.destination}, {trip.country}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Bookmark className="h-3.5 w-3.5 text-[#B9975B]" />
                      {trip.source === "sample" ? "Sample" : "Saved"}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-[18px] font-bold text-[#142B45] group-hover:text-[#B9975B] transition-colors">
                    {trip.title}
                  </h3>
                  <div className="mt-auto flex items-center justify-between border-t border-[#142B45]/8 pt-4 mt-5 text-[13px]">
                    <span className="tabular-nums text-[#64748B]">
                      {trip.days.length} days · Est. {formatMoney(trip.totalEstimatedCost, trip.currency)}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#B9975B]" />
                  </div>
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
