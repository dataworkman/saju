/**
 * 운세 분석 로직
 */
import type { SajuData, FortuneAnalysis, FortuneAnalysisType, DailyFortune } from '../types/index.js';
/**
 * 사주를 기반으로 운세 분석
 */
export declare function analyzeFortune(sajuData: SajuData, analysisType: FortuneAnalysisType, _targetDate?: string): FortuneAnalysis;
/**
 * 일일 운세 생성
 */
export declare function getDailyFortune(sajuData: SajuData, date: string): DailyFortune;
//# sourceMappingURL=fortune.d.ts.map