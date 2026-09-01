/**
 * 만세력 대운 기준 참조 테이블
 * 전통 만세력의 대운 계산 기준을 데이터화
 *
 * 대운 계산 원칙:
 * 1. 양남음녀(陽男陰女): 순행(順行) - 출생 후 다음 절기까지
 * 2. 음남양녀(陰男陽女): 역행(逆行) - 출생 전 이전 절기까지
 * 3. 3일 = 1년, 1일 = 4개월 (전통 공식)
 * 4. 2시간(1시진) = 10일 (만세력 정밀 계산)
 */
export interface DaeUnReference {
    /** 절기명 */
    solarTerm: string;
    /** 절기 양력 날짜시간 (ISO 8601) */
    datetime: string;
    /** 순행/역행 구분 */
    direction: 'forward' | 'backward';
    /** 출생일로부터 경과 일수 */
    daysFromBirth: number;
    /** 대운 시작 나이 (세) */
    startAge: number;
    /** 대운 시작 나이 (개월) */
    startAgeMonths: number;
}
/**
 * 만세력 전통 방식 대운 시작 나이 계산
 *
 * 시간을 더 정밀하게 반영하는 공식:
 * - 1일 = 4개월
 * - 1시진(2시간) = 10일
 * - 따라서 2시간 = 10일 = 1.33개월
 *
 * @param daysFromSolarTerm 절기로부터 경과 일수
 * @param hoursFromSolarTerm 일수 외 추가 시간
 * @returns 대운 시작 나이 (년, 개월)
 */
export declare function calculateDaeUnStartAgeFromManselyeok(daysFromSolarTerm: number, hoursFromSolarTerm: number): {
    years: number;
    months: number;
    totalMonths: number;
};
/**
 * 전통 만세력 시간 환산 테이블
 * 출처: 명리정종, 적천수 등 전통 명리서
 */
export declare const MANSELYEOK_TIME_CONVERSION: {
    /** 1일 = 4개월 */
    readonly DAY_TO_MONTHS: 4;
    /** 3일 = 1년 */
    readonly DAYS_PER_YEAR: 3;
    /** 1시진(2시간) = 10일 */
    readonly SIJIN_TO_DAYS: 10;
    /** 1시진 = 2시간 */
    readonly SIJIN_HOURS: 2;
    /** 따라서 1시간 = 5일 */
    readonly HOUR_TO_DAYS: 5;
    /** 1시간 = 20개월 (5일 × 4개월/일) */
    readonly HOUR_TO_MONTHS: number;
};
/**
 * 만세력 기준 대운 시작 나이 정밀 계산
 *
 * @param daysFromSolarTerm 절기로부터 경과 일수
 * @param hours 추가 시간
 * @param minutes 추가 분
 * @returns 대운 시작 나이 (정수)
 */
export declare function getManselyeokDaeUnStartAge(daysFromSolarTerm: number, hours?: number, minutes?: number): number;
/**
 * 2시간(1시진) 단위 대운 보정 테이블
 * 만세력에서 시간을 고려한 정밀 계산
 */
export declare const SIJIN_DAEUN_ADJUSTMENT: {
    readonly 자: {
        readonly hours: 0;
        readonly adjustment: 0;
    };
    readonly 축: {
        readonly hours: 2;
        readonly adjustment: 10;
    };
    readonly 인: {
        readonly hours: 4;
        readonly adjustment: 20;
    };
    readonly 묘: {
        readonly hours: 6;
        readonly adjustment: 30;
    };
    readonly 진: {
        readonly hours: 8;
        readonly adjustment: 40;
    };
    readonly 사: {
        readonly hours: 10;
        readonly adjustment: 50;
    };
    readonly 오: {
        readonly hours: 12;
        readonly adjustment: 60;
    };
    readonly 미: {
        readonly hours: 14;
        readonly adjustment: 70;
    };
    readonly 신: {
        readonly hours: 16;
        readonly adjustment: 80;
    };
    readonly 유: {
        readonly hours: 18;
        readonly adjustment: 90;
    };
    readonly 술: {
        readonly hours: 20;
        readonly adjustment: 100;
    };
    readonly 해: {
        readonly hours: 22;
        readonly adjustment: 110;
    };
};
//# sourceMappingURL=daeun_reference_table.d.ts.map