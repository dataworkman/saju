/**
 * 해석 설정 관리자
 * Interpretation Settings Manager
 */
import type { UserInterpretationSettings, SchoolCode, PrioritySettings } from '../types/interpretation.js';
/**
 * 설정 유효성 검사 오류
 */
export declare class SettingsValidationError extends Error {
    constructor(message: string);
}
/**
 * 해석 설정 싱글톤 관리자
 */
export declare class InterpretationSettings {
    private static instance;
    private settings;
    private constructor();
    /**
     * 싱글톤 인스턴스 가져오기
     */
    static getInstance(): InterpretationSettings;
    /**
     * 기본 프리셋 로드
     * @param presetName 프리셋 이름 (traditional, modern_professional, health_focused)
     */
    loadPreset(presetName: string): void;
    /**
     * 커스텀 설정 로드
     * @param customSettings 부분 또는 전체 설정
     */
    loadCustom(customSettings: Partial<UserInterpretationSettings>): void;
    /**
     * 현재 설정 가져오기
     */
    getSettings(): UserInterpretationSettings;
    /**
     * 유파별 기본 가중치 가져오기
     * @param school 유파 코드
     */
    getSchoolDefaultWeights(school: SchoolCode): PrioritySettings;
    /**
     * 설정 유효성 검사
     * @param settings 검사할 설정
     */
    validate(settings: UserInterpretationSettings): boolean;
    /**
     * 설정을 JSON 파일로 저장
     * @param path 파일 경로
     */
    saveToFile(path: string): Promise<void>;
    /**
     * JSON 파일에서 설정 로드
     * @param path 파일 경로
     */
    loadFromFile(path: string): Promise<void>;
    /**
     * 설정 초기화 (기본 프리셋으로 리셋)
     */
    reset(): void;
    /**
     * 현재 설정 요약 정보
     */
    getSummary(): {
        school: string;
        yongSinMethod: string;
        topPriority: string;
        modernAdaptation: boolean;
    };
}
//# sourceMappingURL=interpretation_settings.d.ts.map