/**
 * MCP 서버 핵심 로직
 * Core Server Logic
 *
 * PRD Priority 2.1: 관심사 분리 강화
 */
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
/**
 * 서버 설정 옵션
 */
export interface ServerOptions {
    /**
     * 지연 로딩 모드
     * - false: 시작 시 모든 도구 스키마 로드 (기본값)
     * - true: Tool Discovery 요청 시에만 스키마 로드
     */
    lazyLoadSchemas?: boolean;
}
/**
 * MCP 서버 인스턴스 생성
 */
export declare function createMCPServer(options?: ServerOptions): Server;
//# sourceMappingURL=server.d.ts.map