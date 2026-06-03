import type { Request, Response } from "express";
import { AnalyticsService } from "../services/analytics.service.js";

const service = new AnalyticsService();

export const dashboard = async (_req: Request, res: Response) => {
  res.json({ data: service.dashboard() });
};

export const exportAnalytics = async (_req: Request, res: Response) => {
  res.header("Content-Type", "text/csv");
  res.attachment("cognia-analytics.csv");
  res.send(service.exportCsv());
};
