import type { AuthRequestUser } from "./domain.js";

declare global {
  namespace Express {
    interface Request {
      user?: AuthRequestUser;
    }
  }
}

export {};
