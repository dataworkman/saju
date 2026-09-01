/**
 * 자평명리(子平命理) 해석기
 * Traditional Orthodox Ziping School Interpreter
 *
 * 특징:
 * - 음양오행의 균형 중시
 * - 격국(格局) 체계적 활용
 * - 일간 강약 기준 용신 선택
 * - 전통적이고 정통적인 해석
 */
import type { SajuPillars } from '../../types/index.js';
import type { UserInterpretationSettings, SchoolCode } from '../../types/interpretation.js';
import { BaseSchoolInterpreter } from '../school_interpreter.js';
export declare class ZipingInterpreter extends BaseSchoolInterpreter {
    readonly schoolCode: SchoolCode;
    readonly schoolName = "\uC790\uD3C9\uBA85\uB9AC";
    determineYongSin(pillars: SajuPillars, method: UserInterpretationSettings['yongSinMethod']): string;
    determineGeokGuk(pillars: SajuPillars): string;
    interpretHealth(_pillars: SajuPillars, yongSin: string, settings: UserInterpretationSettings): string;
    interpretWealth(_pillars: SajuPillars, yongSin: string, settings: UserInterpretationSettings): string;
    interpretCareer(_pillars: SajuPillars, yongSin: string, settings: UserInterpretationSettings): string;
    interpretRelationship(_pillars: SajuPillars, yongSin: string, settings: UserInterpretationSettings): string;
    interpretFame(_pillars: SajuPillars, yongSin: string, settings: UserInterpretationSettings): string;
    private pillarsToSajuData;
    private getElementActivities;
    private getElementDirection;
    private getModernCareers;
    private getTraditionalCareers;
}
//# sourceMappingURL=ziping_interpreter.d.ts.map