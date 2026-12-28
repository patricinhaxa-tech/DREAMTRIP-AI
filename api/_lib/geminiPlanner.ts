import { GoogleGenAI } from "@google/genai";

export const GEMINI_MODEL = "gemini-helium";
export const GEMINI_ENV_VAR = "GEMINI_API_KEY";

const VALID_CURRENCIES = ["USD", "EUR", "GBP", "AED", "JPY", "CAD", "AUD"] as const;
const VALID_TRAVELERS = ["Solo", "Couple", "Friends", "Family"] as const;
const VALID_DURATIONS = [
  "Weekend",
  "5–7 days",
  "1–2 weeks",
  "More than 2 weeks",
] as const;

export interface ApiResult {
  status: number;
  body: Record<string, unknown>;
}

export interface PlanTripBody {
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

export interface RefineDayBody {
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

interface HttpLikeRequest {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  on?: (event: string, listener: (chunk: Buffer | string) => void) => void;
}

interface HttpLikeResponse {
  status: (code: number) => HttpLikeResponse;
  json: (payload: unknown) => unknown;
  setHeader: (name: string, value: string | string[]) => unknown;
  end: () => unknown;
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

function createRequestId(): string {
  return `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function getSanitizedApiKey(): string | null {
  const raw = process.env[GEMINI_ENV_VAR];
  if (typeof raw !== "string") return null;
  // Trim accidental whitespace or surrounding quotes pasted into deployment env vars.
  const cleaned = raw.trim().replace(/^["']+|["']+$/g, "").trim();
  if (!cleaned || cleaned === "MY_GEMINI_API_KEY") {
    return null;
  }
  return cleaned;
}

function redactSecrets(text: string, apiKey?: string | null): string {
  let output = text;
  if (apiKey && apiKey.length >= 6) {
    output = output.split(apiKey).join("[REDACTED]");
  }
  return output.replace(/AIza[0-9A-Za-z_-]{10,}/g, "[REDACTED_KEY]");
}

function getAiClient(): { client: GoogleGenAI; apiKey: string } | null {
  const apiKey = getSanitizedApiKey();
  if (!apiKey) return null;
  return {
    apiKey,
    client: new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    }),
  };
}

function logEvent(
  level: "info" | "warn" | "error",
  payload: Record<string, unknown>
): void {
  const line = JSON.stringify({
    service: "dreamtrip-ai",
    timestamp: new Date().toISOString(),
    ...payload,
  });
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
}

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

function extractInteractionText(interaction: {
  output_text?: string;
  steps?: Array<{
    type?: string;
    content?: Array<{ type?: string; text?: string }>;
  }>;
}): string {
  if (typeof interaction.output_text === "string" && interaction.output_text.trim()) {
    return interaction.output_text.trim();
  }
  if (Array.isArray(interaction.steps)) {
    const chunks: string[] = [];
    for (const step of interaction.steps) {
      if (step?.type === "model_output" && Array.isArray(step.content)) {
        for (const block of step.content) {
          if (block?.type === "text" && typeof block.text === "string") {
            chunks.push(block.text);
          }
        }
      }
    }
    const joined = chunks.join("").trim();
    if (joined) return joined;
  }
  return "";
}

function parseJsonPayload<T>(rawText: string): T {
  let candidate = rawText.trim();
  const fencedMatch = candidate.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fencedMatch && fencedMatch[1]) {
    candidate = fencedMatch[1].trim();
  }
  try {
    return JSON.parse(candidate) as T;
  } catch (err) {
    const firstBrace = candidate.indexOf("{");
    const lastBrace = candidate.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(candidate.slice(firstBrace, lastBrace + 1)) as T;
    }
    throw err;
  }
}

interface ExtractedErrorMeta {
  name: string;
  status?: number;
  sdkCode?: string;
  message: string;
  details?: string;
  cause?: string;
  stack?: string;
}

function extractErrorMeta(error: unknown, apiKey?: string | null): ExtractedErrorMeta {
  const errObj = error as {
    name?: string;
    status?: number;
    statusCode?: number;
    code?: string | number;
    message?: string;
    details?: unknown;
    body?: unknown;
    error?: { status?: string | number; code?: string | number; message?: string };
    cause?: { message?: string; code?: string };
    stack?: string;
  };

  const rawStatus =
    typeof errObj?.status === "number"
      ? errObj.status
      : typeof errObj?.statusCode === "number"
      ? errObj.statusCode
      : typeof errObj?.error?.code === "number"
      ? errObj.error.code
      : undefined;

  const rawCode =
    errObj?.code !== undefined
      ? String(errObj.code)
      : errObj?.error?.status !== undefined
      ? String(errObj.error.status)
      : undefined;

  const rawMessage = errObj?.error?.message || errObj?.message || String(error);
  const rawDetails =
    errObj?.details !== undefined
      ? JSON.stringify(errObj.details)
      : errObj?.body !== undefined
      ? typeof errObj.body === "string"
        ? errObj.body
        : JSON.stringify(errObj.body)
      : undefined;
  const rawCause = errObj?.cause
    ? `${errObj.cause.code ? `${errObj.cause.code}: ` : ""}${errObj.cause.message || ""}`.trim()
    : undefined;

  return {
    name: errObj?.name || "Error",
    status: rawStatus,
    sdkCode: rawCode,
    message: redactSecrets(rawMessage, apiKey).slice(0, 800),
    details: rawDetails ? redactSecrets(rawDetails, apiKey).slice(0, 800) : undefined,
    cause: rawCause ? redactSecrets(rawCause, apiKey).slice(0, 400) : undefined,
    stack: errObj?.stack ? redactSecrets(errObj.stack, apiKey).slice(0, 1200) : undefined,
  };
}

function mapErrorToApiResult(
  endpoint: string,
  requestId: string,
  durationMs: number,
  error: unknown,
  apiKey?: string | null
): ApiResult {
  const meta = extractErrorMeta(error, apiKey);
  const combined = `${meta.sdkCode || ""} ${meta.message} ${meta.details || ""}`;

  logEvent("error", {
    event: "gemini_request_error",
    requestId,
    endpoint,
    model: GEMINI_MODEL,
    durationMs,
    errorName: meta.name,
    httpStatus: meta.status,
    sdkCode: meta.sdkCode,
    message: meta.message,
    details: meta.details,
    cause: meta.cause,
    stack: meta.stack,
  });

  if (meta.name === "SyntaxError" || combined.includes("Empty response from AI planner")) {
    return {
      status: 502,
      body: {
        error: "The AI planner returned an incomplete or invalid itinerary format. Please try again.",
        code: "GEMINI_INVALID_RESPONSE",
        requestId,
      },
    };
  }

  if (
    meta.status === 401 ||
    meta.status === 403 ||
    combined.includes("API_KEY_INVALID") ||
    combined.includes("PERMISSION_DENIED") ||
    combined.includes("API key not valid") ||
    combined.includes("UNAUTHENTICATED")
  ) {
    return {
      status: 401,
      body: {
        error:
          "Authentication with the Gemini API failed. Please verify that GEMINI_API_KEY is valid, unrestricted for server requests, and redeployed.",
        code: "GEMINI_AUTH_ERROR",
        requestId,
      },
    };
  }

  if (
    meta.status === 404 ||
    combined.includes("NOT_FOUND") ||
    combined.includes("is not found")
  ) {
    return {
      status: 404,
      body: {
        error: `The configured AI model (${GEMINI_MODEL}) or endpoint was not found for this API key.`,
        code: "GEMINI_MODEL_NOT_FOUND",
        requestId,
      },
    };
  }

  if (meta.status === 429 || combined.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      body: {
        error:
          "The Gemini API rate limit or quota has been reached. Please wait a moment and try again.",
        code: "GEMINI_RATE_LIMIT",
        requestId,
      },
    };
  }

  if (meta.status === 400 || combined.includes("INVALID_ARGUMENT")) {
    return {
      status: 400,
      body: {
        error:
          "The Gemini API rejected the itinerary request parameters. Please check server logs with the reference ID.",
        code: "GEMINI_INVALID_REQUEST",
        requestId,
      },
    };
  }

  if (
    meta.name === "AbortError" ||
    combined.includes("ETIMEDOUT") ||
    combined.includes("timeout") ||
    meta.status === 504
  ) {
    return {
      status: 504,
      body: {
        error:
          "The itinerary request timed out while waiting for Gemini. Try a shorter trip duration or retry shortly.",
        code: "GEMINI_TIMEOUT",
        requestId,
      },
    };
  }

  return {
    status: 500,
    body: {
      error: "We could not generate your itinerary right now. Please try again in a moment.",
      code: "GEMINI_UPSTREAM_ERROR",
      requestId,
    },
  };
}

async function callGeminiWithRetry<T>(
  requestId: string,
  fn: () => Promise<T>,
  apiKey: string,
  maxRetries = 1
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: unknown) {
      lastError = error;
      const meta = extractErrorMeta(error, apiKey);
      const isTransient =
        meta.status === 429 || (typeof meta.status === "number" && meta.status >= 500);
      if (!isTransient || attempt === maxRetries) {
        break;
      }
      logEvent("warn", {
        event: "gemini_retry",
        requestId,
        attempt: attempt + 1,
        httpStatus: meta.status,
        sdkCode: meta.sdkCode,
        message: meta.message,
      });
      await new Promise((resolve) => setTimeout(resolve, 900 * (attempt + 1)));
    }
  }
  throw lastError;
}

export function getHealthPayload(): ApiResult {
  const apiKey = getSanitizedApiKey();
  return {
    status: 200,
    body: {
      ok: true,
      runtime: process.env.VERCEL ? "vercel" : "node-express",
      aiConfigured: Boolean(apiKey),
      envVarName: GEMINI_ENV_VAR,
      model: GEMINI_MODEL,
      nodeVersion: process.version,
    },
  };
}

export async function handlePlanTrip(rawBody: unknown): Promise<ApiResult> {
  const requestId = createRequestId();
  const startedAt = Date.now();
  const endpoint = "/api/plan-trip";

  const body = (rawBody && typeof rawBody === "object" ? rawBody : {}) as Partial<PlanTripBody>;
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
    return {
      status: 400,
      body: { error: "Please enter a valid destination city, region, or country.", requestId },
    };
  }
  if (!Number.isFinite(budget) || budget < 100 || budget > 10000000) {
    return {
      status: 400,
      body: { error: "Please enter a realistic total trip budget.", requestId },
    };
  }
  if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
    return {
      status: 400,
      body: { error: "Your return date must be on or after your departure date.", requestId },
    };
  }

  const aiSetup = getAiClient();
  if (!aiSetup) {
    logEvent("error", {
      event: "gemini_key_missing",
      requestId,
      endpoint,
      envVarName: GEMINI_ENV_VAR,
      vercelEnv: process.env.VERCEL_ENV || "none",
    });
    return {
      status: 503,
      body: {
        error:
          "AI trip generation is not configured on the server. Ensure GEMINI_API_KEY is set in your deployment environment variables and redeploy.",
        code: "GEMINI_KEY_MISSING",
        requestId,
      },
    };
  }

  const dayCount = computeDayCount(startDate, endDate, duration);
  logEvent("info", {
    event: "gemini_request_start",
    requestId,
    endpoint,
    runtime: process.env.VERCEL ? "vercel" : "node-express",
    model: GEMINI_MODEL,
    envVarPresent: true,
    keyLength: aiSetup.apiKey.length,
    destination,
    dayCount,
    currency,
    travelers,
  });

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

  try {
    const interaction = await callGeminiWithRetry(
      requestId,
      () =>
        aiSetup.client.interactions.create({
          model: GEMINI_MODEL,
          input: prompt,
          system_instruction: systemInstruction,
          generation_config: { thinking_level: "low" },
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema: itinerarySchema,
          },
          store: false,
        }),
      aiSetup.apiKey
    );

    const rawText = extractInteractionText(
      interaction as {
        output_text?: string;
        steps?: Array<{
          type?: string;
          content?: Array<{ type?: string; text?: string }>;
        }>;
      }
    );

    if (!rawText) {
      logEvent("error", {
        event: "gemini_empty_output",
        requestId,
        endpoint,
        model: GEMINI_MODEL,
        stepCount: Array.isArray(interaction.steps) ? interaction.steps.length : 0,
      });
      throw new Error("Empty response from AI planner.");
    }

    const parsed = parseJsonPayload<Record<string, unknown>>(rawText);
    if (!parsed || !Array.isArray(parsed.days) || parsed.days.length === 0) {
      logEvent("error", {
        event: "gemini_invalid_structure",
        requestId,
        endpoint,
        keys: parsed && typeof parsed === "object" ? Object.keys(parsed) : [],
      });
      throw new SyntaxError("Parsed itinerary payload missing days array.");
    }

    const durationMs = Date.now() - startedAt;
    logEvent("info", {
      event: "gemini_request_success",
      requestId,
      endpoint,
      model: GEMINI_MODEL,
      durationMs,
      outputLength: rawText.length,
      daysReturned: parsed.days.length,
    });

    const id = `trip_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    return {
      status: 200,
      body: {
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
      },
    };
  } catch (error) {
    return mapErrorToApiResult(
      endpoint,
      requestId,
      Date.now() - startedAt,
      error,
      aiSetup.apiKey
    );
  }
}

export async function handleRefineDay(rawBody: unknown): Promise<ApiResult> {
  const requestId = createRequestId();
  const startedAt = Date.now();
  const endpoint = "/api/refine-day";

  const body = (rawBody && typeof rawBody === "object" ? rawBody : {}) as Partial<RefineDayBody>;
  const instruction = typeof body.instruction === "string" ? body.instruction.trim() : "";
  const destination = typeof body.destination === "string" ? body.destination.trim() : "";
  const day = body.day;

  if (!destination || !day || !instruction || instruction.length < 3) {
    return {
      status: 400,
      body: { error: "Please describe how you would like to adjust this day.", requestId },
    };
  }

  const aiSetup = getAiClient();
  if (!aiSetup) {
    logEvent("error", {
      event: "gemini_key_missing",
      requestId,
      endpoint,
      envVarName: GEMINI_ENV_VAR,
      vercelEnv: process.env.VERCEL_ENV || "none",
    });
    return {
      status: 503,
      body: {
        error:
          "AI day customization is not configured on the server. Ensure GEMINI_API_KEY is set in your deployment environment variables and redeploy.",
        code: "GEMINI_KEY_MISSING",
        requestId,
      },
    };
  }

  const currency = typeof body.currency === "string" ? body.currency : "USD";
  const travelers = typeof body.travelers === "string" ? body.travelers : "Couple";
  const styles = Array.isArray(body.styles) ? body.styles.join(", ") : "Balanced";

  logEvent("info", {
    event: "gemini_request_start",
    requestId,
    endpoint,
    runtime: process.env.VERCEL ? "vercel" : "node-express",
    model: GEMINI_MODEL,
    envVarPresent: true,
    keyLength: aiSetup.apiKey.length,
    destination,
    dayNumber: day.dayNumber,
    currency,
  });

  const prompt = `Refine Day ${day.dayNumber} of a trip to ${destination} (${travelers}, style: ${styles}, currency: ${currency}).

Current Day ${day.dayNumber}:
${JSON.stringify(day, null, 2)}

Traveler adjustment request:
"${instruction.slice(0, 400)}"

Return a completely updated, realistic Day ${day.dayNumber} schedule honoring the traveler's request while staying geographically cohesive. Keep all costs as estimated planning numbers in ${currency}. Never invent fake live availability or booking confirmation numbers.`;

  try {
    const interaction = await callGeminiWithRetry(
      requestId,
      () =>
        aiSetup.client.interactions.create({
          model: GEMINI_MODEL,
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
        }),
      aiSetup.apiKey
    );

    const rawText = extractInteractionText(
      interaction as {
        output_text?: string;
        steps?: Array<{
          type?: string;
          content?: Array<{ type?: string; text?: string }>;
        }>;
      }
    );

    if (!rawText) {
      logEvent("error", {
        event: "gemini_empty_output",
        requestId,
        endpoint,
        model: GEMINI_MODEL,
      });
      throw new Error("Empty response from AI planner.");
    }

    const updatedDay = parseJsonPayload<Record<string, unknown>>(rawText);
    if (!updatedDay || !Array.isArray(updatedDay.activities)) {
      throw new SyntaxError("Parsed day payload missing activities array.");
    }
    updatedDay.dayNumber = day.dayNumber;

    logEvent("info", {
      event: "gemini_request_success",
      requestId,
      endpoint,
      model: GEMINI_MODEL,
      durationMs: Date.now() - startedAt,
      outputLength: rawText.length,
    });

    return { status: 200, body: { day: updatedDay } };
  } catch (error) {
    return mapErrorToApiResult(
      endpoint,
      requestId,
      Date.now() - startedAt,
      error,
      aiSetup.apiKey
    );
  }
}

export async function readJsonBody(req: HttpLikeRequest): Promise<unknown> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === "string") {
      return req.body.trim() ? JSON.parse(req.body) : {};
    }
    if (Buffer.isBuffer(req.body)) {
      const str = req.body.toString("utf8").trim();
      return str ? JSON.parse(str) : {};
    }
    return req.body;
  }

  if (typeof req.on !== "function") {
    return {};
  }

  const chunks: Buffer[] = [];
  await new Promise<void>((resolve, reject) => {
    req.on!("data", (chunk: Buffer | string) => {
      chunks.push(typeof chunk === "string" ? Buffer.from(chunk, "utf8") : chunk);
    });
    req.on!("end", () => resolve());
    req.on!("error", (err: unknown) => reject(err));
  });
  const text = Buffer.concat(chunks).toString("utf8").trim();
  return text ? JSON.parse(text) : {};
}

export function applyMethodGuard(
  req: HttpLikeRequest,
  res: HttpLikeResponse,
  allowed: "GET" | "POST"
): boolean {
  const method = (req.method || "").toUpperCase();
  if (method === "OPTIONS") {
    res.setHeader("Allow", `${allowed}, OPTIONS`);
    res.status(204).end();
    return false;
  }
  if (method !== allowed) {
    res.setHeader("Allow", `${allowed}, OPTIONS`);
    res.status(405).json({
      error: `Method ${method || "UNKNOWN"} not allowed. Use ${allowed}.`,
      code: "METHOD_NOT_ALLOWED",
    });
    return false;
  }
  return true;
}
