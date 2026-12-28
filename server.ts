import "dotenv/config";
import express, { type Request, type Response } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: "1mb" }));

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

const VALID_CURRENCIES = ["USD", "EUR", "GBP", "AED", "JPY", "CAD", "AUD"] as const;
const VALID_TRAVELERS = ["Solo", "Couple", "Friends", "Family"] as const;
const VALID_DURATIONS = [
  "Weekend",
  "5–7 days",
  "1–2 weeks",
  "More than 2 weeks",
] as const;

interface PlanTripBody {
  destination: string;
  startDate?: string;
  endDate?: string;
  budget: number;
  currency: string;
  travelers: string;
  styles: string[];
  duration: string;
  notes?: string;
}

interface RefineDayBody {
  destination: string;
  currency: string;
  travelers: string;
  styles: string[];
  budget: number;
  totalDays: number;
  day: {
    dayNumber: number;
    title: string;
    neighborhood: string;
    summary: string;
    estimatedCost: number;
    activities: Array<{
      timeOfDay: string;
      time: string;
      title: string;
      description: string;
      neighborhood: string;
      duration: string;
      estimatedCost: number;
      category: string;
      tip: string;
    }>;
  };
  instruction: string;
}

const itinerarySchema = {
  type: "object",
  properties: {
    title: { type: "string", description: "Editorial, inspiring title for the trip." },
    destination: { type: "string", description: "City/region name." },
    country: { type: "string", description: "Country name." },
    overview: {
      type: "string",
      description: "2-3 sentence evocative editorial overview tailored to the traveler's style.",
    },
    bestSeasonNote: {
      type: "string",
      description: "Brief note on seasonal conditions or timing considerations.",
    },
    totalEstimatedCost: {
      type: "number",
      description: "Realistic estimated total cost for the whole trip in the requested currency.",
    },
    currency: { type: "string" },
    days: {
      type: "array",
      items: {
        type: "object",
        properties: {
          dayNumber: { type: "integer" },
          title: { type: "string" },
          neighborhood: { type: "string" },
          summary: { type: "string" },
          estimatedCost: { type: "number" },
          activities: {
            type: "array",
            items: {
              type: "object",
              properties: {
                timeOfDay: {
                  type: "string",
                  enum: ["Morning", "Lunch", "Afternoon", "Dinner", "Evening"],
                },
                time: { type: "string", description: "e.g. 09:00 AM" },
                title: { type: "string" },
                description: { type: "string" },
                neighborhood: { type: "string" },
                duration: { type: "string", description: "e.g. 2 hours" },
                estimatedCost: { type: "number" },
                category: {
                  type: "string",
                  enum: ["Sightseeing", "Dining", "Culture", "Nature", "Relaxation", "Experience"],
                },
                tip: { type: "string" },
              },
              required: [
                "timeOfDay",
                "time",
                "title",
                "description",
                "neighborhood",
                "duration",
                "estimatedCost",
                "category",
                "tip",
              ],
            },
          },
        },
        required: ["dayNumber", "title", "neighborhood", "summary", "estimatedCost", "activities"],
      },
    },
    expenseBreakdown: {
      type: "array",
      items: {
        type: "object",
        properties: {
          category: { type: "string" },
          amount: { type: "number" },
          notes: { type: "string" },
        },
        required: ["category", "amount", "notes"],
      },
    },
    accommodations: {
      type: "array",
      items: {
        type: "object",
        properties: {
          neighborhood: { type: "string" },
          vibe: { type: "string" },
          stayStyle: { type: "string", description: "e.g. Boutique guesthouse, cliffside hotel" },
          estimatedNightlyRange: {
            type: "string",
            description: "Honest rough planning range in requested currency, e.g. $140–$220 / night",
          },
          whyStayHere: { type: "string" },
        },
        required: ["neighborhood", "vibe", "stayStyle", "estimatedNightlyRange", "whyStayHere"],
      },
    },
    travelTips: {
      type: "array",
      items: {
        type: "object",
        properties: {
          topic: { type: "string" },
          detail: { type: "string" },
        },
        required: ["topic", "detail"],
      },
    },
    packingList: {
      type: "array",
      items: { type: "string" },
    },
  },
  required: [
    "title",
    "destination",
    "country",
    "overview",
    "bestSeasonNote",
    "totalEstimatedCost",
    "currency",
    "days",
    "expenseBreakdown",
    "accommodations",
    "travelTips",
    "packingList",
  ],
};

