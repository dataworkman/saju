/**
 * 성능 벤치마크 시스템
 * Performance Benchmark System
 *
 * PRD Priority 5.2: 성능 벤치마크 및 병목 지점 식별
 */
interface BenchmarkResult {
    name: string;
    iterations: number;
    totalTime: number;
    avgTime: number;
    minTime: number;
    maxTime: number;
    opsPerSecond: number;
}
interface BenchmarkSuite {
    suiteName: string;
    results: BenchmarkResult[];
    totalTime: number;
}
/**
 * 사주 계산 벤치마크
 */
export declare function benchmarkSajuCalculation(): Promise<BenchmarkSuite>;
/**
 * 대운 계산 벤치마크
 */
export declare function benchmarkDaeUnCalculation(): Promise<BenchmarkSuite>;
/**
 * 운세 분석 벤치마크
 */
export declare function benchmarkFortuneAnalysis(): Promise<BenchmarkSuite>;
/**
 * 궁합 분석 벤치마크
 */
export declare function benchmarkCompatibility(): Promise<BenchmarkSuite>;
/**
 * 전체 벤치마크 스위트 실행
 */
export declare function runAllBenchmarks(): Promise<void>;
export {};
//# sourceMappingURL=index.d.ts.map