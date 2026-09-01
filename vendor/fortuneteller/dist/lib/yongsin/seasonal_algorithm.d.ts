/**
 * 조후용신(調候用神) 알고리즘
 * Seasonal/Climate-Based YongSin Selection
 *
 * 사주의 한난조습(寒暖燥濕)을 조절하는 오행을 용신으로 선택
 * - 춘하(春夏): 따뜻하고 건조 → 수(水), 금(金)으로 한습(寒濕) 조절
 * - 추동(秋冬): 차갑고 습함 → 화(火), 목(木)으로 온조(溫燥) 조절
 * - 계절별 세밀한 조율 필요
 */
import type { SajuData } from '../../types/index.js';
import type { YongSinAlgorithm, YongSinResult } from './base.js';
export declare class SeasonalYongSinAlgorithm implements YongSinAlgorithm {
    readonly name = "\uC870\uD6C4\uC6A9\uC2E0";
    readonly method: "seasonal";
    readonly description = "\uC0AC\uC8FC\uC758 \uD55C\uB09C\uC870\uC2B5(\u5BD2\u6696\u71E5\u6FD5)\uC744 \uC870\uC808\uD558\uB294 \uC624\uD589\uC744 \uC6A9\uC2E0\uC73C\uB85C \uC120\uD0DD\uD569\uB2C8\uB2E4. \uACC4\uC808\uC801 \uADE0\uD615\uACFC \uAC74\uAC15 \uBD84\uC11D\uC5D0 \uC720\uC6A9\uD569\uB2C8\uB2E4.";
    select(sajuData: SajuData): YongSinResult;
    calculateApplicability(sajuData: SajuData): number;
    /**
     * 계절과 일간의 조화도 계산
     */
    private calculateSeasonalHarmony;
}
//# sourceMappingURL=seasonal_algorithm.d.ts.map