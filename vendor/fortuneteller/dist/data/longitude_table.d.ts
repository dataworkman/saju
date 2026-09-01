/**
 * 대한민국 전국 시군구 경도 테이블
 * 진태양시 보정을 위한 정밀 경도 데이터
 * 출처: 국토지리정보원 공식 좌표 (행정구역 중심점 기준)
 */
/**
 * 대한민국 전국 시군구 경도 (동경 기준, E)
 * 총 229개 시군구 (2024년 기준)
 */
export declare const KOREA_CITY_LONGITUDE: Record<string, number>;
/**
 * 한국 표준시(KST) 기준 경도
 * UTC+9 시간대의 중앙 경도 (동경 135도)
 */
export declare const KST_STANDARD_LONGITUDE = 135;
/**
 * 경도 기반 진태양시 보정 계산
 * @param longitude 경도 (동경 기준)
 * @returns 보정 시간 (분 단위)
 */
export declare function calculateTrueSolarTimeOffset(longitude: number): number;
/**
 * 도시 이름으로 진태양시 보정값 조회
 * @param cityName 도시 이름
 * @returns 보정 시간 (분 단위), 도시를 찾을 수 없으면 기본값 (서울 기준)
 */
export declare function getTrueSolarTimeOffsetByCity(cityName: string): number;
/**
 * 출생지 시군구명을 테이블에 맞게 해석 (미입력·미등록 시 서울)
 */
export declare function resolveBirthCityForSaju(birthCity?: string): string;
/**
 * 사주용 경도 보정 (분): 한국 표준시 기준선(동경 135°) 대비 출생지 경도 차이
 */
export declare function getLongitudeOffsetMinutesForSaju(birthCity?: string): number;
/**
 * 주요 도시별 진태양시 보정값 미리 계산
 */
export declare const CITY_TRUE_SOLAR_TIME_OFFSET: Record<string, number>;
//# sourceMappingURL=longitude_table.d.ts.map