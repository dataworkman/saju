/**
 * 용신 선택기 통합 모듈
 * Unified YongSin Selector
 *
 * 4가지 알고리즘을 통합하고 사용자 설정에 따라 적절한 알고리즘 선택
 */
import type { SajuData } from '../../types/index.js';
import type { YongSinMethod } from '../../types/interpretation.js';
import type { YongSinResult } from './base.js';
/**
 * 용신 선택기
 */
export declare class YongSinSelector {
    /**
     * 지정된 방법으로 용신 선택
     * @param sajuData 사주 데이터
     * @param method 용신 선택 방법
     * @returns 용신 선정 결과
     */
    static select(sajuData: SajuData, method: YongSinMethod): YongSinResult;
    /**
     * 모든 알고리즘으로 용신 선택 (비교 분석용)
     * @param sajuData 사주 데이터
     * @returns 각 방법별 용신 결과
     */
    static selectAll(sajuData: SajuData): Record<YongSinMethod, YongSinResult>;
    /**
     * 자동으로 가장 적합한 알고리즘 선택
     * @param sajuData 사주 데이터
     * @returns 최적 알고리즘으로 선정한 용신
     */
    static selectAuto(sajuData: SajuData): YongSinResult & {
        recommendedMethod: YongSinMethod;
    };
    /**
     * 각 알고리즘의 적용 적합도 평가
     * @param sajuData 사주 데이터
     * @returns 각 방법별 적합도 점수
     */
    static evaluateApplicability(sajuData: SajuData): Record<YongSinMethod, number>;
    /**
     * 알고리즘 정보 가져오기
     * @param method 용신 선택 방법
     * @returns 알고리즘 정보
     */
    static getAlgorithmInfo(method: YongSinMethod): {
        name: string;
        description: string;
    };
    /**
     * 모든 알고리즘 정보
     */
    static getAllAlgorithms(): Array<{
        method: YongSinMethod;
        name: string;
        description: string;
    }>;
}
/**
 * 편의 함수: 용신 선택
 */
export declare function selectYongSin(sajuData: SajuData, method?: YongSinMethod): YongSinResult;
/**
 * 편의 함수: 자동 선택
 */
export declare function selectYongSinAuto(sajuData: SajuData): YongSinResult & {
    recommendedMethod: YongSinMethod;
};
//# sourceMappingURL=selector.d.ts.map