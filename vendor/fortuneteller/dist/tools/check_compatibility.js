/**
 * check_compatibility 도구 구현
 */
import { checkCompatibility } from '../lib/compatibility.js';
import { calculateSaju } from '../lib/saju.js';
export function handleCheckCompatibility(args) {
    const { person1, person2 } = args;
    // 각 사람의 사주 계산
    const sajuData1 = calculateSaju(person1.birthDate, person1.birthTime, person1.calendar || 'solar', person1.isLeapMonth || false, person1.gender, person1.birthCity);
    const sajuData2 = calculateSaju(person2.birthDate, person2.birthTime, person2.calendar || 'solar', person2.isLeapMonth || false, person2.gender, person2.birthCity);
    // 궁합 분석
    const compatibility = checkCompatibility(sajuData1, sajuData2);
    return JSON.stringify(compatibility);
}
//# sourceMappingURL=check_compatibility.js.map