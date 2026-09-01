/**
 * 현대 직업 매칭 엔진
 * Modern Career Matching Engine
 *
 * 사주 + 십성 + 오행 + 용신을 기반으로 최적 직업 추천
 */
import type { SajuData } from '../types/index.js';
import type { UserInterpretationSettings } from '../types/interpretation.js';
import { type CareerInfo } from '../data/modern_careers.js';
/**
 * 직업 매칭 결과
 */
export interface CareerMatch {
    /** 직업 정보 */
    career: CareerInfo;
    /** 매칭 점수 (0-100) */
    matchScore: number;
    /** 매칭 이유 */
    matchReasons: string[];
    /** 십성 일치도 */
    tenGodMatch: number;
    /** 오행 일치도 */
    elementMatch: number;
    /** 용신 일치도 */
    yongSinMatch: number;
    /** 현대성 점수 */
    modernityScore: number;
}
/**
 * 직업 매칭 옵션
 */
export interface CareerMatchOptions {
    /** 원격 근무 선호 */
    preferRemote?: boolean;
    /** 글로벌 기회 선호 */
    preferGlobal?: boolean;
    /** 최소 매칭 점수 */
    minScore?: number;
    /** 최대 결과 수 */
    maxResults?: number;
    /** 카테고리 필터 */
    categoryFilter?: string[];
}
/**
 * 직업 매칭 엔진
 */
export declare class CareerMatcher {
    /**
     * 사주 기반 직업 추천
     */
    static matchCareers(sajuData: SajuData, settings: UserInterpretationSettings, options?: CareerMatchOptions): CareerMatch[];
    /**
     * 십성 분포 계산
     */
    private static calculateTenGodDistribution;
    /**
     * 십성 매칭 점수 계산
     */
    private static calculateTenGodMatch;
    /**
     * 오행 매칭 점수 계산
     */
    private static calculateElementMatch;
    /**
     * 용신 매칭 점수 계산
     */
    private static calculateYongSinMatch;
    /**
     * 현대성 점수 계산
     */
    private static calculateModernityScore;
    /**
     * 매칭 이유 생성
     */
    private static generateMatchReasons;
    /**
     * 카테고리별 추천 직업
     */
    static getCareersByCategory(category: string): CareerInfo[];
    /**
     * 원격 근무 가능 직업
     */
    static getRemoteCareers(): CareerInfo[];
    /**
     * 글로벌 기회 직업
     */
    static getGlobalCareers(): CareerInfo[];
}
//# sourceMappingURL=career_matcher.d.ts.map