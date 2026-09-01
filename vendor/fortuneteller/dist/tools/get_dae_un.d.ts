/**
 * get_dae_un 도구 핸들러
 * 대운(大運) 조회 기능
 */
import type { CalendarType, Gender } from '../types/index.js';
export interface GetDaeUnArgs {
    birthDate: string;
    birthTime: string;
    birthCity?: string;
    calendar?: CalendarType;
    isLeapMonth?: boolean;
    gender: Gender;
    /** 특정 만 나이의 대운 조회 (targetYear와 동시에 주면 targetYear 우선) */
    age?: number;
    /** 운이 들어오는 양력 연도 — 해당 연도 말 기준 만 나이로 대운 구간 조회 */
    targetYear?: number;
    limit?: number;
}
export declare function handleGetDaeUn(args: GetDaeUnArgs): string;
//# sourceMappingURL=get_dae_un.d.ts.map