const daySchema = {
  type: "object",
  properties: {
    dayNumber: { type: "integer" },
    title: { type: "string" },
    neighborhood: { type: "string" },
    summary: { type: "string" },
    estimatedCost: { type: "number" },
    activities: {
      type: "array",
      items: {
        type: "object",
        properties: {
          timeOfDay: {
            type: "string",
            enum: ["Morning", "Lunch", "Afternoon", "Dinner", "Evening"],
          },
          time: { type: "string" },
          title: { type: "string" },
          description: { type: "string" },
          neighborhood: { type: "string" },
          duration: { type: "string" },
          estimatedCost: { type: "number" },
          category: {
            type: "string",
            enum: ["Sightseeing", "Dining", "Culture", "Nature", "Relaxation", "Experience"],
          },
          tip: { type: "string" },
        },
        required: [
          "timeOfDay",
          "time",
          "title",
          "description",
          "neighborhood",
          "duration",
          "estimatedCost",
          "category",
          "tip",
        ],
      },
    },
  },
  required: ["dayNumber", "title", "neighborhood", "summary", "estimatedCost", "activities"],
};

function computeDayCount(startDate?: string, endDate?: string, duration?: string): number {
  if (startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (!Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime()) && end >= start) {
      const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      return Math.min(Math.max(diff, 2), 10);
    }
  }
  switch (duration) {
    case "Weekend":
      return 3;
    case "5–7 days":
      return 6;
    case "1–2 weeks":
      return 8;
    case "More than 2 weeks":
      return 10;
    default:
      return 5;
  }
}

async function callGeminiWithRetry<T>(fn: () => Promise<T>, maxRetries = 1): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: unknown) {
      lastError = error;
      const errObj = error as { status?: number; message?: string };
      const isTransient = errObj?.status === 429 || (errObj?.status && errObj.status >= 500);
      if (!isTransient || attempt === maxRetries) {
        break;
      }
      await new Promise((resolve) => setTimeout(resolve, 900 * (attempt + 1)));
    }
  }
  throw lastError;
}

function handleApiError(res: Response, error: unknown) {
  console.error("DreamTrip AI API error:", error);
  const errObj = error as { status?: number; message?: string };
  const status = errObj?.status;
  const msg = String(errObj?.message || "");

  if (status === 403 || msg.includes("PERMISSION_DENIED") || msg.includes("API_KEY_INVALID")) {
    return res.status(401).json({
      error:
        "The AI planning service could not authenticate. Please verify your GEMINI_API_KEY in Settings > Secrets.",
    });
  }
  if (status === 429 || msg.includes("RESOURCE_EXHAUSTED")) {
    return res.status(429).json({
      error:
        "Our itinerary planner is currently busy. Please wait a few seconds and try generating your trip again.",
    });
  }
  return res.status(500).json({
    error: "We could not generate your itinerary right now. Please try again in a moment.",
  });
}

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(getAiClient()),
  });
});

