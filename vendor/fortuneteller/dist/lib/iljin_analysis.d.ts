/**
 * 일진(日辰) 분석 라이브러리
 *
 * 매일의 길흉화복 분석
 */
import type { HeavenlyStem, EarthlyBranch, SajuData, WuXing } from '../types/index.js';
/**
 * 일진 분석 결과
 */
export interface IljinAnalysis {
    date: Date;
    dayStem: HeavenlyStem;
    dayBranch: EarthlyBranch;
    dayPillar: string;
    rating: '대길일' | '길일' | '평일' | '흉일' | '대흉일';
    score: number;
    twelveGods: {
        name: string;
        description: string;
        isAuspicious: boolean;
    };
    constellation: {
        name: string;
        element: WuXing;
        fortune: string;
    };
    relationWithSaju: {
        harmony: boolean;
        conflict: boolean;
        description: string;
    };
    luckyHours: {
        hour: string;
        branch: EarthlyBranch;
        reason: string;
    }[];
    cautiousHours: {
        hour: string;
        branch: EarthlyBranch;
        reason: string;
    }[];
    suitableActivities: string[];
    unsuitableActivities: string[];
    aspects: {
        general: string;
        career: string;
        money: string;
        health: string;
        relationship: string;
        study: string;
        travel: string;
    };
    specialMeaning?: {
        isSpecialDay: boolean;
        reason: string;
    };
}
/**
 * 일진 분석
 */
export declare function analyzeIljin(date: Date, saju: SajuData): IljinAnalysis;
/**
 * 여러 날의 일진 분석
 */
export declare function analyzeMultipleDays(startDate: Date, days: number, saju: SajuData): IljinAnalysis[];
//# sourceMappingURL=iljin_analysis.d.ts.map