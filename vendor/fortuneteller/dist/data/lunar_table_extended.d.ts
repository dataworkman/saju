/**
 * 확장 음력 테이블 (2020-2030)
 * 정확한 음양력 변환을 위한 상세 데이터
 *
 * 데이터 출처: 한국천문연구원 천문우주지식정보
 */
import type { LunarYearData } from './lunar_table.js';
/**
 * 2020-2030년 음력 데이터 (11년)
 * 각 연도의 월별 일수와 윤달 정보
 */
export declare const LUNAR_TABLE_EXTENDED: LunarYearData[];
/**
 * 특정 연도의 음력 데이터 조회
 */
export declare function getLunarYearData(year: number): LunarYearData | undefined;
/**
 * 윤년 여부 확인
 */
export declare function isLeapYear(year: number): boolean;
/**
 * 특정 연도의 윤달 위치 조회
 */
export declare function getLeapMonth(year: number): number;
/**
 * 음력 월의 일수 조회
 */
export declare function getLunarMonthDays(year: number, month: number, isLeapMonth?: boolean): number;
/**
 * 음력 연도의 총 일수
 */
export declare function getLunarYearTotalDays(year: number): number;
/**
 * 음력 1월 1일의 양력 날짜
 */
export declare function getSolarNewYear(year: number): string | undefined;
//# sourceMappingURL=lunar_table_extended.d.ts.map