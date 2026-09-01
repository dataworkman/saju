/**
 * 24절기 완전 테이블 (2020-2030년)
 * Jean Meeus 알고리즘 기반 천문 계산
 * 시분 단위 정확도 - 전체 24절기 포함
 */
import type { SolarTerm } from '../types/index.js';
export interface SolarTermComplete {
    year: number;
    term: SolarTerm;
    datetime: string;
    timestamp: number;
    solarLongitude: number;
}
/**
 * 24절기 완전 데이터 (2020-2030년)
 * 각 절기의 정확한 시각과 태양 황경 포함
 */
export declare const SOLAR_TERMS_COMPLETE: SolarTermComplete[];
/**
 * 특정 연도와 절기의 데이터 조회
 */
export declare function getSolarTerm(year: number, term: string): SolarTermComplete | undefined;
/**
 * 특정 연도의 모든 절기 조회
 */
export declare function getYearSolarTerms(year: number): SolarTermComplete[];
/**
 * 태양 황경으로 절기명 조회
 */
export declare function getSolarTermBySolarLongitude(solarLongitude: number): string | undefined;
//# sourceMappingURL=solar_terms_complete.d.ts.map