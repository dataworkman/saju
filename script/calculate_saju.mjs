import { readFileSync } from "node:fs";
import { calculateFourPillars, getSolarTermsOfYear, lunarToSolar } from "manseryeok";
import { KOREA_CITY_LONGITUDE } from "../vendor/fortuneteller/dist/data/longitude_table.js";

// Day boundary (자시). Default is midnight: the date changes at 00:00 of true
// solar time, so 23:00–23:59 keeps that day's day stem. "jasi" moves the day
// at 23:00. "splitJasi" keeps the day pillar and only the hour stem uses the
// next day. This is explicit so display and interpretation share one rule.
const DAY_BOUNDARIES = new Set(["midnight", "jasi", "splitJasi"]);
const DAY_BOUNDARY_NOTES = {
  midnight: "The civil date changes at 00:00 of true solar time. 23:00–23:59 keeps the current day stem (야자시 not applied).",
  jasi: "The day changes at 23:00 true solar time. Both the day pillar and the hour stem use the next day.",
  splitJasi: "The day pillar stays on the civil date. Only the hour stem for 23:00–23:59 uses the next day.",
};
// fortuneteller month index: 입춘=0 … 대한=23, two terms per month.
const FORTUNE_TERM_ORDER = ["입춘", "우수", "경칩", "춘분", "청명", "곡우", "입하", "소만", "망종", "하지", "소서", "대서", "입추", "처서", "백로", "추분", "한로", "상강", "입동", "소설", "대설", "동지", "소한", "대한"];
const KST_OFFSET_MINUTES = 540;
const KOREAN_CITY_ALIASES = {
  seoul: "서울",
  busan: "부산",
  pusan: "부산",
  incheon: "인천",
  daegu: "대구",
  taegu: "대구",
  daejeon: "대전",
  gwangju: "광주",
  ulsan: "울산",
  jeju: "제주",
  suwon: "수원",
};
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
  "paris": 2.3522,
  "berlin": 13.405,
  "rome": 12.4964,
  "madrid": -3.7038,
  "amsterdam": 4.9041,
  "sydney": 151.2093,
  "melbourne": 144.9631,
  "auckland": 174.7633,
  "hong kong": 114.1694,
  "bangkok": 100.5018,
  "hanoi": 105.8342,
  "jakarta": 106.8456,
  "manila": 120.9842,
  "mumbai": 72.8777,
  "delhi": 77.209,
  "dubai": 55.2708,
  "cairo": 31.2357,
  "johannesburg": 28.0473,
  "mexico city": -99.1332,
  "miami": -80.1918,
  "montreal": -73.5673,
  "뉴욕": -74.006,
  "뉴요크": -74.006,
  "로스앤젤레스": -118.2437,
  "로스엔젤레스": -118.2437,
  "엘에이": -118.2437,
  "덴버": -104.9903,
  "시카고": -87.6298,
  "런던": -0.1276,
  "파리": 2.3522,
  "도쿄": 139.6503,
  "오사카": 135.5023,
  "베이징": 116.4074,
  "상하이": 121.4737,
  "시드니": 151.2093,
};

function normalizeCity(rawCity) {
  return String(rawCity || "").trim().split(/[，,]/)[0].trim();
}

function explicitLongitude(value) {
  if (value === null || value === undefined || value === "") return null;
  const longitude = Number(value);
  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    throw new Error(`invalid longitude: ${value}`);
  }
  return longitude;
}

function resolveLongitude(rawCity, explicit) {
  const city = normalizeCity(rawCity);
  if (explicit !== null) {
    return { city: city || "좌표", lookupKey: "explicit", longitude: explicit, source: "explicit" };
  }
  if (!city) return { city: "서울", lookupKey: "서울", longitude: KOREA_CITY_LONGITUDE["서울"], source: "korea-table" };

  const lower = city.toLowerCase().replace(/\./g, "").replace(/\s+/g, " ");
  if (GLOBAL_CITY_LONGITUDE[lower] !== undefined) {
    return { city, lookupKey: lower, longitude: GLOBAL_CITY_LONGITUDE[lower], source: "global-city-table" };
  }

  const alias = KOREAN_CITY_ALIASES[lower];
  const koreanCity = KOREA_CITY_LONGITUDE[city] !== undefined ? city : alias;
  if (koreanCity && KOREA_CITY_LONGITUDE[koreanCity] !== undefined) {
    return { city: koreanCity, lookupKey: koreanCity, longitude: KOREA_CITY_LONGITUDE[koreanCity], source: "korea-table" };
  }

  return { city, lookupKey: city, longitude: null, source: "unresolved" };
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function isoDate(year, month, day) {
  return `${year}-${pad(month)}-${pad(day)}`;
}

function formatWall(timeZone, utcMs) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(new Date(utcMs)).map((part) => [part.type, part.value]));
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour) % 24,
    minute: Number(parts.minute),
  };
}

function sameWall(wall, year, month, day, hour, minute) {
  return wall.year === year && wall.month === month && wall.day === day && wall.hour === hour && wall.minute === minute;
}

function zoneOffsetMinutes(timeZone, utcMs) {
  const wall = formatWall(timeZone, utcMs);
  const asUtc = Date.UTC(wall.year, wall.month - 1, wall.day, wall.hour, wall.minute, 0);
  return Math.round((asUtc - utcMs) / 60000);
}

