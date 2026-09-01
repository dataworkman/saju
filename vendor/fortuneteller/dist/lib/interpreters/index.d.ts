/**
 * 유파별 해석기 모듈
 * School Interpreters Module
 */
import type { SchoolCode } from '../../types/interpretation.js';
import type { SchoolInterpreter } from '../school_interpreter.js';
/**
 * 유파별 해석기 레지스트리
 */
export declare const SCHOOL_INTERPRETERS: Record<SchoolCode, SchoolInterpreter>;
/**
 * 유파 해석기 가져오기
 */
export declare function getSchoolInterpreter(school: SchoolCode): SchoolInterpreter;
export * from './ziping_interpreter.js';
export * from './modern_interpreter.js';
//# sourceMappingURL=index.d.ts.map