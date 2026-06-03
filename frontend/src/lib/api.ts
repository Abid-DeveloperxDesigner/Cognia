import type { DashboardData } from "@/types/api";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers
    },
    cache: "no-store"
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message ?? "Request failed");
  }

  return response.json() as Promise<T>;
}

export const fallbackDashboard: DashboardData = {
  overview: {
    totalResponses: 1264,
    averageStress: 6.8,
    averageSleep: 6.2,
    wellnessScore: 72,
    highRiskStudents: 148,
    riskRate: 12
  },
  stressDistribution: [
    { name: "Low", value: 312 },
    { name: "Moderate", value: 804 },
    { name: "High", value: 148 }
  ],
  sleepVsStress: [
    { date: "May 25", sleep: 5.5, stress: 8 },
    { date: "May 26", sleep: 7, stress: 5 },
    { date: "May 27", sleep: 8, stress: 3 },
    { date: "May 28", sleep: 4.5, stress: 9 },
    { date: "May 29", sleep: 6.5, stress: 6 }
  ],
  screenTime: [
    { name: "CS", value: 9.2 },
    { name: "Commerce", value: 6.1 },
    { name: "Psychology", value: 4.7 },
    { name: "Design", value: 7.4 }
  ],
  departmentAnalytics: [
    { name: "CS", value: 7.6 },
    { name: "Commerce", value: 5.4 },
    { name: "Psychology", value: 4.2 },
    { name: "Design", value: 6.3 }
  ],
  yearComparison: [
    { name: "Year 1", value: 78 },
    { name: "Year 2", value: 74 },
    { name: "Year 3", value: 66 },
    { name: "Year 4", value: 61 }
  ],
  topStressFactors: [
    { name: "Exams", value: 38 },
    { name: "Projects", value: 24 },
    { name: "Placements", value: 20 },
    { name: "Social", value: 18 }
  ],
  wellnessTrends: [
    { date: "May 25", score: 64 },
    { date: "May 26", score: 69 },
    { date: "May 27", score: 76 },
    { date: "May 28", score: 62 },
    { date: "May 29", score: 72 }
  ]
};
