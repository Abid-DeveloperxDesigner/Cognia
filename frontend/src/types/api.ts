export interface Overview {
  totalResponses: number;
  averageStress: number;
  averageSleep: number;
  wellnessScore: number;
  highRiskStudents: number;
  riskRate: number;
}

export interface ChartPoint {
  name?: string;
  value?: number;
  date?: string;
  sleep?: number;
  stress?: number;
  score?: number;
  department?: string;
}

export interface DashboardData {
  overview: Overview;
  stressDistribution: ChartPoint[];
  sleepVsStress: ChartPoint[];
  screenTime: ChartPoint[];
  departmentAnalytics: ChartPoint[];
  yearComparison: ChartPoint[];
  topStressFactors: ChartPoint[];
  wellnessTrends: ChartPoint[];
}
