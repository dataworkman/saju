/**
 * 음양력 변환 라이브러리
 * 양력 ↔ 음력 변환 기능
 *
 * 로컬 테이블 기반 (1900-2200)
 */
import type { CalendarType, CalendarConversion } from '../types/index.js';
/**
 * 음양력 변환
 */
export declare function convertCalendar(date: string, fromCalendar: CalendarType, toCalendar: CalendarType, isLeapMonth?: boolean): CalendarConversion;
/**
 * 날짜 문자열 유효성 검사
 */
export declare function isValidDate(dateString: string): boolean;
/**
 * 시간 문자열 유효성 검사
 */
export declare function isValidTime(timeString: string): boolean;
//# sourceMappingURL=calendar.d.ts.map