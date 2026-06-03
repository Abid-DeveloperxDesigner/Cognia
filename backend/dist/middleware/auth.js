import { verifyAccessToken } from "../utils/tokens.js";
import { AppError } from "../utils/errors.js";
export const requireAuth = (req, _res, next) => {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
        throw new AppError(401, "Missing access token", "AUTH_REQUIRED");
    }
    req.user = verifyAccessToken(header.slice(7));
    next();
};
export const requireRole = (...roles) => (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
        throw new AppError(403, "You do not have permission to access this resource", "FORBIDDEN");
    }
    next();
};
