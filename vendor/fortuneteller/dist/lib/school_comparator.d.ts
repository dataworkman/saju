/**
 * 유파 비교 엔진
 * School Comparison Engine
 *
 * 여러 유파의 해석 결과를 비교하고 합의점/차이점 분석
 */
import type { SajuPillars } from '../types/index.js';
import type { SchoolCode, UserInterpretationSettings, SchoolInterpretation, SchoolComparisonResult } from '../types/interpretation.js';
/**
 * 유파 비교기
 */
export declare class SchoolComparator {
    /**
     * 여러 유파로 해석 및 비교
     */
    static compareSchools(pillars: SajuPillars, schools: SchoolCode[], settings: UserInterpretationSettings): Promise<SchoolComparisonResult>;
    /**
     * 합의 항목 찾기
     * 여러 유파가 동의하는 내용
     */
    private static findConsensus;
    /**
     * 차이점 분석
     */
    private static findDifferences;
    /**
     * 공통 키워드 찾기
     */
    private static findCommonKeywords;
    /**
     * 최종 권장 사항 생성
     */
    private static generateRecommendation;
    /**
     * 특정 유파 추천
     */
    static recommendSchool(settings: UserInterpretationSettings, interpretations: SchoolInterpretation[]): SchoolCode;
}
/**
 * 편의 함수: 유파 비교
 */
export declare function compareSchools(pillars: SajuPillars, schools: SchoolCode[], settings: UserInterpretationSettings): Promise<SchoolComparisonResult>;
//# sourceMappingURL=school_comparator.d.ts.map