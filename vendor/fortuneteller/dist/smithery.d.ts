/**
 * Smithery 배포용 진입점
 * Smithery Deployment Entry Point
 *
 * Smithery가 요구하는 함수 형식으로 export
 */
/**
 * Smithery stateless 서버
 * @param config Smithery 설정 (현재 미사용)
 * @returns MCP Server 인스턴스
 */
export default function ({ config }: {
    config?: unknown;
}): import("@modelcontextprotocol/sdk/server").Server<{
    method: string;
    params?: {
        [x: string]: unknown;
        _meta?: {
            [x: string]: unknown;
            progressToken?: string | number | undefined;
        } | undefined;
    } | undefined;
}, {
    method: string;
    params?: {
        [x: string]: unknown;
        _meta?: {
            [x: string]: unknown;
        } | undefined;
    } | undefined;
}, {
    [x: string]: unknown;
    _meta?: {
        [x: string]: unknown;
    } | undefined;
}>;
//# sourceMappingURL=smithery.d.ts.map