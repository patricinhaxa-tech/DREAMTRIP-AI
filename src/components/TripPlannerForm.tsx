import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Calendar,
  Wallet,
  Users,
  Compass,
  Sun,
  Gem,
  Landmark,
  Heart,
  Trees,
  Utensils,
  Sparkles,
  Loader2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import type {
  CurrencyCode,
  Itinerary,
  TravelStyle,
  TravelerType,
  TripDuration,
  TripRequest,
} from "@/src/types/travel";
import { CURRENCY_CODES, CURRENCY_META, formatMoney } from "@/src/services/currencyService";
import { generateTripItinerary } from "@/src/services/aiPlannerService";
import { saveItinerary } from "@/src/services/tripStorageService";
import { DESTINATIONS } from "@/src/data/destinations";

interface TripPlannerFormProps {
  initialDestination?: string;
  initialStyle?: TravelStyle;
  initialBudget?: number;
  compact?: boolean;
  onGenerated?: (itinerary: Itinerary) => void;
}

const TRAVELER_OPTIONS: TravelerType[] = ["Solo", "Couple", "Friends", "Family"];

const DURATION_OPTIONS: TripDuration[] = [
  "Weekend",
  "5–7 days",
  "1–2 weeks",
  "More than 2 weeks",
];

const STYLE_OPTIONS: Array<{
  label: TravelStyle;
  icon: typeof Compass;
}> = [
  { label: "Adventure", icon: Compass },
  { label: "Relaxation", icon: Sun },
  { label: "Luxury", icon: Gem },
  { label: "Cultural", icon: Landmark },
  { label: "Romantic", icon: Heart },
  { label: "Nature", icon: Trees },
  { label: "Food & Experiences", icon: Utensils },
];

const LOADING_MESSAGES = [
  "Mapping neighborhoods and daily pacing…",
  "Selecting cultural highlights and local dining…",
  "Balancing your budget breakdown and stay areas…",
  "Finalizing tips and packing essentials…",
];

function getDefaultDaysForDuration(duration: TripDuration): number {
  switch (duration) {
    case "Weekend":
      return 3;
    case "5–7 days":
      return 6;
    case "1–2 weeks":
      return 8;
    case "More than 2 weeks":
      return 10;
  }
}

