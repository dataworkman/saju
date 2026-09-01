/**
 * 택일(擇日) 추천 라이브러리
 *
 * 목적에 맞는 좋은 날 선택
 */
import type { SajuData } from '../types/index.js';
/**
 * 택일 목적
 */
export type TaekilPurpose = '혼인' | '이사' | '개업' | '계약' | '수술' | '여행' | '제사' | '입학' | '상량' | '장례';
/**
 * 택일 추천 결과
 */
export interface TaekilRecommendation {
    purpose: TaekilPurpose;
    period: {
        start: Date;
        end: Date;
    };
    recommendations: {
        date: Date;
        score: number;
        rank: number;
        dayPillar: string;
        reasons: string[];
        bestTime: string;
        cautions: string[];
    }[];
    daysToAvoid: {
        date: Date;
        reason: string;
    }[];
    generalAdvice: string;
}
/**
 * 택일 추천
 */
export declare function recommendTaekil(saju: SajuData, purpose: TaekilPurpose, startDate: Date, endDate: Date, maxRecommendations?: number): TaekilRecommendation;
/**
 * 빠른 택일 (1개월 이내)
 */
export declare function quickTaekil(saju: SajuData, purpose: TaekilPurpose, daysAhead?: number): TaekilRecommendation;
/**
 * 특정 월의 길일 찾기
 */
export declare function findLuckyDaysInMonth(saju: SajuData, year: number, month: number, // 1-12
purpose: TaekilPurpose): TaekilRecommendation;
//# sourceMappingURL=taekil_recommendation.d.ts.map