app.post("/api/plan-trip", async (req: Request, res: Response) => {
  try {
    const body = req.body as Partial<PlanTripBody>;
    const destination = typeof body.destination === "string" ? body.destination.trim() : "";
    const budget = Number(body.budget);
    const currency =
      typeof body.currency === "string" &&
      (VALID_CURRENCIES as readonly string[]).includes(body.currency)
        ? body.currency
        : "USD";
    const travelers =
      typeof body.travelers === "string" &&
      (VALID_TRAVELERS as readonly string[]).includes(body.travelers)
        ? body.travelers
        : "Couple";
    const duration =
      typeof body.duration === "string" &&
      (VALID_DURATIONS as readonly string[]).includes(body.duration)
        ? body.duration
        : "5–7 days";
    const styles = Array.isArray(body.styles)
      ? body.styles.filter((s): s is string => typeof s === "string").slice(0, 5)
      : ["Cultural"];
    const notes = typeof body.notes === "string" ? body.notes.trim().slice(0, 500) : "";
    const startDate = typeof body.startDate === "string" ? body.startDate : undefined;
    const endDate = typeof body.endDate === "string" ? body.endDate : undefined;

    if (!destination || destination.length < 2 || destination.length > 100) {
      return res.status(400).json({
        error: "Please enter a valid destination city, region, or country.",
      });
    }
    if (!Number.isFinite(budget) || budget < 100 || budget > 10000000) {
      return res.status(400).json({
        error: "Please enter a realistic total trip budget.",
      });
    }
    if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
      return res.status(400).json({
        error: "Your return date must be on or after your departure date.",
      });
    }

    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({
        error:
          "AI trip generation is not configured yet. Please add a valid GEMINI_API_KEY in Settings > Secrets to generate live personalized itineraries.",
      });
    }

    const dayCount = computeDayCount(startDate, endDate, duration);

    const systemInstruction = `You are a senior international travel planner for DREAMTRIP AI, an upscale minimalist travel startup comparable to Monocle Travel Guides and Condé Nast Traveler.
Craft thoughtful, logistically smart, deeply authentic itineraries that balance iconic highlights with quiet local neighborhoods and hidden gems.
CRITICAL HONESTY RULES:
- Never fabricate live flight availability, specific flight numbers, real-time hotel availability, discount codes, or booking confirmation details.
- Present all prices strictly as realistic estimated planning ranges in ${currency}.
- Group each day geographically so travelers spend less time crisscrossing the city.
- Write crisp, vivid, unpretentious editorial copy without exclamation-mark clutter or generic clichés.`;

    const prompt = `Create a structured ${dayCount}-day personalized travel itinerary for:
- Destination: ${destination}
- Travelers: ${travelers}
- Total target budget: ${budget} ${currency} (excluding long-haul flights unless noted separately in expenseBreakdown as optional estimate note)
- Travel dates: ${startDate && endDate ? `${startDate} to ${endDate}` : `Flexible (${duration})`}
- Selected trip length preference: ${duration}
- Travel styles: ${styles.length > 0 ? styles.join(", ") : "Balanced Cultural & Relaxation"}
${notes ? `- Extra preferences from traveler: ${notes}` : ""}

Requirements:
- Generate EXACTLY ${dayCount} days, numbered 1 through ${dayCount}.
- Each day must include 4 to 5 well-paced activities (covering Morning, Lunch, Afternoon, Dinner, and optional Evening).
- Provide 5 expenseBreakdown categories (Accommodation, Dining & Cafes, Activities & Culture, Local Transport, Buffer & Extras) whose amounts add up realistically near the target budget in ${currency}.
- Provide 3 accommodation neighborhood recommendations (with vibe, stay style, rough estimated nightly range in ${currency}, and why stay there).
- Provide 5 genuinely practical travel tips (transport, etiquette, timing, money, reservations).
- Provide 8 concise packing list items suited to the destination and travel styles.
- Keep currency consistently set to "${currency}".`;

    const interaction = await callGeminiWithRetry(() =>
      ai.interactions.create({
        model: "gemini-helium",
        input: prompt,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: "low" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: itinerarySchema,
        },
        store: false,
      })
    );

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new Error("Empty response from AI planner.");
    }

    const parsed = JSON.parse(rawText);
    const id = `trip_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    res.json({
      id,
      createdAt: new Date().toISOString(),
      source: "ai",
      request: {
        destination,
        startDate,
        endDate,
        budget,
        currency,
        travelers,
        styles,
        duration,
        notes,
      },
      ...parsed,
    });
  } catch (error) {
    handleApiError(res, error);
  }
});

app.post("/api/refine-day", async (req: Request, res: Response) => {
  try {
    const body = req.body as Partial<RefineDayBody>;
    const instruction = typeof body.instruction === "string" ? body.instruction.trim() : "";
    const destination = typeof body.destination === "string" ? body.destination.trim() : "";
    const day = body.day;

    if (!destination || !day || !instruction || instruction.length < 3) {
      return res.status(400).json({
        error: "Please describe how you would like to adjust this day.",
      });
    }

    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({
        error:
          "AI day customization is not configured yet. Please add a valid GEMINI_API_KEY in Settings > Secrets.",
      });
    }

    const currency = typeof body.currency === "string" ? body.currency : "USD";
    const travelers = typeof body.travelers === "string" ? body.travelers : "Couple";
    const styles = Array.isArray(body.styles) ? body.styles.join(", ") : "Balanced";

    const prompt = `Refine Day ${day.dayNumber} of a trip to ${destination} (${travelers}, style: ${styles}, currency: ${currency}).

Current Day ${day.dayNumber}:
${JSON.stringify(day, null, 2)}

Traveler adjustment request:
"${instruction.slice(0, 400)}"

Return a completely updated, realistic Day ${day.dayNumber} schedule honoring the traveler's request while staying geographically cohesive. Keep all costs as estimated planning numbers in ${currency}. Never invent fake live availability or booking confirmation numbers.`;

    const interaction = await callGeminiWithRetry(() =>
      ai.interactions.create({
        model: "gemini-helium",
        input: prompt,
        system_instruction:
          "You are a senior travel planner for DREAMTRIP AI. Refine one day of an itinerary concisely and realistically in JSON.",
        generation_config: { thinking_level: "low" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: daySchema,
        },
        store: false,
      })
    );

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new Error("Empty response from AI planner.");
    }

    const updatedDay = JSON.parse(rawText);
    updatedDay.dayNumber = day.dayNumber;
    res.json({ day: updatedDay });
  } catch (error) {
    handleApiError(res, error);
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === "production";

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname);
    const staticRoot = fs.existsSync(path.join(distPath, "index.html"))
      ? distPath
      : path.resolve(__dirname, "dist");
    app.use(express.static(staticRoot));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(staticRoot, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`DREAMTRIP AI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
