/**
 * manage_settings 통합 도구
 * 설정 조회/변경을 하나로 통합
 */
export type SettingsAction = 'get' | 'set';
export interface ManageSettingsArgs {
    action: SettingsAction;
    preset?: string;
    custom?: {
        ziping?: number;
        dts?: number;
        qtbj?: number;
        modern?: number;
        shensha?: number;
    };
}
export declare function handleManageSettings(args: ManageSettingsArgs): string;
//# sourceMappingURL=manage_settings.d.ts.map