import "dotenv/config";
export const env = {
    port: Number(process.env.PORT ?? 4000),
    nodeEnv: process.env.NODE_ENV ?? "development",
    databaseUrl: process.env.DATABASE_URL ?? "",
    jwtSecret: process.env.JWT_SECRET ?? "development-secret-change-me",
    jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "1d",
    corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:3000"
};
