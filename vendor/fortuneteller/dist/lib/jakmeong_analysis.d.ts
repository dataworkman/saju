/**
 * 작명(命名) 분석 라이브러리
 *
 * 이름의 오행 분석 및 추천
 */
import type { SajuData, WuXing } from '../types/index.js';
/**
 * 이름 분석 결과
 */
export interface JakmeongAnalysis {
    name: string;
    characters: {
        char: string;
        strokes: number;
        element: WuXing;
        meaning?: string;
    }[];
    wuxingComposition: {
        elements: WuXing[];
        balance: string;
        isFavorable: boolean;
    };
    harmonyWithSaju: {
        score: number;
        description: string;
        補益Elements: WuXing[];
    };
    strokeAnalysis: {
        totalStrokes: number;
        heavenGround: number;
        personalGround: number;
        earthGround: number;
        outerGround: number;
        totalGround: number;
        fortune: string;
    };
    pronunciation: {
        rhythm: string;
        easyToPronounce: boolean;
        easyToWrite: boolean;
    };
    overall: {
        score: number;
        grade: 'A+' | 'A' | 'B+' | 'B' | 'C+' | 'C' | 'D';
        strengths: string[];
        weaknesses: string[];
    };
}
/**
 * 이름 추천 조건
 */
export interface NameRecommendationRequest {
    surname: string;
    gender: 'male' | 'female';
    saju: SajuData;
    preferredElements?: WuXing[];
    avoidElements?: WuXing[];
    meaningPreference?: string[];
}
/**
 * 이름 추천 결과
 */
export interface NameRecommendation {
    recommendations: {
        fullName: string;
        givenName: string;
        analysis: JakmeongAnalysis;
        meanings: string[];
    }[];
    criteria: {
        lackedElements: WuXing[];
        excessElements: WuXing[];
        targetElements: WuXing[];
    };
}
/**
 * 이름 분석
 */
export declare function analyzeName(fullName: string, saju: SajuData): JakmeongAnalysis;
/**
 * 이름 추천
 */
export declare function recommendNames(request: NameRecommendationRequest, count?: number): NameRecommendation;
//# sourceMappingURL=jakmeong_analysis.d.ts.map