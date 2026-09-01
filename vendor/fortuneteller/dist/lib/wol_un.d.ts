/**
 * 월운(月運) 계산 시스템
 * 월별 운세 분석 - 매달의 천간지지와 그에 따른 운세
 */
import type { SajuData, HeavenlyStem, EarthlyBranch, WuXing } from '../types/index.js';
/**
 * 월운(月運) 한 달 정보
 */
export interface WolUnMonth {
    year: number;
    month: number;
    stem: HeavenlyStem;
    branch: EarthlyBranch;
    stemElement: WuXing;
    branchElement: WuXing;
    ganjiName: string;
    solarTerm: string;
    interaction: {
        withDayMaster: string;
        withYongSin: string;
        withYear: string;
    };
    fortune: {
        overall: string;
        work: string;
        money: string;
        health: string;
        love: string;
    };
    advice: string[];
    luckyDays?: number[];
    cautionDays?: number[];
}
/**
 * 월운 분석
 */
export declare function analyzeWolUn(sajuData: SajuData, targetYear: number, targetMonth: number, yearStem: HeavenlyStem): WolUnMonth;
/**
 * 여러 달의 월운 조회
 */
export declare function getMultipleWolUn(sajuData: SajuData, startYear: number, startMonth: number, months: number | undefined, yearStem: HeavenlyStem): WolUnMonth[];
/**
 * 현재 월의 월운 조회
 */
export declare function getCurrentWolUn(sajuData: SajuData, yearStem: HeavenlyStem): WolUnMonth;
//# sourceMappingURL=wol_un.d.ts.map