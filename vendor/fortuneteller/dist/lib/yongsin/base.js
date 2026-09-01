/**
 * 용신 알고리즘 기본 인터페이스
 * Base interface for YongSin algorithms
 */
/**
 * 오행 상생상극 유틸리티
 */
export class WuXingRelations {
    /**
     * A가 B를 생(生)함
     * 목생화, 화생토, 토생금, 금생수, 수생목
     */
    static getShengElement(element) {
        const map = {
            목: '화',
            화: '토',
            토: '금',
            금: '수',
            수: '목',
        };
        return map[element];
    }
    /**
     * B를 생(生)하는 A
     */
    static getShengMeElement(element) {
        const map = {
            목: '수',
            화: '목',
            토: '화',
            금: '토',
            수: '금',
        };
        return map[element];
    }
    /**
     * A가 B를 극(克)함
     * 목극토, 토극수, 수극화, 화극금, 금극목
     */
    static getKeElement(element) {
        const map = {
            목: '토',
            화: '금',
            토: '수',
            금: '목',
            수: '화',
        };
        return map[element];
    }
    /**
     * B를 극(克)하는 A
     */
    static getKeMeElement(element) {
        const map = {
            목: '금',
            화: '수',
            토: '목',
            금: '화',
            수: '토',
        };
        return map[element];
    }
    /**
     * 가장 약한 오행 찾기
     */
    static findWeakestElement(wuxingCount) {
        let weakest = '목';
        let minCount = wuxingCount['목'];
        for (const [element, count] of Object.entries(wuxingCount)) {
            if (count < minCount) {
                minCount = count;
                weakest = element;
            }
        }
        return weakest;
    }
    /**
     * 가장 강한 오행 찾기
     */
    static findStrongestElement(wuxingCount) {
        let strongest = '목';
        let maxCount = wuxingCount['목'];
        for (const [element, count] of Object.entries(wuxingCount)) {
            if (count > maxCount) {
                maxCount = count;
                strongest = element;
            }
        }
        return strongest;
    }
    /**
     * 충돌하는 두 오행 사이를 중재하는 오행
     * 금 ← 수 → 목 (수가 금목 충돌 중재)
     */
    static getMediationElement(element1, element2) {
        // element1이 element2를 극하는 경우
        if (this.getKeElement(element1) === element2) {
            // element1 → 중재자 → element2 (중재자가 element1을 설기하고 element2를 생)
            return this.getShengElement(element1);
        }
        // element2가 element1을 극하는 경우
        if (this.getKeElement(element2) === element1) {
            return this.getShengElement(element2);
        }
        // 충돌 관계가 아니면 null
        return null;
    }
    /**
     * 오행 간 관계 유형
     */
    static getRelationType(from, to) {
        if (from === to)
            return 'same';
        if (this.getShengElement(from) === to)
            return 'sheng';
        if (this.getKeElement(from) === to)
            return 'ke';
        return 'other';
    }
}
//# sourceMappingURL=base.js.map