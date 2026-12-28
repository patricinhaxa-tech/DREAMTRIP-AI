import type { ArtworkVariant } from "@/src/types/travel";

interface EditorialDestinationArtProps {
  variant: ArtworkVariant;
  className?: string;
}

/**
 * Refined architectural travel-poster artwork for curated destinations beyond
 * the generated photography slots. Minimalist vector geometry using the
 * brand palette (deep navy, primary blue, warm sand, slate).
 */
export function EditorialDestinationArt({
  variant,
  className = "",
}: EditorialDestinationArtProps) {
  if (variant === "dubai") {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-b from-[#142B45] via-[#214166] to-[#C8B28E] ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 600 450"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <linearGradient id="dubaiSky" x1="300" y1="0" x2="300" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#142B45" />
              <stop offset="58%" stopColor="#2A4F7A" />
              <stop offset="100%" stopColor="#E6D5B8" />
            </linearGradient>
            <linearGradient id="dubaiSun" x1="430" y1="90" x2="430" y2="250" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF5DF" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#E9C992" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <rect width="600" height="450" fill="url(#dubaiSky)" />
          <circle cx="430" cy="185" r="56" fill="url(#dubaiSun)" />
          {/* Architectural skyline silhouettes */}
          <path d="M168 318V225L190 210V318H168Z" fill="#183250" />
          <path d="M202 318V192L224 176V318H202Z" fill="#142B45" />
          <path d="M238 318V238H264V318H238Z" fill="#1F3E61" />
          {/* Tapered spire centerpiece */}
          <path
            d="M286 318V242L294 236V190L300 176L305 142L309 102L312 68L315 102L319 142L324 176L330 190V236L338 242V318H286Z"
            fill="#142B45"
          />
          <line x1="312" y1="42" x2="312" y2="74" stroke="#F8F3E8" strokeWidth="1.5" strokeOpacity="0.8" />
          <path d="M352 318V218L376 228V318H352Z" fill="#1C3A5C" />
          <path d="M388 318V254H418V318H388Z" fill="#23466E" />
          {/* Calm desert dunes */}
          <path
            d="M0 315C95 288 185 322 290 302C395 282 505 318 600 295V450H0V315Z"
            fill="#D8C6A8"
          />
          <path
            d="M0 352C140 316 250 368 380 340C475 320 545 342 600 332V450H0V352Z"
            fill="#C7B08A"
          />
          <path
            d="M0 398C125 376 245 415 390 390C490 374 548 394 600 388V450H0V398Z"
            fill="#142B45"
            fillOpacity="0.16"
          />
        </svg>
        <div className="pointer-events-none absolute right-5 top-5 text-right text-[11px] tracking-[0.18em] text-[#F8F3E8]/75">
          25.2048° N · 55.2708° E
        </div>
      </div>
    );
  }

  if (variant === "lisbon") {
    return (
      <div
        className={`relative overflow-hidden bg-[#EFE8DB] ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 600 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice" fill="none">
          <rect width="600" height="450" fill="#DCE9F8" />
          <circle cx="460" cy="110" r="46" fill="#FBF3DE" />
          {/* Terracotta hillside roofs */}
          <path d="M0 245L140 198L290 228L460 186L600 222V450H0V245Z" fill="#EFE4D2" />
          <rect x="65" y="210" width="66" height="80" fill="#FBF8F1" />
          <path d="M58 212L98 188L138 212H58Z" fill="#C97352" />
          <rect x="148" y="192" width="74" height="105" fill="#F4EFE4" />
          <path d="M142 194L185 168L228 194H142Z" fill="#B65F41" />
          <rect x="242" y="218" width="84" height="82" fill="#FFFFFF" />
          <path d="M236 220L284 196L332 220H236Z" fill="#D07D5B" />
          {/* Azulejo arch framing */}
          <rect x="366" y="176" width="128" height="130" fill="#3478F6" fillOpacity="0.16" />
          <path d="M392 306V230C392 208.5 409.5 191 431 191C452.5 191 470 208.5 470 230V306H392Z" fill="#142B45" />
          {/* Tagus estuary */}
          <path d="M0 306H600V450H0V306Z" fill="#295280" />
          <path d="M0 342C120 330 220 356 360 342C470 332 540 348 600 340V450H0V342Z" fill="#1B395B" />
          <path d="M100 375H210M320 398H455M60 416H170" stroke="#EAF3FF" strokeOpacity="0.3" strokeWidth="2" />
        </svg>
        <div className="pointer-events-none absolute right-5 top-5 text-[11px] tracking-[0.18em] text-[#142B45]/60">
          38.7223° N · 9.1393° W
        </div>
      </div>
    );
  }

  if (variant === "marrakech") {
    return (
      <div
        className={`relative overflow-hidden bg-[#F1EBDD] ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 600 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice" fill="none">
          <rect width="600" height="450" fill="#F2E2CE" />
          <path d="M0 205C130 165 250 185 370 155C460 132 530 148 600 136V450H0V205Z" fill="#DFC0A0" />
          {/* Outer keyhole riad arch */}
          <rect x="0" y="0" width="600" height="450" fill="#BA6B49" fillOpacity="0.22" />
          <path
            d="M170 450V220C170 145 228 88 300 88C372 88 430 145 430 220V450H170Z"
            fill="#F6EDE1"
          />
          <circle cx="300" cy="205" r="48" fill="#E39D6F" fillOpacity="0.4" />
          {/* Distant Atlas ridge */}
          <path d="M170 295L245 245L310 278L378 232L430 272V450H170V295Z" fill="#9E5238" fillOpacity="0.35" />
          {/* Reflection basin */}
          <rect x="242" y="315" width="116" height="135" fill="#1F4262" />
          <rect x="278" y="335" width="44" height="115" fill="#5D8BB0" fillOpacity="0.3" />
          <rect x="0" y="315" width="170" height="135" fill="#A95B3D" />
          <rect x="430" y="315" width="170" height="135" fill="#A95B3D" />
        </svg>
        <div className="pointer-events-none absolute right-5 top-5 text-[11px] tracking-[0.18em] text-[#142B45]/60">
          31.6295° N · 7.9811° W
        </div>
      </div>
    );
  }

  // Swiss Alps
  return (
    <div
      className={`relative overflow-hidden bg-[#E6EFF8] ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 600 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <linearGradient id="alpsSky" x1="300" y1="0" x2="300" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BFD6EE" />
            <stop offset="100%" stopColor="#F5F8FC" />
          </linearGradient>
        </defs>
        <rect width="600" height="450" fill="url(#alpsSky)" />
        <circle cx="155" cy="110" r="34" fill="#FFFFFF" fillOpacity="0.88" />
        {/* Alpine peaks */}
        <path d="M-20 320L145 148L295 320H-20Z" fill="#7C98B6" />
        <path d="M145 148L192 204L162 214L138 192L118 220L98 202L145 148Z" fill="#FFFFFF" />
        <path d="M180 320L365 112L560 320H180Z" fill="#3B5D80" />
        <path d="M365 112L426 182L388 198L356 176L330 206L298 188L365 112Z" fill="#F8FAFD" />
        <path d="M405 320L535 190L640 320H405Z" fill="#234263" />
        {/* Glacial lake */}
        <rect x="0" y="318" width="600" height="132" fill="#1F4A6D" />
        <path d="M0 318H600L560 356H40L0 318Z" fill="#5D92B6" fillOpacity="0.45" />
        <path d="M120 375H290M250 402H430M80 422H195" stroke="#EAF3FF" strokeOpacity="0.28" strokeWidth="2" />
      </svg>
      <div className="pointer-events-none absolute right-5 top-5 text-[11px] tracking-[0.18em] text-[#142B45]/60">
        46.5422° N · 7.9821° E
      </div>
    </div>
  );
}
