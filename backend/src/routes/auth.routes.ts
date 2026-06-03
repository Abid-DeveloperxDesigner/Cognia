import { Router } from "express";
import { asyncHandler } from "../utils/async-handler.js";
import { login, register } from "../controllers/auth.controller.js";
import { validateBody } from "../middleware/validate.js";
import { loginSchema, registerSchema } from "../validations/auth.validation.js";

export const authRoutes = Router();

authRoutes.post("/register", validateBody(registerSchema), asyncHandler(register));
authRoutes.post("/login", validateBody(loginSchema), asyncHandler(login));
