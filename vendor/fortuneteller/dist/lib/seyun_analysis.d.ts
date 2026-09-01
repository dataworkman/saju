/**
 * 세운(歲運) 분석 라이브러리
 *
 * 년운(年運)의 상세 분석 - 매년의 운세 흐름 파악
 */
import type { HeavenlyStem, EarthlyBranch, SajuData, WuXing } from '../types/index.js';
/**
 * 세운 분석 결과
 */
export interface SeyunAnalysis {
    year: number;
    yearStem: HeavenlyStem;
    yearBranch: EarthlyBranch;
    yearPillar: string;
    relationWithBirth: {
        stemRelation: string;
        branchRelation: string;
        harmonyScore: number;
        conflictWarning: string[];
    };
    wuxingAnalysis: {
        yearElement: WuXing;
        balanceChange: string;
        favorableElements: WuXing[];
        unfavorableElements: WuXing[];
    };
    daeunHarmony?: {
        isHarmonious: boolean;
        description: string;
    };
    fortune: {
        overall: '대길' | '길' | '평' | '흉' | '대흉';
        score: number;
        keyAspects: {
            career: number;
            wealth: number;
            health: number;
            relationship: number;
        };
    };
    interpretation: {
        summary: string;
        opportunities: string[];
        challenges: string[];
        advice: string[];
    };
    importantPeriods: {
        favorableMonths: number[];
        cautiousMonths: number[];
    };
}
/**
 * 세운 분석 수행
 */
export declare function analyzeSeyun(saju: SajuData, targetYear: number): SeyunAnalysis;
/**
 * 여러 해의 세운 분석
 */
export declare function analyzeMultipleYears(saju: SajuData, startYear: number, endYear: number): SeyunAnalysis[];
//# sourceMappingURL=seyun_analysis.d.ts.map