import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TRAVEL_GUIDES, getGuideBySlug } from "@/src/data/guides";
import { getDestinationBySlug } from "@/src/data/destinations";
import { MediaImage } from "@/src/components/MediaImage";
import { GuideCard } from "@/src/components/GuideCard";

export function GuideDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;

  if (!guide) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] pt-32 pb-24 px-6 text-center">
        <h1 className="font-display text-[32px] font-bold text-[#142B45]">
          Guide not found
        </h1>
        <Link
          to="/guides"
          className="mt-6 inline-block rounded-full bg-[#0E1B2C] px-6 py-3 text-[14px] font-semibold text-white"
        >
          Back to travel guides
        </Link>
      </div>
    );
  }

  const relatedDest = guide.suggestedDestinationSlug
    ? getDestinationBySlug(guide.suggestedDestinationSlug)
    : undefined;
  const moreGuides = TRAVEL_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 2);

  return (
    <article className="min-h-screen bg-[#FAF7F2] pt-24 pb-24">
      <div className="mx-auto max-w-[960px] px-6 lg:px-8">
        <Link
          to="/guides"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#64748B] hover:text-[#142B45] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All travel guides</span>
        </Link>

        <header className="mt-7">
          <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#64748B]">
            <span className="text-[#B9975B]">{guide.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{guide.readingTime}</span>
            <span aria-hidden="true">·</span>
            <span>{guide.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>By {guide.author}</span>
          </div>
          <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#142B45]">
            {guide.title}
          </h1>
          <p className="mt-5 text-[18px] leading-relaxed text-[#64748B]">
            {guide.excerpt}
          </p>
        </header>

        <div className="mt-9 overflow-hidden rounded-[28px] shadow-soft aspect-[16/9]">
          <MediaImage
            src={guide.coverImage}
            alt={guide.title}
            priority
            fallbackTitle={guide.category}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mx-auto mt-12 max-w-[68ch] space-y-10">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-[25px] font-bold tracking-tight text-[#142B45]">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-[16.5px] leading-[1.78] text-[#142B45]/85">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {section.callout && (
                <div className="mt-6 rounded-2xl bg-[#F1EBDD]/75 p-6 text-[15px] leading-relaxed text-[#142B45]">
                  {section.callout}
                </div>
              )}
            </section>
          ))}
        </div>

        {relatedDest && (
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[24px] bg-[#0E1B2C] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.08em] text-[#DFD2B8]/80">
                INSPIRED TO GO?
              </p>
              <h3 className="mt-1.5 font-display text-[24px] font-bold">
                Create a personalized {relatedDest.name} itinerary
              </h3>
              <p className="mt-1 text-[14px] text-white/75">
                Tailor dates, budget, and travel style in seconds.
              </p>
            </div>
            <Link
              to={`/planner?destination=${encodeURIComponent(
                `${relatedDest.name}, ${relatedDest.country}`
              )}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#0E1B2C] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#192D48] transition-colors shrink-0 whitespace-nowrap"
            >
              <span>Plan {relatedDest.name}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

        <section className="mt-20 border-t border-[#142B45]/10 pt-14">
          <h2 className="font-display text-[24px] font-bold text-[#142B45]">
            Continue reading
          </h2>
          <div className="mt-7 grid gap-7 md:grid-cols-2">
            {moreGuides.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
