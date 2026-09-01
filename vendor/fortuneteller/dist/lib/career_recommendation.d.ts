/**
 * 직업 추천 시스템 (Career Recommendation)
 *
 * 용신, 오행 균형, 십성 분석을 기반으로 적합한 직업을 추천합니다.
 */
import type { SajuData, WuXing } from '../types/index.js';
/**
 * 직업 카테고리
 */
export type CareerCategory = '경영/관리' | '금융/재무' | '법률/행정' | '교육/연구' | '예술/문화' | '의료/보건' | 'IT/기술' | '제조/생산' | '서비스/영업' | '언론/미디어' | '건설/부동산' | '농업/환경' | '종교/상담' | '안전/보안';
/**
 * 직업 추천 결과
 */
export interface CareerRecommendation {
    /** 추천 직업 목록 (우선순위 순) */
    recommendations: {
        category: CareerCategory;
        score: number;
        specificJobs: string[];
        reason: string;
        yongsinAlignment: string;
        strength: '매우 적합' | '적합' | '보통' | '부적합';
    }[];
    /** 피해야 할 직업 */
    jobsToAvoid: {
        category: CareerCategory;
        reason: string;
        alternativeSuggestion: string;
    }[];
    /** 오행별 직업 적성 */
    elementalAffinity: {
        element: WuXing;
        affinity: number;
        careers: string[];
    }[];
    /** 경력 개발 조언 */
    careerAdvice: {
        earlyCareer: string[];
        midCareer: string[];
        lateCareer: string[];
        entrepreneurship: string;
    };
    /** 직장 환경 선호도 */
    workEnvironment: {
        preferredSize: '대기업' | '중견기업' | '중소기업' | '스타트업' | '자영업';
        workStyle: '독립형' | '협업형' | '혼합형';
        leadership: '리더십 강함' | '리더십 보통' | '팔로워십 강함';
        stability: '안정 추구형' | '도전 추구형' | '균형형';
    };
    /** 종합 평가 */
    summary: string;
}
/**
 * 직업 추천 생성 (십성 분석 통합)
 */
export declare function recommendCareer(saju: SajuData): CareerRecommendation;
//# sourceMappingURL=career_recommendation.d.ts.map