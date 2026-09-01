/**
 * 종합 정확도 검증 시스템
 * Phase 3.1: 전체 사주 계산 정확도 95% 이상 검증
 */
export interface ComprehensiveValidationResult {
    totalTests: number;
    passedTests: number;
    failedTests: number;
    overallAccuracy: number;
    categoryResults: {
        dayPillar: {
            accuracy: number;
            passed: number;
            total: number;
        };
        hourPillar: {
            accuracy: number;
            passed: number;
            total: number;
        };
        daeUn: {
            accuracy: number;
            passed: number;
            total: number;
        };
        jiJangGan: {
            accuracy: number;
            passed: number;
            total: number;
        };
        yongSin: {
            accuracy: number;
            passed: number;
            total: number;
        };
        leapMonth: {
            accuracy: number;
            passed: number;
            total: number;
        };
    };
    failedCases: {
        category: string;
        testCase: string;
        expected: unknown;
        actual: unknown;
        reason: string;
    }[];
    recommendations: string[];
}
export interface SajuTestCase {
    description: string;
    birthDate: string;
    birthTime: string;
    calendar: 'solar' | 'lunar';
    isLeapMonth: boolean;
    gender: 'male' | 'female';
    location?: string;
    expected: {
        dayStem?: string;
        dayBranch?: string;
        hourStem?: string;
        hourBranch?: string;
        daeUnStartAge?: number;
        primaryYongSin?: string;
        isLeapMonthAnalyzed?: boolean;
    };
}
/**
 * 통합 검증 테스트 케이스
 */
export declare const COMPREHENSIVE_TEST_CASES: SajuTestCase[];
/**
 * 종합 검증 실행
 */
export declare function runComprehensiveValidation(): ComprehensiveValidationResult;
/**
 * 검증 결과 포맷팅
 */
export declare function formatValidationResult(result: ComprehensiveValidationResult): string;
//# sourceMappingURL=comprehensive_validation.d.ts.map