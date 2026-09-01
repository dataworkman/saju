/**
 * MCP 도구 핸들러
 * MCP Tool Handler
 *
 * PRD Priority 2.1: 관심사 분리 강화
 */
import { handleAnalyzeSaju, handleManageSettings, handleCheckCompatibility, handleConvertCalendar, handleGetDailyFortune, handleGetDaeUn, handleGetFortuneByPeriod, } from '../tools/index.js';
/**
 * 도구 이름에 따라 적절한 핸들러를 호출합니다
 */
export async function handleToolCall(name, args) {
    switch (name) {
        case 'analyze_saju':
            return await handleAnalyzeSaju(args);
        case 'manage_settings':
            return handleManageSettings(args);
        case 'check_compatibility':
            return handleCheckCompatibility(args);
        case 'convert_calendar':
            return handleConvertCalendar(args);
        case 'get_daily_fortune':
            return handleGetDailyFortune(args);
        case 'get_dae_un':
            return handleGetDaeUn(args);
        case 'get_fortune_by_period':
            return handleGetFortuneByPeriod(args);
        default:
            throw new Error(`알 수 없는 도구: ${name}`);
    }
}
//# sourceMappingURL=tool-handler.js.map