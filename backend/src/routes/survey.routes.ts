import { Router } from "express";
import { getQuestions, submitSurvey } from "../controllers/survey.controller.js";
import { validateBody } from "../middleware/validate.js";
import { surveySubmitSchema } from "../validations/survey.validation.js";
import { asyncHandler } from "../utils/async-handler.js";

export const surveyRoutes = Router();

surveyRoutes.get("/questions", asyncHandler(getQuestions));
surveyRoutes.post("/submit", validateBody(surveySubmitSchema), asyncHandler(submitSurvey));
