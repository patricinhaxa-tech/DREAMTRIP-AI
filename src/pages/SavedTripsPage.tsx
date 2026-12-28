import { Link } from "react-router-dom";
import { ArrowRight, Download, Trash2, Compass } from "lucide-react";
import type { Itinerary } from "@/src/types/travel";
import { SAMPLE_ITINERARIES } from "@/src/data/sampleItineraries";
import { formatMoney } from "@/src/services/currencyService";
import { exportItineraryToPdf } from "@/src/services/pdfExportService";
import { MediaImage } from "@/src/components/MediaImage";
import { EditorialDestinationArt } from "@/src/components/EditorialDestinationArt";

interface SavedTripsPageProps {
  trips: Itinerary[];
  onDelete: (id: string) => void;
}

export function SavedTripsPage({ trips, onDelete }: SavedTripsPageProps) {
  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 pb-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.12em] text-[#B9975B]">
              YOUR WORKSPACE
            </p>
            <h1 className="mt-2 font-display text-[clamp(2rem,3.5vw,2.9rem)] font-bold tracking-[-0.025em] text-[#142B45]">
              Saved Trips
            </h1>
            <p className="mt-2 text-[15px] text-[#64748B]">
              Revisit, adjust, or export PDF copies of your personalized itineraries.
            </p>
          </div>
          <Link
            to="/planner"
            className="inline-flex items-center gap-2 rounded-full bg-[#0E1B2C] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#192D48] transition-colors shrink-0 whitespace-nowrap"
          >
            <span>Plan a new trip</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {trips.length === 0 ? (
          <div className="mt-12 rounded-[28px] bg-white p-12 text-center shadow-card">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFE8DB] text-[#B9975B]">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-[22px] font-bold text-[#142B45]">
              No saved itineraries yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[15px] text-[#64748B]">
              Generate your first personalized itinerary or preview our curated Kyoto sample to see how day-by-day planning works.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/planner"
                className="rounded-full bg-[#0E1B2C] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#192D48]"
              >
                Create my first trip
              </Link>
              <Link
                to={`/itineraries/${SAMPLE_ITINERARIES[0].id}`}
                className="rounded-full border border-[#142B45]/15 px-6 py-3 text-[14px] font-medium text-[#142B45] hover:bg-[#F5F6F8]"
              >
                Open sample Kyoto trip
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {trips.map((trip) => (
              <div
                key={trip.id}
                className="flex flex-col overflow-hidden rounded-[22px] bg-white shadow-card"
              >
                <Link to={`/itineraries/${trip.id}`} className="block aspect-[16/10] overflow-hidden bg-[#0E1B2C]">
                  {trip.heroImage ? (
                    <MediaImage
                      src={trip.heroImage}
                      alt={trip.destination}
                      fallbackTitle={trip.destination}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  ) : trip.artworkVariant ? (
                    <EditorialDestinationArt variant={trip.artworkVariant} className="h-full w-full" />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#142B45] to-[#2F5D8C] font-display text-lg font-semibold text-white">
                      {trip.destination}
                    </div>
                  )}
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-[12px] text-[#64748B]">
                    <span>
                      {trip.destination}, {trip.country}
                    </span>
                    <span className="tabular-nums">{trip.days.length} days</span>
                  </div>
                  <Link
                    to={`/itineraries/${trip.id}`}
                    className="mt-1.5 font-display text-[19px] font-bold text-[#142B45] hover:text-[#B9975B] transition-colors"
                  >
                    {trip.title}
                  </Link>
                  <p className="mt-2 text-[13px] tabular-nums text-[#64748B]">
                    {trip.request.travelers} · Est.{" "}
                    {formatMoney(trip.totalEstimatedCost, trip.currency)}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-[#142B45]/8 pt-4 mt-5">
                    <Link
                      to={`/itineraries/${trip.id}`}
                      className="text-[13px] font-semibold text-[#B9975B] hover:underline"
                    >
                      Open itinerary
                    </Link>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => exportItineraryToPdf(trip)}
                        title="Download PDF"
                        aria-label={`Download ${trip.title} PDF`}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#64748B] hover:bg-[#EFE8DB] hover:text-[#B9975B] transition-colors cursor-pointer"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(trip.id)}
                        title="Delete trip"
                        aria-label={`Delete ${trip.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#64748B] hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Always-available curated sample */}
        <section className="mt-16 border-t border-[#142B45]/10 pt-12">
          <h2 className="font-display text-[20px] font-bold text-[#142B45]">
            Sample reference template
          </h2>
          <div className="mt-5 max-w-md">
            {SAMPLE_ITINERARIES.map((sample) => (
              <Link
                key={sample.id}
                to={`/itineraries/${sample.id}`}
                className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-card hover:shadow-nav transition-all"
              >
                <div>
                  <p className="text-[12px] font-medium text-[#B9975B]">
                    Sample · {sample.destination}, {sample.country}
                  </p>
                  <p className="mt-1 font-display text-[17px] font-bold text-[#142B45]">
                    {sample.title}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#64748B] shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
