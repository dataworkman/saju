/**
 * 시운(時運) 계산 시스템
 * 시간대별 운세 분석 - 매 시진(2시간)의 천간지지와 그에 따른 운세
 */
import type { SajuData, HeavenlyStem, EarthlyBranch, WuXing } from '../types/index.js';
/**
 * 시운(時運) 시간대 정보
 */
export interface SiUnHour {
    date: string;
    hour: number;
    hourRange: string;
    stem: HeavenlyStem;
    branch: EarthlyBranch;
    stemElement: WuXing;
    branchElement: WuXing;
    ganjiName: string;
    branchName: string;
    interaction: {
        withDayMaster: string;
        withYongSin: string;
    };
    fortune: {
        activity: string;
        decision: string;
        meeting: string;
        rest: string;
    };
    advice: string;
    luckyActivity?: string;
}
/**
 * 시운 분석
 */
export declare function analyzeSiUn(sajuData: SajuData, targetDate: string, targetHour: number): SiUnHour;
/**
 * 하루 전체(12시진)의 시운 조회
 */
export declare function getDailySiUn(sajuData: SajuData, targetDate: string): SiUnHour[];
/**
 * 현재 시간의 시운 조회
 */
export declare function getCurrentSiUn(sajuData: SajuData): SiUnHour;
//# sourceMappingURL=si_un.d.ts.map