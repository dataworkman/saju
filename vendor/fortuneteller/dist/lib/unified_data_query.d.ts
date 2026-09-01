/**
 * 통합 데이터 쿼리 시스템
 *
 * 분산된 음력/절기 데이터 파일들을 통합 관리하고
 * 1900-2200년 전체 범위에 대한 단일 API 제공
 */
import type { SolarTerm } from '../types/index.js';
import { type LunarYearData } from '../data/lunar_table_1900_2019.js';
import { type SolarTermComplete } from '../data/solar_terms_1900_2019.js';
/**
 * 데이터 범위 상수
 */
export declare const DATA_RANGE: {
    readonly MIN_YEAR: 1900;
    readonly MAX_YEAR: 2200;
    readonly TOTAL_YEARS: 301;
};
/**
 * 통합 음력 데이터 조회
 *
 * 1900-2200년 전체 범위에서 음력 데이터를 조회합니다.
 *
 * @param year 연도 (1900-2200)
 * @returns 음력 연도 데이터 또는 undefined
 * @throws Error 범위를 벗어난 연도인 경우
 */
export declare function getUnifiedLunarYearData(year: number): LunarYearData | undefined;
/**
 * 통합 절기 데이터 조회
 *
 * 1900-2200년 전체 범위에서 특정 연도와 절기의 데이터를 조회합니다.
 *
 * @param year 연도 (1900-2200)
 * @param term 절기명
 * @returns 절기 데이터 또는 undefined
 * @throws Error 범위를 벗어난 연도인 경우
 */
export declare function getUnifiedSolarTerm(year: number, term: SolarTerm): SolarTermComplete | undefined;
/**
 * 특정 연도의 모든 절기 데이터 조회
 *
 * @param year 연도 (1900-2200)
 * @returns 해당 연도의 모든 절기 배열
 * @throws Error 범위를 벗어난 연도인 경우
 */
export declare function getUnifiedYearSolarTerms(year: number): SolarTermComplete[];
/**
 * 특정 날짜의 현재 절기 조회
 *
 * @param date 조회할 날짜
 * @returns 현재 절기 데이터 또는 null
 * @throws Error 지원하지 않는 날짜 범위인 경우
 */
export declare function getUnifiedCurrentSolarTerm(date: Date): SolarTermComplete | null;
/**
 * 특정 날짜의 다음 절기 조회
 *
 * @param date 조회할 날짜
 * @returns 다음 절기 데이터 또는 null
 * @throws Error 지원하지 않는 날짜 범위인 경우
 */
export declare function getUnifiedNextSolarTerm(date: Date): SolarTermComplete | null;
/**
 * 데이터 범위 검증
 *
 * @param year 검증할 연도
 * @returns 유효 여부
 */
export declare function isYearInRange(year: number): boolean;
/**
 * 데이터 범위 검증 (날짜)
 *
 * @param date 검증할 날짜
 * @returns 유효 여부
 */
export declare function isDateInRange(date: Date): boolean;
/**
 * 데이터 통계 정보
 */
export declare function getDataStatistics(): {
    lunarYears: number;
    solarTerms: number;
    yearRange: {
        min: number;
        max: number;
    };
    cacheStats: {
        lunarHits: number;
        lunarSize: number;
        solarTermHits: number;
        solarTermSize: number;
    };
};
/**
 * 캐시 초기화
 */
export declare function clearDataCache(): void;
//# sourceMappingURL=unified_data_query.d.ts.map