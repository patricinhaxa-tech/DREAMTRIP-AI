import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { TravelGuide } from "@/src/types/travel";
import { MediaImage } from "./MediaImage";

interface GuideCardProps {
  guide: TravelGuide;
  featured?: boolean;
}

export function GuideCard({ guide, featured = false }: GuideCardProps) {
  return (
    <Link
      to={`/guides/${guide.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#DDD4C6]/80 bg-[#F7F3EC] shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft ${
        featured ? "lg:grid lg:grid-cols-12" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden ${
          featured ? "aspect-[4/3] lg:aspect-auto lg:col-span-6 lg:h-full" : "aspect-[4/3]"
        }`}
      >
        <MediaImage
          src={guide.coverImage}
          alt={guide.title}
          fallbackTitle={guide.category}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div
        className={`flex flex-1 flex-col p-6 ${
          featured ? "lg:col-span-6 lg:justify-center lg:p-10" : ""
        }`}
      >
        <div className="flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#8A7345]">
          <span>{guide.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums text-[#5C636C]">{guide.readingTime}</span>
        </div>

        <h3
          className={`mt-2.5 font-display font-medium tracking-[-0.01em] text-[#0E1B2C] group-hover:text-[#7D653B] transition-colors ${
            featured ? "text-[32px] lg:text-[36px] leading-[1.12]" : "text-[24px] leading-[1.2]"
          }`}
        >
          {guide.title}
        </h3>

        <p className="mt-3 text-[14.5px] leading-relaxed text-[#5C636C] line-clamp-3">
          {guide.excerpt}
        </p>

        <div className="mt-auto pt-5 flex items-center gap-1.5 text-[13px] font-medium text-[#0E1B2C] group-hover:text-[#B9975B] transition-colors">
          <span>Read journal</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}
