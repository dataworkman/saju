/**
 * convert_calendar 도구 구현
 * 로컬 테이블 기반 음양력 변환 (1900-2200)
 */
import type { CalendarType } from '../types/index.js';
export interface ConvertCalendarArgs {
    date: string;
    fromCalendar: CalendarType;
    toCalendar: CalendarType;
}
export declare function handleConvertCalendar(args: ConvertCalendarArgs): string;
//# sourceMappingURL=convert_calendar.d.ts.map