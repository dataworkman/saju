/**
 * 지장간(支藏干) 세력 분배 정밀 테이블
 * 전통 명리학 이론 기반: 여기(余氣), 중기(中氣), 정기(正氣)
 */
import type { EarthlyBranch, HeavenlyStem } from '../types/index.js';
export interface JiJangGanStrengthPhase {
    stem: HeavenlyStem;
    days: number;
    strength: number;
}
/**
 * 지지별 지장간 세력 분배 상세 테이블
 * 각 지지마다 절기로부터 며칠째에 어떤 천간이 얼마의 세력을 가지는지 정의
 */
export declare const JIJANGGAN_STRENGTH_DETAILED: Record<EarthlyBranch, JiJangGanStrengthPhase[]>;
/**
 * 지지별 총 일수 (절기 간 평균 일수)
 */
export declare const BRANCH_TOTAL_DAYS: Record<EarthlyBranch, number>;
/**
 * 절기 시작일로부터 경과 일수를 기반으로 지장간 세력 계산
 * @param branch 지지
 * @param daysSinceTermStart 절기 시작일로부터 경과 일수
 * @returns 지장간별 세력 정보
 */
export declare function calculateJiJangGanStrengthByDays(branch: EarthlyBranch, daysSinceTermStart: number): {
    primary: {
        stem: HeavenlyStem;
        strength: number;
    };
    secondary?: {
        stem: HeavenlyStem;
        strength: number;
    };
    residual?: {
        stem: HeavenlyStem;
        strength: number;
    };
};
//# sourceMappingURL=jijanggan_strength_table.d.ts.map