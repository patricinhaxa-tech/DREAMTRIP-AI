import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BedDouble,
  Building2,
  CarFront,
  Download,
  Gem,
  Headphones,
  KeyRound,
  MapPin,
  MoreHorizontal,
  Plane,
  Ship,
  Sparkles,
  Umbrella,
  UtensilsCrossed,
  Waves,
  Wine,
} from "lucide-react";
import type { AuthUser, TravelStyle } from "@/src/types/travel";
import { DESTINATIONS, HERO_IMAGE } from "@/src/data/destinations";
import { SAMPLE_ITINERARIES } from "@/src/data/sampleItineraries";
import { TRAVEL_GUIDES } from "@/src/data/guides";
import { exportItineraryToPdf } from "@/src/services/pdfExportService";
import { MediaImage } from "@/src/components/MediaImage";
import { ItalyMapIllustration } from "@/src/components/ItalyMapIllustration";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";
import { TripPlannerForm } from "@/src/components/TripPlannerForm";
import { DestinationCard } from "@/src/components/DestinationCard";
import { GuideCard } from "@/src/components/GuideCard";
import { AdsterraWidget } from "@/src/components/AdsterraWidget";

interface HomePageProps {
  user: AuthUser | null;
  savedCount: number;
  onOpenAuth: (mode: "login" | "signup") => void;
  onSignOut: () => void;
}

const AMALFI_DAYS = [
  { day: 1, title: "Positano Arrival", icon: BedDouble },
  { day: 2, title: "Amalfi & Atrani", icon: Building2 },
  { day: 3, title: "Ravello Villa Lunch", icon: UtensilsCrossed },
  { day: 4, title: "Capri by Private Boat", icon: Ship },
  { day: 5, title: "Praiano Leisure Day", icon: Umbrella },
  { day: 6, title: "Lemon Grove Dinner", icon: Wine },
];

const JOURNEY_STOPS = [
  { city: "Positano", nights: "2 Nights", day: 1 },
  { city: "Ravello", nights: "2 Nights", day: 3 },
  { city: "Capri", nights: "1 Night", day: 4 },
  { city: "Praiano", nights: "2 Nights", day: 5 },
];

const PREFERENCE_OPTIONS: Array<{
  label: string;
  plannerStyle: TravelStyle;
  icon: typeof Gem;
}> = [
  { label: "Quiet Luxury", plannerStyle: "Luxury", icon: Gem },
  { label: "Coastal", plannerStyle: "Relaxation", icon: Waves },
  { label: "Private Transfer", plannerStyle: "Romantic", icon: CarFront },
];

