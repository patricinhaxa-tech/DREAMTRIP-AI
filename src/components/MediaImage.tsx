import { useState } from "react";
import { Compass } from "lucide-react";

interface MediaImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function MediaImage({
  src,
  alt,
  className = "",
  fallbackTitle,
  priority = false,
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#142B45] via-[#1F3D5F] to-[#2B537F] text-white/90 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="h-8 w-8 stroke-[1.5] text-white/70" />
        {fallbackTitle && (
          <span className="mt-3 font-display text-sm font-medium tracking-wide text-white/80">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? "eager" : "lazy"}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
