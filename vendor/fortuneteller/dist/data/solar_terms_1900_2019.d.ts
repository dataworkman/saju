/**
 * 24절기 데이터 (1900-2019년)
 * Jean Meeus 알고리즘 기반 천문 계산 (±2분 오차)
 *
 * 자동 생성됨: 2025-10-02T03:39:20.224Z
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
 * 1900-2019년 24절기 데이터 (120년 × 24절기 = 2880개 항목)
 *
 * 태양 황경 기준:
 * - 입춘(315°), 우수(330°), 경칩(345°), 춘분(0°)
 * - 청명(15°), 곡우(30°), 입하(45°), 소만(60°)
 * - 망종(75°), 하지(90°), 소서(105°), 대서(120°)
 * - 입추(135°), 처서(150°), 백로(165°), 추분(180°)
 * - 한로(195°), 상강(210°), 입동(225°), 소설(240°)
 * - 대설(255°), 동지(270°), 소한(285°), 대한(300°)
 */
export declare const SOLAR_TERMS_1900_2019: SolarTermComplete[];
/**
 * 특정 연도와 절기명으로 절기 데이터 조회
 */
export declare function getSolarTerm1900_2019(year: number, term: SolarTerm): SolarTermComplete | undefined;
/**
 * 특정 연도의 모든 절기 데이터 조회
 */
export declare function getYearSolarTerms1900_2019(year: number): SolarTermComplete[];
/**
 * 특정 날짜의 현재 절기 조회
 */
export declare function getCurrentSolarTerm1900_2019(date: Date): SolarTermComplete | null;
/**
 * 특정 날짜의 다음 절기 조회
 */
export declare function getNextSolarTerm1900_2019(date: Date): SolarTermComplete | null;
//# sourceMappingURL=solar_terms_1900_2019.d.ts.map