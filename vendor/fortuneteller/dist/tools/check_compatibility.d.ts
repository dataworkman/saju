/**
 * check_compatibility 도구 구현
 */
import type { CalendarType, Gender } from '../types/index.js';
export interface PersonInfo {
    birthDate: string;
    birthTime: string;
    birthCity?: string;
    calendar?: CalendarType;
    isLeapMonth?: boolean;
    gender: Gender;
}
export interface CheckCompatibilityArgs {
    person1: PersonInfo;
    person2: PersonInfo;
}
export declare function handleCheckCompatibility(args: CheckCompatibilityArgs): string;
//# sourceMappingURL=check_compatibility.d.ts.map