/**
 * 유파별 해석기 모듈
 * School Interpreters Module
 */
import { ZipingInterpreter } from './ziping_interpreter.js';
import { ModernInterpreter } from './modern_interpreter.js';
// 간단한 기본 해석기 (나머지 3개 유파용)
import { BaseSchoolInterpreter } from '../school_interpreter.js';
import { YongSinSelector } from '../yongsin/selector.js';
// 적천수 해석기
class DtsInterpreter extends BaseSchoolInterpreter {
    schoolCode = 'dts';
    schoolName = '적천수';
    determineYongSin(pillars, method) {
        const sajuData = this.createSimpleSajuData(pillars);
        const result = YongSinSelector.select(sajuData, method);
        return result.primaryYongSin;
    }
    interpretHealth(_pillars, yongSin, _settings) {
        return `천간의 투출과 통근을 중시하여 ${yongSin} 기운의 건강법을 권장합니다.`;
    }
    interpretWealth(_pillars, yongSin, _settings) {
        return `천간의 흐름에 따라 ${yongSin} 방향의 재물 운이 형성됩니다.`;
    }
    interpretCareer(_pillars, yongSin, _settings) {
        return `천간 중심 해석으로 ${yongSin} 오행 관련 명예로운 직업이 적합합니다.`;
    }
    interpretRelationship(_pillars, yongSin, _settings) {
        return `천간의 조화를 중시하여 ${yongSin} 기운과 어울리는 관계가 좋습니다.`;
    }
    interpretFame(_pillars, yongSin, _settings) {
        return `천간의 투출이 명예와 직결됩니다. ${yongSin} 분야에서 사회적 인정을 받을 수 있습니다.`;
    }
    createSimpleSajuData(pillars) {
        return {
            year: pillars.year,
            month: pillars.month,
            day: pillars.day,
            hour: pillars.hour,
            wuxingCount: { 목: 2, 화: 2, 토: 2, 금: 2, 수: 2 },
            dayMasterStrength: { level: 'medium', score: 50, analysis: '' },
            birthDate: '1990-01-01',
            birthTime: '00:00',
            birthCity: '서울',
            calendar: 'solar',
            isLeapMonth: false,
            gender: 'male',
            tenGods: [],
        };
    }
}
// 궁통보감 해석기
class QtbjInterpreter extends BaseSchoolInterpreter {
    schoolCode = 'qtbj';
    schoolName = '궁통보감';
    determineYongSin(pillars, method) {
        const sajuData = this.createSimpleSajuData(pillars);
        // 궁통보감은 조후용신 선호
        const preferredMethod = method === 'strength' ? 'seasonal' : method;
        const result = YongSinSelector.select(sajuData, preferredMethod);
        return result.primaryYongSin;
    }
    interpretHealth(_pillars, yongSin, _settings) {
        return `계절의 한난조습을 조절하는 ${yongSin} 기운으로 건강을 유지하세요. 계절 음식과 양생법이 중요합니다.`;
    }
    interpretWealth(_pillars, yongSin, _settings) {
        return `계절의 흐름에 따라 ${yongSin} 오행 관련 재물 운이 좋습니다.`;
    }
    interpretCareer(_pillars, yongSin, _settings) {
        return `계절 조화를 중시하여 ${yongSin} 관련 직업, 특히 건강과 자연 관련 분야가 적합합니다.`;
    }
    interpretRelationship(_pillars, yongSin, _settings) {
        return `계절적 균형을 맞추는 ${yongSin} 기운의 사람과 조화롭습니다.`;
    }
    interpretFame(_pillars, yongSin, _settings) {
        return `계절의 조화를 이룬 ${yongSin} 분야에서 명성을 얻을 수 있습니다.`;
    }
    createSimpleSajuData(pillars) {
        return {
            year: pillars.year,
            month: pillars.month,
            day: pillars.day,
            hour: pillars.hour,
            wuxingCount: { 목: 2, 화: 2, 토: 2, 금: 2, 수: 2 },
            dayMasterStrength: { level: 'medium', score: 50, analysis: '' },
            birthDate: '1990-01-01',
            birthTime: '00:00',
            birthCity: '서울',
            calendar: 'solar',
            isLeapMonth: false,
            gender: 'male',
            tenGods: [],
        };
    }
}
// 신살중심 해석기
class ShenshaInterpreter extends BaseSchoolInterpreter {
    schoolCode = 'shensha';
    schoolName = '신살중심';
    determineYongSin(pillars, method) {
        const sajuData = this.createSimpleSajuData(pillars);
        const result = YongSinSelector.select(sajuData, method);
        return result.primaryYongSin;
    }
    interpretHealth(_pillars, yongSin, _settings) {
        return `신살의 영향을 고려하여 ${yongSin} 기운으로 건강을 보호하세요.`;
    }
    interpretWealth(_pillars, yongSin, _settings) {
        return `재성 관련 신살과 ${yongSin} 오행의 조화로 재물 운이 형성됩니다.`;
    }
    interpretCareer(_pillars, yongSin, _settings) {
        return `귀인살과 ${yongSin} 오행이 만나는 분야에서 귀인의 도움을 받을 수 있습니다.`;
    }
    interpretRelationship(_pillars, yongSin, _settings) {
        return `도화살과 원진살 등을 고려하여 ${yongSin} 기운과 조화로운 관계가 유리합니다.`;
    }
    interpretFame(_pillars, yongSin, _settings) {
        return `문창귀인과 학당귀인이 ${yongSin} 분야에서 명예를 가져다 줍니다.`;
    }
    createSimpleSajuData(pillars) {
        return {
            year: pillars.year,
            month: pillars.month,
            day: pillars.day,
            hour: pillars.hour,
            wuxingCount: { 목: 2, 화: 2, 토: 2, 금: 2, 수: 2 },
            dayMasterStrength: { level: 'medium', score: 50, analysis: '' },
            birthDate: '1990-01-01',
            birthTime: '00:00',
            birthCity: '서울',
            calendar: 'solar',
            isLeapMonth: false,
            gender: 'male',
            tenGods: [],
        };
    }
}
/**
 * 유파별 해석기 레지스트리
 */
export const SCHOOL_INTERPRETERS = {
    ziping: new ZipingInterpreter(),
    dts: new DtsInterpreter(),
    qtbj: new QtbjInterpreter(),
    modern: new ModernInterpreter(),
    shensha: new ShenshaInterpreter(),
};
/**
 * 유파 해석기 가져오기
 */
export function getSchoolInterpreter(school) {
    const interpreter = SCHOOL_INTERPRETERS[school];
    if (!interpreter) {
        throw new Error(`Unknown school: ${school}`);
    }
    return interpreter;
}
export * from './ziping_interpreter.js';
export * from './modern_interpreter.js';
//# sourceMappingURL=index.js.map