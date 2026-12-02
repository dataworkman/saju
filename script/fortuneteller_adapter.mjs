import { readFileSync } from "node:fs";
import { handleAnalyzeSaju } from "../vendor/fortuneteller/dist/tools/analyze_saju.js";
import { handleGetFortuneByPeriod } from "../vendor/fortuneteller/dist/tools/get_fortune_by_period.js";

function compactPillar(pillar) {
  if (!pillar?.stem || !pillar?.branch) return "";
  return `${pillar.stem}${pillar.branch}`;
}

function assertPillarsAgree(basic, expected) {
  const actual = {
    year: compactPillar(basic?.year),
    month: compactPillar(basic?.month),
    day: compactPillar(basic?.day),
    hour: compactPillar(basic?.hour),
  };
  const wanted = {
    year: expected?.year || "",
    month: expected?.month || "",
    day: expected?.day || "",
    hour: expected?.hour || "",
  };
  const mismatch = ["year", "month", "day", "hour"].filter((key) => actual[key] !== wanted[key]);
  if (mismatch.length > 0) {
    throw new Error(`interpretation pillars disagree with manseryeok (${mismatch.join(", ")}): ${JSON.stringify(actual)} vs ${JSON.stringify(wanted)}`);
  }
}

try {
  const input = JSON.parse(readFileSync(0, "utf8"));
  if (!["male", "female"].includes(input.gender)) {
    throw new Error("gender is required for fortuneteller luck-cycle analysis");
  }
  if (!input.canonical_pillars?.year || !input.solar_date || input.instant_utc_ms == null) {
    throw new Error("manseryeok pillars, solar date, and birth instant are required before interpretation");
  }

  // calendar/isLeapMonth stay as the user entered them so the reading can say
  // lunar/leap. The date itself is the solar date manseryeok already converted,
  // and the pillars are manseryeok's, not fortuneteller's own astronomy.
  const base = {
    birthDate: input.solar_date,
    birthTime: input.birth_time,
    birthCity: input.birth_city || "서울",
    displayCity: input.birth_city || "서울",
    calendar: input.calendar || "solar",
    isLeapMonth: Boolean(input.is_leap_month),
    gender: input.gender,
    canonicalPillars: input.canonical_pillars,
    instantUtcMs: input.instant_utc_ms,
    solarTermMonthIndex: input.solar_term_month_index,
    manseryeokDaeun: input.manseryeok_daeun,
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

  const basicData = JSON.parse(basic);
  assertPillarsAgree(basicData, input.canonical_pillars);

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
    basic: basicData,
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
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
