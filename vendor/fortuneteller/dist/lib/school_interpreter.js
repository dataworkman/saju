/**
 * 유파별 해석기 인터페이스
 * School Interpreter Interface
 */
/**
 * 기본 해석기 추상 클래스
 * 공통 로직 구현
 */
export class BaseSchoolInterpreter {
    /**
     * 사주 해석 수행 (템플릿 메서드)
     */
    async interpret(pillars, settings) {
        // 용신 결정
        const yongSin = this.determineYongSin(pillars, settings.yongSinMethod);
        // 격국 판단 (선택적)
        const geokGuk = this.determineGeokGuk?.(pillars);
        // 각 영역별 해석
        const health = this.interpretHealth(pillars, yongSin, settings);
        const wealth = this.interpretWealth(pillars, yongSin, settings);
        const career = this.interpretCareer(pillars, yongSin, settings);
        const relationship = this.interpretRelationship(pillars, yongSin, settings);
        const fame = this.interpretFame(pillars, yongSin, settings);
        // 종합 해석 생성
        const overall = this.generateOverall(pillars, yongSin, geokGuk, settings);
        // 대운/세운 해석
        const daeunAnalysis = this.interpretDaeun(pillars, yongSin, settings);
        const seyunAnalysis = this.interpretSeyun(pillars, yongSin, settings);
        // 신뢰도 계산
        const confidence = this.calculateConfidence(pillars, settings);
        return {
            school: this.schoolCode,
            schoolName: this.schoolName,
            yongSin,
            geokGuk,
            overall,
            health,
            wealth,
            career,
            relationship,
            fame,
            daeunAnalysis,
            seyunAnalysis,
            confidence,
        };
    }
    /**
     * 종합 해석 생성
     */
    generateOverall(_pillars, yongSin, geokGuk, settings) {
        let overall = `용신은 ${yongSin}입니다.`;
        if (geokGuk) {
            overall += ` 격국은 ${geokGuk}입니다.`;
        }
        // 우선순위가 가장 높은 영역 언급
        const topPriority = this.getTopPriority(settings.priorities);
        overall += ` 특히 ${this.getPriorityLabel(topPriority)} 영역에 주목할 필요가 있습니다.`;
        return overall;
    }
    /**
     * 대운 해석
     */
    interpretDaeun(_pillars, _yongSin, _settings) {
        return '대운 해석은 추후 구현 예정입니다.';
    }
    /**
     * 세운 해석
     */
    interpretSeyun(_pillars, _yongSin, _settings) {
        return '세운 해석은 추후 구현 예정입니다.';
    }
    /**
     * 신뢰도 계산 (기본 구현)
     */
    calculateConfidence(_pillars, _settings) {
        // 기본값: 0.7 (중간 신뢰도)
        // 각 유파에서 override 가능
        return 0.7;
    }
    /**
     * 최우선 영역 찾기
     */
    getTopPriority(priorities) {
        return Object.entries(priorities).reduce((max, [key, value]) => value > max.value ? { key: key, value } : max, { key: 'health', value: 0 }).key;
    }
    /**
     * 우선순위 레이블 가져오기
     */
    getPriorityLabel(priority) {
        const labels = {
            health: '건강',
            wealth: '재물',
            career: '직업',
            relationship: '인간관계',
            fame: '명예',
        };
        return labels[priority];
    }
}
//# sourceMappingURL=school_interpreter.js.map