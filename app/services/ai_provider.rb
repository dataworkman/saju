require "json"
require "net/http"
require "uri"

class AiProvider
  # Provider abstraction: KIE AI or an official model can implement this contract.
  def self.generate_report(structured_findings, report_schema:, locale:, model_policy:)
    return generate_with_gemini(structured_findings, report_schema: report_schema, locale: locale) if ENV["GEMINI_API_KEY"].present?

    raise "Gemini API key is not configured; refusing to create an unverified reading"

    grouped = structured_findings.group_by { |finding| finding[:category] }
    korean = locale.to_s == "ko"
    core = structured_findings.first || {}
    {
      introduction: korean ? "이번 결과는 일주 #{core[:day_pillar] || "—"}, 가장 많은 오행 #{core[:dominant_element] || "—"}, 보완할 오행 #{core[:weak_element] || "—"}을 기준으로 읽었습니다. 어려운 용어보다 실제 생활에서 확인할 수 있는 행동으로 설명합니다." : "This reading uses your day pillar #{core[:day_pillar] || "—"}, strongest element #{core[:dominant_element] || "—"}, and element to support #{core[:weak_element] || "—"}. Treat it as practical reflection, not a verdict about fate.",
      sections: report_schema.filter_map do |category|
        finding = grouped[category]&.first
        if finding
          { title: korean ? korean_title(category) : (finding[:title] || category), body: korean ? korean_body(finding) : finding[:text], takeaway: korean ? engine_takeaway(finding) : "A reflection: #{finding[:takeaway]}" }
        end
      end,
      disclaimer: korean ? "사주는 전통 문화적 해석 체계입니다. 이 리포트는 자기 성찰과 참고를 위한 것이며 의학·법률·재정 또는 전문적 조언이나 미래 결과의 보장이 아닙니다." : "Saju is a traditional cultural interpretation system. This reading is for reflection, not a prediction or medical, legal, financial, or professional advice."
    }
  end

  def self.generate_with_gemini(findings, report_schema:, locale:)
    model = ENV.fetch("GEMINI_MODEL", "gemini-2.5-flash-lite")
    uri = URI("https://generativelanguage.googleapis.com/v1beta/models/#{model}:generateContent")
    uri.query = URI.encode_www_form(key: ENV.fetch("GEMINI_API_KEY"))
    prompt = <<~PROMPT
      You are the writer for a Korean/English webtoon-style Saju reading.
      The Four Pillars and fortune values below are already calculated. Do not recalculate them,
      invent facts, or use a generic horoscope. Write a distinct, concrete explanation for this
      exact person. Use the calculated values in every relevant section. Explain traditional terms
      in simple language, give concrete details rather than vague personality adjectives, and avoid
      deterministic claims about health, death, money, law, or guaranteed future events.
      Do not fill space with poetic metaphors, generic encouragement, or advice that could apply to
      anyone. Every section must connect at least three exact values from its finding to one concrete
      example involving work, money, relationships, schedule, or daily habits. If a value is absent,
      say that it is not calculated instead of inventing an interpretation.

      Each section body must be substantial: write 3 or 4 short paragraphs, at least 250 Korean
      characters (or 180 English words) total. Paragraph 1 must name the exact calculated evidence;
      paragraph 2 must explain it in ordinary language; paragraph 3 must show a realistic situation;
      paragraph 4, when useful, must explain a limitation or contrasting possibility. Each takeaway
      must contain two specific actions, a time frame, and a measurable completion condition. Do not
      repeat the same sentence pattern across sections or use empty advice such as “trust yourself,”
      “stay balanced,” or “be open.”

      Return ONLY valid JSON with this shape:
      {"introduction":"...","sections":[{"title":"...","body":"...","takeaway":"..."}],"disclaimer":"..."}
      There must be exactly #{report_schema.length} sections, in this order: #{report_schema.join(" | ")}.
      Locale: #{locale}
      #{locale.to_s == "ko" ? "한국어 규칙: 제목·본문·실천 포인트·소개·주의문을 모두 자연스러운 한국어로만 작성하세요. 영어 문장이나 영어 제목을 섞지 마세요." : "English rules: write every title, paragraph, takeaway, introduction, and disclaimer in natural English only."}
      Calculated findings:
      #{JSON.generate(findings)}
    PROMPT
    request = Net::HTTP::Post.new(uri)
    request["Content-Type"] = "application/json"
    request.body = JSON.generate({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.9, maxOutputTokens: 9000 } })
    response = Net::HTTP.start(uri.host, uri.port, use_ssl: true, open_timeout: 5, read_timeout: 30) { |http| http.request(request) }
    raise "Gemini API request failed (#{response.code})" unless response.is_a?(Net::HTTPSuccess)

    text = JSON.parse(response.body).dig("candidates", 0, "content", "parts", 0, "text").to_s
    parsed = JSON.parse(text)
    sections = Array(parsed["sections"])
    korean_output = locale.to_s == "ko"
    valid_language = sections.all? do |section|
      values = [section["title"], section["body"], section["takeaway"]].map(&:to_s)
      korean_output ? values.all? { |value| value.match?(/[가-힣]/) && !value.match?(/[A-Za-z]{2,}/) } : values.all? { |value| !value.match?(/[가-힣]/) }
    end
    raise "Gemini returned an incomplete or wrong-language reading" unless sections.length == report_schema.length && sections.all? { |section| section["body"].to_s.length >= 180 && section["takeaway"].to_s.length >= 30 } && valid_language

    { introduction: parsed["introduction"].to_s, sections: sections.each_with_index.map { |section, index| { title: korean_output ? korean_title(report_schema[index]) : section["title"].to_s, body: section["body"].to_s, takeaway: section["takeaway"].to_s } }, disclaimer: parsed["disclaimer"].to_s }
  rescue JSON::ParserError, Net::OpenTimeout, Net::ReadTimeout, SocketError, RuntimeError => error
    Rails.logger.warn("Gemini reading unavailable: #{error.class}")
    raise "Gemini reading failed; refusing to create an unverified reading"
  end

  def self.fallback_report(findings, report_schema:, locale:)
    grouped = findings.group_by { |finding| finding[:category] }
    korean = locale.to_s == "ko"
    { introduction: korean ? "계산된 사주 데이터를 바탕으로 작성한 리딩입니다." : "This reading is based on your calculated Saju data.", sections: report_schema.filter_map { |category| finding = grouped[category]&.first; finding && { title: korean ? korean_title(category) : (finding[:title] || category), body: korean ? data_driven_korean_body(finding) : finding[:text], takeaway: korean ? engine_takeaway(finding) : "A reflection: #{finding[:takeaway]}" } }, disclaimer: korean ? "사주는 전통 문화적 해석 체계이며 자기 성찰을 위한 참고 자료입니다." : "Saju is a traditional cultural interpretation system for reflection." }
  end

  def self.korean_title(category)
    {
      "About Saju" => "사주에 대하여", "My Four Pillars" => "나의 사주팔자", "Day Pillar Personality" => "일주로 보는 나의 성격",
      "Ten Gods" => "십성 분석", "Twelve Fortunes" => "십이운성 분석", "Sinsal & Gwiin" => "십신살 및 귀인 분석",
      "Love & Marriage" => "연애운 및 결혼운 분석", "Wealth" => "재물운 분석", "Career" => "직업운 분석", "Health" => "건강운 분석",
      "My Major Luck" => "나의 대운", "Six-Year Flow" => "나의 6년간 연운", "Monthly Flow" => "나의 월운",
      "Core nature" => "핵심 기질", "Strengths" => "타고난 강점", "Relationships" => "관계의 방식", "Work & talent" => "일과 재능", "Decision style" => "결정의 방식", "Life rhythm" => "삶의 리듬", "Balanced summary" => "균형 잡힌 요약"
    }[category] || category
  end

  # Do not reuse a generic reading: every paragraph is assembled from the
  # values calculated for this specific chart.
  def self.data_driven_korean_body(finding)
    id = finding[:id]
    day = finding[:day_pillar].presence || "—"
    element = finding[:day_element].presence || "—"
    yin_yang = finding[:day_yin_yang].presence || "—"
    dominant = finding[:dominant_element].to_s.presence || "—"
    weak = finding[:weak_element].to_s.presence || "—"
    counts = finding[:wuxing_counts].presence || "계산값 없음"
    score = finding[:strength_score].presence || "—"
    yongsin = finding[:yongsin].presence || "—"
    gods = finding[:ten_gods].presence || "기록 없음"
    branches = finding[:branch_summary].to_s.sub(/[.。]\z/, "").sub(/없습니다\z/, "없음").sub(/입니다\z/, "").presence || "두드러진 지지 관계 없음"
    luck = finding[:luck_text].presence || "대운 데이터 없음"
    element_object = { "목" => "목을", "화" => "화를", "토" => "토를", "금" => "금을", "수" => "수를" }
    element_and = { "목" => "목과", "화" => "화와", "토" => "토와", "금" => "금과", "수" => "수와" }
    dominant_object = element_object[dominant] || "#{dominant}을"
    weak_object = element_object[weak] || "#{weak}을"
    yongsin_and = element_and[yongsin] || "#{yongsin}과"

    case id
    when "day-nature"
      "일주는 #{day}, 일간은 #{element}(#{yin_yang})이며 강약 점수는 #{score}입니다. 이 조합은 ‘성격이 어떻다’는 단정이 아니라, 에너지를 쓰는 출발점을 보여줍니다. 현재 할 일에서 가장 먼저 확인할 기준을 하나 정하고, 그 기준이 맞으면 바로 다음 행동으로 넘어가세요."
    when "balance"
      "이 명식의 오행 분포는 #{counts}입니다. 따라서 이 사람에게서 가장 눈에 띄는 축은 #{dominant}이고, 상대적으로 비어 있는 축은 #{weak}입니다. #{dominant_object} 활용할 때는 이미 익숙한 방식의 일을 맡기고, #{weak_object} ‘부족한 성격’이 아니라 새로운 행동을 추가하는 연습으로 해석합니다."
    when "relationships"
      "관계 계산에 나타난 십성은 #{gods}이며, 지지 관계는 #{branches}입니다. 이 조합을 상대를 판단하는 등급으로 쓰지 말고, 실제 대화에서 반복되는 반응과 대조하세요. 답장·약속·거리감처럼 확인 가능한 사건을 한 가지 골라 추측 대신 질문으로 확인하는 것이 이 결과를 쓰는 방법입니다."
    when "work"
      "이 차트에서 보완 기준으로 계산된 용신은 #{yongsin}입니다. 용신은 직업명이 아니라, 일간 #{element}의 힘을 어떤 환경에서 조절할지 보는 값입니다. 업무에 적용할 때는 #{yongsin_and} 연결되는 조건을 하나만 정해 30분 동안 시험하고, 집중도나 결과가 실제로 달라졌는지 기록하세요."
    when "decision"
      "현재 계산값은 중심 기운 #{element}, 전체 분포의 우세 기운 #{dominant}, 상대적으로 적은 기운 #{weak}입니다. 결정을 내릴 때 익숙한 선택 하나와 균형을 보완하는 선택 하나를 나란히 적으면, ‘편해서 고른 것’과 ‘필요해서 고른 것’을 구분할 수 있습니다."
    when "rhythm"
      "계산된 대운은 #{luck}입니다. 여기서 특정 사건을 예언하지 않고, 각 구간의 시작 나이와 기둥이 바뀌는 지점을 기준으로 계획을 나눕니다. 지금 나이에 해당하는 구간에서 늘릴 것 하나, 줄일 것 하나를 실제 일정에 넣어 결과를 확인하세요."
    when "summary"
      "이 리딩의 개인 데이터는 일주 #{day}, 일간 #{element}, 오행 #{counts}, 강약 점수 #{score}, 용신 #{yongsin}입니다. 이 값들이 가리키는 것은 고정된 운명이 아니라 현재의 선택 패턴입니다. 특히 #{dominant_object} 쓰는 방식과 #{weak_object} 보완하는 방식을 한 주 동안 비교해 본 뒤, 맞지 않는 해석은 버리세요."
    else
      finding[:text]
    end
  end

  def self.korean_body(finding)
    return data_driven_korean_body(finding)
    texts = {
      "day-nature" => "일주가 보여주는 당신의 중심은 차분하고 사려 깊은 리듬을 지닙니다. 상황을 먼저 관찰한 뒤 자신의 입장을 드러내는 편일 수 있습니다. 이 멈춤은 우유부단함이 아니라, 확신을 가지고 움직이기 위해 세부를 모으는 방식입니다.",
      "balance" => "복잡한 순간에 패턴을 빠르게 알아차리고 질서를 만드는 힘이 있습니다. 흩어진 대화에 구조를 부여하거나 긴 호흡의 관점을 제시하는 역할을 맡기 쉽습니다. 섬세함에 반복 가능한 시스템을 더할 때 강점이 커집니다.",
      "relationships" => "화려한 표현보다 약속을 지키고 작은 디테일을 기억하는 행동에서 신뢰를 느낍니다. 미묘한 분위기 변화를 잘 감지하기 때문에, 혼자 추측을 키우기보다 필요한 마음을 일찍 말하는 것이 관계를 편안하게 합니다.",
      "work" => "직관이 분명한 계획과 만날 때 최고의 판단을 합니다. 맥락 없이 반복하는 일보다 사람·해석·기획·전략이 연결되는 환경에서 재능이 살아납니다. 아이디어에 기한과 순서를 부여하면 완성도가 높아집니다.",
      "decision" => "겉으로 멋져 보이는 선택보다 내면에서 앞뒤가 맞는 선택을 찾습니다. 망설임이 진짜 신호인지, 누군가를 실망시키고 싶지 않은 마음인지 구분하면 판단이 빨라집니다.",
      "rhythm" => "당신은 모으고, 정리하고, 때가 되면 결단하는 리듬을 가질 수 있습니다. 눈에 보이는 움직임이 없다고 성장이 멈춘 것은 아닙니다. 회복의 시간이 끝나면 작은 행동으로 다시 세상과 연결해 주세요.",
      "summary" => "이 리딩은 고정된 이름표가 아니라 재능과 경계가 만나는 방식을 살피는 언어입니다. 세심함은 표현될 때 안내가 되고, 감수성은 경계가 있을 때 분별력이 됩니다. 공감되는 부분은 간직하고 그렇지 않은 부분은 자신의 경험으로 다시 확인하세요.",
      "method" => "이 리딩은 절기 기준의 표준 방법론에 따른 전통 문화적 해석입니다. 건강·죽음·법률 결과·재정 결과를 단정하지 않으며, 삶의 선택을 대신하지 않습니다."
    }
    dynamic = {
      "day-nature" => "당신의 중심 기운은 #{finding[:day_element]}이고, 계산된 일주는 #{finding[:day_pillar]}입니다. 쉽게 말하면 일을 시작하기 전에 상황을 살피고 ‘이게 맞는가’를 확인한 뒤 움직이는 스타일로 볼 수 있습니다. 예를 들어 회의에서 바로 말하기보다 다른 사람의 의견을 들은 후 핵심을 정리해 말할 때 강점이 드러날 수 있습니다. 다만 생각이 길어지면 기회를 놓칠 수 있으니, 확인할 기준을 세 가지로 줄여 보세요.",
      "balance" => "오행을 세어 보니 #{finding[:dominant_element]} 기운이 가장 많고, #{finding[:weak_element]} 기운이 가장 적습니다. 이것은 ‘좋다·나쁘다’가 아니라 이미 편하게 쓰는 능력과 연습이 필요한 부분을 나누어 본 것입니다. 예를 들어 강한 기운은 익숙한 일 처리 방식으로 활용하고, 부족한 기운은 알림 설정·짧은 대화·주간 계획처럼 눈에 보이는 습관으로 보완할 수 있습니다. 생활 속에서 하나씩 시험해 보세요.",
      "relationships" => "계산된 관계 신호는 #{finding[:ten_gods]}입니다. 이 숫자와 용어는 사람을 평가하는 등급이 아니라, 관계에서 어떤 반응을 자주 보일 수 있는지 살펴보는 참고값입니다. 상대가 답장을 늦게 했을 때 혼자 ‘나를 싫어하나?’라고 결론내리기보다 ‘이번 주에 이야기할 시간 있어?’라고 직접 묻는 식이 더 잘 맞습니다. 추측을 확인 질문으로 바꾸는 것이 핵심입니다.",
      "work" => "fortuneteller가 찾은 용신은 #{finding[:yongsin]}입니다. 용신은 ‘당신에게 맞는 직업명’이 아니라, 일상에서 부족한 균형을 보완하는 방향을 뜻하는 참고값입니다. 따라서 직업을 바꾸라는 뜻이 아니라, 업무를 할 때 필요한 환경이나 습관을 찾으라는 의미에 가깝습니다. 예를 들어 집중 시간이 부족하다면 조용한 시간대를 고정하고, 아이디어가 흩어진다면 마감일과 다음 행동을 먼저 적어 보세요.",
      "decision" => "#{finding[:dominant_element]} 기운은 이미 익숙하게 잘 쓰는 힘이고, #{finding[:weak_element]} 기운은 의식적으로 보완할 부분입니다. 선택 앞에서 익숙한 방법만 고르면 당장은 편하지만 같은 문제가 반복될 수 있습니다. 두 선택지를 적은 뒤 ‘내가 잘하는 방식’과 ‘새로 보완할 부분’을 각각 한 줄씩 써 보면 판단이 쉬워집니다. 마지막에는 확인 가능한 사실 하나를 확인하고 결정하세요.",
      "rhythm" => "오행 분포와 대운은 미래를 확정하는 예언표가 아니라, 지금 내 속도를 점검하는 참고 자료입니다. 계속 밀어붙여야 하는 시기인지, 일을 줄이고 정리해야 하는 시기인지 생각하는 데 사용하세요. 예를 들어 이번 주에 할 일을 열 개에서 세 개로 줄이거나, 미뤄 둔 연락 하나를 먼저 보내는 식으로 작게 적용할 수 있습니다. 실행한 뒤 실제 결과가 어땠는지 기록해 보세요.",
      "summary" => "이번 결과의 핵심은 일주 #{finding[:day_pillar]}, 가장 많은 오행 #{finding[:dominant_element]}, 보완할 오행 #{finding[:weak_element]}, 용신 #{finding[:yongsin]}입니다. 한 문장으로 정리하면 ‘내가 익숙한 강점은 활용하고, 부족한 부분은 작은 습관으로 채워 보라’는 뜻입니다. 이 설명을 정답처럼 믿기보다, 이번 주의 일·관계·결정 중 한 곳에 적용하고 실제로 도움이 됐는지 확인해 보세요.",
      "method" => "manseryeok으로 네 기둥과 오행을 계산하고, fortuneteller로 용신과 종합 운세를 보강했습니다. 사주는 전통적 해석 체계이므로 중요한 판단은 현실 정보와 자신의 판단을 우선하세요."
    }[finding[:id]]
    dominant_element = finding[:dominant_element].to_s
    weak_element = finding[:weak_element].to_s
    dominant_and = { "목" => "목과", "화" => "화와", "토" => "토와", "금" => "금과", "수" => "수와" }[dominant_element] || "#{dominant_element}과"
    if finding[:id] == "balance"
      dynamic = "오행 개수는 #{finding[:wuxing_counts] || "계산값 확인 필요"}입니다. 일간 #{finding[:day_element]}은 나를 나타내는 중심 기운이고, 전체 분포에서는 #{dominant_and} 가장 적은 #{finding[:weak_element]}의 차이를 봅니다. 많은 기운은 익숙한 방식으로 활용하고, 적은 기운은 평소와 다른 행동을 하루 10분씩 연습하는 방향으로 읽습니다."
      return dynamic
    elsif finding[:id] == "decision"
      dynamic = "#{finding[:dominant_element]} 기운은 익숙하게 잘 쓰는 힘이고, #{finding[:weak_element]} 기운은 의식적으로 연습할 부분입니다. 부족한 사람이라는 뜻이 아니라, 선택할 때 다른 행동을 하나 더해 보라는 뜻입니다."
    end
    strength_score = finding[:strength_score].to_i
    dominant_element = finding[:dominant_element].to_s
    weak_element = finding[:weak_element].to_s
    element_subject = { "목" => "목이", "화" => "화가", "토" => "토가", "금" => "금이", "수" => "수가" }
    element_topic = { "목" => "목은", "화" => "화는", "토" => "토는", "금" => "금은", "수" => "수는" }
    element_object = { "목" => "목을", "화" => "화를", "토" => "토를", "금" => "금을", "수" => "수를" }
    element_and = { "목" => "목과", "화" => "화와", "토" => "토와", "금" => "금과", "수" => "수와" }
    dominant_subject = element_subject[dominant_element] || "#{dominant_element}이"
    weak_object = element_object[weak_element] || "#{weak_element}을"
    dominant_and = element_and[dominant_element] || "#{dominant_element}과"
    day_guidance = strength_score >= 70 ? "에너지가 충분한 편이라 시작한 일을 끝까지 밀어붙이는 힘이 장점입니다. 다만 한 번에 너무 많이 맡지 않도록 우선순위를 먼저 정하세요." : strength_score <= 40 ? "에너지를 한곳에 모아 쓰는 편이 더 유리합니다. 중요한 일 하나를 먼저 끝낸 뒤 다음 일로 넘어가는 방식이 잘 맞습니다." : "상황에 따라 속도를 조절할 수 있는 편입니다. 일정과 휴식 시간을 함께 정해 두면 꾸준함이 살아납니다."
    balance_guidance = case dominant_element
      when "토" then "토가 많은 분포는 정리·관리·끝까지 책임지는 방식으로 드러나기 쉽습니다. 반대로 #{weak_object} 보완하려면 혼자 처리하기 전에 의견을 한 번 묻는 행동부터 시험해 보세요."
      when "금" then "금이 많은 분포는 기준을 세우고 잘못된 점을 바로잡는 방식으로 드러나기 쉽습니다. 반대로 #{weak_object} 보완하려면 결론을 내리기 전에 상대의 사정을 한 가지 더 확인해 보세요."
      when "목" then "목이 많은 분포는 새 계획을 세우고 성장 기회를 찾는 방식으로 드러나기 쉽습니다. 반대로 #{weak_object} 보완하려면 시작한 일을 마무리할 날짜를 정해 보세요."
      when "화" then "화가 많은 분포는 사람 앞에서 표현하고 분위기를 움직이는 방식으로 드러나기 쉽습니다. 반대로 #{weak_object} 보완하려면 말하기 전에 핵심을 한 문장으로 적어 보세요."
      else "#{dominant_subject} 많은 분포는 익숙한 방식이 분명하다는 뜻입니다. 반대로 #{weak_object} 보완하려면 평소와 다른 행동을 하루 10분만 시도해 보세요."
    end
    detailed = {
      "day-nature" => "계산된 일주는 #{finding[:day_pillar]}이고, 중심 기운은 #{finding[:day_element]}입니다. 일간 강약은 #{finding[:strength_level] || "중간"} 수준(점수 #{finding[:strength_score] || "—"})으로 계산되었습니다. #{day_guidance}",
      "balance" => "오행 개수는 #{finding[:wuxing_counts] || "계산값 확인 필요"}입니다. 가장 많은 #{dominant_and} 가장 적은 #{finding[:weak_element]}의 차이를 이렇게 읽을 수 있습니다. #{balance_guidance}",
      "relationships" => "십성 분포는 #{finding[:ten_gods]}이고, 지지 관계는 #{finding[:branch_summary] || "특별한 관계가 두드러지지 않음"}. 관계를 운명처럼 단정하지 말고, 반복되는 갈등이 있다면 추측 대신 사실과 요청을 나누어 말해 보세요.",
      "work" => "용신은 #{finding[:yongsin]}이며, 그 이유는 ‘#{finding[:yongsin_reasoning] || "전체 균형을 보완하는 방향"}’입니다. 이것은 직업을 정하는 답이 아니라, 업무에서 부족한 조건을 보완하라는 뜻입니다. 집중이 어렵다면 방해 없는 30분을 만들고, 일이 흩어진다면 다음 행동을 한 줄로 남겨 보세요.",
      "rhythm" => "대운 흐름은 #{finding[:luck_text].presence || "계산된 시기 흐름"}입니다. 각 나이는 사건을 확정하는 예언이 아니라, 그 시기에 어떤 선택을 점검할지 보는 구간입니다. 현재 나이와 가까운 구간을 골라 일을 넓힐지, 정리할지, 배울지 현실 상황과 함께 판단하세요.",
      "summary" => "이번 해석은 일주 #{finding[:day_pillar]}, 오행 개수(#{finding[:wuxing_counts]}), 일간 강약 #{finding[:strength_score] || "—"}, 용신 값은 #{finding[:yongsin]}입니다. 각 값은 정답이 아니라 ‘내가 어떤 상황에서 힘이 나고 무엇을 연습할지’를 구체적으로 묻기 위한 자료입니다."
    }
    dynamic = detailed[finding[:id]] || dynamic
    dynamic || texts[finding[:id]] || finding[:text]
  end

  # Detailed data-first fallback used when the model is unavailable or its
  # response fails the language/quality checks.
  def self.data_driven_korean_body(finding)
    day = finding[:day_pillar].presence || "—"
    element = finding[:day_element].presence || "—"
    yin_yang = finding[:day_yin_yang].presence || "—"
    counts = finding[:wuxing_counts].presence || "계산값 없음"
    yongsin = finding[:yongsin].presence || "—"
    score = finding[:strength_score].presence || "—"
    gods = finding[:ten_gods].presence || "확인된 십성 없음"
    sinsals = finding[:sin_sals].presence || "확인된 신살 없음"
    detail = ->(key) { (finding[key].presence || "전용 계산값 없음").to_s.sub(/[.。]\z/, "") }
    case finding[:id]
    when "about-saju"
      "사주는 생년월일과 출생 시간을 네 기둥으로 바꾸고, 그 안의 오행과 십성을 함께 읽는 전통 해석입니다. 이 결과의 중심 자료는 일주 #{day}, 일간 #{element}(#{yin_yang}), 오행 분포 #{counts}입니다. 따라서 아래 내용은 ‘무조건 이런 사람’이라는 판정이 아니라 이 계산값이 생활에서 어떤 선택 패턴으로 나타나는지 확인하는 안내입니다. 중요한 돈·건강·법률 결정은 현실 자료와 전문가 판단을 우선하세요."
    when "four-pillars"
      "당신의 네 기둥은 결과표의 년주·월주·일주·시주에 표시되어 있습니다. 그중 일주 #{day}는 자신을 읽는 중심 좌표이고, 나머지 기둥은 환경·사회적 역할·시간의 변화를 살피는 재료입니다. 표에서 각 기둥의 천간과 지지 아래에 표시된 오행을 함께 보세요. 오행 분포는 #{counts}이므로 뒤의 설명도 이 실제 분포를 근거로 읽어야 합니다."
    when "day-personality"
      "일주 #{day}, 일간 #{element}(#{yin_yang}), 강약 점수 #{score}가 이 장의 근거입니다. 쉽게 말하면 새로운 일을 만났을 때 무엇을 먼저 확인하고 에너지를 어떤 속도로 쓰는지 보는 값입니다. 일을 바로 시작하기보다 조건·순서·완료 기준을 먼저 정리하는 방식이 반복되는지 실제 일정에서 관찰해 보세요. 점수는 성격의 우열이 아니며, 자신의 경험과 다르면 그 해석은 적용하지 않아도 됩니다."
    when "ten-gods"
      "이 명식의 십성은 #{gods}입니다. 십성은 돈·표현·규칙·도움·경쟁 같은 삶의 역할을 분류하는 언어이지, 돈이나 성공을 보장하는 예언이 아닙니다. 예를 들어 정재는 수입을 약속하는 말이 아니라 예산·약속·결과물을 관리하는 장면과 연결해 확인해야 합니다. 결과표에서 같은 십성이 어느 기둥에 있는지 보고 실제로 반복되는 업무나 관계 역할 하나와 대조하세요."
    when "twelve-fortunes"
      "십이운성은 네 천간이 네 지지에서 어떤 단계에 있는지 보여주는 계산입니다. 이번 원국의 계산값은 #{finding[:twelve_fortunes].presence || '계산값 없음'}입니다. 장생은 무조건 좋고 쇠는 무조건 나쁘다는 식으로 읽지 않고, 시작·성장·전환·정리 중 지금 어떤 방식으로 힘을 써야 하는지 묻는 자료로 사용합니다. 이번 달 일정 하나를 골라 시작할지, 확장할지, 정리할지 실제 행동으로 확인하세요."
    when "sinsal-gwiin"
      "계산된 신살·귀인은 #{sinsals}입니다. 이는 특정 사건이나 만남을 보장하는 부적이 아니라, 도움·관계·이동·몰입처럼 특정 장면을 더 주의 깊게 관찰하라는 보조 신호입니다. 최근 도움을 준 사람, 주목을 받은 상황, 혼자 집중했던 일을 각각 하나씩 적어 보세요. 실제 경험과 맞을 때만 참고하고, 맞지 않으면 억지로 끼워 맞추지 않습니다."
    when "love-marriage"
      "연애·결혼 장은 일간 #{element}, 십성 #{gods}, 신살 #{sinsals}을 관계 상황에 적용한 해석입니다. 상대가 언제 나타나는지나 결혼 시점을 확정하는 내용이 아닙니다. 관계에서 중요한 약속·연락·생활 리듬 중 하나를 골라 상대에게 말로 확인하세요. 예를 들어 답장이 늦어 불안할 때 추측으로 결론 내리지 말고 ‘이번 주 언제 통화할 수 있어?’처럼 시간과 요청을 구체적으로 묻는 방식입니다."
    when "wealth"
      "재물 전용 계산 결과는 ‘#{detail.call(:wealth_detail)}’로 나옵니다. 원국 오행 분포는 #{counts}이고 용신 참고값은 #{yongsin}입니다. 이 값들은 수입이나 투자 수익을 보장하지 않고 돈을 관리할 때 점검할 방향을 보여줍니다. 실제 적용은 최근 7일 지출을 고정비·생활비·충동지출로 나누는 것입니다. 큰 지출은 24시간 보류하고 예산과 비교해야 이 해석이 실제 생활에 도움이 되는지 알 수 있습니다."
    when "career"
      "직업 전용 계산 결과는 ‘#{detail.call(:career_detail)}’로 나옵니다. 일간은 #{element}, 십성은 #{gods}, 용신 참고값은 #{yongsin}입니다. 이 세 가지를 합쳐 특정 직업명을 찍는 것이 아니라 성과가 나는 업무 조건을 찾습니다. 혼자 집중하는 시간, 사람과 조율하는 일, 마감과 기준 중 무엇이 필요한지 한 가지씩 확인하세요. 이번 주 같은 업무를 30분 집중 블록으로 시험하고 완료 결과를 기록하면 추상적인 적성보다 실제 적합도를 판단할 수 있습니다."
    when "health"
      "건강 전용 계산 결과는 ‘#{detail.call(:health_detail)}’로 나옵니다. 사주로 질병을 진단하거나 치료 결과를 예측할 수는 없습니다. 오행 #{counts}는 수면·식사·활동량을 점검하는 질문으로만 사용하세요. 일주일 동안 취침 시간과 가벼운 움직임을 기록하고, 통증이나 불편이 지속되면 사주가 아니라 의료 전문가의 진료를 기준으로 대응하세요."
    when "major-luck"
      "대운은 몇 년 단위의 큰 구간을 보는 시간표이며 전체 계산값은 #{finding[:luck_text].presence || '대운 데이터 없음'}입니다. 43세에서 끝나는 표가 아니라 뒤의 53세·63세 이후 구간도 이어집니다. 각 나이가 특정 사건을 보장하는 것은 아니므로 현재 구간의 기둥과 현실의 이직·사업·관계 변화를 함께 비교하세요. 다음 3개월에 늘릴 일 하나와 줄일 일 하나를 일정으로 정하는 방식이 정확한 활용입니다."
    when "six-year-flow"
      "6년 연운 계산값은 #{finding[:six_year_text].presence || '6년 데이터 없음'}입니다. 연도 이름만 보고 길흉을 단정하지 않고 매년 점검할 주제를 정하는 방식으로 읽습니다. 가까운 해의 목표를 자격증 1개, 저축률 10%, 월 2회의 만남처럼 숫자로 정하고 연말에 실제 결과와 비교하세요."
    when "monthly-flow"
      "월운 계산값은 #{finding[:monthly_text].presence || '월운 데이터 없음'}입니다. 매달 큰 사건을 예언하는 표가 아니라 월별 간지와 원국의 관계를 바탕으로 계획을 조정하는 참고표입니다. 계약·대화·지출·휴식 중 한 주제만 정하고 시작일과 확인 날짜를 캘린더에 넣으세요. 월말에 계획·실제 결과·달랐던 이유를 세 줄로 기록하면 다음 달 해석이 구체적으로 바뀝니다."
    else
      finding[:text].to_s
    end
  end

  def self.engine_takeaway(finding)
    messages = {
      "day-nature" => "실천 포인트: 오늘 결정을 미루고 있는 일 하나를 적고, 필요한 사실 세 가지만 확인한 뒤 오늘 안에 결정해 보세요.",
      "balance" => "실천 포인트: 이미 잘하는 일 하나는 계속 활용하고, 평소 미루는 행동 하나를 10분만 시도해 보세요. 예: 계획 세우기 30분 + 먼저 연락하기 1회.",
      "relationships" => "실천 포인트: 상대의 마음을 추측하고 있다면 오늘 ‘이번 주에 이야기할 시간 있어?’처럼 확인 질문을 한 번 해보세요.",
      "work" => "실천 포인트: 해야 할 일 하나를 정해 30분 일정에 넣고, 끝나기 전에 다음에 할 일을 한 줄로 적어 보세요.",
      "decision" => "실천 포인트: 선택지 두 개의 장점과 걱정을 각각 한 줄씩 쓰고, 확인할 수 있는 사실 하나를 확인한 뒤 결정해 보세요.",
      "rhythm" => "실천 포인트: 이번 주 할 일을 세 개만 남기고, 미뤄 둔 연락이나 일을 하나 처리한 뒤 내 속도가 적당했는지 기록해 보세요.",
      "summary" => "실천 포인트: 오늘·이번 주·이번 달 중 하나를 골라, 이 리포트에서 가장 와닿는 조언 한 가지를 실제 행동으로 옮겨 보세요.",
      "method" => "실천 포인트: 해석은 참고로 사용하고, 중요한 결정은 현실 정보와 자신의 판단으로 내려 보세요."
    }
    messages[finding[:id]] || "실천 포인트: 이 장의 내용을 이번 달 실제 일정 하나에 연결하고, 정한 날짜에 결과를 확인해 보세요."
  end

  def self.korean_takeaway(finding)
    takeaways = {
      "day-nature" => "조용히 생각할 시간을 먼저 확보해 보세요. 바깥이 분주해지기 전, 가장 선명한 당신이 나타납니다.",
      "balance" => "눈에 보이는 패턴을 한 문장으로 이름 붙이고, 오늘 실행할 작은 단계로 바꿔 보세요.",
      "relationships" => "마음이 커지기 전에 필요한 것을 부드럽게 말해 보세요. 작은 솔직함이 큰 오해를 막습니다.",
      "work" => "직관이 움직일 수 있는 틀을 만들되, 끝낼 수 있을 만큼 구체적인 기한도 함께 정해 보세요.",
      "decision" => "망설임의 이유가 진짜 신호인지, 누군가를 실망시키기 싫은 마음인지 적어 보세요.",
      "rhythm" => "회복이 끝났다는 신호가 오면 아주 작은 행동 하나로 다시 세상과 연결해 보세요.",
      "summary" => "세심함은 안내로, 감수성은 분별력으로 표현해 보세요. 공감되는 부분만 자신의 경험과 함께 간직하세요.",
      "method" => "전통적 해석은 참고의 언어로만 사용하고, 중요한 삶의 결정은 현실의 정보와 자신의 판단으로 내려 보세요."
    }
    "실천 포인트: #{takeaways[finding[:id]] || finding[:takeaway]}"
  end
end
