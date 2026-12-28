import { applyMethodGuard, handleRefineDay, readJsonBody } from "./_lib/geminiPlanner.js";

interface ServerlessReq {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  on?: (event: string, listener: (chunk: Buffer | string) => void) => void;
}

interface ServerlessRes {
  status: (code: number) => ServerlessRes;
  json: (payload: unknown) => unknown;
  setHeader: (name: string, value: string | string[]) => unknown;
  end: () => unknown;
}

export default async function handler(req: ServerlessReq, res: ServerlessRes) {
  if (!applyMethodGuard(req, res, "POST")) return;

  let body: unknown;
  try {
    body = await readJsonBody(req);
  } catch {
    return res.status(400).json({
      error: "Invalid JSON request body.",
      code: "INVALID_JSON",
    });
  }

  const result = await handleRefineDay(body);
  return res.status(result.status).json(result.body);
}
