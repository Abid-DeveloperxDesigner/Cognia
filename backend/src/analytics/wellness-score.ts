import type { RiskLevel, SurveyResponse } from "../types/domain.js";

export const calculateWellnessScore = (response: SurveyResponse) => {
  const sleepScore = Math.min(response.sleepHours / 8, 1) * 25;
  const stressScore = (1 - (response.stressLevel - 1) / 9) * 25;
  const activityScore = Math.min(response.physicalActivityDays / 5, 1) * 20;
  const wellnessScore = (response.mentalWellness / 10) * 20;
  const screenPenalty = Math.max(response.screenTimeHours - 6, 0) * 2;
  return Math.max(0, Math.min(100, Math.round(sleepScore + stressScore + activityScore + wellnessScore - screenPenalty)));
};

export const classifyRisk = (score: number): RiskLevel => {
  if (score < 45) return "High";
  if (score < 70) return "Moderate";
  return "Low";
};
