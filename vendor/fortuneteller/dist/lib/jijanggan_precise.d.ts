/**
 * 지장간 세력 정밀 계산 라이브러리
 *
 * 절기와 생일을 기반으로 지장간의 정밀한 세력을 계산
 */
import type { EarthlyBranch, HeavenlyStem } from '../types/index.js';
import type { SolarTerm } from '../types/index.js';
/**
 * 지장간 정밀 세력 정보
 */
export interface JiJangGanPreciseStrength {
    stem: HeavenlyStem;
    strength: number;
    role: '여기' | '중기' | '정기';
    isActive: boolean;
}
/**
 * 지장간 정밀 세력 분석 결과
 */
export interface JiJangGanAnalysis {
    branch: EarthlyBranch;
    birthDate: Date;
    solarTerm: SolarTerm;
    daysSinceTermStart: number;
    totalDays: number;
    strengths: JiJangGanPreciseStrength[];
    dominantStem: HeavenlyStem;
    dominantStrength: number;
}
/**
 * 지장간 세력 정밀 계산
 *
 * @param branch 지지 (月支 또는 日支)
 * @param birthDate 생년월일시
 * @returns 지장간 정밀 세력 분석 결과
 */
export declare function calculateJiJangGanStrengthPrecise(branch: EarthlyBranch, birthDate: Date): JiJangGanAnalysis;
/**
 * 일주 지장간 정밀 세력 계산
 *
 * 일지의 지장간 세력을 정밀 계산하여 반환
 */
export declare function calculateDayBranchJiJangGan(dayBranch: EarthlyBranch, birthDate: Date): JiJangGanPreciseStrength[];
/**
 * 월주 지장간 정밀 세력 계산
 *
 * 월지의 지장간 세력을 정밀 계산하여 반환
 */
export declare function calculateMonthBranchJiJangGan(monthBranch: EarthlyBranch, birthDate: Date): JiJangGanPreciseStrength[];
/**
 * 지장간 세력을 백분율로 정규화
 *
 * 여러 지장간의 세력을 합산하여 100%로 정규화
 */
export declare function normalizeJiJangGanStrengths(strengths: JiJangGanPreciseStrength[]): JiJangGanPreciseStrength[];
/**
 * 지장간 세력 상세 설명 생성
 */
export declare function describeJiJangGanStrength(analysis: JiJangGanAnalysis): string;
/**
 * 복수 지지의 지장간 통합 분석
 *
 * 사주 전체의 지장간을 통합 분석하여 천간별 총 세력 계산
 */
export declare function analyzeAllJiJangGan(branches: EarthlyBranch[], birthDate: Date): Map<HeavenlyStem, number>;
//# sourceMappingURL=jijanggan_precise.d.ts.map