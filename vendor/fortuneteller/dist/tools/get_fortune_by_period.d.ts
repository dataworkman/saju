/**
 * get_fortune_by_period 통합 도구
 * 시간대별 운세를 하나의 도구로 통합
 */
import type { CalendarType, Gender } from '../types/index.js';
export type PeriodType = 'year' | 'month' | 'hour' | 'multi-year';
export interface GetFortuneByPeriodArgs {
    birthDate: string;
    birthTime: string;
    birthCity?: string;
    calendar?: CalendarType;
    isLeapMonth?: boolean;
    gender: Gender;
    periodType: PeriodType;
    target?: string;
    count?: number;
}
export declare function handleGetFortuneByPeriod(args: GetFortuneByPeriodArgs): string;
//# sourceMappingURL=get_fortune_by_period.d.ts.map