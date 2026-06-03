import { Router } from "express";
import { dashboard, exportAnalytics } from "../controllers/admin.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { asyncHandler } from "../utils/async-handler.js";

export const adminRoutes = Router();

adminRoutes.get("/dashboard", requireAuth, requireRole("ADMIN"), asyncHandler(dashboard));
adminRoutes.get("/export", requireAuth, requireRole("ADMIN"), asyncHandler(exportAnalytics));
