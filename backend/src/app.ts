import express from "express";
import morgan from "morgan";
import { adminRoutes } from "./routes/admin.routes.js";
import { analyticsRoutes } from "./routes/analytics.routes.js";
import { authRoutes } from "./routes/auth.routes.js";
import { recommendationRoutes } from "./routes/recommendation.routes.js";
import { surveyRoutes } from "./routes/survey.routes.js";
import { corsMiddleware, helmetMiddleware, rateLimiter } from "./middleware/security.js";
import { errorHandler, notFound } from "./middleware/error-handler.js";

export const app = express();

app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(rateLimiter);
app.use(express.json({ limit: "1mb" }));
app.use(morgan("tiny"));

app.get("/health", (_req, res) => res.json({ status: "ok", service: "cognia-api" }));
app.use("/auth", authRoutes);
app.use("/survey", surveyRoutes);
app.use("/analytics", analyticsRoutes);
app.use("/recommendations", recommendationRoutes);
app.use("/admin", adminRoutes);

app.use(notFound);
app.use(errorHandler);
