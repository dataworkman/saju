/**
 * 음력 데이터 (1900-2019년)
 * 한국천문연구원(KASI) 기준 음력 계산 데이터
 */
export interface LunarYearData {
    year: number;
    leapMonth: number;
    monthDays: number[];
    totalDays: number;
    solarNewYear: string;
}
export declare const LUNAR_TABLE_1900_2019: LunarYearData[];
/**
 * 특정 연도의 음력 데이터 조회
 */
export declare function getLunarYearData1900_2019(year: number): LunarYearData | undefined;
//# sourceMappingURL=lunar_table_1900_2019.d.ts.map