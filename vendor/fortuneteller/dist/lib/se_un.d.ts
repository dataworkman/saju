/**
 * 세운(歲運) 계산 시스템
 * 연별 운세 분석 - 매년의 천간지지와 그에 따른 운세
 */
import type { SajuData, HeavenlyStem, EarthlyBranch, WuXing } from '../types/index.js';
/**
 * 세운(歲運) 한 해 정보
 */
export interface SeUnYear {
    year: number;
    /** 해당 연도 말(12/31) 기준 만 나이 (세운이 적용되는 해 기준) */
    age: number;
    stem: HeavenlyStem;
    branch: EarthlyBranch;
    stemElement: WuXing;
    branchElement: WuXing;
    ganjiName: string;
    yearAnimal: string;
    interaction: {
        withDayMaster: string;
        withYongSin: string;
        elementBalance: string;
    };
    fortune: {
        overall: string;
        career: string;
        wealth: string;
        health: string;
        relationship: string;
    };
    monthlyHighlights?: {
        bestMonths: number[];
        cautionMonths: number[];
    };
}
/**
 * 세운 분석
 */
export declare function analyzeSeUn(sajuData: SajuData, targetYear: number): SeUnYear;
/**
 * 여러 해의 세운 조회
 */
export declare function getMultipleSeUn(sajuData: SajuData, startYear: number, years?: number): SeUnYear[];
/**
 * 현재 연도의 세운 조회
 */
export declare function getCurrentSeUn(sajuData: SajuData): SeUnYear;
//# sourceMappingURL=se_un.d.ts.map