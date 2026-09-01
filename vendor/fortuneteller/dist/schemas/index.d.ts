/**
 * Zod 입력 검증 스키마 정의
 * PRD Priority 1.2: 입력 검증 강화
 */
import { z } from 'zod';
/**
 * 날짜 형식 검증 (YYYY-MM-DD)
 */
export declare const DateSchema: z.ZodString;
/**
 * 시간 형식 검증 (HH:mm)
 */
export declare const TimeSchema: z.ZodString;
/**
 * 달력 타입 (양력/음력)
 */
export declare const CalendarTypeSchema: z.ZodEnum<["solar", "lunar"]>;
/**
 * 성별
 */
export declare const GenderSchema: z.ZodEnum<["male", "female"]>;
/**
 * 사주 계산 입력 스키마
 */
export declare const BirthCitySchema: z.ZodOptional<z.ZodString>;
export declare const CalculateSajuSchema: z.ZodObject<{
    birthDate: z.ZodString;
    birthTime: z.ZodString;
    birthCity: z.ZodOptional<z.ZodString>;
    calendar: z.ZodDefault<z.ZodEnum<["solar", "lunar"]>>;
    isLeapMonth: z.ZodDefault<z.ZodBoolean>;
    gender: z.ZodEnum<["male", "female"]>;
}, "strip", z.ZodTypeAny, {
    birthDate: string;
    birthTime: string;
    calendar: "solar" | "lunar";
    isLeapMonth: boolean;
    gender: "male" | "female";
    birthCity?: string | undefined;
}, {
    birthDate: string;
    birthTime: string;
    gender: "male" | "female";
    birthCity?: string | undefined;
    calendar?: "solar" | "lunar" | undefined;
    isLeapMonth?: boolean | undefined;
}>;
/**
 * 운세 분석 입력 스키마
 */
export declare const AnalyzeFortuneSchema: z.ZodObject<{
    birthDate: z.ZodString;
    birthTime: z.ZodString;
    birthCity: z.ZodOptional<z.ZodString>;
    calendar: z.ZodDefault<z.ZodEnum<["solar", "lunar"]>>;
    isLeapMonth: z.ZodDefault<z.ZodBoolean>;
    gender: z.ZodEnum<["male", "female"]>;
}, "strip", z.ZodTypeAny, {
    birthDate: string;
    birthTime: string;
    calendar: "solar" | "lunar";
    isLeapMonth: boolean;
    gender: "male" | "female";
    birthCity?: string | undefined;
}, {
    birthDate: string;
    birthTime: string;
    gender: "male" | "female";
    birthCity?: string | undefined;
    calendar?: "solar" | "lunar" | undefined;
    isLeapMonth?: boolean | undefined;
}>;
/**
 * 궁합 분석 입력 스키마
 */
