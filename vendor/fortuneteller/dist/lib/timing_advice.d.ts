/**
 * 시기 조언 시스템 (Timing Advice)
 *
 * 사주, 대운, 세운, 월운을 종합하여 중요한 결정의 최적 시기를 조언합니다.
 */
import type { SajuData } from '../types/index.js';
/**
 * 결정 타입
 */
export type DecisionType = '결혼' | '이직' | '창업' | '투자' | '이사' | '수술' | '계약' | '학업' | '출산' | '여행';
/**
 * 시기 등급
 */
export type TimingRating = '최적기' | '좋음' | '보통' | '주의' | '불가';
/**
 * 시기 조언 결과
 */
export interface TimingAdvice {
    /** 결정 타입 */
    decisionType: DecisionType;
    /** 분석 기간 */
    period: {
        start: Date;
        end: Date;
    };
    /** 최적 시기 (상위 3개) */
    optimalTiming: {
        period: string;
        rating: TimingRating;
        score: number;
        specificDates?: Date[];
        reasons: string[];
        yongsinSupport: string;
        cautions: string[];
    }[];
    /** 피해야 할 시기 */
    timesToAvoid: {
        period: string;
        reason: string;
        severity: '높음' | '중간' | '낮음';
        alternatives: string[];
    }[];
    /** 월별 운세 요약 (향후 12개월) */
    monthlyForecast: {
        yearMonth: string;
        rating: TimingRating;
        score: number;
        briefAdvice: string;
    }[];
    /** 장기 전망 (향후 3년) */
    longTermOutlook: {
        year: number;
        overallRating: TimingRating;
        keyPeriods: string[];
        majorOpportunities: string[];
        majorChallenges: string[];
        daeunInfluence?: string;
    }[];
    /** 종합 조언 */
    summary: {
        bestYear: number;
        bestMonth: number;
        bestSeason: '봄' | '여름' | '가을' | '겨울';
        overallAdvice: string;
        urgency: '즉시 가능' | '1년 내' | '2-3년 후' | '장기 계획';
    };
}
/**
 * 시기 조언 생성
 */
export declare function analyzeTimingAdvice(saju: SajuData, decisionType: DecisionType, startDate?: Date, yearsAhead?: number): TimingAdvice;
/**
 * 다중 결정 시기 분석
 */
export declare function analyzeMultipleDecisions(saju: SajuData, decisions: DecisionType[], startDate?: Date, yearsAhead?: number): Record<DecisionType, TimingAdvice>;
/**
 * 특정 날짜의 적합도 평가
 */
export declare function evaluateSpecificDate(saju: SajuData, decisionType: DecisionType, targetDate: Date): {
    score: number;
    rating: TimingRating;
    recommendation: string;
    reasons: string[];
};
//# sourceMappingURL=timing_advice.d.ts.map