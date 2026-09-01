class InterpretationRules
  ELEMENTS = %w[목 화 토 금 수].freeze

  def self.findings(chart)
    basic = chart.dig(:fortune_analysis, :basic) || {}
    fortune = chart.dig(:fortune_analysis, :fortune) || {}
    specialized = chart.dig(:fortune_analysis, :specialized) || {}
    yongsin = chart.dig(:fortune_analysis, :yongsin) || {}
    pillars = chart[:pillars] || {}
    counts = (chart[:wuxing_count].presence || basic[:wuxingCount].presence || {}).to_h.transform_keys(&:to_s)
    dominant = counts.max_by { |_element, count| count.to_i }&.first || "—"
    weak = counts.min_by { |_element, count| count.to_i }&.first || "—"
    day_pillar = pillars[:day].to_s.presence || "—"
    day_element = chart.dig(:day_element, :stem).presence || "—"
    yin_yang = chart.dig(:day_yin_yang, :stem).presence || "—"
    strength = basic[:dayMasterStrength] || {}
    yongsin_name = yongsin[:primaryYongSin].presence || "—"
    count_text = ELEMENTS.map { |element| "#{element} #{counts[element].to_i}" }.join(", ")
    sin_sal_names = Array(basic[:sinSals]).map { |code| sin_sal_name(code) }.join(", ").presence || "확인된 신살 없음"
    ten_god_text = Array(basic[:tenGods]).join(", ").presence || "확인된 십성 없음"
    luck_entries = Array(chart[:luck_pillars].is_a?(Hash) ? chart[:luck_pillars][:pillars] : chart[:luck_pillars])
    luck_text = luck_entries.map { |luck| "#{luck[:age] || luck["age"]}세 #{luck[:korean] || luck["korean"]}" }.join(" → ").presence || "대운 데이터 없음"
    periods = chart.dig(:fortune_analysis, :periods) || {}
    six_years = Array(periods[:sixYear].is_a?(Hash) ? periods[:sixYear][:years] : periods[:sixYear])
    monthly = Array(periods[:monthly])
    six_year_text = six_years.map { |year| "#{year[:year] || year["year"]}년 #{year[:ganjiName] || year["ganjiName"]}" }.join(" · ").presence || "6년 흐름 데이터 없음"
    monthly_text = monthly.map { |month| "#{month[:month] || month["month"]}월 #{month[:ganjiName] || month["ganjiName"]}" }.join(" · ").presence || "월운 데이터 없음"
    career_detail = readable_detail(specialized.dig(:career, :details) || specialized.dig(:career, :summary)) || "직업 전용 분석값 없음"
    wealth_detail = readable_detail(specialized.dig(:wealth, :details) || specialized.dig(:wealth, :summary)) || "재물 전용 분석값 없음"
    health_detail = readable_detail(specialized.dig(:health, :details) || specialized.dig(:health, :summary)) || "건강 전용 분석값 없음"
    love_detail = readable_detail(specialized.dig(:love, :details) || specialized.dig(:love, :summary)) || "연애 전용 분석값 없음"
    twelve_fortunes = pillars.each_with_object([]) do |(key, pillar), result|
      stem = basic.dig(key, :stem).presence || pillar.to_s[0]
      branch = basic.dig(key, :branch).presence || pillar.to_s[1]
      stage = TWELVE_FORTUNES.dig(stem, branch)
      result << "#{key} #{pillar}: #{stage}" if stage
    end.join(" · ").presence || "십이운성 계산값 없음"
    common = { source_reference: day_pillar, day_pillar: day_pillar, day_element: day_element, day_yin_yang: yin_yang, pillars_text: pillars[:year], month_pillar: pillars[:month], hour_pillar: pillars[:hour], dominant_element: dominant, weak_element: weak, yongsin: yongsin_name, wuxing_counts: count_text, strength_level: strength[:level], strength_score: strength[:score], yongsin_reasoning: yongsin[:reasoning], luck_text: luck_text, six_year_text: six_year_text, monthly_text: monthly_text, twelve_fortunes: twelve_fortunes, fortune_summary: fortune[:summary], ten_gods: ten_god_text, sin_sals: sin_sal_names, career_detail: career_detail, wealth_detail: wealth_detail, health_detail: health_detail, love_detail: love_detail }
    entries = [
      ["about-saju", "About Saju", "사주에 대하여", "사주는 태어난 날짜와 시간의 간지, 오행, 십성을 조합해 타고난 경향과 시기의 흐름을 읽는 전통 해석 체계입니다. 이 리포트는 정해진 운명을 선언하는 대신 계산된 자료를 일상 언어로 번역합니다. 중요한 결정은 현실 정보와 본인의 판단을 기준으로 삼으세요."],
      ["four-pillars", "My Four Pillars", "나의 사주팔자", "당신의 네 기둥은 년주 #{pillars[:year] || '—'}, 월주 #{pillars[:month] || '—'}, 일주 #{pillars[:day] || '—'}, 시주 #{pillars[:hour] || '—'}입니다. 일주는 자신을 읽는 중심 좌표이고, 나머지 기둥은 가족·환경·사회적 역할·후반의 방향을 살피는 재료입니다. 오행 분포는 #{count_text}로 계산되었습니다."],
      ["day-personality", "Day Pillar Personality", "일주로 보는 나의 성격", "일주 #{day_pillar}의 일간은 #{day_element}(#{yin_yang})입니다. 낯선 상황에서 무엇을 먼저 보고 어떤 기준으로 움직이는지 살피는 중심값입니다. 강약 점수는 #{strength[:score] || '—'}로, 성격의 등급이 아니라 에너지를 모으거나 나누어 쓰는 정도를 보는 참고값입니다."],
      ["ten-gods", "Ten Gods", "십성 분석", "십성은 가족·관계·돈·표현·규칙처럼 삶에서 반복되는 역할을 분류하는 언어입니다. 이 명식에서 확인된 십성은 #{ten_god_text}입니다. ‘정재가 있다’는 말이 곧 돈을 번다는 보장이 아니며, 어떤 역할을 편하게 맡고 무엇을 연습할지 장면과 함께 읽어야 합니다."],
      ["twelve-fortunes", "Twelve Fortunes", "십이운성 분석", "십이운성은 각 천간이 네 지지에서 시작되고 자라며 전환되는 흐름을 12단계로 표현합니다. 이번 원국의 계산값은 #{twelve_fortunes}입니다. 단계의 이름만으로 좋고 나쁨을 단정하지 않고, 시작·확장·정리 중 어떤 국면인지 점검하는 데 사용합니다."],
      ["sinsal-gwiin", "Sinsal & Gwiin", "십신살 및 귀인 분석", "계산된 신살·귀인 항목은 #{sin_sal_names}입니다. 신살은 특별한 사건을 보장하는 부적이나 경고문이 아니라 관계·이동·집중처럼 특정 장면을 관찰하라는 보조 신호입니다. 실제로 반복되는 도움이나 갈등이 있는지 확인할 때만 의미가 생깁니다."],
      ["love-marriage", "Love & Marriage", "연애운 및 결혼운 분석", "엔진의 연애 전용 분석은 #{love_detail}입니다. 이 결과는 상대의 마음이나 결혼 시점을 확정하는 예언이 아니라, 일간 #{day_element}과 십성 #{ten_god_text}을 관계 장면에서 어떻게 확인할지 보는 자료입니다. 약속·연락·갈등 중 하나를 골라 실제 대화와 비교하세요."],
      ["wealth", "Wealth", "재물운 분석", "엔진의 재물 전용 분석은 #{wealth_detail}입니다. 원국 분포 #{count_text}와 용신 #{yongsin_name}은 돈이 자동으로 생긴다는 뜻이 아니라 수입·지출·계약을 관리할 때 점검할 방향입니다. 조언은 반드시 실제 예산과 숫자로 확인하세요."],
      ["career", "Career", "직업운 분석", "엔진의 직업 전용 분석은 #{career_detail}입니다. 일간 #{day_element}, 십성 #{ten_god_text}, 용신 #{yongsin_name}을 함께 사용해 어떤 업무 조건에서 성과가 나오는지 봅니다. 직업명을 단정하지 않고 집중 시간, 협업 방식, 마감 구조를 한 가지씩 시험하세요."],
      ["health", "Health", "건강운 분석", "엔진의 건강 전용 분석은 #{health_detail}입니다. 건강운은 질병이나 치료 결과를 예측하는 항목이 아니며, 오행 분포 #{count_text}를 수면·식사·활동량 점검에만 사용합니다. 불편이 지속되면 사주보다 의료 전문가의 진료를 우선하세요."],
      ["major-luck", "My Major Luck", "나의 대운", "대운은 여러 해를 묶어 큰 방향 전환을 살피는 시간표입니다. 계산된 전체 흐름은 #{luck_text}입니다. 각 나이는 사건이 발생한다는 뜻이 아니라 기둥이 바뀌는 구간이므로, 현재 구간에서 넓힐 일·정리할 일·배울 일을 현실 상황과 함께 정하세요."],
      ["six-year-flow", "Six-Year Flow", "나의 6년간 연운", "연운은 대운보다 짧은 기간의 변화를 살피는 자료입니다. 엔진이 산출한 향후 6년의 연도·간지는 #{six_year_text}입니다. 각 해를 성공·실패로 단정하지 않고 이직·학습·관계·휴식 중 무엇을 점검할지 연초에 하나씩 정해 실제 결과를 기록하세요."],
      ["monthly-flow", "Monthly Flow", "나의 월운", "월운은 월별 천간·지지와 원국의 관계를 비교해 한 달의 선택 포인트를 정리하는 자료입니다. 올해 월별 계산값은 #{monthly_text}입니다. 매달 운세를 기다리기보다 계약·대화·지출·휴식 중 한 주제를 골라 계획하고, 월말에 실제 결과와 비교해 해석의 유용성을 판단하세요."]
    ]
    entries.map { |id, category, title, text| { id: id, category: category, title: title, text: text, takeaway: takeaway_for(id), confidence: "medium" }.merge(common) }
  end

  def self.takeaway_for(id)
    { "about-saju" => "계산값과 현실 경험이 맞는지 한 문장씩 대조해 보세요.", "four-pillars" => "네 기둥 표에서 눈에 띄는 글자 두 개를 표시해 의미를 확인하세요.", "day-personality" => "오늘 결정 하나의 확인 사실 세 가지를 적고 오늘 안에 마무리하세요.", "ten-gods" => "반복되는 관계나 업무 장면 하나를 골라 내가 맡은 역할을 기록하세요.", "twelve-fortunes" => "이번 달을 시작·확장·정리 중 하나로 정하고 일정 하나를 잡으세요.", "sinsal-gwiin" => "도움받은 장면과 갈등 장면을 각각 하나씩 사실 중심으로 적으세요.", "love-marriage" => "이번 주 기대하는 것 한 가지를 상대에게 직접 말하고 답을 확인하세요.", "wealth" => "7일 지출을 기록하고 큰 지출은 하루 보류하세요.", "career" => "집중이 잘 되는 시간대에 30분 업무를 배치하고 완료 여부를 체크하세요.", "health" => "일주일 동안 취침 시간과 10분 걷기를 기록하세요.", "major-luck" => "현재 대운에서 늘릴 일과 줄일 일을 각각 일정에 넣으세요.", "six-year-flow" => "가장 가까운 해의 목표를 숫자로 하나 정하세요.", "monthly-flow" => "이번 달 주제 하나의 시작일과 확인 날짜를 캘린더에 넣으세요." }[id]
  end

  def self.sin_sal_name(code)
    { "cheon_eul_gwi_in" => "천을귀인", "do_hwa_sal" => "도화살", "hwa_gae_sal" => "화개살", "yeok_ma_sal" => "역마살" }[code.to_s] || code.to_s
  end

  def self.readable_detail(value)
    case value
    when Hash then value.values.map { |item| readable_detail(item) }.compact.join(" ")
    when Array then value.map { |item| readable_detail(item) }.compact.join(" ")
    else value.to_s.presence
    end
  end

  STAGES = %w[장생 목욕 관대 건록 제왕 쇠 병 사 묘 절 태 양].freeze
  TWELVE_FORTUNES = {
    "갑" => %w[해 자 축 인 묘 진 사 오 미 신 유 술], "을" => %w[오 사 진 묘 인 축 자 해 술 유 신 미],
    "병" => %w[인 묘 진 사 오 미 신 유 술 해 자 축], "정" => %w[유 신 미 오 사 진 묘 인 축 자 해 술],
    "무" => %w[인 묘 진 사 오 미 신 유 술 해 자 축], "기" => %w[유 신 미 오 사 진 묘 인 축 자 해 술],
    "경" => %w[사 오 미 신 유 술 해 자 축 인 묘 진], "신" => %w[자 해 술 유 신 미 오 사 진 묘 인 축],
    "임" => %w[신 유 술 해 자 축 인 묘 진 사 오 미], "계" => %w[묘 인 축 자 해 술 유 신 미 오 사 진]
  }.transform_values { |branches| branches.zip(STAGES).to_h }.freeze
end
