import { RecommendationService } from "../services/recommendation.service.js";
const service = new RecommendationService();
export const getRecommendations = async (req, res) => {
    const studentId = String(req.params.studentId);
    res.json({ data: service.forStudent(studentId) });
};