export function HomePage({ user, savedCount, onOpenAuth, onSignOut }: HomePageProps) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [editingPrefs, setEditingPrefs] = useState(false);
  const [selectedPrefs, setSelectedPrefs] = useState<string[]>([
    "Quiet Luxury",
    "Coastal",
    "Private Transfer",
  ]);

  const amalfiSample = SAMPLE_ITINERARIES[0];
  const featuredDestinations = DESTINATIONS.filter((d) => d.featuredOnHome);

  const togglePref = (label: string) => {
    setSelectedPrefs((prev) =>
      prev.includes(label)
        ? prev.length > 1
          ? prev.filter((item) => item !== label)
          : prev
        : [...prev, label]
    );
  };

  const handlePlanWithPrefs = () => {
    const matchedStyle =
      PREFERENCE_OPTIONS.find((p) => selectedPrefs.includes(p.label))?.plannerStyle ||
      "Luxury";
    navigate(
      `/planner?destination=${encodeURIComponent("Amalfi Coast, Italy")}&style=${encodeURIComponent(
        matchedStyle
      )}`
    );
  };

  return (
    <div className="min-h-screen bg-[#E8E5DF] px-2.5 py-2.5 sm:px-5 sm:py-5 lg:px-7 lg:py-6">
      {/* Rounded Outer Luxury Website Container */}
      <div className="mx-auto max-w-[1440px] overflow-hidden rounded-[24px] sm:rounded-[30px] lg:rounded-[34px] border-[5px] sm:border-[7px] border-white bg-[#FAF7F2] shadow-frame">
        {/* 1. CINEMATIC HERO WITH INTEGRATED TRANSPARENT HEADER */}
        <section className="relative min-h-[720px] lg:min-h-[820px] w-full overflow-hidden bg-[#1D2F43]">
          {/* Full-bleed background photograph at native quality */}
          <MediaImage
            src={HERO_IMAGE}
            alt="Sunset over whitewashed cliffside domes, turquoise sea, sailboats, and pink bougainvillea terrace"
            priority
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Subtle left readability wash preserving full vividness and sharpness of the sunset photo */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(96deg, rgba(248,243,234,0.72) 0%, rgba(248,240,228,0.46) 30%, rgba(244,234,220,0.08) 54%, rgba(14,27,44,0.06) 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-28"
            style={{
              background:
                "linear-gradient(180deg, rgba(245,241,235,0.44) 0%, rgba(245,241,235,0) 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
            style={{
              background:
                "linear-gradient(0deg, rgba(244,239,231,0.34) 0%, rgba(244,239,231,0) 100%)",
            }}
            aria-hidden="true"
          />

          {/* Transparent Navigation Header directly over the hero background */}
          <Navbar
            user={user}
            savedCount={savedCount}
            onOpenAuth={onOpenAuth}
            onSignOut={onSignOut}
          />

          {/* Hero Main Grid: ~55% Left Editorial Copy / ~40% Right Floating Panels */}
          <div className="relative z-10 mx-auto max-w-[1380px] px-5 pt-10 pb-12 sm:px-8 sm:pt-14 lg:px-12 lg:pt-14 lg:pb-16">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
              {/* LEFT COLUMN (~55% / 7 cols on 12-col grid) */}
              <div className="flex flex-col justify-center lg:col-span-7 lg:pr-6 animate-fade-up">
                {/* Small Uppercase Label */}
                <div className="inline-flex items-center gap-2.5 self-start">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/80 text-[#9B7B42] shadow-sm backdrop-blur-sm">
                    <Sparkles className="h-3.5 w-3.5 stroke-[1.75]" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#353C45]">
                    Private Travel Concierge
                  </span>
                </div>

                {/* Large Elegant Serif Headline */}
                <h1 className="mt-6 font-display text-[clamp(3.15rem,6.3vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#0E1B2C]">
                  Travel, designed
                  <br />
                  around your
                  <br />
                  rhythm.
                </h1>

                {/* Subtle Muted Gold Rule */}
                <div className="mt-7 h-[1.5px] w-14 bg-[#C4A265]" aria-hidden="true" />

                {/* Supporting Paragraph */}
                <p className="mt-5 max-w-[460px] text-[15.5px] leading-[1.62] text-[#222E3C] sm:text-[16.5px]">
                  Discover hidden stays, seamless itineraries and private recommendations — shaped by intelligent planning and refined by real travel experts.
                </p>

                {/* Two CTA Buttons */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    to="/planner"
                    className="inline-flex items-center gap-3 rounded-[14px] bg-[#0E1B2C] px-7 py-4 text-[14px] font-medium text-[#F7F3EC] shadow-soft transition-all duration-150 hover:bg-[#192D48] whitespace-nowrap"
                  >
                    <span>Start Planning</span>
                    <ArrowRight className="h-4 w-4 text-[#DFD2B8]" />
                  </Link>

                  <Link
                    to={`/itineraries/${amalfiSample.id}`}
                    className="inline-flex items-center gap-3 rounded-[14px] border border-white/70 bg-[#F4EFE7]/92 px-7 py-4 text-[14px] font-medium text-[#0E1B2C] shadow-card backdrop-blur-sm transition-all duration-150 hover:bg-white whitespace-nowrap"
                  >
                    <span>See Sample Itinerary</span>
                    <ArrowRight className="h-4 w-4 text-[#9B7B42]" />
                  </Link>
                </div>

                {/* Bottom Three Feature Indicators */}
                <div className="mt-12 grid max-w-[540px] grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/88 text-[#8F703A] shadow-sm">
                      <KeyRound className="h-4 w-4 stroke-[1.6]" />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold leading-tight text-[#0E1B2C]">
                        Private Stays
                      </p>
                      <p className="mt-0.5 text-[9.5px] uppercase tracking-[0.14em] text-[#4E5660]">
                        Handpicked
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/88 text-[#8F703A] shadow-sm">
                      <Sparkles className="h-4 w-4 stroke-[1.6]" />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold leading-tight text-[#0E1B2C]">
                        Smart Itineraries
                      </p>
                      <p className="mt-0.5 text-[9.5px] uppercase tracking-[0.14em] text-[#4E5660]">
                        AI-Assisted
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/88 text-[#8F703A] shadow-sm">
                      <Headphones className="h-4 w-4 stroke-[1.6]" />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold leading-tight text-[#0E1B2C]">
                        Concierge Support
                      </p>
                      <p className="mt-0.5 text-[9.5px] uppercase tracking-[0.14em] text-[#4E5660]">
                        Human Refined
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN (~40% / 5 cols on 12-col grid) — THREE FLOATING PANELS */}
              <div className="flex flex-col gap-4 lg:col-span-5">
                {/* PANEL ONE — ITINERARY CARD */}
                <div className="relative rounded-[22px] border border-white/65 bg-[#F4EFE7]/95 p-5 shadow-float backdrop-blur-md">
                  <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#DDD4C6]">
                    <div className="flex items-center gap-3.5">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-white shadow-sm">
                        <MediaImage
                          src={HERO_IMAGE}
                          alt="Amalfi Coast cliffside view"
                          className="h-full w-full object-cover object-right"
                        />
                      </div>
                      <div>
                        <h2 className="font-display text-[23px] font-medium leading-tight tracking-[-0.01em] text-[#0E1B2C]">
                          7-Day Amalfi Escape
                        </h2>
                        <p className="mt-0.5 inline-flex items-center gap-1 text-[12px] text-[#5C636C]">
                          <MapPin className="h-3 w-3 text-[#B9975B]" />
                          <span>Amalfi Coast, Italy</span>
                        </p>
                      </div>
                    </div>

                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#5C636C] hover:bg-[#E7E0D3] hover:text-[#0E1B2C] transition-colors cursor-pointer"
                        aria-label="Itinerary options"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </button>

                      {menuOpen && (
                        <div className="absolute right-0 top-9 z-20 w-44 rounded-xl border border-[#DDD4C6] bg-[#FAF7F2] py-1.5 shadow-soft">
                          <Link
                            to={`/itineraries/${amalfiSample.id}`}
                            className="block px-3.5 py-2 text-[12.5px] font-medium text-[#0E1B2C] hover:bg-[#EDE6DA]"
                          >
                            Open full itinerary
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              exportItineraryToPdf(amalfiSample);
                              setMenuOpen(false);
                            }}
                            className="flex w-full items-center gap-2 px-3.5 py-2 text-left text-[12.5px] font-medium text-[#0E1B2C] hover:bg-[#EDE6DA] cursor-pointer"
                          >
                            <Download className="h-3.5 w-3.5 text-[#9B7B42]" />
                            <span>Download PDF</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Vertical Day-by-Day Itinerary List */}
                  <ul className="divide-y divide-[#DDD4C6]/80">
                    {AMALFI_DAYS.map(({ day, title, icon: Icon }) => (
                      <li key={day}>
                        <Link
                          to={`/itineraries/${amalfiSample.id}?day=${day}`}
                          className="group flex items-center justify-between gap-3 py-2.5 px-1 transition-colors hover:bg-white/45 rounded-lg"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4A265]"
                              aria-hidden="true"
                            />
                            <span className="w-[42px] shrink-0 text-[12px] text-[#6B7178] tabular-nums">
                              Day {day}
                            </span>
                            <span className="truncate text-[13.5px] font-medium text-[#16202C] group-hover:text-[#0E1B2C]">
                              {title}
                            </span>
                          </div>
                          <Icon className="h-3.5 w-3.5 shrink-0 text-[#8D8578] stroke-[1.6] group-hover:text-[#B9975B] transition-colors" />
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {/* Bottom Card Link */}
                  <Link
                    to={`/itineraries/${amalfiSample.id}`}
                    className="mt-1 flex items-center justify-between border-t border-[#DDD4C6] pt-3.5 text-[13px] font-medium text-[#0E1B2C] hover:text-[#8A6D39] transition-colors"
                  >
                    <span>View full itinerary</span>
                    <ArrowRight className="h-4 w-4 text-[#8D8578]" />
                  </Link>
                </div>

                {/* PANEL TWO — DARK NAVY PREFERENCES CARD */}
                <div className="rounded-[18px] border border-white/10 bg-[#0E1B2C]/96 px-5 py-4 shadow-float-dark backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8C3B9]">
                      Your Preferences
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        if (editingPrefs) {
                          handlePlanWithPrefs();
                        } else {
                          setEditingPrefs(true);
                        }
                      }}
                      className="text-[11.5px] font-medium text-[#DFD2B8] hover:text-white transition-colors cursor-pointer"
                    >
                      {editingPrefs ? "Apply in planner →" : "Edit"}
                    </button>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    {PREFERENCE_OPTIONS.map(({ label, icon: Icon }) => {
                      const active = selectedPrefs.includes(label);
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => togglePref(label)}
                          className={`flex items-center justify-center gap-1.5 rounded-[11px] border px-2 py-2.5 text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                            active
                              ? "border-[#B9975B]/75 bg-[#1B2E47] text-[#F4EFE7]"
                              : "border-white/10 bg-[#142338]/70 text-[#9CA6B4] hover:text-[#F4EFE7]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0 text-[#C4A265]" />
                          <span className="truncate">{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* PANEL THREE — JOURNEY MAP & TIMELINE CARD */}
                <div className="rounded-[22px] border border-white/65 bg-[#F4EFE7]/95 p-3.5 shadow-float backdrop-blur-md">
                  <div className="grid grid-cols-12 items-stretch gap-3.5">
                    {/* Left: Map illustration of Italy */}
                    <div className="col-span-4 min-h-[126px]">
                      <ItalyMapIllustration className="h-full w-full" />
                    </div>

                    {/* Right: Journey Info & Horizontal Timeline */}
                    <div className="col-span-8 flex flex-col justify-between py-1 pr-1">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-display text-[22px] font-medium leading-none tracking-[-0.01em] text-[#0E1B2C]">
                            Your Journey
                          </h3>
                          <Link
                            to={`/itineraries/${amalfiSample.id}`}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#8A7345] hover:text-[#0E1B2C] transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>View Details</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                        <p className="mt-1.5 text-[11.5px] text-[#5C636C] tabular-nums">
                          May 24 – May 30, 2025 · 2 Adults
                        </p>
                      </div>

                      {/* Horizontal Timeline */}
                      <div className="mt-4">
                        <div className="relative flex items-center justify-between gap-1.5">
                          <Plane className="h-3.5 w-3.5 shrink-0 text-[#8D8578] stroke-[1.5]" />
                          <div className="relative flex flex-1 items-center justify-between px-1">
                            <span
                              className="absolute inset-x-1 top-1/2 h-[1px] -translate-y-1/2 bg-[#C4A265]/65"
                              aria-hidden="true"
                            />
                            {JOURNEY_STOPS.map((stop) => (
                              <Link
                                key={stop.city}
                                to={`/itineraries/${amalfiSample.id}?day=${stop.day}`}
                                aria-label={`View ${stop.city}`}
                                className="relative z-10 h-2.5 w-2.5 rounded-full bg-[#B9975B] ring-2 ring-[#F4EFE7] transition-transform hover:scale-125"
                              />
                            ))}
                          </div>
                          <CarFront className="h-3.5 w-3.5 shrink-0 text-[#8D8578] stroke-[1.5]" />
                        </div>

                        <div className="mt-2 grid grid-cols-4 gap-1 px-4 text-center">
                          {JOURNEY_STOPS.map((stop) => (
                            <Link
                              key={stop.city}
                              to={`/itineraries/${amalfiSample.id}?day=${stop.day}`}
                              className="group"
                            >
                              <p className="text-[10.5px] font-semibold leading-tight text-[#0E1B2C] group-hover:text-[#9B7B42] transition-colors truncate">
                                {stop.city}
                              </p>
                              <p className="mt-0.5 text-[9px] text-[#6B7178] tabular-nums">
                                {stop.nights}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. BESPOKE AI TRIP PLANNER SECTION (Refined ivory/navy editorial band below hero) */}
        <section id="planner" className="scroll-mt-10 bg-[#FAF7F2] py-20 lg:py-24 border-t border-[#DDD4C6]/70">
          <div className="mx-auto max-w-[1160px] px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9975B]">
                Begin Your Itinerary
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#0E1B2C]">
                Where would you like to go?
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#5C636C]">
                Share your destination, pace, and budget — our concierge crafts a tailored day-by-day journey you can refine and export as a PDF.
              </p>
            </div>

            <div className="mt-11">
              <TripPlannerForm />
            </div>
          </div>
        </section>

        {/* 3. CURATED DESTINATIONS */}
        <section className="bg-[#F4EFE7]/65 py-20 lg:py-24 border-t border-[#DDD4C6]/70">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9975B]">
                  Curated Collection
                </p>
                <h2 className="mt-2.5 font-display text-[clamp(2.1rem,3.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#0E1B2C]">
                  Explore the world, your way.
                </h2>
              </div>
              <Link
                to="/destinations"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0E1B2C] hover:text-[#9B7B42] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View all destinations</span>
                <ArrowRight className="h-4 w-4 text-[#B9975B]" />
              </Link>
            </div>

            <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {featuredDestinations.map((dest, idx) => (
                <div key={dest.slug} className={idx === 1 || idx === 4 ? "lg:mt-7" : ""}>
                  <DestinationCard
                    destination={dest}
                    aspectClass={idx % 2 === 0 ? "aspect-[4/3]" : "aspect-[4/4.1]"}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Discreet Adsterra Placement Between Content Sections */}
        <AdsterraWidget />

        {/* 4. TRAVEL JOURNAL */}
        <section className="bg-[#FAF7F2] py-20 lg:py-24 border-t border-[#DDD4C6]/70">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9975B]">
                  Travel Journal
                </p>
                <h2 className="mt-2.5 font-display text-[clamp(2.1rem,3.4vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#0E1B2C]">
                  Field notes &amp; inspiration.
                </h2>
              </div>
              <Link
                to="/guides"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0E1B2C] hover:text-[#9B7B42] transition-colors whitespace-nowrap shrink-0"
              >
                <span>All travel guides</span>
                <ArrowRight className="h-4 w-4 text-[#B9975B]" />
              </Link>
            </div>

            <div className="mt-11 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              <div className="md:col-span-2 lg:col-span-3">
                <GuideCard guide={TRAVEL_GUIDES[0]} featured />
              </div>
              {TRAVEL_GUIDES.slice(1).map((guide) => (
                <GuideCard key={guide.slug} guide={guide} />
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
