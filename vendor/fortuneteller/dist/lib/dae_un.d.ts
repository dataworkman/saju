/**
 * 대운(大運) 계산 시스템
 * 10년 단위의 큰 흐름 운세 분석
 */
import type { SajuData, HeavenlyStem, EarthlyBranch, WuXing } from '../types/index.js';
export interface DaeUnPeriod {
    startAge: number;
    endAge: number;
    stem: HeavenlyStem;
    branch: EarthlyBranch;
    stemElement: WuXing;
    branchElement: WuXing;
    pillarIndex: number;
}
/**
 * 대운 계산 메인 함수 (캐싱 적용)
 */
export declare function calculateDaeUn(sajuData: SajuData, lifespan?: number): DaeUnPeriod[];
/**
 * 특정 나이의 대운 조회
 */
export declare function getDaeUnAtAge(sajuData: SajuData, age: number): DaeUnPeriod | null;
/**
 * 대운 포맷팅
 */
export declare function formatDaeUn(daeUn: DaeUnPeriod): string;
/**
 * 대운 목록 포맷팅
 */
export declare function formatDaeUnList(daeUnPeriods: DaeUnPeriod[], limit?: number): string;
//# sourceMappingURL=dae_un.d.ts.map