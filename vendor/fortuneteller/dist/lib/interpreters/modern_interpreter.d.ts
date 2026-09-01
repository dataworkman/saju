/**
 * 현대명리(現代命理) 해석기
 * Modern Practical School Interpreter
 *
 * 특징:
 * - 현대 직업과 라이프스타일 반영
 * - 병약용신 선호
 * - 구체적이고 실천 가능한 조언
 * - 직업과 재물 중시
 */
import type { SajuPillars } from '../../types/index.js';
import type { UserInterpretationSettings, SchoolCode } from '../../types/interpretation.js';
import { BaseSchoolInterpreter } from '../school_interpreter.js';
export declare class ModernInterpreter extends BaseSchoolInterpreter {
    readonly schoolCode: SchoolCode;
    readonly schoolName = "\uD604\uB300\uBA85\uB9AC";
    determineYongSin(pillars: SajuPillars, method: UserInterpretationSettings['yongSinMethod']): string;
    interpretHealth(_pillars: SajuPillars, yongSin: string, _settings: UserInterpretationSettings): string;
    interpretWealth(_pillars: SajuPillars, yongSin: string, settings: UserInterpretationSettings): string;
    interpretCareer(_pillars: SajuPillars, yongSin: string, settings: UserInterpretationSettings): string;
    interpretRelationship(_pillars: SajuPillars, yongSin: string, _settings: UserInterpretationSettings): string;
    interpretFame(_pillars: SajuPillars, yongSin: string, _settings: UserInterpretationSettings): string;
    private pillarsToSajuData;
}
//# sourceMappingURL=modern_interpreter.d.ts.map