import bcrypt from "bcryptjs";
import type { Recommendation, SurveyQuestion, SurveyResponse, User, WellnessScore } from "../types/domain.js";

const now = () => new Date().toISOString();

const adminHash = bcrypt.hashSync("admin123", 10);
const studentHash = bcrypt.hashSync("student123", 10);

export const users: User[] = [
  {
    id: "admin-1",
    name: "Cognia Admin",
    email: "admin@cognia.edu",
    passwordHash: adminHash,
    role: "ADMIN",
    department: "Student Affairs",
    year: 0,
    createdAt: now()
  },
  {
    id: "student-1",
    name: "Asha Kumar",
    email: "student@cognia.edu",
    passwordHash: studentHash,
    role: "STUDENT",
    department: "Computer Science",
    year: 3,
    createdAt: now()
  }
];

export const questions: SurveyQuestion[] = [
  { id: "q1", prompt: "How many hours did you sleep last night?", category: "Sleep", inputType: "number", min: 0, max: 12 },
  { id: "q2", prompt: "How many hours of screen time did you have today?", category: "Screen time", inputType: "number", min: 0, max: 18 },
  { id: "q3", prompt: "How stressed do you feel right now?", category: "Stress level", inputType: "scale", min: 1, max: 10 },
  { id: "q4", prompt: "How intense is your academic pressure this week?", category: "Academic pressure", inputType: "scale", min: 1, max: 10 },
  { id: "q5", prompt: "How many days were you physically active this week?", category: "Physical activity", inputType: "number", min: 0, max: 7 },
  { id: "q6", prompt: "How would you rate your mental wellness today?", category: "Mental wellness", inputType: "scale", min: 1, max: 10 }
];

export const responses: SurveyResponse[] = [
  { id: "r1", studentId: "student-1", anonymous: false, department: "Computer Science", year: 3, sleepHours: 5.5, screenTimeHours: 9, stressLevel: 8, academicPressure: 9, physicalActivityDays: 1, mentalWellness: 4, topStressFactor: "Exams", createdAt: "2026-05-25T09:20:00.000Z" },
  { id: "r2", anonymous: true, department: "Commerce", year: 2, sleepHours: 7, screenTimeHours: 5, stressLevel: 5, academicPressure: 6, physicalActivityDays: 3, mentalWellness: 7, topStressFactor: "Assignments", createdAt: "2026-05-26T09:20:00.000Z" },
  { id: "r3", anonymous: true, department: "Psychology", year: 1, sleepHours: 8, screenTimeHours: 4, stressLevel: 3, academicPressure: 4, physicalActivityDays: 5, mentalWellness: 8, topStressFactor: "Social pressure", createdAt: "2026-05-27T09:20:00.000Z" },
  { id: "r4", anonymous: true, department: "Computer Science", year: 4, sleepHours: 4.5, screenTimeHours: 11, stressLevel: 9, academicPressure: 8, physicalActivityDays: 0, mentalWellness: 3, topStressFactor: "Placements", createdAt: "2026-05-28T09:20:00.000Z" },
  { id: "r5", anonymous: true, department: "Design", year: 2, sleepHours: 6.5, screenTimeHours: 7, stressLevel: 6, academicPressure: 5, physicalActivityDays: 2, mentalWellness: 6, topStressFactor: "Projects", createdAt: "2026-05-29T09:20:00.000Z" }
];

export const wellnessScores: WellnessScore[] = [];
export const recommendations: Recommendation[] = [];
