/**
 * 사주 분석 공통 헬퍼 함수
 *
 * 여러 라이브러리에서 공통으로 사용되는 유틸리티 함수들
 */
import type { HeavenlyStem, EarthlyBranch } from '../types/index.js';
/**
 * 년도에서 천간 구하기
 *
 * @param year - 양력 년도
 * @returns 해당 년도의 천간
 */
export declare function getHeavenlyStemFromYear(year: number): HeavenlyStem;
/**
 * 년도에서 지지 구하기
 *
 * @param year - 양력 년도
 * @returns 해당 년도의 지지
 */
export declare function getEarthlyBranchFromYear(year: number): EarthlyBranch;
/**
 * 날짜에서 일주(일간, 일지) 구하기
 *
 * @param date - 날짜
 * @returns 일간과 일지
 */
export declare function getDayPillar(date: Date): {
    stem: HeavenlyStem;
    branch: EarthlyBranch;
};
/**
 * 점수를 0-100 범위로 제한
 *
 * @param score - 원본 점수
 * @returns 0-100 범위의 점수
 */
export declare function clampScore(score: number): number;
/**
 * 배열에서 안전하게 요소 가져오기
 *
 * @param array - 배열
 * @param index - 인덱스
 * @param defaultValue - 기본값
 * @returns 배열 요소 또는 기본값
 */
export declare function safeArrayAccess<T>(array: readonly T[], index: number, defaultValue: T): T;
/**
 * 날짜 유효성 검증
 *
 * @param date - 검증할 날짜
 * @throws Error if date is invalid
 */
export declare function validateDate(date: Date): void;
/**
 * 년도 범위 검증
 *
 * @param year - 검증할 년도
 * @param minYear - 최소 년도 (기본: 1900)
 * @param maxYear - 최대 년도 (기본: 2100)
 * @throws Error if year is out of range
 */
export declare function validateYear(year: number, minYear?: number, maxYear?: number): void;
//# sourceMappingURL=helpers.d.ts.map