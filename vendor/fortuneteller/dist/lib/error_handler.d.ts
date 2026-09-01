/**
 * 통합 에러 처리 시스템
 *
 * 사주 프로그램의 모든 에러를 표준화하고 명확한 메시지 제공
 */
/**
 * 사주 프로그램 에러 타입
 */
export declare enum SajuErrorType {
    INVALID_DATE = "INVALID_DATE",
    INVALID_TIME = "INVALID_TIME",
    INVALID_CALENDAR = "INVALID_CALENDAR",
    INVALID_GENDER = "INVALID_GENDER",
    INVALID_YEAR_RANGE = "INVALID_YEAR_RANGE",
    INVALID_MONTH = "INVALID_MONTH",
    INVALID_DAY = "INVALID_DAY",
    INVALID_LEAP_MONTH = "INVALID_LEAP_MONTH",
    DATA_NOT_FOUND = "DATA_NOT_FOUND",
    LUNAR_DATA_MISSING = "LUNAR_DATA_MISSING",
    SOLAR_TERM_MISSING = "SOLAR_TERM_MISSING",
    JIJANGGAN_DATA_MISSING = "JIJANGGAN_DATA_MISSING",
    CALCULATION_ERROR = "CALCULATION_ERROR",
    SAJU_CALCULATION_FAILED = "SAJU_CALCULATION_FAILED",
    CALENDAR_CONVERSION_FAILED = "CALENDAR_CONVERSION_FAILED",
    DAE_UN_CALCULATION_FAILED = "DAE_UN_CALCULATION_FAILED",
    INTERNAL_ERROR = "INTERNAL_ERROR",
    CACHE_ERROR = "CACHE_ERROR",
    UNKNOWN_ERROR = "UNKNOWN_ERROR"
}
/**
 * 사주 프로그램 커스텀 에러 클래스
 */
export declare class SajuError extends Error {
    readonly type: SajuErrorType;
    readonly code: string;
    readonly details?: unknown;
    readonly recoverable: boolean;
    readonly timestamp: Date;
    constructor(type: SajuErrorType, message: string, details?: unknown, recoverable?: boolean);
    /**
     * 에러를 JSON으로 직렬화
     */
    toJSON(): object;
    /**
     * 사용자 친화적 메시지 생성
     */
    getUserMessage(): string;
    /**
     * 에러 타입별 해결 제안
     */
    private getSuggestion;
}
/**
 * 날짜 유효성 검증
 */
export declare function validateDate(date: Date): void;
/**
 * 시간 유효성 검증
 */
export declare function validateTime(hour: number, minute: number): void;
/**
 * 달력 타입 유효성 검증
 */
export declare function validateCalendar(calendar: string): void;
/**
 * 성별 유효성 검증
 */
export declare function validateGender(gender: string): void;
/**
 * 음력 월 유효성 검증
 */
export declare function validateLunarMonth(_year: number, month: number, isLeapMonth: boolean): void;
/**
 * 음력 일 유효성 검증
 */
export declare function validateLunarDay(day: number): void;
/**
 * 연도 범위 유효성 검증
 */
export declare function validateYearRange(year: number, context?: string): void;
/**
 * 에러 로깅 (개발 환경에서만)
 */
export declare function logError(error: Error | SajuError): void;
/**
 * 에러를 사용자 친화적 형식으로 변환
 */
export declare function formatErrorForUser(error: unknown): {
    success: false;
    error: {
        type: string;
        message: string;
        code: string;
        recoverable: boolean;
        timestamp: string;
    };
};
/**
 * 에러 복구 시도
 */
export declare function attemptErrorRecovery<T>(fn: () => T, fallback: T, errorHandler?: (error: unknown) => void): T;
/**
 * 비동기 에러 복구 시도
 */
export declare function attemptAsyncErrorRecovery<T>(fn: () => Promise<T>, fallback: T, errorHandler?: (error: unknown) => void): Promise<T>;
//# sourceMappingURL=error_handler.d.ts.map