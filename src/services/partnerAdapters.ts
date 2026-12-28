/**
 * Architectural extension points for future third-party integrations.
 * No live partner prices, ads, or external tracking scripts are loaded in the MVP.
 */

export interface AffiliateProvider {
  id: string;
  name: string;
  buildSearchUrl: (destination: string, startDate?: string, endDate?: string) => string;
}

export interface MapsAdapter {
  provider: "google-maps" | "mapbox" | "openstreetmap";
  buildPlaceSearchUrl: (placeName: string, destination: string) => string;
}

export const defaultMapsAdapter: MapsAdapter = {
  provider: "openstreetmap",
  buildPlaceSearchUrl: (placeName: string, destination: string) =>
    `https://www.openstreetmap.org/search?query=${encodeURIComponent(
      `${placeName}, ${destination}`
    )}`,
};

export interface AdPlacementConfig {
  enabled: boolean;
  slotId?: string;
}

export const adPlacements: Record<"guidesSidebar" | "itineraryFooter", AdPlacementConfig> = {
  guidesSidebar: { enabled: false },
  itineraryFooter: { enabled: false },
};
