/**
 * 해석 유파 기본 프리셋
 * Default interpretation school presets
 */
/**
 * 기본 프리셋 3개
 */
export declare const DEFAULT_PRESETS: {
    /**
     * 전통 중심 프리셋 (자평명리 기반)
     * - 강약용신 사용
     * - 건강과 명예 중시
     * - 시대 반영 최소화
     */
    traditional: {
        school: "ziping";
        yongSinMethod: "strength";
        priorities: {
            health: number;
            wealth: number;
            career: number;
            relationship: number;
            fame: number;
        };
        eraAdaptation: {
            modernCareer: boolean;
            globalContext: boolean;
            techIndustry: boolean;
        };
        fortuneWeights: {
            daeun: number;
            seyun: number;
        };
    };
    /**
     * 현대 실용 프리셋 (현대명리 기반)
     * - 병약용신 사용
     * - 직업과 재물 중시
     * - 시대 반영 최대화
     */
    modern_professional: {
        school: "modern";
        yongSinMethod: "disease";
        priorities: {
            health: number;
            wealth: number;
            career: number;
            relationship: number;
            fame: number;
        };
        eraAdaptation: {
            modernCareer: boolean;
            globalContext: boolean;
            techIndustry: boolean;
        };
        fortuneWeights: {
            daeun: number;
            seyun: number;
        };
    };
    /**
     * 건강 중심 프리셋 (궁통보감 기반)
     * - 조후용신 사용 (계절적 균형 중시)
     * - 건강 최우선
     * - 적절한 시대 반영
     */
    health_focused: {
        school: "qtbj";
        yongSinMethod: "seasonal";
        priorities: {
            health: number;
            wealth: number;
            career: number;
            relationship: number;
            fame: number;
        };
        eraAdaptation: {
            modernCareer: boolean;
            globalContext: boolean;
            techIndustry: boolean;
        };
        fortuneWeights: {
            daeun: number;
            seyun: number;
        };
    };
};
/**
 * 유파별 기본 가중치
 * School-specific default weights
 */
export declare const SCHOOL_WEIGHTS: Record<string, {
    health: number;
    wealth: number;
    career: number;
    relationship: number;
    fame: number;
}>;
/**
 * 유파별 설명
 */
export declare const SCHOOL_DESCRIPTIONS: Record<string, string>;
/**
 * 용신 방법별 설명
 */
export declare const YONGSIN_METHOD_DESCRIPTIONS: Record<string, string>;
//# sourceMappingURL=school_presets.d.ts.map