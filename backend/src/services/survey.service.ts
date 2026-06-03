import { questions, recommendations, responses, wellnessScores } from "./data-store.js";
import { calculateWellnessScore, classifyRisk } from "../analytics/wellness-score.js";
import { generateRecommendations } from "../recommendation-engine/recommendation-engine.js";
import type { SurveyResponse } from "../types/domain.js";

export class SurveyService {
  getQuestions() {
    return questions;
  }

  submit(input: Omit<SurveyResponse, "id" | "createdAt">) {
    const response: SurveyResponse = {
      ...input,
      id: crypto.randomUUID(),
      studentId: input.anonymous ? undefined : input.studentId,
      createdAt: new Date().toISOString()
    };

    responses.push(response);

    const score = calculateWellnessScore(response);
    const wellness = {
      responseId: response.id,
      score,
      riskLevel: classifyRisk(score),
      createdAt: new Date().toISOString()
    };
    wellnessScores.push(wellness);

    const generated = generateRecommendations(response).map((item) => ({
      ...item,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    }));
    recommendations.push(...generated);

    return { response, wellness, recommendations: generated };
  }
}
