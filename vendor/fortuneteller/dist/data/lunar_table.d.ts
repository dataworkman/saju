/**
 * 로컬 음력 테이블 (1900-2200)
 * 정확한 음양력 변환 데이터
 *
 * 데이터 출처: 한국천문연구원 공식 데이터 기반
 *
 * 연도별 테이블:
 * - 1900-2019: lunar_table_1900_2019.ts
 * - 2020-2030: lunar_table_extended.ts
 * - 2031-2100: lunar_table_2031_2100.ts
 * - 2101-2200: lunar_table_2101_2200.ts
 */
import { type LunarYearData } from './lunar_table_1900_2019.js';
export type { LunarYearData };
/**
 * 음력 테이블에서 연도 데이터 조회 (연도별 자동 분기)
 */
export declare function getLunarYearData(year: number): LunarYearData | null;
/**
 * 로컬 테이블 기반 양력 → 음력 변환
 */
export declare function solarToLunarLocal(year: number, month: number, day: number): {
    year: number;
    month: number;
    day: number;
    isLeapMonth: boolean;
} | null;
/**
 * 로컬 테이블 기반 음력 → 양력 변환
 */
export declare function lunarToSolarLocal(year: number, month: number, day: number, isLeapMonth?: boolean): {
    year: number;
    month: number;
    day: number;
} | null;
/**
 * 로컬 테이블 지원 범위 확인
 */
export declare function isYearSupported(year: number): boolean;
/**
 * 로컬 테이블 통계
 */
export declare function getTableStats(): {
    totalYears: number;
    minYear: number;
    maxYear: number;
    leapYears: number;
};
//# sourceMappingURL=lunar_table.d.ts.map