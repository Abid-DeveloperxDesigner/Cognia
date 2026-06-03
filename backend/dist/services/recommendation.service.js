import { recommendations, responses } from "./data-store.js";
import { generateRecommendations } from "../recommendation-engine/recommendation-engine.js";
export class RecommendationService {
    forStudent(studentId) {
        const existing = recommendations.filter((item) => item.studentId === studentId);
        if (existing.length)
            return existing;
        const latest = [...responses].reverse().find((response) => response.studentId === studentId);
        if (!latest)
            return [];
        return generateRecommendations(latest).map((item) => ({
            ...item,
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString()
        }));
    }
}
