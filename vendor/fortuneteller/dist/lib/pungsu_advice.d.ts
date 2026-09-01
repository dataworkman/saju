/**
 * 풍수(風水) 조언 라이브러리
 *
 * 방위, 공간 배치, 인테리어 조언
 */
import type { SajuData, WuXing } from '../types/index.js';
/**
 * 방위 (8방위)
 */
export type Direction = '동' | '서' | '남' | '북' | '동북' | '동남' | '서북' | '서남';
/**
 * 공간 유형
 */
export type SpaceType = '침실' | '거실' | '부엌' | '욕실' | '서재' | '사무실' | '상점' | '공장' | '창고';
/**
 * 풍수 분석 결과
 */
export interface PungsuAnalysis {
    luckyDirections: {
        direction: Direction;
        element: WuXing;
        fortune: string;
        uses: string[];
    }[];
    unluckyDirections: {
        direction: Direction;
        reason: string;
        avoid: string[];
    }[];
    spaceAdvice: {
        spaceType: SpaceType;
        bestDirection: Direction;
        layout: string;
        colors: string[];
        furniture: string[];
        plants?: string[];
        avoid: string[];
    }[];
    yearlyDirections: {
        year: number;
        luckyDirection: Direction;
        unluckyDirection: Direction;
        description: string;
    };
    elementalDecor: {
        element: WuXing;
        colors: string[];
        materials: string[];
        shapes: string[];
        items: string[];
    }[];
    generalAdvice: {
        priority: string[];
        warnings: string[];
        enhancements: string[];
    };
}
/**
 * 풍수 분석
 */
export declare function analyzePungsu(saju: SajuData, currentYear: number): PungsuAnalysis;
/**
 * 특정 공간에 대한 상세 풍수 조언
 */
export declare function getDetailedSpaceAdvice(saju: SajuData, spaceType: SpaceType): PungsuAnalysis['spaceAdvice'][0];
//# sourceMappingURL=pungsu_advice.d.ts.map