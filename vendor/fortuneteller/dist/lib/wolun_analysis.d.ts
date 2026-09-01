/**
 * 월운(月運) 분석 라이브러리
 *
 * 월별 운세 상세 분석
 */
import type { HeavenlyStem, EarthlyBranch, SajuData, WuXing } from '../types/index.js';
/**
 * 월운 분석 결과
 */
export interface WolunAnalysis {
    year: number;
    month: number;
    monthStem: HeavenlyStem;
    monthBranch: EarthlyBranch;
    monthPillar: string;
    element: WuXing;
    elementBalance: {
        description: string;
        isFavorable: boolean;
    };
    fortune: {
        overall: '대길' | '길' | '평' | '흉' | '대흉';
        score: number;
        career: number;
        wealth: number;
        health: number;
        relationship: number;
    };
    characteristics: {
        keywords: string[];
        opportunities: string[];
        cautions: string[];
    };
    specialDays: {
        luckyDates: number[];
        unluckyDates: number[];
    };
    advice: {
        doList: string[];
        dontList: string[];
        direction: string;
        color: string;
    };
}
/**
 * 특정 월의 월운 분석
 */
export declare function analyzeWolun(saju: SajuData, year: number, month: number): WolunAnalysis;
/**
 * 1년 전체 월운 분석
 */
export declare function analyzeYearlyWolun(saju: SajuData, year: number): WolunAnalysis[];
//# sourceMappingURL=wolun_analysis.d.ts.map