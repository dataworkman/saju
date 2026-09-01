/**
 * 음력 데이터 (2101-2200년)
 * 한국천문연구원(KASI) 기준 음력 계산 데이터
 */
export interface LunarYearData {
    year: number;
    leapMonth: number;
    monthDays: number[];
    totalDays: number;
    solarNewYear: string;
}
export declare const LUNAR_TABLE_2101_2200: LunarYearData[];
/**
 * 특정 연도의 음력 데이터 조회
 */
export declare function getLunarYearData2101_2200(year: number): LunarYearData | undefined;
//# sourceMappingURL=lunar_table_2101_2200.d.ts.map