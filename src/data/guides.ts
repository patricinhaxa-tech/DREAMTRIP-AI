import type { TravelGuide } from "@/src/types/travel";

export const TRAVEL_GUIDES: TravelGuide[] = [
  {
    slug: "10-beautiful-places-to-visit-in-europe",
    title: "10 Beautiful Places to Visit in Europe",
    category: "Europe",
    readingTime: "6 min read",
    publishedDate: "March 2026",
    author: "Claire Bennett",
    excerpt:
      "From sunlit Cycladic terraces to quiet riverside quarters, a curated edit of European cities and coastlines worth taking slowly.",
    coverImage: "/src/assets/images/dest_santorini_1798479547638.jpg",
    suggestedDestinationSlug: "santorini-greece",
    sections: [
      {
        heading: "1. Santorini & the lesser-known Cyclades",
        paragraphs: [
          "The Aegean shines brightest just outside peak summer. In late May or September, morning light glides across chalk-white caldera walls while sea breezes stay mild and unhurried.",
          "Anchor two nights near quiet Imerovigli, walk the ridge trail early, and pair your stay with neighboring Milos or Folegandros for quieter coves.",
        ],
      },
      {
        heading: "2. Paris beyond the headline checklist",
        paragraphs: [
          "Choose one arrondissement per day and leave unscheduled hours for park benches, neighborhood bakeries, and quiet courtyard galleries like the Musée Rodin.",
          "Early evening walks along the Left Bank offer some of Europe's most enduring architecture without spending a cent.",
        ],
      },
      {
        heading: "3. Lisbon, Kyoto-like calm in the Algarve, and Lake Como",
        paragraphs: [
          "Round out your European wish list with Lisbon's sunlit hills, the pastel harbor towns of southern France, Lake Como's ferry-connected villages, Seville's tiled courtyards, and Scotland's sweeping Skye coastlines.",
          "Traveling between shoulder seasons preserves both local pace and budget headroom for memorable dining and boutique stays.",
        ],
        callout:
          "Planning rule: Limit multi-city European trips to one base every 3–4 nights. Rail time feels effortless when you aren't constantly repacking.",
      },
    ],
  },
  {
    slug: "best-affordable-tropical-destinations",
    title: "Best Affordable Tropical Destinations",
    category: "Tropical",
    readingTime: "5 min read",
    publishedDate: "February 2026",
    author: "Daniel Ortiz",
    excerpt:
      "Crystal lagoons, palm-shaded valleys, and extraordinary local hospitality—where your warm-weather travel budget stretches furthest.",
    coverImage: "/src/assets/images/dest_bali_1798479547278.jpg",
    suggestedDestinationSlug: "bali-indonesia",
    sections: [
      {
        heading: "Bali's lush inland valleys",
        paragraphs: [
          "Beyond headline beach clubs, central Bali delivers remarkable design-forward guesthouses, verdant rice-terrace hikes, and freshly prepared regional dishes at grounded daily prices.",
          "Stay in family-owned bungalows just outside central Ubud to enjoy morning birdsong and easy valley access without traffic congestion.",
        ],
      },
      {
        heading: "Local islands in the Maldives",
        paragraphs: [
          "Many travelers assume the Maldives belongs solely to private seaplane resorts. Public ferries and modest island guesthouses across Maafushi, Thulusdhoo, and Dhigurah open the exact same turquoise coral reefs to mid-range planners.",
        ],
      },
      {
        heading: "Smart seasonal timing",
        paragraphs: [
          "Visiting tropical destinations during the dry-edge shoulder months—April, early May, or October—typically balances bright mornings, brief passing showers, and calmer accommodation demand across Southeast Asia and the Indian Ocean.",
        ],
        callout:
          "Budget insight: Spending 60% of your stay inland or on local islands and saving 2 splurge nights for a dream cliffside or lagoon property keeps trip costs balanced.",
      },
    ],
  },
  {
    slug: "how-to-travel-the-world-on-a-budget",
    title: "How to Travel the World on a Budget",
    category: "Budget",
    readingTime: "7 min read",
    publishedDate: "January 2026",
    author: "Hannah Lindholm",
    excerpt:
      "Practical planning frameworks for designing refined, comfortable international trips without overspending on transport or last-minute logistics.",
    coverImage: "/src/assets/images/dest_paris_1798479547888.jpg",
    suggestedDestinationSlug: "paris-france",
    sections: [
      {
        heading: "Start with daily rhythm, not cheap hacks",
        paragraphs: [
          "Budget travel feels luxurious when you invest intentionally. Stay slightly outside historic epicenters along direct transit lines, make lunch your celebratory sit-down meal, and treat morning espresso and market fruit as simple daily rituals.",
        ],
      },
      {
        heading: "Cluster neighborhoods geographically",
        paragraphs: [
          "Transport leaks money silently. Organizing each itinerary day inside one walkable quarter reduces taxi rides, removes decision fatigue, and lets you discover quieter side-street cafes.",
        ],
      },
      {
        heading: "Build a 12% flexibility buffer",
        paragraphs: [
          "Reserve roughly 10–12% of your trip budget for spontaneous train upgrades, museum audio guides, or that unforgettable sunset dinner you spot while walking. Knowing a buffer exists eliminates constant cost anxiety.",
        ],
        callout:
          "Try entering your exact total budget and currency in the DreamTrip AI planner to see balanced category estimates across lodging, dining, transit, and activities.",
      },
    ],
  },
  {
    slug: "ultimate-guide-to-your-first-solo-trip",
    title: "The Ultimate Guide to Your First Solo Trip",
    category: "Solo Travel",
    readingTime: "8 min read",
    publishedDate: "December 2025",
    author: "Maya Takahashi",
    excerpt:
      "How to pick a welcoming first destination, pace your days with confidence, and turn quiet meals into the highlight of your journey.",
    coverImage: "/src/assets/images/dest_kyoto_1798479548558.jpg",
    suggestedDestinationSlug: "kyoto-japan",
    sections: [
      {
        heading: "Choose effortless transit and walkability",
        paragraphs: [
          "Cities like Kyoto, Lisbon, and Copenhagen shine for first-time solo travelers. Clear transit signage, vibrant cafe culture, safe evening promenades, and strong counter-dining traditions make moving alone feel natural from hour one.",
        ],
      },
      {
        heading: "Anchor one plan per morning",
        paragraphs: [
          "Avoid overscheduling. Pick a single morning anchor—a neighborhood walking tour, ceramics workshop, or museum wing—and keep afternoons deliberately fluid for wandering, journaling, or resting.",
        ],
      },
      {
        heading: "Master the joyful solo dinner",
        paragraphs: [
          "Sit at the counter whenever possible, arrive shortly after opening hours for calm seating, or carry a slim paperback. Sharing quick greetings with baristas and shopkeepers naturally shapes the warmth of your trip.",
        ],
        callout:
          "Always share a saved copy of your itinerary PDF with someone at home before flying, including neighborhood names and planned transit days.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): TravelGuide | undefined {
  return TRAVEL_GUIDES.find((g) => g.slug === slug);
}
