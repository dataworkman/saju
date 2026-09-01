/**
 * 대운(大運) 분석 시스템
 *
 * 10년 주기로 바뀌는 대운을 분석하여 장기 인생 운세를 제공합니다.
 */
import type { SajuData, HeavenlyStem, EarthlyBranch, WuXing } from '../types/index.js';
/**
 * 대운 주기 (10년)
 */
export interface DaeunPeriod {
    /** 시작 나이 */
    startAge: number;
    /** 종료 나이 */
    endAge: number;
    /** 대운 천간 */
    stem: HeavenlyStem;
    /** 대운 지지 */
    branch: EarthlyBranch;
    /** 대운 기둥 (천간+지지) */
    pillar: string;
    /** 대운 오행 */
    element: WuXing;
}
/**
 * 대운 상세 분석
 */
export interface DaeunAnalysis {
    /** 대운 주기 정보 */
    period: DaeunPeriod;
    /** 사주와의 관계 */
    sajuRelation: {
        /** 천간 관계 */
        stemRelation: string;
        /** 지지 관계 */
        branchRelation: string;
        /** 조화도 (0-100) */
        harmonyScore: number;
        /** 충돌 경고 */
        conflicts: string[];
    };
    /** 오행 분석 */
    wuxingAnalysis: {
        /** 대운 오행 */
        element: WuXing;
        /** 오행 균형 변화 */
        balanceChange: string;
        /** 유리한 측면 */
        favorable: string[];
        /** 불리한 측면 */
        unfavorable: string[];
    };
    /** 운세 평가 */
    fortune: {
        /** 전체 평가 */
        overall: '대길' | '길' | '평' | '흉' | '대흉';
        /** 점수 (0-100) */
        score: number;
        /** 세부 점수 */
        aspects: {
            career: number;
            wealth: number;
            health: number;
            relationship: number;
        };
    };
    /** 해석 */
    interpretation: {
        /** 요약 */
        summary: string;
        /** 주요 기회 */
        opportunities: string[];
        /** 주요 도전과제 */
        challenges: string[];
        /** 조언 */
        advice: string[];
    };
    /** 중요 시기 */
    keyPeriods: {
        /** 가장 좋은 해 (나이) */
        bestYears: number[];
        /** 주의해야 할 해 (나이) */
        cautiousYears: number[];
    };
}
/**
 * 대운 목록 생성
 */
export declare function calculateDaeunList(saju: SajuData, maxAge?: number): DaeunPeriod[];
/**
 * 특정 나이의 대운 찾기
 */
export declare function getDaeunByAge(saju: SajuData, age: number): DaeunPeriod | null;
/**
 * 특정 연도의 대운 찾기
 * @param year 세운·운세가 적용되는 양력 연도 (해당 연도 말 기준 만 나이로 구간 매칭)
 */
export declare function getDaeunByYear(saju: SajuData, year: number): DaeunPeriod | null;
/**
 * 대운 상세 분석
 */
export declare function analyzeDaeun(saju: SajuData, daeunPeriod: DaeunPeriod): DaeunAnalysis;
/**
 * 다중 대운 분석 (여러 대운 한번에)
 */
export declare function analyzeMultipleDaeun(saju: SajuData, startAge: number, endAge: number): DaeunAnalysis[];
//# sourceMappingURL=daeun_analysis.d.ts.map