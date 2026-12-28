export type CurrencyCode = "USD" | "EUR" | "GBP" | "AED" | "JPY" | "CAD" | "AUD";

export type TravelerType = "Solo" | "Couple" | "Friends" | "Family";

export type TravelStyle =
  | "Adventure"
  | "Relaxation"
  | "Luxury"
  | "Cultural"
  | "Romantic"
  | "Nature"
  | "Food & Experiences";

export type TripDuration =
  | "Weekend"
  | "5–7 days"
  | "1–2 weeks"
  | "More than 2 weeks";

export type ArtworkVariant = "dubai" | "lisbon" | "marrakech" | "alps";

export interface TripRequest {
  destination: string;
  startDate?: string;
  endDate?: string;
  budget: number;
  currency: CurrencyCode;
  travelers: TravelerType;
  styles: TravelStyle[];
  duration: TripDuration;
  notes?: string;
}

export interface ActivityItem {
  timeOfDay: "Morning" | "Lunch" | "Afternoon" | "Dinner" | "Evening";
  time: string;
  title: string;
  description: string;
  neighborhood: string;
  duration: string;
  estimatedCost: number;
  category: "Sightseeing" | "Dining" | "Culture" | "Nature" | "Relaxation" | "Experience";
  tip: string;
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  neighborhood: string;
  summary: string;
  estimatedCost: number;
  activities: ActivityItem[];
}

export interface ExpenseCategory {
  category: string;
  amount: number;
  notes: string;
}

export interface AccommodationSuggestion {
  neighborhood: string;
  vibe: string;
  stayStyle: string;
  estimatedNightlyRange: string;
  whyStayHere: string;
}

export interface TravelTip {
  topic: string;
  detail: string;
}

export interface Itinerary {
  id: string;
  createdAt: string;
  source: "ai" | "sample";
  request: TripRequest;
  title: string;
  destination: string;
  country: string;
  overview: string;
  bestSeasonNote: string;
  totalEstimatedCost: number;
  currency: CurrencyCode;
  days: ItineraryDay[];
  expenseBreakdown: ExpenseCategory[];
  accommodations: AccommodationSuggestion[];
  travelTips: TravelTip[];
  packingList: string[];
  heroImage?: string;
  artworkVariant?: ArtworkVariant;
}

export interface Destination {
  slug: string;
  name: string;
  country: string;
  region: "Asia" | "Europe" | "Middle East" | "Indian Ocean" | "Africa";
  shortDescription: string;
  fullDescription: string;
  estimatedBudgetRange: string;
  recommendedDays: string;
  bestTimeToVisit: string;
  styles: TravelStyle[];
  image?: string;
  artworkVariant?: ArtworkVariant;
  featuredOnHome: boolean;
  dailyBudgets: {
    budget: string;
    midRange: string;
    luxury: string;
  };
  highlights: Array<{
    title: string;
    description: string;
  }>;
  neighborhoods: Array<{
    name: string;
    character: string;
  }>;
  localTips: string[];
  sampleBudgetUsd: number;
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  callout?: string;
}

export interface TravelGuide {
  slug: string;
  title: string;
  category: "Europe" | "Tropical" | "Budget" | "Solo Travel";
  readingTime: string;
  publishedDate: string;
  author: string;
  excerpt: string;
  coverImage: string;
  sections: GuideSection[];
  suggestedDestinationSlug?: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}
