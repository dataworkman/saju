import { readFileSync } from "node:fs";
import { calculateFourPillars } from "manseryeok";
import { KOREA_CITY_LONGITUDE, resolveBirthCityForSaju } from "../vendor/fortuneteller/dist/data/longitude_table.js";

const input = JSON.parse(readFileSync(0, "utf8"));
const GLOBAL_CITY_LONGITUDE = {
  "new york": -74.006,
  "nyc": -74.006,
  "los angeles": -118.2437,
  "la": -118.2437,
  "san francisco": -122.4194,
  "seattle": -122.3321,
  "chicago": -87.6298,
  "denver": -104.9903,
  "dallas": -96.797,
  "houston": -95.3698,
  "atlanta": -84.388,
  "boston": -71.0589,
  "washington": -77.0369,
  "washington dc": -77.0369,
  "phoenix": -112.074,
  "las vegas": -115.1398,
  "honolulu": -157.8583,
  "anchorage": -149.9003,
  "london": -0.1276,
  "toronto": -79.3832,
  "vancouver": -123.1207,
  "tokyo": 139.6503,
  "osaka": 135.5023,
  "beijing": 116.4074,
  "shanghai": 121.4737,
  "taipei": 121.5654,
  "singapore": 103.8198,
};

function normalizeCity(rawCity) {
  return String(rawCity || "").trim().split(/[，,]/)[0].trim();
}

function resolveLongitude(rawCity) {
  const city = normalizeCity(rawCity);
  if (!city) return { city: "서울", lookupKey: "서울", longitude: KOREA_CITY_LONGITUDE["서울"], source: "korea-table" };

  const lower = city.toLowerCase().replace(/\./g, "").replace(/\s+/g, " ");
  if (GLOBAL_CITY_LONGITUDE[lower] !== undefined) {
    return { city, lookupKey: lower, longitude: GLOBAL_CITY_LONGITUDE[lower], source: "global-city-table" };
  }

  const koreanCity = resolveBirthCityForSaju(city);
  const koreanLongitude = KOREA_CITY_LONGITUDE[koreanCity];
  if (koreanLongitude !== undefined) {
    return { city, lookupKey: koreanCity, longitude: koreanLongitude, source: "korea-table" };
  }

  return { city, lookupKey: city, longitude: null, source: "unresolved" };
}

const resolved = resolveLongitude(input.birth_city);
const trueSolarTime = resolved.longitude === null ? undefined : {
  longitude: resolved.longitude,
  applyEquationOfTime: true,
  applyHistoricalDst: true,
};
const result = calculateFourPillars({
  year: Number(input.year), month: Number(input.month), day: Number(input.day),
  hour: Number(input.hour), minute: Number(input.minute),
  isLunar: input.calendar === "lunar",
  isLeapMonth: Boolean(input.is_leap_month),
  ...(trueSolarTime ? { trueSolarTime } : {}),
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
      },
  calculation_trace: {
    calendar: input.calendar === "lunar" ? "lunar" : "solar",
    is_leap_month: Boolean(input.is_leap_month),
    birth_city_input: input.birth_city || "",
    resolved_city: resolved.city,
    longitude: resolved.longitude,
    longitude_source: resolved.source,
    true_solar_time_applied: Boolean(trueSolarTime),
    timezone: input.timezone || null,
    methodology: "Local civil birth date/time, solar-term month, optional true solar time by resolved city longitude"
  }
}));
