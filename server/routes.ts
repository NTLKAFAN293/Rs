import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertScriptSchema, type ScriptFilters } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to get stats" });
    }
  });

  app.get("/api/scripts", async (req, res) => {
    try {
      const filters: ScriptFilters = {
        search: req.query.search as string | undefined,
        hasKeySystem: req.query.hasKeySystem === "true" ? true : req.query.hasKeySystem === "false" ? false : undefined,
        isMobileFriendly: req.query.isMobileFriendly === "true" ? true : undefined,
        isVerified: req.query.isVerified === "true" ? true : undefined,
        tab: (req.query.tab as "recent" | "trending" | "following") || "recent",
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 20,
      };

      const result = await storage.getScripts(filters);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Failed to get scripts" });
    }
  });

  app.get("/api/scripts/:id", async (req, res) => {
    try {
      const script = await storage.getScript(req.params.id);
      if (!script) {
        return res.status(404).json({ error: "Script not found" });
      }
      
      await storage.incrementViews(req.params.id);
      res.json(script);
    } catch (error) {
      res.status(500).json({ error: "Failed to get script" });
    }
  });

  app.post("/api/scripts", async (req, res) => {
    try {
      const validatedData = insertScriptSchema.parse(req.body);
      const script = await storage.createScript(validatedData);
      res.status(201).json(script);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid script data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create script" });
    }
  });

  return httpServer;
}
