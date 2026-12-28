import "dotenv/config";
import express, { type Request, type Response } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  getHealthPayload,
  handlePlanTrip,
  handleRefineDay,
} from "./api/_lib/geminiPlanner.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: "1mb" }));

const PORT = Number(process.env.PORT) || 3000;

app.get("/api/health", (_req: Request, res: Response) => {
  const result = getHealthPayload();
  res.status(result.status).json(result.body);
});

app.post("/api/plan-trip", async (req: Request, res: Response) => {
  const result = await handlePlanTrip(req.body);
  res.status(result.status).json(result.body);
});

app.post("/api/refine-day", async (req: Request, res: Response) => {
  const result = await handleRefineDay(req.body);
  res.status(result.status).json(result.body);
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
