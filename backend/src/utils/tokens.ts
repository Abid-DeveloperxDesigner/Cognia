import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import type { AuthRequestUser } from "../types/domain.js";

export const signAccessToken = (payload: AuthRequestUser) =>
  jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"] });

export const verifyAccessToken = (token: string) =>
  jwt.verify(token, env.jwtSecret) as AuthRequestUser;
