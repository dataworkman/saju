/**
 * analyze_saju 통합 도구
 * 모든 사주 분석 기능을 하나로 통합
 */
import type { CalendarType, Gender, FortuneAnalysisType } from '../types/index.js';
export type AnalysisType = 'basic' | 'fortune' | 'yongsin' | 'school_compare' | 'yongsin_method';
export interface AnalyzeSajuArgs {
    birthDate: string;
    birthTime: string;
    /** 출생 시군구 (longitude_table 키: 서울, 부산, 제주 등). 생략 시 서울 */
    birthCity?: string;
    calendar?: CalendarType;
    isLeapMonth?: boolean;
    gender: Gender;
    analysisType: AnalysisType;
    fortuneType?: FortuneAnalysisType;
    schools?: Array<'ziping' | 'dts' | 'qtbj' | 'modern' | 'shensha'>;
    method?: 'strength' | 'seasonal' | 'mediation' | 'disease';
}
export declare function handleAnalyzeSaju(args: AnalyzeSajuArgs): Promise<string>;
//# sourceMappingURL=analyze_saju.d.ts.map