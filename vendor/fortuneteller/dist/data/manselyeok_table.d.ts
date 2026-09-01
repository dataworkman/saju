/**
 * 만세력 검증 테이블
 * 전문 만세력과 대조하여 일주 계산 정확도 검증용
 * 기준일: 1900-01-01 = 갑술일(甲戌日) (万年历 원전 대조 완료)
 */
import type { HeavenlyStem, EarthlyBranch } from '../types/index.js';
export interface ManselyeokVerification {
    solarDate: string;
    expectedDayStem: HeavenlyStem;
    expectedDayBranch: EarthlyBranch;
    description?: string;
}
/**
 * 만세력 검증 데이터 (万年历 원전 대조 완료)
 * 중국 万年历(wannianrili.bmcx.com) 및 한국천문연구원(KASI) 음양력 대조표 기준
 */
export declare const MANSELYEOK_VERIFICATION: ManselyeokVerification[];
/**
 * 총 검증 데이터 개수
 */
export declare const VERIFICATION_TOTAL_COUNT: number;
/**
 * 특정 날짜의 만세력 검증 데이터 조회
 */
export declare function getVerificationData(solarDate: string): ManselyeokVerification | undefined;
/**
 * 연도별 검증 데이터 조회
 */
export declare function getVerificationDataByYear(year: number): ManselyeokVerification[];
//# sourceMappingURL=manselyeok_table.d.ts.map