class ReadingsController < ApplicationController
  require "uri"
  require "date"
  require "time"
  REPORT_SCHEMA = [
    "About Saju", "My Four Pillars", "Day Pillar Personality", "Ten Gods", "Twelve Fortunes",
    "Sinsal & Gwiin", "Love & Marriage", "Wealth", "Career", "Health", "My Major Luck",
    "Six-Year Flow", "Monthly Flow"
  ].freeze
  REPORT_VERSION = "2026-08-30-13-chapters-v2".freeze

  def new; end

  def review
    @input = normalized_input
    render_invalid_input unless valid_input?
  end

  def generate
    @input = normalized_input
    return render_invalid_input unless valid_input?
    return render_mailer_not_configured unless mailer_configured?

    begin
      chart = SajuEngine.calculate(@input)
      findings = InterpretationRules.findings(chart)
      report = AiProvider.generate_report(findings, report_schema: REPORT_SCHEMA, locale: current_locale.to_s, model_policy: "default")
      report[:version] = REPORT_VERSION
      pdf = SajuPdfGenerator.render(chart, report, locale: current_locale.to_s)
      ReadingMailer.with(
        to: @input[:email],
        report: report,
        pdf: pdf,
        locale: current_locale.to_s
      ).reading_email.deliver_now
    rescue StandardError => error
      Rails.logger.error("SAJU email delivery failed: #{error.class}: #{error.message}")
      @input_error = current_locale == :ko ? "검증된 Gemini 해석을 만들지 못했습니다. API 상태를 확인한 뒤 다시 시도해 주세요. 임의의 결과는 표시하지 않았습니다." : "We could not create a verified Gemini reading. Check the API status and try again. No invented result was shown."
      return render :new, status: :service_unavailable
    end
    token = SecureRandom.urlsafe_base64(32)
    Rails.cache.write("saju-report:#{token}", { chart: chart, report: report }, expires_in: 15.minutes)
    redirect_to reading_report_path(token, locale: current_locale)
  end

  def report
    response.headers["X-Robots-Tag"] = "noindex, nofollow"
    payload = Rails.cache.read("saju-report:#{params[:token]}")
    return render :expired, status: :gone unless payload
    Rails.cache.delete("saju-report:#{params[:token]}")
    @chart, @report = payload.values_at(:chart, :report)
    render :expired, status: :gone if @report[:version] != REPORT_VERSION
  end

  private

  def normalized_input
    input = params.permit(:name, :email, :birth_date, :calendar_birth_date, :birth_time, :picker_birth_time, :birthplace, :timezone, :gender, :calendar, :is_leap_month, :locale).to_h.symbolize_keys
    input[:calendar] = %w[solar lunar].include?(input[:calendar].to_s) ? input[:calendar].to_s : "solar"
    input[:is_leap_month] = ActiveModel::Type::Boolean.new.cast(input[:is_leap_month])
    raw_date = input[:birth_date].presence || input[:calendar_birth_date]
    raw_time = input[:birth_time].presence || input[:picker_birth_time]
    input[:birth_date] = normalize_date(raw_date) || raw_date.to_s.strip.presence
    input[:birth_time] = normalize_time(raw_time) || raw_time.to_s.strip.presence
    input
  end

  def normalize_date(value)
    return if value.blank?
    raw = value.to_s.strip
    Date.strptime(raw, "%Y-%m-%d").iso8601
  rescue Date::Error
    begin
      Date.strptime(raw.tr(".", "/").tr("-", "/"), "%m/%d/%Y").iso8601
    rescue Date::Error
      nil
    end
  end

  def normalize_time(value)
    return if value.blank?
    raw = value.to_s.strip.upcase.gsub(/\s+/, " ")
    raw = raw.gsub("오전", "AM").gsub("오후", "PM")
    raw = raw.gsub(/(\d{1,2})\s*시(?:\s*(\d{1,2})\s*분?)?/) { format("%<hour>s:%<minute>02d", hour: Regexp.last_match(1), minute: (Regexp.last_match(2) || "0").to_i) }
    raw = raw.sub(/\A(AM|PM)\s+(.+)\z/, '\\2 \\1')
    [ "%I:%M %p", "%I:%M%p", "%I %p", "%I.%M %p", "%H:%M", "%H.%M" ].each do |time_format|
      return Time.strptime(raw, time_format).strftime("%H:%M")
    rescue ArgumentError
      next
    end
    nil
  end

  def render_invalid_input
    @input_error = current_locale == :ko ? "이메일, 생년월일, 출생지, 출생 시간과 성별을 올바르게 입력해 주세요." : "Please enter a valid email, birth date, birthplace, birth time, and gender."
    render :new, status: :unprocessable_entity
  end

  def render_mailer_not_configured
    @input_error = current_locale == :ko ? "PDF를 보낼 메일 서버가 아직 연결되지 않았습니다. 운영자에게 SMTP 설정을 요청해 주세요." : "PDF email delivery is not configured yet. Please ask the site administrator to configure SMTP."
    render :new, status: :service_unavailable
  end

  def mailer_configured?
    ENV["SMTP_USERNAME"].present? && ENV["SMTP_PASSWORD"].present? && ENV["MAILER_FROM"].present?
  end

  def valid_input?
    @input[:birth_date].present? && @input[:birth_time].present? && @input[:birthplace].present? && %w[male female].include?(@input[:gender].to_s) && @input[:email].to_s.match?(URI::MailTo::EMAIL_REGEXP)
  end
end
