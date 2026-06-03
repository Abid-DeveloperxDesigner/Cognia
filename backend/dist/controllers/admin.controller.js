import { AnalyticsService } from "../services/analytics.service.js";
const service = new AnalyticsService();
export const dashboard = async (_req, res) => {
    res.json({ data: service.dashboard() });
};
export const exportAnalytics = async (_req, res) => {
    res.header("Content-Type", "text/csv");
    res.attachment("cognia-analytics.csv");
    res.send(service.exportCsv());
};
