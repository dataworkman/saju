/**
 * 사주 분석 공통 상수
 *
 * 여러 라이브러리에서 공통으로 사용되는 상수들을 정의
 */
import type { EarthlyBranch, HeavenlyStem } from '../types/index.js';
/**
 * 육합 (六合) - 지지의 조화
 */
export declare const SIX_HARMONY: Record<EarthlyBranch, EarthlyBranch>;
/**
 * 지지 충 (地支沖) - 지지의 충돌
 */
export declare const EARTHLY_CONFLICTS: Record<EarthlyBranch, EarthlyBranch>;
/**
 * 삼합 (三合) - 지지의 삼합 그룹
 */
export declare const TRIPLE_HARMONY: Record<string, EarthlyBranch[]>;
/**
 * 천간합 (天干合) - 천간의 조화
 */
export declare const HEAVENLY_HARMONY: Record<HeavenlyStem, HeavenlyStem>;
/**
 * 십이신살 (十二神煞) 이름
 */
export declare const TWELVE_GODS: readonly ["건", "제", "만", "평", "정", "집", "파", "위", "성", "수", "개", "폐"];
/**
 * 십이신살 설명
 */
export declare const TWELVE_GODS_INFO: Record<string, {
    desc: string;
    lucky: boolean;
}>;
/**
 * 지지 배열
 */
export declare const EARTHLY_BRANCHES: readonly EarthlyBranch[];
/**
 * 천간 배열
 */
export declare const HEAVENLY_STEMS: readonly HeavenlyStem[];
/**
 * 시간대 범위 (12시진)
 */
export declare const TIME_RANGES: readonly ["23:00-01:00", "01:00-03:00", "03:00-05:00", "05:00-07:00", "07:00-09:00", "09:00-11:00", "11:00-13:00", "13:00-15:00", "15:00-17:00", "17:00-19:00", "19:00-21:00", "21:00-23:00"];
/**
 * 월별 지지 (입춘 기준)
 */
export declare const MONTH_BRANCHES: readonly EarthlyBranch[];
/**
 * 운세 등급
 */
export declare const FORTUNE_RATINGS: {
    readonly EXCELLENT: "대길";
    readonly GOOD: "길";
    readonly NORMAL: "평";
    readonly BAD: "흉";
    readonly TERRIBLE: "대흉";
};
/**
 * 일진 등급
 */
export declare const DAY_RATINGS: {
    readonly EXCELLENT: "대길일";
    readonly GOOD: "길일";
    readonly NORMAL: "평일";
    readonly BAD: "흉일";
    readonly TERRIBLE: "대흉일";
};
/**
 * 기준 년도 (갑자년 계산용)
 */
export declare const BASE_YEAR = 4;
/**
 * 기준 날짜 (일주 계산용 - 1900년 1월 1일 = 갑술일)
 * 만세력 원전 대조 결과: 1900-01-01 = 甲戌日 (갑술일)
 * (기존 병자(丙子)는 실제 1900-01-03에 해당하므로 2일 오프셋 오류였음)
 * UTC 기반으로 타임존 영향 제거
 */
export declare const BASE_DATE_UTC: number;
export declare const BASE_DATE: Date;
export declare const BASE_DAY_STEM_INDEX = 0;
export declare const BASE_DAY_BRANCH_INDEX = 10;
/**
 * 점수 범위 상수
 */
export declare const SCORE_RANGES: {
    readonly MAX: 100;
    readonly MIN: 0;
    readonly EXCELLENT_THRESHOLD: 80;
    readonly GOOD_THRESHOLD: 60;
    readonly NORMAL_THRESHOLD: 40;
    readonly BAD_THRESHOLD: 20;
};
//# sourceMappingURL=constants.d.ts.map