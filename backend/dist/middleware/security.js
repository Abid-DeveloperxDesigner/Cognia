import cors from "cors";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { env } from "../config/env.js";
export const helmetMiddleware = helmet();
export const corsMiddleware = cors({
    origin: env.corsOrigin.split(",").map((origin) => origin.trim()),
    credentials: true
});
export const rateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 250,
    standardHeaders: "draft-7",
    legacyHeaders: false
});
