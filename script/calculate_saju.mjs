import { readFileSync } from "node:fs";
import { calculateFourPillars } from "manseryeok";
import { KOREA_CITY_LONGITUDE, resolveBirthCityForSaju } from "../vendor/fortuneteller/dist/data/longitude_table.js";

const input = JSON.parse(readFileSync(0, "utf8"));
const resolvedCity = resolveBirthCityForSaju(input.birth_city || "서울");
const longitude = KOREA_CITY_LONGITUDE[resolvedCity];
const result = calculateFourPillars({
  year: Number(input.year), month: Number(input.month), day: Number(input.day),
  hour: Number(input.hour), minute: Number(input.minute),
  isLunar: input.calendar === "lunar",
  isLeapMonth: Boolean(input.is_leap_month),
  ...(longitude ? { trueSolarTime: { longitude, applyEquationOfTime: true, applyHistoricalDst: true } } : {}),
  ...(input.gender ? { gender: input.gender } : {})
});
const wuxingCount = [result.yearElement, result.monthElement, result.dayElement, result.hourElement]
  .flatMap((element) => [element.stem, element.branch])
  .reduce((counts, element) => ({ ...counts, [element]: (counts[element] || 0) + 1 }), {});

console.log(JSON.stringify({
  pillars: result.toObject(),
      day_element: result.dayElement,
      day_yin_yang: result.dayYinYang,
      wuxing_count: wuxingCount,
      ten_gods: result.tenGods,
  void_branches: result.voidBranches,
      luck_pillars: {
        pillars: Array.isArray(result.luckPillars) ? result.luckPillars : (result.luckPillars?.pillars || [])
      }
}));
