import type { Itinerary, ItineraryDay, TripRequest } from "@/src/types/travel";
import { findDestinationByName } from "@/src/data/destinations";

export async function generateTripItinerary(request: TripRequest): Promise<Itinerary> {
  const response = await fetch("/api/plan-trip", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      data?.error || "We could not generate your trip itinerary right now. Please try again."
    );
  }

  const matched = findDestinationByName(data.destination || request.destination);

  return {
    ...data,
    heroImage: matched?.image,
    artworkVariant: matched?.artworkVariant,
  } as Itinerary;
}

export async function refineItineraryDay(params: {
  itinerary: Itinerary;
  day: ItineraryDay;
  instruction: string;
}): Promise<ItineraryDay> {
  const response = await fetch("/api/refine-day", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      destination: params.itinerary.destination,
      currency: params.itinerary.currency,
      travelers: params.itinerary.request.travelers,
      styles: params.itinerary.request.styles,
      budget: params.itinerary.totalEstimatedCost,
      totalDays: params.itinerary.days.length,
      day: params.day,
      instruction: params.instruction,
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      data?.error || "Could not update this day right now. Please try again."
    );
  }

  return data.day as ItineraryDay;
}