// Interpret Y-M-D h:m as a wall clock in an IANA zone, including US and Korean DST.
function wallClockToUtc(year, month, day, hour, minute, timeZone) {
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute, 0);
  const offsetGuess = zoneOffsetMinutes(timeZone, utcGuess);
  let utcMs = utcGuess - offsetGuess * 60000;
  const offsetAtUtc = zoneOffsetMinutes(timeZone, utcMs);
  if (offsetAtUtc !== offsetGuess) utcMs = utcGuess - offsetAtUtc * 60000;

  if (sameWall(formatWall(timeZone, utcMs), year, month, day, hour, minute)) {
    return { utcMs, offsetMinutes: zoneOffsetMinutes(timeZone, utcMs) };
  }

  const alternate = utcGuess - offsetGuess * 60000;
  if (sameWall(formatWall(timeZone, alternate), year, month, day, hour, minute)) {
    return { utcMs: alternate, offsetMinutes: offsetGuess };
  }

  throw new Error(`birth time does not exist in ${timeZone} (daylight-saving gap): ${isoDate(year, month, day)} ${pad(hour)}:${pad(minute)}`);
}

function fixedOffsetWall(utcMs, offsetMinutes) {
  const shifted = new Date(utcMs + offsetMinutes * 60000);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
    hour: shifted.getUTCHours(),
    minute: shifted.getUTCMinutes(),
  };
}

function fortuneSolarTermMonthIndex(instantMs) {
  const year = new Date(instantMs).getUTCFullYear();
  let best = null;
  for (const candidateYear of [year - 1, year, year + 1]) {
    for (const term of getSolarTermsOfYear(candidateYear)) {
      const ms = term.date.getTime();
      if (ms <= instantMs && (!best || ms > best.ms)) best = { ms, name: term.name };
    }
  }
  const index = FORTUNE_TERM_ORDER.indexOf(best?.name);
  return index < 0 ? null : Math.floor(index / 2);
}

try {
  const input = JSON.parse(readFileSync(0, "utf8"));
  const dayBoundary = input.day_boundary || "midnight";
  if (!DAY_BOUNDARIES.has(dayBoundary)) {
    throw new Error(`invalid day boundary: ${dayBoundary}`);
  }

  const timeZone = input.timezone || "Asia/Seoul";
  let year = Number(input.year);
  let month = Number(input.month);
  let day = Number(input.day);
  const hour = Number(input.hour);
  const minute = Number(input.minute);
  const isLeapMonth = Boolean(input.is_leap_month);
  if (input.calendar === "lunar") {
    const solar = lunarToSolar(year, month, day, isLeapMonth);
    year = solar.year;
    month = solar.month;
    day = solar.day;
  }

  // IANA already applied the zone's historical offset and DST. manseryeok is then
  // given that same instant as a fixed UTC+9 wall clock with applyHistoricalDst
  // off, so Korean DST is not applied a second time. Longitude and the equation
  // of time are the true-solar-time correction on top of that instant.
  const { utcMs, offsetMinutes } = wallClockToUtc(year, month, day, hour, minute, timeZone);
  const kstWall = fixedOffsetWall(utcMs, KST_OFFSET_MINUTES);
  const resolved = resolveLongitude(input.birth_city, explicitLongitude(input.longitude));
  const trueSolarTime = resolved.longitude === null ? undefined : {
    longitude: resolved.longitude,
    applyEquationOfTime: true,
    applyHistoricalDst: false,
  };
  const result = calculateFourPillars({
    year: kstWall.year,
    month: kstWall.month,
    day: kstWall.day,
    hour: kstWall.hour,
    minute: kstWall.minute,
    isLunar: false,
    dayBoundary,
    ...(trueSolarTime ? { trueSolarTime } : {}),
    ...(input.gender ? { gender: input.gender } : {}),
  });
  const wuxingCount = [result.yearElement, result.monthElement, result.dayElement, result.hourElement]
    .flatMap((element) => [element.stem, element.branch])
    .reduce((counts, element) => ({ ...counts, [element]: (counts[element] || 0) + 1 }), {});
  const solarTermMonthIndex = fortuneSolarTermMonthIndex(utcMs);

  console.log(JSON.stringify({
    pillars: result.toObject(),
    day_element: result.dayElement,
    day_yin_yang: result.dayYinYang,
    wuxing_count: wuxingCount,
    ten_gods: result.tenGods,
    void_branches: result.voidBranches,
    luck_pillars: {
      source: "manseryeok",
      forward: result.luckPillars?.forward ?? null,
      start_age: result.luckPillars?.startAge ?? null,
      pillars: Array.isArray(result.luckPillars) ? result.luckPillars : (result.luckPillars?.pillars || []),
    },
    calculation_trace: {
      calendar: input.calendar === "lunar" ? "lunar" : "solar",
      is_leap_month: isLeapMonth,
      solar_date: isoDate(year, month, day),
      birth_city_input: input.birth_city || "",
      resolved_city: resolved.city,
      longitude: resolved.longitude,
      longitude_source: resolved.source,
      true_solar_time_applied: Boolean(trueSolarTime),
      equation_of_time_applied: Boolean(trueSolarTime),
      timezone: timeZone,
      utc_offset_minutes: offsetMinutes,
      instant_utc: new Date(utcMs).toISOString(),
      instant_utc_ms: utcMs,
      solar_term_month_index: solarTermMonthIndex,
      day_boundary: dayBoundary,
      day_boundary_note: DAY_BOUNDARY_NOTES[dayBoundary],
      methodology: "IANA wall-clock time, KASI solar terms via manseryeok, true solar time from city longitude and the equation of time, day boundary " + dayBoundary,
    },
  }));
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
