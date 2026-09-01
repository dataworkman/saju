import { readFileSync } from "node:fs";
import { handleAnalyzeSaju } from "../vendor/fortuneteller/dist/tools/analyze_saju.js";
import { handleGetFortuneByPeriod } from "../vendor/fortuneteller/dist/tools/get_fortune_by_period.js";

const input = JSON.parse(readFileSync(0, "utf8"));
if (!["male", "female"].includes(input.gender)) {
  throw new Error("gender is required for fortuneteller luck-cycle analysis");
}

const base = {
  birthDate: input.birth_date,
  birthTime: input.birth_time,
  birthCity: input.birth_city || "서울",
  calendar: input.calendar || "solar",
  isLeapMonth: Boolean(input.is_leap_month),
  gender: input.gender,
};

const [basic, yongsin, fortune, career, wealth, health, love] = await Promise.all([
  handleAnalyzeSaju({ ...base, analysisType: "basic" }),
  handleAnalyzeSaju({ ...base, analysisType: "yongsin" }),
  handleAnalyzeSaju({ ...base, analysisType: "fortune", fortuneType: "general" }),
  handleAnalyzeSaju({ ...base, analysisType: "fortune", fortuneType: "career" }),
  handleAnalyzeSaju({ ...base, analysisType: "fortune", fortuneType: "wealth" }),
  handleAnalyzeSaju({ ...base, analysisType: "fortune", fortuneType: "health" }),
  handleAnalyzeSaju({ ...base, analysisType: "fortune", fortuneType: "love" }),
]);

const targetYear = new Date().getFullYear();
const [sixYearResult, ...monthlyResults] = await Promise.all([
  handleGetFortuneByPeriod({ ...base, periodType: "multi-year", target: String(targetYear), count: 6 }),
  ...Array.from({ length: 12 }, (_, index) => handleGetFortuneByPeriod({
    ...base,
    periodType: "month",
    target: `${targetYear}-${String(index + 1).padStart(2, "0")}`,
  })),
]);

process.stdout.write(JSON.stringify({
  basic: JSON.parse(basic),
  yongsin: JSON.parse(yongsin),
  fortune: JSON.parse(fortune),
  specialized: {
    career: JSON.parse(career),
    wealth: JSON.parse(wealth),
    health: JSON.parse(health),
    love: JSON.parse(love),
  },
  periods: {
    sixYear: JSON.parse(sixYearResult),
    monthly: monthlyResults.map((result) => JSON.parse(result)),
  },
  engine: "fortuneteller@github:hjsh200219/fortuneteller",
}));
process.exit(0);
