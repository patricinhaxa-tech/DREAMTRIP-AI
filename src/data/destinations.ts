import type { Destination } from "@/src/types/travel";

export const HERO_IMAGE = "/assets/aistudio/image_0dbd2691.png";

export const DESTINATIONS: Destination[] = [
  {
    slug: "bali-indonesia",
    name: "Bali",
    country: "Indonesia",
    region: "Asia",
    shortDescription:
      "Emerald rice terraces, serene open-air villas, volcanic coastlines, and unhurried morning rituals.",
    fullDescription:
      "Bali balances lush highland serenity with sunlit surf towns and deeply rooted Hindu-Balinese craft traditions. Split your stay between the misty valleys around Ubud and the limestone cliffs of Uluwatu for two completely distinct rhythms on one island.",
    estimatedBudgetRange: "$1,100 – $2,200 est. / week",
    recommendedDays: "7–10 days",
    bestTimeToVisit: "April – October",
    styles: ["Relaxation", "Nature", "Cultural", "Romantic", "Food & Experiences"],
    image: "/src/assets/images/dest_bali_1798479547278.jpg",
    featuredOnHome: true,
    dailyBudgets: {
      budget: "$45 – $70 / day",
      midRange: "$110 – $190 / day",
      luxury: "$320+ / day",
    },
    highlights: [
      {
        title: "Tegallalang & Campuhan Ridge at dawn",
        description:
          "Walk the ridge path before 7:30 AM for cool air, golden mist over palm ravines, and quiet local life.",
      },
      {
        title: "Tirta Empul & highland temples",
        description:
          "Explore sacred spring courtyards respectfully with a sarong and local guide to understand water purification rituals.",
      },
      {
        title: "Bukit Peninsula cliff beaches",
        description:
          "Spend slow afternoons around Bingin and Melasti with warm limestone coves and late-day sea breezes.",
      },
      {
        title: "Balinese market-to-table cooking",
        description:
          "Taste roasted spice pastes, pandan sweets, and fresh coastal seafood prepared in family-run compounds.",
      },
    ],
    neighborhoods: [
      {
        name: "Ubud (Penestanan & Sayan)",
        character: "Lush rice fields, artisan ceramics, quiet wellness retreats, and galleries.",
      },
      {
        name: "Canggu & Pererenan",
        character: "Minimalist cafes, black-sand surf breaks, and relaxed coastal dining.",
      },
      {
        name: "Uluwatu",
        character: "Elevated limestone cliffs, panoramic sunsets, and secluded cove beaches.",
      },
    ],
    localTips: [
      "Group outings by region—cross-island traffic can easily double drive times after mid-morning.",
      "Carry modest sarong attire for temple visits, though many larger sites lend one at entry.",
      "Book trusted private drivers for full highland day trips to keep the pace comfortable.",
    ],
    sampleBudgetUsd: 1600,
  },
  {
    slug: "santorini-greece",
    name: "Santorini",
    country: "Greece",
    region: "Europe",
    shortDescription:
      "Whitewashed cliffside villages, volcanic vineyards, and luminous sunsets above the deep blue Aegean.",
    fullDescription:
      "Few coastlines feel as sculptural as Santorini's caldera rim. Beyond the iconic blue domes of Oia, the island rewards slower travelers with cliffside walking paths, crisp mineral Assyrtiko wines, and quiet villages like Pyrgos and Megalochori.",
    estimatedBudgetRange: "$1,600 – $3,100 est. / 5–7 days",
    recommendedDays: "4–6 days",
    bestTimeToVisit: "May – June, Sept – Oct",
    styles: ["Romantic", "Relaxation", "Luxury", "Food & Experiences", "Cultural"],
    image: "/src/assets/images/dest_santorini_1798479547638.jpg",
    featuredOnHome: true,
    dailyBudgets: {
      budget: "$95 – $140 / day",
      midRange: "$210 – $360 / day",
      luxury: "$550+ / day",
    },
    highlights: [
      {
        title: "Fira to Oia caldera trail",
        description:
          "A sweeping 10 km coastal path connecting cliffside chapels, volcanic stone outcrops, and open Aegean vistas.",
      },
      {
        title: "Ancient Akrotiri excavations",
        description:
          "Step beneath a shaded archaeological pavilion to see remarkably preserved Minoan frescoes and streets.",
      },
      {
        title: "Volcanic basket-vine wine tasting",
        description:
          "Sample crisp white Assyrtiko grown in low spiral vines shielded from Aegean summer winds.",
      },
      {
        title: "Pyrgos village at golden hour",
        description:
          "Climb quiet vaulted lanes to the hilltop ruins for panoramic views without the evening crowds.",
      },
    ],
    neighborhoods: [
      {
        name: "Imerovigli",
        character: "Tranquil cliffside elevation with uninterrupted sunset views and serene suites.",
      },
      {
        name: "Pyrgos",
        character: "Inland hillside authenticity, cycladic courtyards, and family-run tavernas.",
      },
      {
        name: "Oia",
        character: "Postcard architecture, marble alleyways, and boutique galleries best enjoyed early morning.",
      },
    ],
    localTips: [
      "Visit Oia's narrow marble streets before 8:30 AM for quiet light and unhurried photography.",
      "Pack well-cushioned walking shoes—volcanic stone steps can be slick after dry winds.",
      "Reserve seaside tavernas in Amoudi Bay ahead of time during late spring and early autumn.",
    ],
    sampleBudgetUsd: 2200,
  },
  {
    slug: "paris-france",
    name: "Paris",
    country: "France",
    region: "Europe",
    shortDescription:
      "Sunlit Haussmannian boulevards, quiet museum courtyards, artisan bakeries, and timeless river walks.",
    fullDescription:
      "Paris is designed for walking without a rushed checklist. Trade back-to-back landmarks for morning espresso at zinc counters, quiet gardens like Palais-Royal, neighborhood bookshops in Le Marais, and late twilight along the banks of the Seine.",
    estimatedBudgetRange: "$1,500 – $2,900 est. / 5–7 days",
    recommendedDays: "5–7 days",
    bestTimeToVisit: "April – June, Sept – Oct",
    styles: ["Cultural", "Romantic", "Food & Experiences", "Luxury"],
    image: "/src/assets/images/dest_paris_1798479547888.jpg",
    featuredOnHome: true,
    dailyBudgets: {
      budget: "$110 – $160 / day",
      midRange: "$220 – $360 / day",
      luxury: "$520+ / day",
    },
    highlights: [
      {
        title: "Musée d'Orsay & Left Bank quays",
        description:
          "Browse sunlit Impressionist galleries inside a grand Beaux-Arts station, then stroll past riverside bouquinistes.",
      },
      {
        title: "Le Marais hidden courtyards",
        description:
          "Discover 17th-century stone squares, independent perfumeries, and warm morning viennoiseries.",
      },
      {
        title: "Jardin du Luxembourg afternoon",
        description:
          "Pause on sage-green garden chairs beneath chestnut trees with fresh fruit and market cheeses.",
      },
      {
        title: "Montmartre side streets at sunrise",
        description:
          "Bypass Place du Tertre for peaceful ivy-draped stairways and panoramic eastern light.",
      },
    ],
    neighborhoods: [
      {
        name: "Le Marais (3rd & 4th)",
        character: "Historic architecture, design boutiques, art galleries, and vibrant bistros.",
      },
      {
        name: "Saint-Germain-des-Prés",
        character: "Literary heritage, classic terrace cafes, and central river access.",
      },
      {
        name: "Canal Saint-Martin",
        character: "Relaxed local spirit, independent coffee roasters, and shaded footbridges.",
      },
    ],
    localTips: [
      "Always greet shopkeepers and servers with a simple 'Bonjour' before speaking.",
      "Pre-book timed museum entry slots directly on official museum sites weeks ahead.",
      "Pair one neighborhood per half-day to enjoy walking rather than spending hours underground on the Métro.",
    ],
    sampleBudgetUsd: 2100,
  },
  {
    slug: "maldives",
    name: "Maldives",
    country: "Maldives",
    region: "Indian Ocean",
    shortDescription:
      "Glass-clear coral lagoons, pale teakwood jetties, tranquil reefs, and effortless barefoot calm.",
    fullDescription:
      "Strung across turquoise atolls in the Indian Ocean, the Maldives delivers rare horizontal quiet—where mornings begin with swimming straight from sunlit decks and evenings dissolve into starry reflections over the sea.",
    estimatedBudgetRange: "$2,400 – $4,800 est. / 5–7 days",
    recommendedDays: "5–7 days",
    bestTimeToVisit: "November – April",
    styles: ["Relaxation", "Luxury", "Romantic", "Nature"],
    image: "/src/assets/images/dest_maldives_1798479548302.jpg",
    featuredOnHome: true,
    dailyBudgets: {
      budget: "$110 – $170 / day (local islands)",
      midRange: "$290 – $480 / day",
      luxury: "$850+ / day",
    },
    highlights: [
      {
        title: "House-reef snorkeling at slack tide",
        description:
          "Float quietly above coral shelves frequented by parrotfish, rays, and sea turtles right offshore.",
      },
      {
        title: "Traditional dhoni sunset sail",
        description:
          "Drift between quiet sandbanks aboard a handcrafted wooden boat as warm amber light crosses the horizon.",
      },
      {
        title: "Local island cultural lunch",
        description:
          "Experience Maldivian hospitality on inhabited islands like Maafushi or Thulusdhoo with fresh tuna curries.",
      },
      {
        title: "Bioluminescent night walk",
        description:
          "During certain moonless tides, gentle shoreline waves shimmer softly along dark coral sands.",
      },
    ],
    neighborhoods: [
      {
        name: "North Malé Atoll",
        character: "Easy speedboat access from Velana Airport with calm, clear lagoons.",
      },
      {
        name: "Baa Atoll",
        character: "UNESCO Biosphere Reserve celebrated for marine biodiversity and manta sightings.",
      },
      {
        name: "South Ari Atoll",
        character: "Expansive coral flats, gentle surf channels, and peaceful sunset horizons.",
      },
    ],
    localTips: [
      "Factor speedboat or seaplane transfers into your overall trip budget early when comparing atolls.",
      "Pack reef-safe mineral sunscreen and lightweight UV swimwear for long snorkel sessions.",
      "Local guesthouse islands offer meaningful savings alongside authentic Maldivian dining.",
    ],
    sampleBudgetUsd: 3400,
  },
  {
    slug: "kyoto-japan",
    name: "Kyoto",
    country: "Japan",
    region: "Asia",
    shortDescription:
      "Lantern-lit wooden streets, mossy Zen gardens, seasonal kaiseki dining, and timeless craft.",
    fullDescription:
      "Kyoto invites deliberate stillness. Wander weathered cedar alleys in Higashiyama before dusk, pause inside quiet temple tea rooms overlooking raked gravel gardens, and savor meals attuned to the exact week of the season.",
    estimatedBudgetRange: "$1,450 – $2,750 est. / 6–8 days",
    recommendedDays: "5–8 days",
    bestTimeToVisit: "March – May, Oct – Nov",
    styles: ["Cultural", "Food & Experiences", "Nature", "Relaxation"],
    image: "/src/assets/images/dest_kyoto_1798479548558.jpg",
    featuredOnHome: true,
    dailyBudgets: {
      budget: "$85 – $130 / day",
      midRange: "$175 – $290 / day",
      luxury: "$460+ / day",
    },
    highlights: [
      {
        title: "Higashiyama & Kiyomizu at daybreak",
        description:
          "Stroll stone-paved lanes lined with wooden machiya townhouses while morning lanterns linger against cedar walls.",
      },
      {
        title: "Philosopher's Path & quiet Zen temples",
        description:
          "Follow the shaded canal north past moss gardens, understated stone shrines, and artisan coffee stops.",
      },
      {
        title: "Arashiyama bamboo & river gorge",
        description:
          "Arrive early, then continue uphill to Otagi Nenbutsu-ji and peaceful tea houses above the Katsura River.",
      },
      {
        title: "Nishiki Market & evening yokocho dining",
        description:
          "Taste pickled seasonal vegetables, freshly ground matcha, and counter-seated yakitori dishes.",
      },
    ],
    neighborhoods: [
      {
        name: "Higashiyama",
        character: "Preserved wooden architecture, quiet temple bells, and classic evening atmosphere.",
      },
      {
        name: "Nakagyo (Central Kyoto)",
        character: "Walkable cafes, contemporary craft boutiques, and convenient transit lines.",
      },
      {
        name: "Arashiyama",
        character: "Forested riverside serenity, morning mist, and traditional ryokan stays.",
      },
    ],
    localTips: [
      "Start major temples around 7:30 AM and reserve afternoons for lesser-visited gardens and craft shops.",
      "Load a digital or physical IC card (Suica/ICOCA) for seamless bus, subway, and convenience-store taps.",
      "Carry a light reusable bag and coin pouch, as public street bins are intentionally rare.",
    ],
    sampleBudgetUsd: 1950,
  },
  {
    slug: "dubai-uae",
    name: "Dubai",
    country: "UAE",
    region: "Middle East",
    shortDescription:
      "Architectural skyline geometry, warm Arabian desert dunes, coastal promenades, and heritage souks.",
    fullDescription:
      "Dubai bridges futuristic urban craft with serene desert horizons and old creekside trade neighborhoods. Spend mornings along coral-stone wind towers in Al Fahidi, afternoons by warm Gulf waters, and evenings under clear desert skies.",
    estimatedBudgetRange: "$1,550 – $3,000 est. / 5–7 days",
    recommendedDays: "4–6 days",
    bestTimeToVisit: "November – March",
    styles: ["Luxury", "Adventure", "Cultural", "Food & Experiences"],
    artworkVariant: "dubai",
    featuredOnHome: true,
    dailyBudgets: {
      budget: "$90 – $140 / day",
      midRange: "$210 – $370 / day",
      luxury: "$560+ / day",
    },
    highlights: [
      {
        title: "Al Fahidi Historic District & abra crossing",
        description:
          "Walk shaded sandstone courtyards and ride a traditional wooden boat across Dubai Creek to the spice souk.",
      },
      {
        title: "Architectural Downtown promenade",
        description:
          "Experience serene morning light across contemporary museums, reflective basins, and elevated skyline views.",
      },
      {
        title: "Desert conservation reserve at sunset",
        description:
          "Swap noisy dune bashing for a peaceful twilight wildlife drive and candlelit Bedouin-inspired dinner.",
      },
      {
        title: "Alserkal Avenue contemporary arts",
        description:
          "Explore converted warehouse galleries, indie roasteries, and regional design studios in Al Quoz.",
      },
    ],
    neighborhoods: [
      {
        name: "Downtown Dubai",
        character: "Refined urban walkability, iconic architecture, and polished evening dining.",
      },
      {
        name: "Jumeirah & Umm Suqeim",
        character: "Airy beachfront villas, coastal cycling paths, and relaxed garden cafes.",
      },
      {
        name: "Al Seef & Deira Creekside",
        character: "Historic trading character, lantern alleys, and traditional waterfront atmosphere.",
      },
    ],
    localTips: [
      "Winter months (November to March) offer ideal daytime temperatures for walking and outdoor dining.",
      "The Dubai Metro connects major districts cleanly—use Nol cards for effortless travel.",
      "Dress modestly when visiting heritage quarters, mosques, and traditional souks.",
    ],
    sampleBudgetUsd: 2150,
  },
  {
    slug: "lisbon-portugal",
    name: "Lisbon",
    country: "Portugal",
    region: "Europe",
    shortDescription:
      "Sun-washed terracotta rooftops, tiled facades, Atlantic viewpoints, and unhurried neighborhood cafes.",
    fullDescription:
      "Built across seven sunlit hills above the Tagus estuary, Lisbon blends maritime heritage with contemporary design studios, golden afternoon miradouros, and warm neighborhood hospitality.",
    estimatedBudgetRange: "$1,150 – $2,100 est. / 5–7 days",
    recommendedDays: "4–6 days",
    bestTimeToVisit: "April – June, Sept – Oct",
    styles: ["Cultural", "Food & Experiences", "Romantic", "Adventure"],
    artworkVariant: "lisbon",
    featuredOnHome: false,
    dailyBudgets: {
      budget: "$70 – $105 / day",
      midRange: "$145 – $235 / day",
      luxury: "$360+ / day",
    },
    highlights: [
      {
        title: "Alfama alleys & Miradouro de Santa Luzia",
        description:
          "Wander winding staircases tiled in cobalt azulejos overlooking red-roofed river views.",
      },
      {
        title: "Day trip to Sintra's forested hills",
        description:
          "Take the morning train into misty gardens, coastal cliffs, and historic hillside palaces.",
      },
      {
        title: "Belém riverfront & morning pastries",
        description:
          "Walk past limestone monasteries and quiet marina paths with warm custard tarts fresh from the oven.",
      },
    ],
    neighborhoods: [
      {
        name: "Príncipe Real",
        character: "Leafy squares, independent fashion boutiques, and refined wine bars.",
      },
      {
        name: "Chiado & Baixa",
        character: "Historic bookshops, classical plazas, and central transit convenience.",
      },
      {
        name: "Alfama",
        character: "Intimate hillside lanes, morning laundry lines, and acoustic fado evenings.",
      },
    ],
    localTips: [
      "Pack cushioned rubber-sole shoes—Lisbon's limestone calçada pavements can be steep and glossy.",
      "Take the scenic ferry to Cacilhas near sunset for calm river views back toward the skyline.",
    ],
    sampleBudgetUsd: 1550,
  },
  {
    slug: "marrakech-morocco",
    name: "Marrakech",
    country: "Morocco",
    region: "Africa",
    shortDescription:
      "Intimate courtyard riads, terracotta medina walls, orange-blossom gardens, and Atlas horizons.",
    fullDescription:
      "Marrakech rewards curiosity behind carved wooden doors. Step from lively artisan lanes into hushed tiled courtyards, rooftop mint-tea terraces, and day excursions toward the high valleys of the Atlas Mountains.",
    estimatedBudgetRange: "$950 – $1,950 est. / 5–7 days",
    recommendedDays: "4–6 days",
    bestTimeToVisit: "March – May, Sept – Nov",
    styles: ["Cultural", "Food & Experiences", "Adventure", "Romantic"],
    artworkVariant: "marrakech",
    featuredOnHome: false,
    dailyBudgets: {
      budget: "$55 – $90 / day",
      midRange: "$125 – $215 / day",
      luxury: "$350+ / day",
    },
    highlights: [
      {
        title: "Ben Youssef Madrasa & quiet northern souks",
        description:
          "Admire intricate cedarwood carving and serene marble reflection pools in soft morning light.",
      },
      {
        title: "Riad courtyard afternoon & hammam",
        description:
          "Balance bustling morning explorations with restful eucalyptus steam rituals and terrace reading.",
      },
      {
        title: "Atlas foothill tea & village walk",
        description:
          "Escape the city heat for walnut groves, terraced Berber villages, and panoramic ridge views.",
      },
    ],
    neighborhoods: [
      {
        name: "Mouassine & Kasbah",
        character: "Walkable medina heart with intimate boutique riads and calm side alleys.",
      },
      {
        name: "Guéliz",
        character: "Contemporary art galleries, wide tree-lined avenues, and modern cafés.",
      },
    ],
    localTips: [
      "Download offline maps before exploring deeper medina alleys, and accept directions with a smile.",
      "Keep small Moroccan dirham notes on hand for taxis, artisans, and mint tea stops.",
    ],
    sampleBudgetUsd: 1350,
  },
  {
    slug: "swiss-alps-switzerland",
    name: "Swiss Alps",
    country: "Switzerland",
    region: "Europe",
    shortDescription:
      "Glacial emerald lakes, crisp alpine rail routes, timber chalets, and panoramic mountain ridges.",
    fullDescription:
      "Move through the Bernese Oberland and Engadin by whisper-quiet panoramic trains, stepping from lakeside promenades to wildflower hiking trails above snow-dusted peaks.",
    estimatedBudgetRange: "$2,200 – $4,100 est. / 6–8 days",
    recommendedDays: "5–8 days",
    bestTimeToVisit: "June – Sept, Dec – March",
    styles: ["Nature", "Adventure", "Relaxation", "Luxury"],
    artworkVariant: "alps",
    featuredOnHome: false,
    dailyBudgets: {
      budget: "$145 – $210 / day",
      midRange: "$280 – $430 / day",
      luxury: "$650+ / day",
    },
    highlights: [
      {
        title: "Lake Brienz & Lauterbrunnen valley",
        description:
          "Walk gently beside turquoise glacial waters and sheer cliffside waterfalls linked by effortless rail.",
      },
      {
        title: "Scenic alpine rail & ridge walks",
        description:
          "Trade highway driving for punctual mountain trains and cable cars opening onto sweeping panoramas.",
      },
      {
        title: "Mountain hut lunch with local cheese",
        description:
          "Savor warm rösti and alpine pasture cheeses on timber sun decks overlooking the valley floor.",
      },
    ],
    neighborhoods: [
      {
        name: "Wengen & Mürren",
        character: "Car-free alpine villages perched directly above dramatic valley views.",
      },
      {
        name: "Grindelwald",
        character: "Lively base with sweeping north-face peaks and direct cableway connections.",
      },
    ],
    localTips: [
      "Evaluate a Swiss Half Fare Card—it frequently offsets rail and mountain gondola costs quickly.",
      "Pack layered breathable outerwear even in midsummer; ridge temperatures drop quickly after 4 PM.",
    ],
    sampleBudgetUsd: 2900,
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}

export function findDestinationByName(name: string): Destination | undefined {
  const lower = name.toLowerCase();
  return DESTINATIONS.find(
    (d) =>
      lower.includes(d.name.toLowerCase()) ||
      lower.includes(d.country.toLowerCase())
  );
}
