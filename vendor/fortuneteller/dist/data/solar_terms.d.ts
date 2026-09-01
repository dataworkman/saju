/**
 * 24절기(二十四節氣) 통합 테이블 (1900-2200)
 * 사주 계산에서 월주를 정하는데 중요한 기준
 *
 * 연도별 테이블:
 * - 1900-2019: solar_terms_1900_2019.ts (Jean Meeus 알고리즘)
 * - 2020-2030: solar_terms_complete.ts (Jean Meeus 알고리즘)
 * - 2031-2100: solar_terms_2031_2100.ts (Jean Meeus 알고리즘)
 * - 2101-2200: solar_terms_2101_2200.ts (Jean Meeus 알고리즘)
 */
import type { SolarTerm } from '../types/index.js';
import { type SolarTermComplete } from './solar_terms_1900_2019.js';
export type { SolarTermComplete };
export interface SolarTermData {
    name: SolarTerm;
    hanja: string;
    month: number;
    description: string;
}
export declare const SOLAR_TERMS: SolarTermData[];
/**
 * 특정 연도의 24절기 날짜 계산
 * 간략한 근사식 사용 (정확도: ±1일)
 */
export interface SolarTermDate {
    term: SolarTerm;
    date: Date;
}
/**
 * 24절기 대략적인 날짜 (양력)
 * 실제로는 매년 조금씩 달라지므로 정밀한 계산이 필요
 */
export declare const SOLAR_TERM_APPROXIMATE_DATES: Record<SolarTerm, [number, number]>;
/**
 * 연도별 절기 데이터 조회 (자동 분기, timestamp 보정 적용)
 */
export declare function getSolarTermsForYear(year: number): SolarTermComplete[];
/**
 * 24절기 중 **절(節)** 12개 — 월건(月建)·대운 기산에 쓰임. **기(氣)**(우수·춘분 등)는 제외.
 */
export declare const SOLAR_TERMS_JIE: SolarTerm[];
/**
 * 출생 시각 **이전**(포함)의 가장 최근 절기 — 1900-2200 통합 테이블
 */
export declare function getPreviousSolarTermByInstant(date: Date): SolarTermComplete | null;
/**
 * 출생 시각 **이후**의 가장 이른 절기 — 1900-2200 통합 테이블 (대운 순행 기산 등)
 */
export declare function getNextSolarTermByInstant(date: Date): SolarTermComplete | null;
/**
 * **절(節)만** — 출생 이전의 가장 최근 절(대운 역행 기산용. 대서·우수 등 기(氣)는 제외)
 */
export declare function getPreviousJieSolarTermByInstant(date: Date): SolarTermComplete | null;
/**
 * **절(節)만** — 출생 이후의 가장 이른 절(대운 순행 기산용)
 */
export declare function getNextJieSolarTermByInstant(date: Date): SolarTermComplete | null;
/**
 * 특정 날짜에 가장 가까운 절기 조회 (정밀)
 */
export declare function getNearestSolarTerm(date: Date): SolarTermComplete | null;
/**
 * 특정 날짜가 어느 절기와 절기 사이인지 판단 (정밀)
 */
export declare function getCurrentSolarTermPrecise(date: Date): SolarTerm;
/**
 * 특정 날짜가 어느 절기와 절기 사이인지 판단 (근사)
 * 주의: 이 함수는 ±1일 오차가 있으므로 정밀 계산에는 getCurrentSolarTermPrecise 사용
 */
export declare function getCurrentSolarTerm(date: Date): SolarTerm;
/**
 * 절기로부터 월주의 지지 인덱스 얻기
 * 입춘부터 시작 (인월, 寅月)
 */
export declare function getSolarTermMonthIndex(term: SolarTerm): number;
/**
 * 특정 날짜의 직전 절기 조회 (1900-2200 전체 범위)
 * 대운 계산용
 */
export declare function getPreviousSolarTerm(date: Date): SolarTermComplete | null;
/**
 * 특정 날짜의 다음 절기 조회 (1900-2200 전체 범위)
 * 대운 계산용
 */
export declare function getNextSolarTerm(date: Date): SolarTermComplete | null;
//# sourceMappingURL=solar_terms.d.ts.map