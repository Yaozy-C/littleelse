import express from "express";
import type { DatabaseSync } from "node:sqlite";
import { z } from "zod";
import { listedProducts } from "../shared/catalog.ts";

export function createApp(db: DatabaseSync) {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "16kb" }));
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    next();
  });
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, mode: "demo" });
  });
  app.get("/api/products", (_req, res) => {
    res.json({
      products: listedProducts(),
      currency: "USD",
      mode: "demo",
    });
  });
  app.post("/api/newsletter", (req, res) => {
    const parsed = z
      .object({
        email: z.string().trim().email().max(254),
        consent: z.literal(true),
      })
      .strict()
      .safeParse(req.body);
    if (!parsed.success) {
      res
        .status(400)
        .json({ error: "Enter a valid email and agree to subscribe." });
      return;
    }
    db.prepare("INSERT OR IGNORE INTO subscribers VALUES (?, ?)").run(
      parsed.data.email.toLowerCase(),
      new Date().toISOString(),
    );
    res.status(201).json({
      message: "Email saved for this preview. Email delivery is not connected.",
    });
  });
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found." });
  });
  app.use(
    (
      err: unknown,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction,
    ) => {
      if (err instanceof SyntaxError) {
        res.status(400).json({ error: "Invalid JSON request." });
        return;
      }
      console.error(
        "Request failed:",
        err instanceof Error ? err.message : "Unknown error",
      );
      res
        .status(500)
        .json({ error: "Something went wrong. Please try again." });
    },
  );
  return app;
}
