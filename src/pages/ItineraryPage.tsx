import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Printer,
  Bookmark,
  BookmarkCheck,
  Share2,
  Check,
  Clock,
  MapPin,
  Sparkles,
  Loader2,
  AlertCircle,
  ExternalLink,
  RotateCcw,
} from "lucide-react";
import type { CurrencyCode, Itinerary } from "@/src/types/travel";
import {
  getItineraryById,
  getPackingChecklist,
  isItinerarySaved,
  saveItinerary,
  savePackingChecklist,
} from "@/src/services/tripStorageService";
import { CURRENCY_CODES, convertCurrency, formatMoney } from "@/src/services/currencyService";
import { exportItineraryToPdf } from "@/src/services/pdfExportService";
import { refineItineraryDay } from "@/src/services/aiPlannerService";
import { defaultMapsAdapter } from "@/src/services/partnerAdapters";
import { MediaImage } from "@/src/components/MediaImage";
import { EditorialDestinationArt } from "@/src/components/EditorialDestinationArt";

type ActiveTab = "days" | "budget" | "stays" | "tips";

const QUICK_REFINEMENTS = [
  "Make this day more relaxed",
  "Add vegetarian dining spots",
  "Rainy-day indoor alternative",
  "Include quieter hidden gems",
];

export function ItineraryPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [itinerary, setItinerary] = useState<Itinerary | undefined>(() =>
    id ? getItineraryById(id) : undefined
  );
  const [saved, setSaved] = useState<boolean>(() => (id ? isItinerarySaved(id) : false));
  const [activeTab, setActiveTab] = useState<ActiveTab>("days");
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [displayCurrency, setDisplayCurrency] = useState<CurrencyCode>("USD");
  const [copied, setCopied] = useState(false);

  // Day refinement AI state
  const [refineOpen, setRefineOpen] = useState(false);
  const [refineInput, setRefineInput] = useState("");
  const [refining, setRefining] = useState(false);
  const [refineError, setRefineError] = useState("");

  // Packing checklist
  const [packingState, setPackingState] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!id) return;
    const loaded = getItineraryById(id);
    setItinerary(loaded);
    setSaved(isItinerarySaved(id));
    const dayParam = Number(searchParams.get("day"));
    if (loaded && Number.isFinite(dayParam) && dayParam >= 1 && dayParam <= loaded.days.length) {
      setSelectedDayIndex(dayParam - 1);
    } else {
      setSelectedDayIndex(0);
    }
    if (loaded) {
      setDisplayCurrency(loaded.currency);
      setPackingState(getPackingChecklist(id));
    }
  }, [id, searchParams]);

  const convert = (val: number) =>
    itinerary ? convertCurrency(val, itinerary.currency, displayCurrency) : val;

  const totalBreakdownSum = useMemo(() => {
    if (!itinerary) return 0;
    return itinerary.expenseBreakdown.reduce((acc, item) => acc + item.amount, 0);
  }, [itinerary]);

  if (!itinerary) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] pt-32 pb-24 px-6 text-center">
        <h1 className="font-display text-[32px] font-bold text-[#142B45]">
          Itinerary not found
        </h1>
        <p className="mt-3 text-[#64748B]">
          It may have been removed from this browser, or you can create a new plan.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            to="/trips"
            className="rounded-full border border-[#142B45]/15 px-6 py-3 text-[14px] font-medium text-[#142B45]"
          >
            My saved trips
          </Link>
          <Link
            to="/planner"
            className="rounded-full bg-[#0E1B2C] px-6 py-3 text-[14px] font-semibold text-white"
          >
            Plan a new trip
          </Link>
        </div>
      </div>
    );
  }

  const currentDay = itinerary.days[selectedDayIndex] || itinerary.days[0];
  const avgPerDay = Math.round(itinerary.totalEstimatedCost / Math.max(itinerary.days.length, 1));

  const handleSave = () => {
    saveItinerary(itinerary);
    setSaved(true);
  };

  const handleShareCopy = async () => {
    const lines = [
      `DREAMTRIP AI — ${itinerary.title}`,
      `${itinerary.destination}, ${itinerary.country} · ${itinerary.days.length} days · Est. ${formatMoney(convert(itinerary.totalEstimatedCost), displayCurrency)}`,
      "",
      ...itinerary.days.map(
        (d) =>
          `Day ${d.dayNumber}: ${d.title} (${d.neighborhood})\n` +
          d.activities.map((a) => `  - ${a.time}: ${a.title}`).join("\n")
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleRefineDay = async (customText?: string) => {
    const instruction = (customText ?? refineInput).trim();
    if (!instruction || instruction.length < 3) {
      setRefineError("Please enter a short description of how to adjust this day.");
      return;
    }

    setRefineError("");
    setRefining(true);
    try {
      const updatedDay = await refineItineraryDay({
        itinerary,
        day: currentDay,
        instruction,
      });
      const updatedDays = itinerary.days.map((d, idx) =>
        idx === selectedDayIndex ? updatedDay : d
      );
      const nextTotal = updatedDays.reduce((sum, d) => sum + (Number(d.estimatedCost) || 0), 0);
      const updatedItinerary: Itinerary = {
        ...itinerary,
        days: updatedDays,
        totalEstimatedCost: nextTotal > 0 ? nextTotal : itinerary.totalEstimatedCost,
      };
      setItinerary(updatedItinerary);
      if (saved) saveItinerary(updatedItinerary);
      setRefineInput("");
      setRefineOpen(false);
    } catch (err) {
      setRefineError(
        err instanceof Error ? err.message : "Could not adjust this day right now."
      );
    } finally {
      setRefining(false);
    }
  };

  const togglePackingItem = (item: string) => {
    const next = { ...packingState, [item]: !packingState[item] };
    setPackingState(next);
    savePackingChecklist(itinerary.id, next);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-24 pb-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex items-center justify-between no-print">
          <Link
            to="/trips"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#64748B] hover:text-[#142B45] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to trips</span>
          </Link>
          <span className="text-[12px] font-medium text-[#64748B]">
            {itinerary.source === "sample"
              ? "Curated sample itinerary"
              : "Personalized AI itinerary"}
          </span>
        </div>

        {/* Hero Summary Card */}
        <div className="mt-5 overflow-hidden rounded-[28px] bg-white shadow-soft">
          <div className="relative h-[260px] w-full overflow-hidden bg-[#0E1B2C] sm:h-[310px]">
            {itinerary.heroImage ? (
              <MediaImage
                src={itinerary.heroImage}
                alt={`${itinerary.destination}, ${itinerary.country}`}
                priority
                fallbackTitle={itinerary.destination}
                className="h-full w-full object-cover"
              />
            ) : itinerary.artworkVariant ? (
              <EditorialDestinationArt
                variant={itinerary.artworkVariant}
                className="h-full w-full"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#0E1B2C] via-[#192D48] to-[#8C7346]/60" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/82 via-[#142B45]/35 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 text-white">
              <p className="text-[12px] font-semibold tracking-[0.12em] text-[#DFD2B8]">
                {itinerary.destination.toUpperCase()}, {itinerary.country.toUpperCase()}
              </p>
              <h1 className="mt-2 font-display text-[clamp(1.8rem,3.4vw,2.75rem)] font-bold leading-tight tracking-[-0.02em]">
                {itinerary.title}
              </h1>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            <p className="max-w-3xl text-[16px] leading-relaxed text-[#142B45]/85">
              {itinerary.overview}
            </p>

            {/* Summary Metrics Strip */}
            <div className="mt-7 grid grid-cols-2 gap-6 border-y border-[#142B45]/8 py-6 sm:grid-cols-4">
              <div>
                <p className="text-[12px] text-[#64748B]">Duration</p>
                <p className="mt-1 tabular-nums font-display text-[20px] font-bold text-[#142B45]">
                  {itinerary.days.length} days
                </p>
              </div>
              <div>
                <p className="text-[12px] text-[#64748B]">Travelers</p>
                <p className="mt-1 font-display text-[20px] font-bold text-[#142B45]">
                  {itinerary.request.travelers}
                </p>
              </div>
              <div>
                <p className="text-[12px] text-[#64748B]">Est. total budget</p>
                <p className="mt-1 tabular-nums font-display text-[20px] font-bold text-[#142B45]">
                  {formatMoney(convert(itinerary.totalEstimatedCost), displayCurrency)}
                </p>
              </div>
              <div>
                <p className="text-[12px] text-[#64748B]">Est. daily average</p>
                <p className="mt-1 tabular-nums font-display text-[20px] font-bold text-[#142B45]">
                  {formatMoney(convert(avgPerDay), displayCurrency)}
                </p>
              </div>
            </div>

            {/* Action Toolbar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 no-print">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => exportItineraryToPdf(itinerary, displayCurrency)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0E1B2C] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#192D48] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="h-4 w-4" />
                  <span>Download PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-2 rounded-full border border-[#142B45]/15 bg-white px-5 py-2.5 text-[14px] font-medium text-[#142B45] hover:bg-[#F5F6F8] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {saved ? (
                    <>
                      <BookmarkCheck className="h-4 w-4 text-[#B9975B]" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-4 w-4" />
                      <span>Save trip</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-full border border-[#142B45]/15 bg-white px-4 py-2.5 text-[14px] font-medium text-[#142B45] hover:bg-[#F5F6F8] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print</span>
                </button>

                <button
                  type="button"
                  onClick={handleShareCopy}
                  className="inline-flex items-center gap-2 rounded-full border border-[#142B45]/15 bg-white px-4 py-2.5 text-[14px] font-medium text-[#142B45] hover:bg-[#F5F6F8] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#B9975B]" />
                      <span>Summary copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" />
                      <span>Copy summary</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/planner?destination=${encodeURIComponent(
                        `${itinerary.destination}, ${itinerary.country}`
                      )}&budget=${itinerary.request.budget}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[14px] font-medium text-[#64748B] hover:text-[#142B45] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Re-plan</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="currency-switch" className="text-[12px] font-medium text-[#64748B]">
                  Display currency
                </label>
                <select
                  id="currency-switch"
                  value={displayCurrency}
                  onChange={(e) => setDisplayCurrency(e.target.value as CurrencyCode)}
                  className="rounded-xl border border-[#142B45]/15 bg-[#FAF7F2] px-3 py-2 text-[13px] font-semibold text-[#142B45] focus:border-[#B9975B] focus:outline-none cursor-pointer"
                >
                  {CURRENCY_CODES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <p className="mt-5 rounded-2xl bg-[#F1EBDD]/70 px-4 py-3 text-[13px] text-[#142B45]/85">
              Planning estimates only — budget figures and schedules are generated to guide your trip, not live flight fares, hotel availability, or confirmed bookings. Always verify hours and pricing before booking.
            </p>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="mt-9 flex flex-wrap gap-1.5 border-b border-[#142B45]/10 pb-0 no-print">
          {(
            [
              { id: "days", label: "Day by Day" },
              { id: "budget", label: "Budget Breakdown" },
              { id: "stays", label: "Where to Stay" },
              { id: "tips", label: "Tips & Packing" },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-5 py-3.5 text-[14px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? "text-[#142B45] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0E1B2C]"
                    : "text-[#64748B] hover:text-[#142B45]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Day by Day */}
        {activeTab === "days" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Day Selector Rail */}
            <aside className="lg:col-span-4 no-print">
              <div className="space-y-2.5 lg:sticky lg:top-24">
                {itinerary.days.map((day, idx) => {
                  const active = idx === selectedDayIndex;
                  return (
                    <button
                      key={day.dayNumber}
                      type="button"
                      onClick={() => {
                        setSelectedDayIndex(idx);
                        setRefineOpen(false);
                        setRefineError("");
                      }}
                      className={`w-full rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                        active
                          ? "border-[#B9975B] bg-white shadow-card"
                          : "border-[#142B45]/8 bg-white/70 hover:bg-white hover:border-[#142B45]/20"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[12px] font-medium">
                        <span className={active ? "text-[#B9975B]" : "text-[#64748B]"}>
                          Day {day.dayNumber} · {day.neighborhood}
                        </span>
                        <span className="tabular-nums text-[#64748B]">
                          {formatMoney(convert(day.estimatedCost), displayCurrency)}
                        </span>
                      </div>
                      <p className="mt-1 font-display text-[16px] font-bold text-[#142B45]">
                        {day.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Active Day Timeline */}
            <div className="lg:col-span-8">
              <div className="rounded-[24px] bg-white p-6 shadow-card sm:p-9">
                <div className="flex flex-col justify-between gap-4 border-b border-[#142B45]/8 pb-6 sm:flex-row sm:items-start">
                  <div>
                    <p className="text-[12px] font-semibold tracking-[0.08em] text-[#B9975B]">
                      DAY {currentDay.dayNumber} · {currentDay.neighborhood.toUpperCase()}
                    </p>
                    <h2 className="mt-1.5 font-display text-[26px] font-bold tracking-tight text-[#142B45]">
                      {currentDay.title}
                    </h2>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#64748B]">
                      {currentDay.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setRefineOpen((prev) => !prev)}
                    className="no-print inline-flex items-center gap-1.5 rounded-full bg-[#EFE8DB] px-4 py-2 text-[13px] font-semibold text-[#B9975B] hover:bg-[#E5DCCB] transition-colors shrink-0 whitespace-nowrap cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Adjust this day</span>
                  </button>
                </div>

                {/* Inline AI Day Refinement Panel */}
                {refineOpen && (
                  <div className="no-print mt-6 rounded-2xl bg-[#F5F6F8] p-5">
                    <p className="text-[13px] font-semibold text-[#142B45]">
                      How would you like to tailor Day {currentDay.dayNumber}?
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {QUICK_REFINEMENTS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          disabled={refining}
                          onClick={() => handleRefineDay(preset)}
                          className="rounded-full border border-[#142B45]/12 bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#142B45] hover:border-[#B9975B] hover:text-[#B9975B] transition-colors cursor-pointer disabled:opacity-60"
                        >
                          {preset}
                        </button>
                      ))}
                    </div>

                    <div className="mt-3 flex gap-2">
                      <input
                        type="text"
                        value={refineInput}
                        onChange={(e) => setRefineInput(e.target.value)}
                        placeholder="e.g., Swap the museum for a scenic coastal walk and local bakery"
                        className="flex-1 rounded-xl border border-[#142B45]/12 bg-white px-4 py-2.5 text-[14px] text-[#142B45] focus:border-[#B9975B] focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={refining}
                        onClick={() => handleRefineDay()}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#0E1B2C] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#192D48] transition-colors cursor-pointer disabled:opacity-70 whitespace-nowrap"
                      >
                        {refining ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            <span>Updating…</span>
                          </>
                        ) : (
                          <span>Apply</span>
                        )}
                      </button>
                    </div>

                    {refineError && (
                      <div className="mt-3 flex items-center gap-2 text-[13px] text-red-700">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{refineError}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Activities List */}
                <div className="mt-6 divide-y divide-[#142B45]/8">
                  {currentDay.activities.map((activity, idx) => (
                    <div key={`${activity.time}-${idx}`} className="py-6 first:pt-2 last:pb-0">
                      <div className="grid gap-4 sm:grid-cols-12">
                        <div className="sm:col-span-3">
                          <p className="tabular-nums text-[14px] font-bold text-[#142B45]">
                            {activity.time}
                          </p>
                          <p className="mt-0.5 text-[12px] text-[#64748B]">
                            {activity.timeOfDay} · {activity.category}
                          </p>
                        </div>

                        <div className="sm:col-span-9">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-display text-[18px] font-bold text-[#142B45]">
                              {activity.title}
                            </h3>
                            <span className="tabular-nums text-[13px] font-medium text-[#142B45]">
                              {activity.estimatedCost > 0
                                ? `~${formatMoney(convert(activity.estimatedCost), displayCurrency)}`
                                : "Free"}
                            </span>
                          </div>

                          <p className="mt-2 text-[14.5px] leading-relaxed text-[#64748B]">
                            {activity.description}
                          </p>

                          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-[#64748B]">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-[#B9975B]" />
                              {activity.neighborhood}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-[#64748B]" />
                              {activity.duration}
                            </span>
                            <a
                              href={defaultMapsAdapter.buildPlaceSearchUrl(
                                activity.title,
                                itinerary.destination
                              )}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-[#B9975B] hover:underline no-print"
                            >
                              <span>Map lookup</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>

                          {activity.tip && (
                            <p className="mt-3 rounded-xl bg-[#FAF7F2] px-3.5 py-2.5 text-[13px] text-[#142B45]/80">
                              <span className="font-semibold text-[#142B45]">Tip:</span> {activity.tip}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Budget Breakdown */}
        {activeTab === "budget" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="rounded-[24px] bg-white p-7 shadow-card sm:p-9 lg:col-span-8">
              <h2 className="font-display text-[24px] font-bold tracking-tight text-[#142B45]">
                Estimated expense breakdown
              </h2>
              <p className="mt-2 text-[14px] text-[#64748B]">
                All figures are converted for planning reference in {displayCurrency}.
              </p>

              <div className="mt-8 space-y-6">
                {itinerary.expenseBreakdown.map((item, idx) => {
                  const pct =
                    totalBreakdownSum > 0
                      ? Math.round((item.amount / totalBreakdownSum) * 100)
                      : 0;
                  const barColors = [
                    "bg-[#0E1B2C]",
                    "bg-[#0E1B2C]",
                    "bg-[#5A92F8]",
                    "bg-[#8BAED6]",
                    "bg-[#D4C7AD]",
                  ];
                  return (
                    <div key={item.category}>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-[15px] font-semibold text-[#142B45]">
                          {item.category}
                        </h3>
                        <div className="flex items-baseline gap-3 tabular-nums">
                          <span className="text-[12px] text-[#64748B]">{pct}%</span>
                          <span className="font-display text-[17px] font-bold text-[#142B45]">
                            {formatMoney(convert(item.amount), displayCurrency)}
                          </span>
                        </div>
                      </div>
                      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#F5F6F8]">
                        <div
                          className={`h-full rounded-full ${barColors[idx % barColors.length]}`}
                          style={{ width: `${Math.max(pct, 4)}%` }}
                        />
                      </div>
                      <p className="mt-1.5 text-[13px] text-[#64748B]">{item.notes}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-[24px] bg-[#0E1B2C] p-7 text-white">
                <p className="text-[12px] font-medium text-white/65">Estimated trip total</p>
                <p className="mt-2 tabular-nums font-display text-[36px] font-bold tracking-tight">
                  {formatMoney(convert(totalBreakdownSum || itinerary.totalEstimatedCost), displayCurrency)}
                </p>
                <p className="mt-2 text-[13px] text-white/75">
                  Approx. {formatMoney(convert(avgPerDay), displayCurrency)} per day ·{" "}
                  {itinerary.request.travelers}
                </p>
                <div className="mt-6 border-t border-white/15 pt-5 text-[13px] leading-relaxed text-white/75">
                  Long-haul flights vary heavily by departure hub and booking window, so plan flights separately from this ground estimate.
                </div>
              </div>

              <div className="rounded-[24px] bg-[#F1EBDD]/75 p-6">
                <h3 className="font-display text-[16px] font-bold text-[#142B45]">
                  Seasonal note
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#142B45]/85">
                  {itinerary.bestSeasonNote}
                </p>
              </div>
            </aside>
          </div>
        )}

        {/* Tab 3: Where to Stay */}
        {activeTab === "stays" && (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {itinerary.accommodations.map((acc) => (
              <div
                key={acc.neighborhood}
                className="flex flex-col rounded-[24px] bg-white p-7 shadow-card"
              >
                <p className="text-[12px] font-semibold tracking-[0.06em] text-[#B9975B]">
                  {acc.stayStyle}
                </p>
                <h3 className="mt-2 font-display text-[22px] font-bold text-[#142B45]">
                  {acc.neighborhood}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-[#64748B]">
                  {acc.vibe}
                </p>
                <p className="mt-4 text-[14.5px] leading-relaxed text-[#64748B]">
                  {acc.whyStayHere}
                </p>
                <div className="mt-auto border-t border-[#142B45]/8 pt-4 mt-6">
                  <p className="text-[11px] font-medium text-[#64748B]">
                    Est. nightly planning range
                  </p>
                  <p className="mt-1 tabular-nums text-[15px] font-bold text-[#142B45]">
                    {acc.estimatedNightlyRange}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Tips & Packing */}
        {activeTab === "tips" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="rounded-[24px] bg-white p-7 shadow-card sm:p-9 lg:col-span-7">
              <h2 className="font-display text-[24px] font-bold text-[#142B45]">
                Essential travel tips
              </h2>
              <div className="mt-6 divide-y divide-[#142B45]/8">
                {itinerary.travelTips.map((tip) => (
                  <div key={tip.topic} className="py-5 first:pt-0 last:pb-0">
                    <h3 className="font-display text-[16px] font-bold text-[#142B45]">
                      {tip.topic}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#64748B]">
                      {tip.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] bg-white p-7 shadow-card sm:p-9 lg:col-span-5">
              <h2 className="font-display text-[22px] font-bold text-[#142B45]">
                Packing checklist
              </h2>
              <p className="mt-1.5 text-[13px] text-[#64748B]">
                Progress is saved automatically in this browser.
              </p>
              <ul className="mt-6 space-y-3">
                {itinerary.packingList.map((item) => {
                  const checked = Boolean(packingState[item]);
                  return (
                    <li key={item}>
                      <label className="flex cursor-pointer items-start gap-3 rounded-xl px-2 py-1.5 hover:bg-[#FAF7F2] transition-colors">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => togglePackingItem(item)}
                          className="mt-1 h-4 w-4 rounded border-[#142B45]/30 text-[#B9975B] focus:ring-[#B9975B]"
                        />
                        <span
                          className={`text-[14.5px] ${
                            checked ? "line-through text-[#64748B]" : "text-[#142B45]"
                          }`}
                        >
                          {item}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
