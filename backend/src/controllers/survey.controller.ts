import type { Request, Response } from "express";
import { SurveyService } from "../services/survey.service.js";

const service = new SurveyService();

export const getQuestions = async (_req: Request, res: Response) => {
  res.json({ data: service.getQuestions() });
};

export const submitSurvey = async (req: Request, res: Response) => {
  res.status(201).json({ data: service.submit(req.body) });
};