export declare const CheckCompatibilitySchema: z.ZodObject<{
    person1: z.ZodObject<{
        birthDate: z.ZodString;
        birthTime: z.ZodString;
        birthCity: z.ZodOptional<z.ZodString>;
        calendar: z.ZodDefault<z.ZodEnum<["solar", "lunar"]>>;
        isLeapMonth: z.ZodDefault<z.ZodBoolean>;
        gender: z.ZodEnum<["male", "female"]>;
    }, "strip", z.ZodTypeAny, {
        birthDate: string;
        birthTime: string;
        calendar: "solar" | "lunar";
        isLeapMonth: boolean;
        gender: "male" | "female";
        birthCity?: string | undefined;
    }, {
        birthDate: string;
        birthTime: string;
        gender: "male" | "female";
        birthCity?: string | undefined;
        calendar?: "solar" | "lunar" | undefined;
        isLeapMonth?: boolean | undefined;
    }>;
    person2: z.ZodObject<{
        birthDate: z.ZodString;
        birthTime: z.ZodString;
        birthCity: z.ZodOptional<z.ZodString>;
        calendar: z.ZodDefault<z.ZodEnum<["solar", "lunar"]>>;
        isLeapMonth: z.ZodDefault<z.ZodBoolean>;
        gender: z.ZodEnum<["male", "female"]>;
    }, "strip", z.ZodTypeAny, {
        birthDate: string;
        birthTime: string;
        calendar: "solar" | "lunar";
        isLeapMonth: boolean;
        gender: "male" | "female";
        birthCity?: string | undefined;
    }, {
        birthDate: string;
        birthTime: string;
        gender: "male" | "female";
        birthCity?: string | undefined;
        calendar?: "solar" | "lunar" | undefined;
        isLeapMonth?: boolean | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    person1: {
        birthDate: string;
        birthTime: string;
        calendar: "solar" | "lunar";
        isLeapMonth: boolean;
        gender: "male" | "female";
        birthCity?: string | undefined;
    };
    person2: {
        birthDate: string;
        birthTime: string;
        calendar: "solar" | "lunar";
        isLeapMonth: boolean;
        gender: "male" | "female";
        birthCity?: string | undefined;
    };
}, {
    person1: {
        birthDate: string;
        birthTime: string;
        gender: "male" | "female";
        birthCity?: string | undefined;
        calendar?: "solar" | "lunar" | undefined;
        isLeapMonth?: boolean | undefined;
    };
    person2: {
        birthDate: string;
        birthTime: string;
        gender: "male" | "female";
        birthCity?: string | undefined;
        calendar?: "solar" | "lunar" | undefined;
        isLeapMonth?: boolean | undefined;
    };
}>;
/**
 * 달력 변환 입력 스키마
 */
export declare const ConvertCalendarSchema: z.ZodObject<{
    date: z.ZodString;
    fromCalendar: z.ZodEnum<["solar", "lunar"]>;
    toCalendar: z.ZodEnum<["solar", "lunar"]>;
    isLeapMonth: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    isLeapMonth: boolean;
    date: string;
    fromCalendar: "solar" | "lunar";
    toCalendar: "solar" | "lunar";
}, {
    date: string;
    fromCalendar: "solar" | "lunar";
    toCalendar: "solar" | "lunar";
    isLeapMonth?: boolean | undefined;
}>;
/**
 * 일일 운세 입력 스키마
 */
export declare const GetDailyFortuneSchema: z.ZodObject<{
    birthDate: z.ZodString;
    birthTime: z.ZodString;
    birthCity: z.ZodOptional<z.ZodString>;
    targetDate: z.ZodString;
    calendar: z.ZodDefault<z.ZodEnum<["solar", "lunar"]>>;
    isLeapMonth: z.ZodDefault<z.ZodBoolean>;
    gender: z.ZodEnum<["male", "female"]>;
}, "strip", z.ZodTypeAny, {
    birthDate: string;
    birthTime: string;
    calendar: "solar" | "lunar";
    isLeapMonth: boolean;
    gender: "male" | "female";
    targetDate: string;
    birthCity?: string | undefined;
}, {
    birthDate: string;
    birthTime: string;
    gender: "male" | "female";
    targetDate: string;
    birthCity?: string | undefined;
    calendar?: "solar" | "lunar" | undefined;
    isLeapMonth?: boolean | undefined;
}>;
/**
 * 대운 조회 입력 스키마
 */
export declare const GetDaeUnSchema: z.ZodObject<{
    birthDate: z.ZodString;
    birthTime: z.ZodString;
    birthCity: z.ZodOptional<z.ZodString>;
    calendar: z.ZodDefault<z.ZodEnum<["solar", "lunar"]>>;
    isLeapMonth: z.ZodDefault<z.ZodBoolean>;
    gender: z.ZodEnum<["male", "female"]>;
    age: z.ZodOptional<z.ZodNumber>;
    targetYear: z.ZodOptional<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    birthDate: string;
    birthTime: string;
    calendar: "solar" | "lunar";
    isLeapMonth: boolean;
    gender: "male" | "female";
    limit: number;
    birthCity?: string | undefined;
    age?: number | undefined;
    targetYear?: number | undefined;
}, {
    birthDate: string;
    birthTime: string;
    gender: "male" | "female";
    birthCity?: string | undefined;
    calendar?: "solar" | "lunar" | undefined;
    isLeapMonth?: boolean | undefined;
    age?: number | undefined;
    targetYear?: number | undefined;
    limit?: number | undefined;
}>;
/**
 * 용신 분석 입력 스키마
 */
export declare const AnalyzeYongSinSchema: z.ZodObject<{
    birthDate: z.ZodString;
    birthTime: z.ZodString;
    birthCity: z.ZodOptional<z.ZodString>;
    calendar: z.ZodDefault<z.ZodEnum<["solar", "lunar"]>>;
    isLeapMonth: z.ZodDefault<z.ZodBoolean>;
    gender: z.ZodEnum<["male", "female"]>;
}, "strip", z.ZodTypeAny, {
    birthDate: string;
    birthTime: string;
    calendar: "solar" | "lunar";
    isLeapMonth: boolean;
    gender: "male" | "female";
    birthCity?: string | undefined;
}, {
    birthDate: string;
    birthTime: string;
    gender: "male" | "female";
    birthCity?: string | undefined;
    calendar?: "solar" | "lunar" | undefined;
    isLeapMonth?: boolean | undefined;
}>;
/**
 * 연별 운세 입력 스키마
 */
export declare const GetYearlyFortuneSchema: z.ZodObject<{
    birthDate: z.ZodString;
    birthTime: z.ZodString;
    birthCity: z.ZodOptional<z.ZodString>;
    targetYear: z.ZodNumber;
    calendar: z.ZodDefault<z.ZodEnum<["solar", "lunar"]>>;
    isLeapMonth: z.ZodDefault<z.ZodBoolean>;
    gender: z.ZodEnum<["male", "female"]>;
}, "strip", z.ZodTypeAny, {
    birthDate: string;
    birthTime: string;
    calendar: "solar" | "lunar";
    isLeapMonth: boolean;
    gender: "male" | "female";
    targetYear: number;
    birthCity?: string | undefined;
}, {
    birthDate: string;
    birthTime: string;
    gender: "male" | "female";
    targetYear: number;
    birthCity?: string | undefined;
    calendar?: "solar" | "lunar" | undefined;
    isLeapMonth?: boolean | undefined;
}>;
/**
 * 월별 운세 입력 스키마
 */
export declare const GetMonthlyFortuneSchema: z.ZodObject<{
    birthDate: z.ZodString;
    birthTime: z.ZodString;
    birthCity: z.ZodOptional<z.ZodString>;
    targetYear: z.ZodNumber;
    targetMonth: z.ZodNumber;
    calendar: z.ZodDefault<z.ZodEnum<["solar", "lunar"]>>;
    isLeapMonth: z.ZodDefault<z.ZodBoolean>;
    gender: z.ZodEnum<["male", "female"]>;
}, "strip", z.ZodTypeAny, {
    birthDate: string;
    birthTime: string;
    calendar: "solar" | "lunar";
    isLeapMonth: boolean;
    gender: "male" | "female";
    targetYear: number;
    targetMonth: number;
    birthCity?: string | undefined;
}, {
    birthDate: string;
    birthTime: string;
    gender: "male" | "female";
    targetYear: number;
    targetMonth: number;
    birthCity?: string | undefined;
    calendar?: "solar" | "lunar" | undefined;
    isLeapMonth?: boolean | undefined;
}>;
/**
 * 시간대별 운세 입력 스키마
 */
export declare const GetHourlyFortuneSchema: z.ZodObject<{
    birthDate: z.ZodString;
    birthTime: z.ZodString;
    birthCity: z.ZodOptional<z.ZodString>;
    targetDate: z.ZodString;
    targetHour: z.ZodNumber;
    calendar: z.ZodDefault<z.ZodEnum<["solar", "lunar"]>>;
    isLeapMonth: z.ZodDefault<z.ZodBoolean>;
    gender: z.ZodEnum<["male", "female"]>;
}, "strip", z.ZodTypeAny, {
    birthDate: string;
    birthTime: string;
    calendar: "solar" | "lunar";
    isLeapMonth: boolean;
    gender: "male" | "female";
    targetDate: string;
    targetHour: number;
    birthCity?: string | undefined;
}, {
    birthDate: string;
    birthTime: string;
    gender: "male" | "female";
    targetDate: string;
    targetHour: number;
    birthCity?: string | undefined;
    calendar?: "solar" | "lunar" | undefined;
    isLeapMonth?: boolean | undefined;
}>;
/**
 * 해석 설정 변경 입력 스키마
 */
export declare const SetInterpretationSettingsSchema: z.ZodObject<{
    preset: z.ZodOptional<z.ZodEnum<["ziping", "modern", "jukcheonsu", "gungtongbogam", "sinsal"]>>;
    customWeights: z.ZodOptional<z.ZodObject<{
        gyeokguk: z.ZodOptional<z.ZodNumber>;
        sipseong: z.ZodOptional<z.ZodNumber>;
        sinsal: z.ZodOptional<z.ZodNumber>;
        wuxing: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        sinsal?: number | undefined;
        gyeokguk?: number | undefined;
        sipseong?: number | undefined;
        wuxing?: number | undefined;
    }, {
        sinsal?: number | undefined;
        gyeokguk?: number | undefined;
        sipseong?: number | undefined;
        wuxing?: number | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    preset?: "ziping" | "modern" | "jukcheonsu" | "gungtongbogam" | "sinsal" | undefined;
    customWeights?: {
        sinsal?: number | undefined;
        gyeokguk?: number | undefined;
        sipseong?: number | undefined;
        wuxing?: number | undefined;
    } | undefined;
}, {
    preset?: "ziping" | "modern" | "jukcheonsu" | "gungtongbogam" | "sinsal" | undefined;
    customWeights?: {
        sinsal?: number | undefined;
        gyeokguk?: number | undefined;
        sipseong?: number | undefined;
        wuxing?: number | undefined;
    } | undefined;
}>;
/**
 * 유파 비교 입력 스키마
 */
export declare const CompareInterpretationSchoolsSchema: z.ZodObject<{
    birthDate: z.ZodString;
    birthTime: z.ZodString;
    birthCity: z.ZodOptional<z.ZodString>;
    calendar: z.ZodDefault<z.ZodEnum<["solar", "lunar"]>>;
    isLeapMonth: z.ZodDefault<z.ZodBoolean>;
    gender: z.ZodEnum<["male", "female"]>;
}, "strip", z.ZodTypeAny, {
    birthDate: string;
    birthTime: string;
    calendar: "solar" | "lunar";
    isLeapMonth: boolean;
    gender: "male" | "female";
    birthCity?: string | undefined;
}, {
    birthDate: string;
    birthTime: string;
    gender: "male" | "female";
    birthCity?: string | undefined;
    calendar?: "solar" | "lunar" | undefined;
    isLeapMonth?: boolean | undefined;
}>;
/**
 * 용신 방법론 분석 입력 스키마
 */
export declare const AnalyzeWithYongsinMethodSchema: z.ZodObject<{
    birthDate: z.ZodString;
    birthTime: z.ZodString;
    birthCity: z.ZodOptional<z.ZodString>;
    method: z.ZodEnum<["strength", "seasonal", "mediation", "disease"]>;
    calendar: z.ZodDefault<z.ZodEnum<["solar", "lunar"]>>;
    isLeapMonth: z.ZodDefault<z.ZodBoolean>;
    gender: z.ZodEnum<["male", "female"]>;
}, "strip", z.ZodTypeAny, {
    birthDate: string;
    birthTime: string;
    calendar: "solar" | "lunar";
    isLeapMonth: boolean;
    gender: "male" | "female";
    method: "strength" | "seasonal" | "mediation" | "disease";
    birthCity?: string | undefined;
}, {
    birthDate: string;
    birthTime: string;
    gender: "male" | "female";
    method: "strength" | "seasonal" | "mediation" | "disease";
    birthCity?: string | undefined;
    calendar?: "solar" | "lunar" | undefined;
    isLeapMonth?: boolean | undefined;
}>;
/**
 * 타입 추출 유틸리티
 */
export type CalculateSajuInput = z.infer<typeof CalculateSajuSchema>;
export type AnalyzeFortuneInput = z.infer<typeof AnalyzeFortuneSchema>;
export type CheckCompatibilityInput = z.infer<typeof CheckCompatibilitySchema>;
export type ConvertCalendarInput = z.infer<typeof ConvertCalendarSchema>;
export type GetDailyFortuneInput = z.infer<typeof GetDailyFortuneSchema>;
export type GetDaeUnInput = z.infer<typeof GetDaeUnSchema>;
export type AnalyzeYongSinInput = z.infer<typeof AnalyzeYongSinSchema>;
export type GetYearlyFortuneInput = z.infer<typeof GetYearlyFortuneSchema>;
export type GetMonthlyFortuneInput = z.infer<typeof GetMonthlyFortuneSchema>;
export type GetHourlyFortuneInput = z.infer<typeof GetHourlyFortuneSchema>;
export type SetInterpretationSettingsInput = z.infer<typeof SetInterpretationSettingsSchema>;
export type CompareInterpretationSchoolsInput = z.infer<typeof CompareInterpretationSchoolsSchema>;
export type AnalyzeWithYongsinMethodInput = z.infer<typeof AnalyzeWithYongsinMethodSchema>;
//# sourceMappingURL=index.d.ts.map