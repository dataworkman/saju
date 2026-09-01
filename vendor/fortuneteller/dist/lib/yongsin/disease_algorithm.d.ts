/**
 * 병약용신(病藥用神) 알고리즘
 * Disease-Cure YongSin Selection
 *
 * 사주의 문제점(병)을 진단하고 치료(약)하는 오행을 용신으로 선택
 * - 과다한 오행을 제어
 * - 부족한 오행을 보충
 * - 현대적이고 실용적인 접근법
 */
import type { SajuData } from '../../types/index.js';
import type { YongSinAlgorithm, YongSinResult } from './base.js';
export declare class DiseaseYongSinAlgorithm implements YongSinAlgorithm {
    readonly name = "\uBCD1\uC57D\uC6A9\uC2E0";
    readonly method: "disease";
    readonly description = "\uC0AC\uC8FC\uC758 \uBB38\uC81C\uC810\uC744 \uC9C4\uB2E8\uD558\uACE0 \uCE58\uB8CC\uD558\uB294 \uC624\uD589\uC744 \uC6A9\uC2E0\uC73C\uB85C \uC120\uD0DD\uD569\uB2C8\uB2E4. \uD604\uB300\uC801\uC774\uACE0 \uC2E4\uC6A9\uC801\uC778 \uC811\uADFC\uBC95\uC785\uB2C8\uB2E4.";
    select(sajuData: SajuData): YongSinResult;
    calculateApplicability(sajuData: SajuData): number;
    /**
     * 사주 병증 진단
     */
    private diagnoseDiseases;
    /**
     * 강약용신 로직으로 폴백
     */
    private fallbackToStrength;
}
//# sourceMappingURL=disease_algorithm.d.ts.map