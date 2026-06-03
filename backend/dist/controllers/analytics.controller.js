import { AnalyticsService } from "../services/analytics.service.js";
const service = new AnalyticsService();
export const overview = async (_req, res) => res.json({ data: service.overview() });
export const stressDistribution = async (_req, res) => res.json({ data: service.stressDistribution() });
export const sleepVsStress = async (_req, res) => res.json({ data: service.sleepVsStress() });
export const screenTimeAnalysis = async (_req, res) => res.json({ data: service.screenTimeAnalysis() });
export const highRiskStudents = async (_req, res) => res.json({ data: service.highRiskStudents() });
