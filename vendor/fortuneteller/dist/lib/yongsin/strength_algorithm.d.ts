/**
 * 강약용신(强弱用神) 알고리즘
 * Strength-Based YongSin Selection
 *
 * 일간의 강약을 판단하여 부족한 오행을 용신으로 선택
 * - 일간이 강함: 설기(洩氣), 극(克)하는 오행 사용
 * - 일간이 약함: 생조(生助)하는 오행 사용
 */
import type { SajuData } from '../../types/index.js';
import type { YongSinAlgorithm, YongSinResult } from './base.js';
export declare class StrengthYongSinAlgorithm implements YongSinAlgorithm {
    readonly name = "\uAC15\uC57D\uC6A9\uC2E0";
    readonly method: "strength";
    readonly description = "\uC77C\uAC04\uC758 \uAC15\uC57D\uC744 \uD310\uB2E8\uD558\uC5EC \uBD80\uC871\uD55C \uC624\uD589\uC744 \uC6A9\uC2E0\uC73C\uB85C \uC120\uD0DD\uD569\uB2C8\uB2E4. \uAC00\uC7A5 \uC804\uD1B5\uC801\uC774\uACE0 \uB110\uB9AC \uC0AC\uC6A9\uB418\uB294 \uBC29\uBC95\uC785\uB2C8\uB2E4.";
    select(sajuData: SajuData): YongSinResult;
    calculateApplicability(sajuData: SajuData): number;
}
//# sourceMappingURL=strength_algorithm.d.ts.map