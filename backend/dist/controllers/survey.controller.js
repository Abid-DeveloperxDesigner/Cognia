import { SurveyService } from "../services/survey.service.js";
const service = new SurveyService();
export const getQuestions = async (_req, res) => {
    res.json({ data: service.getQuestions() });
};
export const submitSurvey = async (req, res) => {
    res.status(201).json({ data: service.submit(req.body) });
};
