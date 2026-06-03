import type { Recommendation, RiskLevel, SurveyResponse } from "../types/domain.js";

const priority = (response: SurveyResponse): RiskLevel => (response.stressLevel >= 8 ? "High" : response.stressLevel >= 6 ? "Moderate" : "Low");

export const generateRecommendations = (response: SurveyResponse): Omit<Recommendation, "id" | "createdAt">[] => {
  const studentId = response.studentId ?? "anonymous";
  const base = { studentId, responseId: response.id, priority: priority(response) };
  const items: Omit<Recommendation, "id" | "createdAt">[] = [];

  if (response.sleepHours < 6 && response.stressLevel > 7) {
    items.push({
      ...base,
      title: "Sleep recovery plan",
      description: "Protect a 7 to 8 hour sleep window for the next three nights and use a 20 minute wind-down before bed."
    });
  }

  if (response.screenTimeHours > 8) {
    items.push({
      ...base,
      title: "Screen-time reset",
      description: "Add two device-free study blocks and move social scrolling outside the final hour before sleep."
    });
  }

  if (response.physicalActivityDays < 2) {
    items.push({
      ...base,
      title: "Movement micro-habit",
      description: "Schedule a 15 minute walk after class on three weekdays to reduce stress hormones and improve focus."
    });
  }

  if (response.academicPressure >= 8) {
    items.push({
      ...base,
      title: "Academic load check-in",
      description: "Book a counselor or mentor check-in and break the biggest assignment into three visible next actions."
    });
  }

  return items.length
    ? items
    : [
        {
          ...base,
          title: "Maintain current balance",
          description: "Your current wellness signals look stable. Keep a consistent sleep schedule and weekly activity rhythm."
        }
      ];
};
