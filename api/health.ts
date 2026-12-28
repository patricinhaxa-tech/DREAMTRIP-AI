import { applyMethodGuard, getHealthPayload } from "./_lib/geminiPlanner.js";

interface ServerlessReq {
  method?: string;
}

interface ServerlessRes {
  status: (code: number) => ServerlessRes;
  json: (payload: unknown) => unknown;
  setHeader: (name: string, value: string | string[]) => unknown;
  end: () => unknown;
}

export default async function handler(req: ServerlessReq, res: ServerlessRes) {
  if (!applyMethodGuard(req, res, "GET")) return;
  const result = getHealthPayload();
  return res.status(result.status).json(result.body);
}
