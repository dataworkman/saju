require "date"
require "json"
require "open3"
require "time"
require "tzinfo"

class SajuEngine
  ENGINE_VERSION = "manseryeok-2.0.0"
  METHODOLOGY_VERSION = "kasi-solar-terms-v2"
  FORTUNE_ENGINE_VERSION = "fortuneteller@github:hjsh200219/fortuneteller"
  VALID_GENDERS = %w[male female].freeze

  def self.calculate(input)
    date = Date.iso8601(input.fetch(:birth_date).to_s)
    calendar = input[:calendar].presence || "solar"
    gender = normalize_gender(input[:gender])
    timezone = normalize_timezone(input[:timezone])
    time = parse_birth_time(input.fetch(:birth_time))
    birth_city = input[:birthplace].to_s
    payload = { year: date.year, month: date.month, day: date.day, hour: time.hour, minute: time.min, calendar: calendar, is_leap_month: input[:is_leap_month] == true, birth_city: birth_city, timezone: timezone, gender: gender }
    stdout, stderr, status = Open3.capture3("node", Rails.root.join("script/calculate_saju.mjs").to_s, stdin_data: JSON.generate(payload))
    raise ArgumentError, stderr.presence || "Saju calculation failed" unless status.success?

        chart = JSON.parse(stdout).deep_symbolize_keys
        fortune_stdout, fortune_stderr, fortune_status = Open3.capture3(
          "node", Rails.root.join("script/fortuneteller_adapter.mjs").to_s,
          stdin_data: JSON.generate(
            birth_date: date.iso8601,
            birth_time: format("%<hour>02d:%<minute>02d", hour: time.hour, minute: time.min),
            gender: gender,
            birth_city: chart.dig(:calculation_trace, :resolved_city).presence || birth_city.split(/[ ,，]/).first.presence || "서울",
            calendar: calendar,
            is_leap_month: input[:is_leap_month] == true
          )
        )
        raise ArgumentError, fortune_stderr.presence || "Fortune analysis failed" unless fortune_status.success?

        chart.merge(
          fortune_analysis: JSON.parse(fortune_stdout).deep_symbolize_keys,
          engine_version: ENGINE_VERSION,
          fortune_engine_version: FORTUNE_ENGINE_VERSION,
          methodology_version: METHODOLOGY_VERSION,
          normalized_input: {
            birth_date: date.iso8601,
            birth_time: format("%<hour>02d:%<minute>02d", hour: time.hour, minute: time.min),
            calendar: calendar,
            is_leap_month: input[:is_leap_month] == true,
            birthplace: birth_city,
            timezone: timezone,
            gender: gender
          }
        )
  rescue Date::Error, ArgumentError => error
    raise ArgumentError, "Invalid birth information: #{error.message}"
  end

  def self.normalize_gender(value)
    gender = value.to_s.strip
    return gender if VALID_GENDERS.include?(gender)

    raise ArgumentError, "gender must be male or female for luck-cycle calculation"
  end

  def self.normalize_timezone(value)
    timezone = value.to_s.strip.presence || "Asia/Seoul"
    TZInfo::Timezone.get(timezone)
    timezone
  rescue TZInfo::InvalidTimezoneIdentifier
    raise ArgumentError, "invalid timezone - #{value.inspect}"
  end

  def self.parse_birth_time(value)
    raw = value.to_s.strip.upcase.gsub(/\s+/, " ").gsub("오전", "AM").gsub("오후", "PM")
    raw = raw.gsub(/(\d{1,2})\s*시(?:\s*(\d{1,2})\s*분?)?/) { format("%<hour>s:%<minute>02d", hour: Regexp.last_match(1), minute: (Regexp.last_match(2) || "0").to_i) }
    raw = raw.sub(/\A(AM|PM)\s+(.+)\z/, '\\2 \\1')
    [ "%I:%M %p", "%I:%M%p", "%I %p", "%I.%M %p", "%H:%M", "%H.%M" ].each do |time_format|
      return Time.strptime(raw, time_format)
    rescue ArgumentError
      next
    end
    raise ArgumentError, "invalid time format - #{value.inspect}"
  end
end
