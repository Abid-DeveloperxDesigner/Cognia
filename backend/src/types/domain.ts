export type Role = "STUDENT" | "ADMIN";
export type RiskLevel = "Low" | "Moderate" | "High";
export type SurveyCategory =
  | "Sleep"
  | "Screen time"
  | "Stress level"
  | "Academic pressure"
  | "Physical activity"
  | "Mental wellness";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  department: string;
  year: number;
  createdAt: string;
}

export interface SurveyQuestion {
  id: string;
  prompt: string;
  category: SurveyCategory;
  inputType: "scale" | "number" | "select";
  min?: number;
  max?: number;
  options?: string[];
}

export interface SurveyResponse {
  id: string;
  studentId?: string;
  anonymous: boolean;
  department: string;
  year: number;
  sleepHours: number;
  screenTimeHours: number;
  stressLevel: number;
  academicPressure: number;
  physicalActivityDays: number;
  mentalWellness: number;
  topStressFactor: string;
  createdAt: string;
}

export interface WellnessScore {
  responseId: string;
  score: number;
  riskLevel: RiskLevel;
  createdAt: string;
}

export interface Recommendation {
  id: string;
  studentId: string;
  responseId: string;
  title: string;
  description: string;
  priority: RiskLevel;
  createdAt: string;
}

export interface AuthRequestUser {
  id: string;
  role: Role;
  email: string;
}