export function TripPlannerForm({
  initialDestination = "",
  initialStyle,
  initialBudget = 2200,
  compact = false,
  onGenerated,
}: TripPlannerFormProps) {
  const navigate = useNavigate();

  const [destination, setDestination] = useState(initialDestination);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [budget, setBudget] = useState(String(initialBudget));
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [travelers, setTravelers] = useState<TravelerType>("Couple");
  const [styles, setStyles] = useState<TravelStyle[]>(
    initialStyle ? [initialStyle] : ["Cultural", "Food & Experiences"]
  );
  const [duration, setDuration] = useState<TripDuration>("5–7 days");
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState("");

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loadingIdx, setLoadingIdx] = useState(0);

  useEffect(() => {
    if (initialDestination) setDestination(initialDestination);
  }, [initialDestination]);

  useEffect(() => {
    if (initialStyle) setStyles([initialStyle]);
  }, [initialStyle]);

  useEffect(() => {
    if (initialBudget) setBudget(String(initialBudget));
  }, [initialBudget]);

  useEffect(() => {
    if (!isLoading) return;
    setLoadingIdx(0);
    const timer = window.setInterval(() => {
      setLoadingIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isLoading]);

  const filteredSuggestions = useMemo(() => {
    const q = destination.trim().toLowerCase();
    if (!q) return DESTINATIONS.slice(0, 6);
    return DESTINATIONS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [destination]);

  const estimatedDailyBudget = useMemo(() => {
    const numeric = Number(budget);
    if (!Number.isFinite(numeric) || numeric <= 0) return null;
    let days = getDefaultDaysForDuration(duration);
    if (startDate && endDate) {
      const s = new Date(startDate);
      const e = new Date(endDate);
      if (!Number.isNaN(s.getTime()) && !Number.isNaN(e.getTime()) && e >= s) {
        days = Math.min(Math.max(Math.round((e.getTime() - s.getTime()) / 86400000) + 1, 2), 14);
      }
    }
    return Math.round(numeric / days);
  }, [budget, duration, startDate, endDate]);

  const toggleStyle = (style: TravelStyle) => {
    setStyles((prev) =>
      prev.includes(style)
        ? prev.length > 1
          ? prev.filter((s) => s !== style)
          : prev
        : prev.length < 4
        ? [...prev, style]
        : prev
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedDest = destination.trim();
    if (trimmedDest.length < 2) {
      setError("Please enter where you would like to go (for example: Kyoto, Bali, or Lisbon).");
      return;
    }

    const numericBudget = Number(budget);
    if (!Number.isFinite(numericBudget) || numericBudget < 100) {
      setError("Please enter a realistic total trip budget (at least 100 in your chosen currency).");
      return;
    }

    if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
      setError("Your return date needs to be on or after your departure date.");
      return;
    }

    const payload: TripRequest = {
      destination: trimmedDest,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
      budget: numericBudget,
      currency,
      travelers,
      styles,
      duration,
      notes: notes.trim() || undefined,
    };

    setIsLoading(true);
    try {
      const itinerary = await generateTripItinerary(payload);
      saveItinerary(itinerary);
      if (onGenerated) {
        onGenerated(itinerary);
      } else {
        navigate(`/itineraries/${itinerary.id}`);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while building your itinerary. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-[26px] border border-[#DDD4C6] bg-[#F4EFE7] shadow-soft ${
        compact ? "p-6 sm:p-8" : "p-6 sm:p-10"
      }`}
      noValidate
    >
      {/* Row 1: Destination + Dates */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <label
            htmlFor="planner-destination"
            className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.06em] text-[#142B45]"
          >
            <MapPin className="h-4 w-4 text-[#B9975B]" />
            <span>DESTINATION</span>
          </label>
          <input
            id="planner-destination"
            type="text"
            value={destination}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 160)}
            onChange={(e) => {
              setDestination(e.target.value);
              setError("");
            }}
            placeholder="Where do you want to go?"
            autoComplete="off"
            className="mt-2.5 w-full rounded-2xl border border-[#DDD4C6] bg-[#FAF7F2] px-4 py-3.5 text-[15px] text-[#142B45] placeholder:text-[#64748B]/80 transition-colors focus:border-[#B9975B] focus:bg-white focus:outline-none"
          />
          {showSuggestions && filteredSuggestions.length > 0 && (
            <div className="absolute inset-x-0 top-[calc(100%+6px)] z-20 overflow-hidden rounded-2xl border border-[#142B45]/10 bg-white shadow-nav">
              <p className="px-4 pt-3 pb-1 text-[11px] font-semibold tracking-[0.06em] text-[#64748B]">
                Popular suggestions
              </p>
              {filteredSuggestions.map((dest) => (
                <button
                  key={dest.slug}
                  type="button"
                  onMouseDown={() => {
                    setDestination(`${dest.name}, ${dest.country}`);
                    setShowSuggestions(false);
                  }}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-left text-[14px] hover:bg-[#EFE8DB]/60 transition-colors cursor-pointer"
                >
                  <span className="font-medium text-[#142B45]">
                    {dest.name}, <span className="font-normal text-[#64748B]">{dest.country}</span>
                  </span>
                  <span className="tabular-nums text-[12px] text-[#64748B]">
                    {dest.recommendedDays}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          <div>
            <label
              htmlFor="planner-start"
              className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.06em] text-[#142B45]"
            >
              <Calendar className="h-4 w-4 text-[#B9975B]" />
              <span>DEPARTURE</span>
            </label>
            <input
              id="planner-start"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-2.5 w-full rounded-2xl border border-[#DDD4C6] bg-[#FAF7F2] px-4 py-3.5 text-[15px] text-[#142B45] transition-colors focus:border-[#B9975B] focus:bg-white focus:outline-none tabular-nums"
            />
          </div>
          <div>
            <label
              htmlFor="planner-end"
              className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.06em] text-[#142B45]"
            >
              <Calendar className="h-4 w-4 text-[#B9975B]" />
              <span>RETURN</span>
            </label>
            <input
              id="planner-end"
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
              className="mt-2.5 w-full rounded-2xl border border-[#DDD4C6] bg-[#FAF7F2] px-4 py-3.5 text-[15px] text-[#142B45] transition-colors focus:border-[#B9975B] focus:bg-white focus:outline-none tabular-nums"
            />
          </div>
        </div>
      </div>

      {/* Row 2: Budget & Currency + Travelers */}
      <div className="mt-7 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="flex items-center justify-between">
            <label
              htmlFor="planner-budget"
              className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.06em] text-[#142B45]"
            >
              <Wallet className="h-4 w-4 text-[#B9975B]" />
              <span>TOTAL BUDGET</span>
            </label>
            {estimatedDailyBudget !== null && (
              <span className="tabular-nums text-[12px] font-medium text-[#64748B]">
                Approx. {formatMoney(estimatedDailyBudget, currency)} / day
              </span>
            )}
          </div>
          <div className="mt-2.5 flex gap-3">
            <input
              id="planner-budget"
              type="number"
              min={100}
              step={50}
              value={budget}
              onChange={(e) => {
                setBudget(e.target.value);
                setError("");
              }}
              placeholder="2200"
              className="w-full rounded-2xl border border-[#DDD4C6] bg-[#FAF7F2] px-4 py-3.5 text-[15px] text-[#142B45] tabular-nums transition-colors focus:border-[#B9975B] focus:bg-white focus:outline-none"
            />
            <select
              aria-label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="w-[140px] shrink-0 rounded-2xl border border-[#DDD4C6] bg-[#FAF7F2] px-3.5 py-3.5 text-[14px] font-medium text-[#142B45] transition-colors focus:border-[#B9975B] focus:bg-white focus:outline-none cursor-pointer"
            >
              {CURRENCY_CODES.map((code) => (
                <option key={code} value={code}>
                  {CURRENCY_META[code].label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="lg:col-span-6">
          <span className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.06em] text-[#142B45]">
            <Users className="h-4 w-4 text-[#B9975B]" />
            <span>TRAVELERS</span>
          </span>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {TRAVELER_OPTIONS.map((option) => {
              const active = travelers === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setTravelers(option)}
                  className={`rounded-2xl border px-3 py-3.5 text-[14px] font-medium transition-all duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? "border-[#B9975B] bg-[#EFE8DB] text-[#0E1B2C] font-semibold"
                      : "border-[#DDD4C6] bg-[#FAF7F2] text-[#64748B] hover:border-[#142B45]/25 hover:text-[#142B45]"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Row 3: Travel Style Visual Cards */}
      <div className="mt-7">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-semibold tracking-[0.06em] text-[#142B45]">
            TRAVEL STYLE
          </span>
          <span className="text-[12px] text-[#64748B]">Choose up to 4 preferences</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {STYLE_OPTIONS.map(({ label, icon: Icon }) => {
            const active = styles.includes(label);
            return (
              <button
                key={label}
                type="button"
                onClick={() => toggleStyle(label)}
                className={`flex flex-col items-center justify-center gap-2 rounded-2xl border px-3 py-4 text-center transition-all duration-150 cursor-pointer ${
                  active
                    ? "border-[#B9975B] bg-[#EFE8DB] text-[#0E1B2C] shadow-sm"
                    : "border-[#142B45]/10 bg-[#FAF7F2] text-[#64748B] hover:border-[#142B45]/25 hover:bg-white hover:text-[#142B45]"
                }`}
              >
                <Icon
                  className={`h-5 w-5 stroke-[1.6] ${
                    active ? "text-[#B9975B]" : "text-[#64748B]"
                  }`}
                />
                <span className="text-[12px] font-medium leading-tight">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 4: Duration */}
      <div className="mt-7">
        <span className="text-[12px] font-semibold tracking-[0.06em] text-[#142B45]">
          TRIP DURATION
        </span>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {DURATION_OPTIONS.map((opt) => {
            const active = duration === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setDuration(opt)}
                className={`rounded-2xl border px-4 py-3 text-[14px] font-medium transition-all duration-150 whitespace-nowrap cursor-pointer ${
                  active
                    ? "border-[#142B45] bg-[#0E1B2C] text-white"
                    : "border-[#142B45]/12 bg-[#FAF7F2] text-[#64748B] hover:border-[#142B45]/30 hover:text-[#142B45]"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Preferences Toggle */}
      <div className="mt-6">
        <button
          type="button"
          onClick={() => setShowNotes((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#64748B] hover:text-[#142B45] transition-colors cursor-pointer"
        >
          <span>Add personal notes (dietary needs, pace, must-see spots)</span>
          {showNotes ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {showNotes && (
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            maxLength={500}
            placeholder="e.g., Vegetarian dining options, slower mornings, interested in ceramics and local architecture."
            className="mt-2.5 w-full rounded-2xl border border-[#142B45]/12 bg-[#FAF7F2] px-4 py-3 text-[14px] text-[#142B45] placeholder:text-[#64748B]/75 focus:border-[#B9975B] focus:bg-white focus:outline-none"
          />
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-[14px] text-red-700"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Submit Bar */}
      <div className="mt-8 flex flex-col items-stretch justify-between gap-4 border-t border-[#142B45]/8 pt-7 sm:flex-row sm:items-center">
        <p className="text-[13px] text-[#64748B]">
          Includes day-by-day plans, stay areas, estimated budget, and PDF export.
        </p>

        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 rounded-[14px] bg-[#0E1B2C] px-8 py-4 text-[14.5px] font-medium text-[#F7F3EC] shadow-soft transition-all duration-150 hover:bg-[#192D48] disabled:cursor-wait disabled:opacity-80 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{LOADING_MESSAGES[loadingIdx]}</span>
            </>
          ) : (
            <>
              <span>Generate My Dream Trip</span>
              <Sparkles className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
