import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Wallet, Compass } from "lucide-react";
import { getDestinationBySlug } from "@/src/data/destinations";
import { MediaImage } from "@/src/components/MediaImage";
import { EditorialDestinationArt } from "@/src/components/EditorialDestinationArt";

export function DestinationDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const destination = slug ? getDestinationBySlug(slug) : undefined;

  if (!destination) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] pt-32 pb-24 px-6 text-center">
        <h1 className="font-display text-[32px] font-bold text-[#142B45]">
          Destination not found
        </h1>
        <p className="mt-3 text-[#64748B]">
          Browse our destination collection or plan any city directly with AI.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            to="/destinations"
            className="rounded-full border border-[#142B45]/15 px-6 py-3 text-[14px] font-medium text-[#142B45]"
          >
            All destinations
          </Link>
          <Link
            to="/planner"
            className="rounded-full bg-[#0E1B2C] px-6 py-3 text-[14px] font-semibold text-white"
          >
            Open planner
          </Link>
        </div>
      </div>
    );
  }

  const plannerUrl = `/planner?destination=${encodeURIComponent(
    `${destination.name}, ${destination.country}`
  )}&style=${encodeURIComponent(destination.styles[0])}&budget=${destination.sampleBudgetUsd}`;

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-24 pb-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Link
          to="/destinations"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#64748B] hover:text-[#142B45] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to destinations</span>
        </Link>

        {/* Hero Banner */}
        <div className="mt-6 overflow-hidden rounded-[28px] bg-white shadow-soft">
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:col-span-7 lg:min-h-[420px]">
              {destination.image ? (
                <MediaImage
                  src={destination.image}
                  alt={`${destination.name}, ${destination.country}`}
                  priority
                  fallbackTitle={destination.name}
                  className="h-full w-full object-cover"
                />
              ) : destination.artworkVariant ? (
                <EditorialDestinationArt
                  variant={destination.artworkVariant}
                  className="h-full w-full"
                />
              ) : null}
            </div>

            <div className="flex flex-col justify-center p-8 lg:col-span-5 lg:p-11">
              <p className="text-[12px] font-semibold tracking-[0.08em] text-[#B9975B]">
                {destination.region} · {destination.country}
              </p>
              <h1 className="mt-2 font-display text-[clamp(2rem,3.5vw,2.9rem)] font-bold tracking-[-0.025em] text-[#142B45]">
                {destination.name}
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-[#64748B]">
                {destination.fullDescription}
              </p>

              <div className="mt-6 space-y-2.5 border-t border-[#142B45]/8 pt-5 text-[14px]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-[#64748B]">
                    <Calendar className="h-4 w-4 text-[#B9975B]" />
                    Best season
                  </span>
                  <span className="font-medium text-[#142B45]">
                    {destination.bestTimeToVisit}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-[#64748B]">
                    <Compass className="h-4 w-4 text-[#B9975B]" />
                    Ideal stay
                  </span>
                  <span className="tabular-nums font-medium text-[#142B45]">
                    {destination.recommendedDays}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-[#64748B]">
                    <Wallet className="h-4 w-4 text-[#B9975B]" />
                    Typical budget
                  </span>
                  <span className="tabular-nums font-medium text-[#142B45]">
                    {destination.estimatedBudgetRange}
                  </span>
                </div>
              </div>

              <Link
                to={plannerUrl}
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#0E1B2C] px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#192D48] transition-colors"
              >
                <span>Plan a trip to {destination.name}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <section>
              <h2 className="font-display text-[24px] font-bold tracking-tight text-[#142B45]">
                Signature experiences
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {destination.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white p-6 shadow-card"
                  >
                    <h3 className="font-display text-[17px] font-bold text-[#142B45]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#64748B]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-[24px] font-bold tracking-tight text-[#142B45]">
                Neighborhoods worth basing in
              </h2>
              <div className="mt-5 divide-y divide-[#142B45]/8 rounded-2xl bg-white px-6 shadow-card">
                {destination.neighborhoods.map((area) => (
                  <div key={area.name} className="py-5">
                    <h3 className="font-display text-[17px] font-bold text-[#142B45]">
                      {area.name}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#64748B]">
                      {area.character}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl bg-white p-6 shadow-card">
              <h3 className="font-display text-[18px] font-bold text-[#142B45]">
                Estimated daily budgets
              </h3>
              <p className="mt-1 text-[12px] text-[#64748B]">
                Approximate planning figures per traveler (excluding long-haul flights).
              </p>
              <dl className="mt-5 space-y-3 text-[14px]">
                <div className="flex justify-between border-b border-[#142B45]/8 pb-2.5">
                  <dt className="text-[#64748B]">Thoughtful budget</dt>
                  <dd className="tabular-nums font-semibold text-[#142B45]">
                    {destination.dailyBudgets.budget}
                  </dd>
                </div>
                <div className="flex justify-between border-b border-[#142B45]/8 pb-2.5">
                  <dt className="text-[#64748B]">Mid-range comfort</dt>
                  <dd className="tabular-nums font-semibold text-[#142B45]">
                    {destination.dailyBudgets.midRange}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#64748B]">Refined luxury</dt>
                  <dd className="tabular-nums font-semibold text-[#142B45]">
                    {destination.dailyBudgets.luxury}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl bg-[#F1EBDD]/75 p-6">
              <h3 className="font-display text-[18px] font-bold text-[#142B45]">
                Local planning tips
              </h3>
              <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#142B45]/85">
                {destination.localTips.map((tip) => (
                  <li key={tip} className="border-t border-[#142B45]/10 pt-3 first:border-t-0 first:pt-0">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#0E1B2C] p-6 text-white">
              <h3 className="font-display text-[18px] font-bold">
                Build a custom {destination.name} plan
              </h3>
              <p className="mt-2 text-[14px] text-white/75">
                Adjust dates, budget, and travel style to generate a day-by-day itinerary with PDF export.
              </p>
              <Link
                to={plannerUrl}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0E1B2C] px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#192D48] transition-colors"
              >
                <span>Generate itinerary</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
