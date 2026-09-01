/**
 * 사주 계산 정확도 검증 시스템
 */
import type { HeavenlyStem, EarthlyBranch } from '../types/index.js';
export interface ValidationResult {
    total: number;
    passed: number;
    failed: number;
    accuracy: number;
    failedCases: Array<{
        date: string;
        expected: {
            stem: HeavenlyStem;
            branch: EarthlyBranch;
        };
        actual: {
            stem: HeavenlyStem;
            branch: EarthlyBranch;
        };
        description?: string;
    }>;
}
/**
 * 일주 계산 정확도 검증
 * 만세력 검증 테이블과 비교
 */
export declare function validateDayPillar(): ValidationResult;
/**
 * 검증 결과 포맷팅
 */
export declare function formatValidationResult(result: ValidationResult): string;
/**
 * 검증 실행 및 결과 출력
 */
export declare function runValidation(): void;
//# sourceMappingURL=validation.d.ts.map