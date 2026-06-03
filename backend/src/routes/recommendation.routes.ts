import { Router } from "express";
import { getRecommendations } from "../controllers/recommendation.controller.js";
import { asyncHandler } from "../utils/async-handler.js";

export const recommendationRoutes = Router();

recommendationRoutes.get("/:studentId", asyncHandler(getRecommendations));
