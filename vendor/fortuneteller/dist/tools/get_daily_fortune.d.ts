/**
 * get_daily_fortune 도구 구현
 */
import type { CalendarType, Gender } from '../types/index.js';
export interface GetDailyFortuneArgs {
    birthDate: string;
    birthTime: string;
    birthCity?: string;
    calendar?: CalendarType;
    isLeapMonth?: boolean;
    gender: Gender;
    targetDate: string;
}
export declare function handleGetDailyFortune(args: GetDailyFortuneArgs): string;
//# sourceMappingURL=get_daily_fortune.d.ts.map