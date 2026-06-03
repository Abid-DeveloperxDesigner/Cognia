import { ZodError } from "zod";
import { AppError } from "../utils/errors.js";
export const notFound = (req, _res, next) => {
    next(new AppError(404, `Route not found: ${req.method} ${req.originalUrl}`, "NOT_FOUND"));
};
export const errorHandler = (error, _req, res, _next) => {
    if (error instanceof ZodError) {
        return res.status(400).json({
            message: "Validation failed",
            code: "VALIDATION_ERROR",
            issues: error.flatten()
        });
    }
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message, code: error.code });
    }
    return res.status(500).json({ message: "Internal server error", code: "INTERNAL_ERROR" });
};
