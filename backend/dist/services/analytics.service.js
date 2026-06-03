import { responses, wellnessScores } from "./data-store.js";
import { calculateWellnessScore, classifyRisk } from "../analytics/wellness-score.js";
const average = (values) => (values.length ? Number((values.reduce((sum, item) => sum + item, 0) / values.length).toFixed(1)) : 0);
const groupAverage = (items, valueFor) => items.map((key) => ({ name: String(key), value: average(valueFor(key)) }));
export class AnalyticsService {
    overview() {
        const scores = responses.map(calculateWellnessScore);
        const highRisk = responses.filter((response) => classifyRisk(calculateWellnessScore(response)) === "High").length;
        return {
            totalResponses: responses.length,
            averageStress: average(responses.map((response) => response.stressLevel)),
            averageSleep: average(responses.map((response) => response.sleepHours)),
            wellnessScore: average(scores),
            highRiskStudents: highRisk,
            riskRate: responses.length ? Math.round((highRisk / responses.length) * 100) : 0
        };
    }
    stressDistribution() {
        const buckets = [
            { name: "Low", min: 1, max: 3 },
            { name: "Moderate", min: 4, max: 7 },
            { name: "High", min: 8, max: 10 }
        ];
        return buckets.map((bucket) => ({
            name: bucket.name,
            value: responses.filter((response) => response.stressLevel >= bucket.min && response.stressLevel <= bucket.max).length
        }));
    }
    sleepVsStress() {
        return responses.map((response) => ({
            date: response.createdAt.slice(5, 10),
            sleep: response.sleepHours,
            stress: response.stressLevel,
            department: response.department
        }));
    }
    screenTimeAnalysis() {
        const departments = [...new Set(responses.map((response) => response.department))];
        return groupAverage(departments, (department) => responses.filter((response) => response.department === department).map((response) => response.screenTimeHours));
    }
    highRiskStudents() {
        return responses
            .map((response) => ({
            id: response.studentId ?? response.id,
            anonymous: response.anonymous,
            department: response.department,
            year: response.year,
            stressLevel: response.stressLevel,
            wellnessScore: calculateWellnessScore(response),
            riskLevel: classifyRisk(calculateWellnessScore(response))
        }))
            .filter((item) => item.riskLevel === "High");
    }
    dashboard() {
        const departments = [...new Set(responses.map((response) => response.department))];
        const years = [...new Set(responses.map((response) => response.year))];
        const stressFactors = [...new Set(responses.map((response) => response.topStressFactor))];
        return {
            overview: this.overview(),
            stressDistribution: this.stressDistribution(),
            sleepVsStress: this.sleepVsStress(),
            screenTime: this.screenTimeAnalysis(),
            departmentAnalytics: groupAverage(departments, (department) => responses.filter((response) => response.department === department).map((response) => response.stressLevel)),
            yearComparison: groupAverage(years, (year) => responses.filter((response) => response.year === year).map((response) => calculateWellnessScore(response))),
            topStressFactors: stressFactors.map((factor) => ({
                name: factor,
                value: responses.filter((response) => response.topStressFactor === factor).length
            })),
            wellnessTrends: responses.map((response) => ({
                date: response.createdAt.slice(5, 10),
                score: calculateWellnessScore(response),
                risk: classifyRisk(calculateWellnessScore(response))
            })),
            snapshots: wellnessScores
        };
    }
    exportCsv() {
        const rows = responses.map((response) => [
            response.id,
            response.department,
            response.year,
            response.sleepHours,
            response.screenTimeHours,
            response.stressLevel,
            calculateWellnessScore(response),
            classifyRisk(calculateWellnessScore(response))
        ]);
        return [
            "id,department,year,sleepHours,screenTimeHours,stressLevel,wellnessScore,riskLevel",
            ...rows.map((row) => row.join(","))
        ].join("\n");
    }
}
