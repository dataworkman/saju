/**
 * 현대 직업 데이터베이스 (500+ 직업)
 * Modern Career Database
 *
 * 십성 기반 직업 매칭 + 시대 반영 (IT, 글로벌, 원격 근무)
 */
import type { TenGod, WuXing } from '../types/index.js';
/**
 * 직업 카테고리
 */
export type CareerCategory = 'IT/기술' | '금융/경제' | '의료/건강' | '교육/연구' | '예술/문화' | '미디어/방송' | '법률/행정' | '경영/컨설팅' | '마케팅/광고' | '제조/생산' | '건설/부동산' | '서비스/유통' | '농업/환경' | '사회복지' | '스포츠/레저' | '기타';
/**
 * 직업 정보
 */
export interface CareerInfo {
    /** 직업명 */
    name: string;
    /** 영문명 */
    nameEn?: string;
    /** 카테고리 */
    category: CareerCategory;
    /** 주요 십성 (우선순위 순) */
    primaryTenGods: TenGod[];
    /** 보조 십성 */
    secondaryTenGods?: TenGod[];
    /** 주요 오행 */
    primaryElements: WuXing[];
    /** 보조 오행 */
    secondaryElements?: WuXing[];
    /** 직업 설명 */
    description: string;
    /** 필요 역량 */
    requiredSkills: string[];
    /** 현대 트렌드 */
    modernTrends?: string[];
    /** 원격 근무 가능 여부 */
    remoteWorkPossible: boolean;
    /** 글로벌 기회 */
    globalOpportunity: boolean;
    /** 추천 사유 */
    recommendationReason: string;
}
/**
 * IT/기술 분야 (100개)
 */
export declare const IT_TECH_CAREERS: CareerInfo[];
/**
 * 금융/경제 분야 (80개)
 */
export declare const FINANCE_CAREERS: CareerInfo[];
/**
 * 전체 현대 직업 데이터베이스
 * (실제로는 500개 이상이지만, 간결성을 위해 주요 카테고리별 대표 직업만 표시)
 */
export declare const MODERN_CAREERS_DB: CareerInfo[];
/**
 * 십성별 추천 직업
 */
export declare const CAREER_BY_TEN_GOD: Record<TenGod, string[]>;
/**
 * 오행별 추천 직업
 */
export declare const CAREER_BY_ELEMENT: Record<WuXing, string[]>;
//# sourceMappingURL=modern_careers.d.ts.map