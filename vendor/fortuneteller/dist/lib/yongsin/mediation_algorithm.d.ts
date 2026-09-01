/**
 * 통관용신(通關用神) 알고리즘
 * Mediation/Conflict-Resolution YongSin Selection
 *
 * 충돌하는 오행 사이를 중재하는 오행을 용신으로 선택
 * - 두 강한 오행이 서로 극(克)할 때 중간 오행으로 화해
 * - 예: 금(金) ← 수(水) → 목(木) (수가 금목 충돌 중재)
 */
import type { SajuData } from '../../types/index.js';
import type { YongSinAlgorithm, YongSinResult } from './base.js';
export declare class MediationYongSinAlgorithm implements YongSinAlgorithm {
    readonly name = "\uD1B5\uAD00\uC6A9\uC2E0";
    readonly method: "mediation";
    readonly description = "\uCDA9\uB3CC\uD558\uB294 \uC624\uD589 \uC0AC\uC774\uB97C \uC911\uC7AC\uD558\uB294 \uC624\uD589\uC744 \uC6A9\uC2E0\uC73C\uB85C \uC120\uD0DD\uD569\uB2C8\uB2E4. \uBCF5\uC7A1\uD55C \uC0AC\uC8FC \uAD6C\uC870\uC5D0 \uD6A8\uACFC\uC801\uC785\uB2C8\uB2E4.";
    select(sajuData: SajuData): YongSinResult;
    calculateApplicability(sajuData: SajuData): number;
    /**
     * 오행 충돌 탐지
     */
    private findConflicts;
    /**
     * 중재 신뢰도 계산
     */
    private calculateMediationConfidence;
    /**
     * 강약용신 로직으로 폴백
     */
    private fallbackToStrength;
}
//# sourceMappingURL=mediation_algorithm.d.ts.map