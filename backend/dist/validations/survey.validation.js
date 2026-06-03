import { z } from "zod";
export const surveySubmitSchema = z.object({
    studentId: z.string().optional(),
    anonymous: z.boolean().default(false),
    department: z.string().min(2).max(80),
    year: z.number().int().min(1).max(8),
    sleepHours: z.number().min(0).max(12),
    screenTimeHours: z.number().min(0).max(18),
    stressLevel: z.number().min(1).max(10),
    academicPressure: z.number().min(1).max(10),
    physicalActivityDays: z.number().min(0).max(7),
    mentalWellness: z.number().min(1).max(10),
    topStressFactor: z.string().min(2).max(80)
});
