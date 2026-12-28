import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Destination } from "@/src/types/travel";
import { MediaImage } from "./MediaImage";
import { EditorialDestinationArt } from "./EditorialDestinationArt";

interface DestinationCardProps {
  destination: Destination;
  aspectClass?: string;
}

export function DestinationCard({
  destination,
  aspectClass = "aspect-[4/3]",
}: DestinationCardProps) {
  return (
    <Link
      to={`/destinations/${destination.slug}`}
      className="group flex flex-col overflow-hidden rounded-[22px] border border-[#DDD4C6]/80 bg-[#F7F3EC] shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
    >
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        {destination.image ? (
          <MediaImage
            src={destination.image}
            alt={`${destination.name}, ${destination.country}`}
            fallbackTitle={destination.name}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : destination.artworkVariant ? (
          <EditorialDestinationArt
            variant={destination.artworkVariant}
            className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : null}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0E1B2C]/30 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#7D6C4A]">
          <span>{destination.country}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{destination.recommendedDays}</span>
        </div>

        <h3 className="mt-1.5 font-display text-[28px] font-medium leading-tight tracking-[-0.01em] text-[#0E1B2C]">
          {destination.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-[#5C636C]">
          {destination.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-[#DDD4C6] pt-4 mt-5">
          <span className="tabular-nums text-[12.5px] font-medium text-[#16202C]">
            {destination.estimatedBudgetRange}
          </span>
          <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0E1B2C] transition-transform duration-200 group-hover:translate-x-0.5 whitespace-nowrap shrink-0">
            Explore
            <ArrowRight className="h-3.5 w-3.5 text-[#B9975B]" />
          </span>
        </div>
      </div>
    </Link>
  );
}
