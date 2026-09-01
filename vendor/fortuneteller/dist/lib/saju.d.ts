/**
 * 사주팔자 계산 핵심 로직
 */
import type { SajuData, Gender, CalendarType } from '../types/index.js';
/**
 * 생년월일시로부터 사주팔자 계산 (캐싱 적용)
 */
export declare function calculateSaju(birthDate: string, birthTime: string, calendar: CalendarType, isLeapMonth: boolean, gender: Gender, birthCity?: string): SajuData;
/**
 * 사주를 설명적으로 포맷팅
 */
export declare function formatSaju(saju: SajuData): string;
//# sourceMappingURL=saju.d.ts.map