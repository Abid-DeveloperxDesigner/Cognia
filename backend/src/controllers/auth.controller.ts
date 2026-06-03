import type { Request, Response } from "express";
import { AuthService } from "../services/auth.service.js";

const service = new AuthService();

export const register = async (req: Request, res: Response) => {
  res.status(201).json(await service.register(req.body));
};

export const login = async (req: Request, res: Response) => {
  res.json(await service.login(req.body.email, req.body.password));
};
