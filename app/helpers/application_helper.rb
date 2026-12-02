require "date"
require "time"

module ApplicationHelper
  def day_boundary_label(value)
    korean = I18n.locale == :ko
    {
      "midnight" => korean ? "자정" : "Midnight",
      "jasi" => korean ? "자시" : "Zi hour",
      "splitJasi" => korean ? "조자시" : "Split zi"
    }[value.to_s] || value.to_s
  end

  def status_failure_message(code)
    korean = I18n.locale == :ko
    {
      "pillar_mismatch" => korean ? "표시되는 사주와 해석에 쓸 사주가 같지 않아 리딩을 만들지 않았습니다." : "The reading was not created because the interpretation did not match the displayed pillars.",
      "daylight_saving" => korean ? "선택한 시간대에 없는 시각입니다. 서머타임으로 건너뛴 시간일 수 있습니다." : "That clock time does not exist in the selected time zone. It may fall in a daylight-saving gap.",
      "invalid_input" => korean ? "출생 정보를 다시 확인해 주세요." : "Please check the birth details and try again.",
      "pdf" => korean ? "PDF를 만들지 못했습니다. reportlab과 한글 TrueType 폰트(fonts-nanum)를 확인해 주세요." : "The PDF could not be created. Check that reportlab and a Korean TrueType font are installed.",
      "missing_request" => korean ? "요청 시간이 지나 리딩을 만들지 못했습니다. 다시 입력해 주세요." : "This request expired before the reading was created. Please start again.",
      "delivery" => korean ? "리딩을 완성하지 못했습니다. 잠시 뒤 다시 시도해 주세요." : "The reading could not be finished. Please try again in a moment."
    }[code.to_s] || (korean ? "리딩을 완성하지 못했습니다. 잠시 뒤 다시 시도해 주세요." : "The reading could not be finished. Please try again in a moment.")
  end

  def normalized_date_value(value)
    return if value.blank?

    Date.parse(value.to_s).iso8601
  rescue Date::Error
    nil
  end

  def normalized_time_value(value)
    return if value.blank?

    raw = value.to_s.strip.upcase.gsub(/\s+/, " ")
    [ "%H:%M", "%I:%M %p", "%I:%M%p", "%H.%M" ].each do |format|
      return Time.strptime(raw, format).strftime("%H:%M")
    rescue ArgumentError
      next
    end
    nil
  end
end
