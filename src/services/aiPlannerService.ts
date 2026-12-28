import type { Itinerary, ItineraryDay, TripRequest } from "@/src/types/travel";
import { findDestinationByName } from "@/src/data/destinations";

interface ApiErrorPayload {
  error?: string;
  code?: string;
  requestId?: string;
}

async function parseApiResponse<T>(response: Response, endpoint: string): Promise<T> {
  const contentType = response.headers.get("content-type") || "";
  const rawText = await response.text();
  const isJson = contentType.includes("application/json");

  let parsed: unknown = null;
  if (rawText) {
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }
  }

  if (!response.ok) {
    const errPayload = (parsed && typeof parsed === "object" ? parsed : {}) as ApiErrorPayload;
    if (errPayload.error) {
      const refSuffix =
        response.status >= 500 && errPayload.requestId
          ? ` (Ref: ${errPayload.requestId})`
          : "";
      throw new Error(`${errPayload.error}${refSuffix}`);
    }
    if (response.status === 404) {
      throw new Error(
        `The itinerary API endpoint (${endpoint}) was not found (HTTP 404). Confirm that serverless functions are deployed.`
      );
    }
    if (response.status === 504) {
      throw new Error(
        "The itinerary request timed out on the server (HTTP 504). Please try a shorter trip duration or retry."
      );
    }
    throw new Error(
      `Request to ${endpoint} failed with HTTP ${response.status}. Please check server logs for details.`
    );
  }

  if (!isJson && parsed === null) {
    throw new Error(
      `The API endpoint (${endpoint}) returned an unexpected non-JSON response. Check deployment routing configuration.`
    );
  }

  if (parsed === null || typeof parsed !== "object") {
    throw new Error(`The API endpoint (${endpoint}) returned an empty or malformed response.`);
  }

  return parsed as T;
}

export async function generateTripItinerary(request: TripRequest): Promise<Itinerary> {
  const endpoint = "/api/plan-trip";
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });

  const data = await parseApiResponse<Itinerary>(response, endpoint);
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
  const endpoint = "/api/refine-day";
  const response = await fetch(endpoint, {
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

  const data = await parseApiResponse<{ day: ItineraryDay }>(response, endpoint);
  return data.day;
}
