/**
 * Phase 3.3: 성능 최적화 캐싱 시스템
 * LRU 캐시 기반 계산 결과 캐싱으로 성능 향상
 */
export interface CacheEntry<T> {
    value: T;
    timestamp: number;
    hits: number;
}
/**
 * LRU (Least Recently Used) 캐시 구현
 */
export declare class LRUCache<K, V> {
    private cache;
    private maxSize;
    private ttl;
    constructor(maxSize?: number, ttlMinutes?: number);
    /**
     * 캐시에서 값 가져오기
     */
    get(key: K): V | undefined;
    /**
     * 캐시에 값 저장
     */
    set(key: K, value: V): void;
    /**
     * 캐시 클리어
     */
    clear(): void;
    /**
     * 캐시 통계
     */
    getStats(): {
        size: number;
        maxSize: number;
        hitRate: number;
        totalHits: number;
        entries: number;
    };
    /**
     * 만료된 항목 정리
     */
    cleanup(): number;
}
/**
 * 전역 캐시 인스턴스
 */
export declare const sajuCache: LRUCache<string, unknown>;
export declare const daeUnCache: LRUCache<string, unknown>;
export declare const yongSinCache: LRUCache<string, unknown>;
/**
 * 캐시 키 생성 헬퍼
 */
export declare function generateSajuCacheKey(birthDate: string, birthTime: string, calendar: string, isLeapMonth: boolean, gender: string, birthCity: string): string;
export declare function generateDaeUnCacheKey(birthDate: string, birthTime: string, birthCity: string, yearStem: string, monthStem: string, gender: string): string;
export declare function generateYongSinCacheKey(sajuKey: string): string;
/**
 * 캐시 통계 출력
 */
export declare function logCacheStats(): void;
//# sourceMappingURL=performance_cache.d.ts.map