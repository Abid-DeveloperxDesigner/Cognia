import { Router } from "express";
import { highRiskStudents, overview, screenTimeAnalysis, sleepVsStress, stressDistribution } from "../controllers/analytics.controller.js";
import { asyncHandler } from "../utils/async-handler.js";

export const analyticsRoutes = Router();

analyticsRoutes.get("/overview", asyncHandler(overview));
analyticsRoutes.get("/stress-distribution", asyncHandler(stressDistribution));
analyticsRoutes.get("/sleep-vs-stress", asyncHandler(sleepVsStress));
analyticsRoutes.get("/screen-time-analysis", asyncHandler(screenTimeAnalysis));
analyticsRoutes.get("/high-risk-students", asyncHandler(highRiskStudents));
