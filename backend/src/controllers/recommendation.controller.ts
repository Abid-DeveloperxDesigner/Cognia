import type { Request, Response } from "express";
import { RecommendationService } from "../services/recommendation.service.js";

const service = new RecommendationService();

export const getRecommendations = async (req: Request, res: Response) => {
  const studentId = String(req.params.studentId);
  res.json({ data: service.forStudent(studentId) });
};
