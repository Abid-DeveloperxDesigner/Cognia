import { z } from "zod";
export const registerSchema = z.object({
    name: z.string().min(2).max(80),
    email: z.string().email(),
    password: z.string().min(8),
    role: z.enum(["STUDENT", "ADMIN"]).default("STUDENT"),
    department: z.string().min(2).max(80),
    year: z.number().int().min(0).max(8).default(1)
});
export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1)
});
