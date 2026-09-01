/**
 * API 응답 캐싱 시스템
 * 음양력 변환 결과를 메모리에 캐싱하여 API 호출 최소화
 */
/**
 * 음양력 변환 결과 타입
 */
export interface CalendarConversionResult {
    year: number;
    month: number;
    day: number;
    isLeapMonth?: boolean;
}
export interface CacheEntry<T> {
    data: T;
    timestamp: number;
    hits: number;
}
export interface CacheStats {
    size: number;
    hits: number;
    misses: number;
    hitRate: number;
    oldestEntry: number;
    newestEntry: number;
}
/**
 * LRU (Least Recently Used) 캐시 구현
 */
export declare class LRUCache<T> {
    private cache;
    private readonly maxSize;
    private readonly ttl;
    private hits;
    private misses;
    constructor(maxSize?: number, ttl?: number);
    /**
     * 캐시에서 데이터 조회
     */
    get(key: string): T | null;
    /**
     * 캐시에 데이터 저장
     */
    set(key: string, data: T): void;
    /**
     * 캐시 항목 삭제
     */
    delete(key: string): boolean;
    /**
     * 캐시 전체 삭제
     */
    clear(): void;
    /**
     * 만료된 항목 정리
     */
    cleanup(): number;
    /**
     * 캐시 통계 조회
     */
    getStats(): CacheStats;
    /**
     * 캐시 크기 조회
     */
    size(): number;
    /**
     * 캐시 보고서 생성
     */
    getReport(): string;
}
/**
 * 음양력 변환 캐시 키 생성
 */
export declare function generateCacheKey(year: number, month: number, day: number, type: 'solar' | 'lunar', isLeapMonth?: boolean): string;
export declare const solarToLunarCache: LRUCache<CalendarConversionResult>;
export declare const lunarToSolarCache: LRUCache<CalendarConversionResult>;
export declare function startCacheCleanup(): void;
export declare function stopCacheCleanup(): void;
//# sourceMappingURL=api_cache.d.ts.map