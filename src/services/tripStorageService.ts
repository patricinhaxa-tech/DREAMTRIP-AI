import type { Itinerary } from "@/src/types/travel";
import { SAMPLE_ITINERARIES } from "@/src/data/sampleItineraries";
import { getCurrentUser } from "./authService";

/**
 * Local itinerary repository ready to swap for Supabase database tables.
 */

function getStorageKey(): string {
  const user = getCurrentUser();
  return user ? `dreamtrip_trips_${user.id}` : "dreamtrip_trips_guest";
}

function getAllStoredTrips(): Itinerary[] {
  try {
    const raw = localStorage.getItem(getStorageKey());
    return raw ? (JSON.parse(raw) as Itinerary[]) : [];
  } catch {
    return [];
  }
}

function persistTrips(trips: Itinerary[]) {
  localStorage.setItem(getStorageKey(), JSON.stringify(trips));
  window.dispatchEvent(new Event("dreamtrip-trips-changed"));
}

export function listSavedItineraries(): Itinerary[] {
  return getAllStoredTrips().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getItineraryById(id: string): Itinerary | undefined {
  const saved = getAllStoredTrips().find((t) => t.id === id);
  if (saved) return saved;
  return SAMPLE_ITINERARIES.find((t) => t.id === id);
}

export function saveItinerary(itinerary: Itinerary): Itinerary {
  const trips = getAllStoredTrips();
  const idx = trips.findIndex((t) => t.id === itinerary.id);
  if (idx >= 0) {
    trips[idx] = itinerary;
  } else {
    trips.unshift(itinerary);
  }
  persistTrips(trips);
  return itinerary;
}

export function deleteItinerary(id: string): void {
  const trips = getAllStoredTrips().filter((t) => t.id !== id);
  persistTrips(trips);
}

export function isItinerarySaved(id: string): boolean {
  return getAllStoredTrips().some((t) => t.id === id);
}

export function getPackingChecklist(itineraryId: string): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(`dreamtrip_packing_${itineraryId}`);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

export function savePackingChecklist(
  itineraryId: string,
  state: Record<string, boolean>
): void {
  localStorage.setItem(`dreamtrip_packing_${itineraryId}`, JSON.stringify(state));
}
