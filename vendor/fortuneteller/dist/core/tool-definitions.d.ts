/**
 * MCP 도구 정의 - 지연 로딩 버전
 * 로컬 테이블 기반 (KASI API 제거)
 */
import type { Tool } from '@modelcontextprotocol/sdk/types.js';
/**
 * 사용 가능한 도구 이름 목록
 */
export declare const AVAILABLE_TOOLS: string[];
/**
 * 특정 도구의 스키마를 로드합니다
 */
export declare function getToolSchema(toolName: string): Tool | undefined;
/**
 * 여러 도구의 스키마를 한 번에 로드합니다
 */
export declare function getToolSchemas(toolNames: string[]): Tool[];
/**
 * 모든 도구 스키마를 로드합니다 (하위 호환성)
 * @deprecated 가능하면 getToolSchemas()를 사용하세요
 */
export declare function getAllToolDefinitions(): Tool[];
/**
 * 하위 호환성을 위한 전체 도구 정의
 * 지연 로딩을 사용하려면 getToolSchema() 또는 getToolSchemas()를 사용하세요
 */
export declare const TOOL_DEFINITIONS: Tool[];
//# sourceMappingURL=tool-definitions.d.ts.map