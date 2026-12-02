require "date"
require "json"
require "open3"
require "time"
require "tzinfo"

class SajuEngine
  class PillarMismatch < StandardError; end

  ENGINE_VERSION = "manseryeok-2.0.0"
  METHODOLOGY_VERSION = "kasi-solar-terms-v3"
  FORTUNE_ENGINE_VERSION = "fortuneteller@github:hjsh200219/fortuneteller"
  VALID_GENDERS = %w[male female].freeze
  # midnight: the date changes at 00:00 of true solar time, so 23:00–23:59
  # keeps that day's day stem. jasi moves the day at 23:00. splitJasi keeps
  # the day pillar and only the hour stem uses the next day.
  DAY_BOUNDARIES = %w[midnight jasi splitJasi].freeze
  DEFAULT_DAY_BOUNDARY = "midnight"
  DEFAULT_TIMEZONE = "Asia/Seoul"

  def self.calculate(input)
    date = Date.iso8601(input.fetch(:birth_date).to_s)
    calendar = input[:calendar].presence || "solar"
    gender = normalize_gender(input[:gender])
    timezone = normalize_timezone(input[:timezone])
    day_boundary = normalize_day_boundary(input[:day_boundary])
    time = parse_birth_time(input.fetch(:birth_time))
    birth_time = format("%<hour>02d:%<minute>02d", hour: time.hour, minute: time.min)
    birth_city = input[:birthplace].to_s
    leap_month = input[:is_leap_month] == true
    longitude = normalize_longitude(input[:longitude])
    payload = {
      year: date.year, month: date.month, day: date.day, hour: time.hour, minute: time.min,
      calendar: calendar, is_leap_month: leap_month, birth_city: birth_city,
      timezone: timezone, gender: gender, day_boundary: day_boundary
    }
    payload[:longitude] = longitude unless longitude.nil?
    stdout, stderr, status = Open3.capture3("node", Rails.root.join("script/calculate_saju.mjs").to_s, stdin_data: JSON.generate(payload))
    raise ArgumentError, stderr.presence || "Saju calculation failed" unless status.success?

    chart = JSON.parse(stdout).deep_symbolize_keys
    fortune_stdout, fortune_stderr, fortune_status = Open3.capture3(
      "node", Rails.root.join("script/fortuneteller_adapter.mjs").to_s,
      stdin_data: JSON.generate(fortune_payload(chart, calendar: calendar, gender: gender, birth_time: birth_time, leap_month: leap_month))
    )
    raise ArgumentError, fortune_stderr.presence || "Fortune analysis failed" unless fortune_status.success?

    chart = chart.merge(
      fortune_analysis: JSON.parse(fortune_stdout).deep_symbolize_keys,
      engine_version: ENGINE_VERSION,
      fortune_engine_version: FORTUNE_ENGINE_VERSION,
      methodology_version: METHODOLOGY_VERSION,
      normalized_input: {
        birth_date: date.iso8601,
        birth_time: birth_time,
        calendar: calendar,
        is_leap_month: leap_month,
        birthplace: birth_city,
        timezone: timezone,
        gender: gender,
        day_boundary: day_boundary,
        longitude: longitude
      }
    )
    ensure_pillars_agree!(chart)
    chart
  rescue PillarMismatch
    raise
  rescue Date::Error, ArgumentError => error
    if error.message.to_s.include?("interpretation pillars")
      raise PillarMismatch, "interpretation pillars do not match the displayed pillars"
    end

    raise ArgumentError, "Invalid birth information: #{error.message}"
  end

  def self.fortune_payload(chart, calendar:, gender:, birth_time:, leap_month:)
    trace = chart.fetch(:calculation_trace)
    {
      solar_date: trace.fetch(:solar_date),
      birth_time: birth_time,
      gender: gender,
      birth_city: trace[:resolved_city].presence || "서울",
      calendar: calendar,
      is_leap_month: leap_month,
      canonical_pillars: chart.fetch(:pillars),
      instant_utc_ms: trace.fetch(:instant_utc_ms),
      solar_term_month_index: trace[:solar_term_month_index],
      manseryeok_daeun: manseryeok_daeun(chart[:luck_pillars])
    }
  end

  def self.manseryeok_daeun(luck)
    luck ||= {}
    {
      start_age: luck[:start_age],
      forward: luck[:forward],
      pillars: Array(luck[:pillars]).map { |pillar| { age: pillar[:age], korean: pillar[:korean] } }
    }
  end

  def self.ensure_pillars_agree!(chart)
    interpreted = interpreted_pillars(chart.dig(:fortune_analysis, :basic) || {})
    return if interpreted == chart[:pillars]

    raise PillarMismatch, "interpretation pillars do not match the displayed pillars"
  end

  def self.interpreted_pillars(basic)
    %i[year month day hour].index_with do |key|
      pillar = basic[key] || {}
      "#{pillar[:stem]}#{pillar[:branch]}"
    end
  end

  def self.validate_input!(input)
    Date.iso8601(input.fetch(:birth_date).to_s)
    normalize_gender(input[:gender])
    normalize_timezone(input[:timezone])
    normalize_day_boundary(input[:day_boundary])
    normalize_longitude(input[:longitude])
    parse_birth_time(input.fetch(:birth_time))
    true
  end

  def self.normalize_gender(value)
    gender = value.to_s.strip
    return gender if VALID_GENDERS.include?(gender)

    raise ArgumentError, "gender must be male or female for luck-cycle calculation"
  end

  def self.normalize_timezone(value)
    timezone = value.to_s.strip.presence || DEFAULT_TIMEZONE
    TZInfo::Timezone.get(timezone)
    timezone
  rescue TZInfo::InvalidTimezoneIdentifier
    raise ArgumentError, "invalid timezone - #{value.inspect}"
  end

  def self.normalize_longitude(value)
    return if value.blank?

    longitude = Float(value)
    return longitude if longitude.between?(-180, 180)

    raise ArgumentError, "invalid longitude - #{value.inspect}"
  rescue ArgumentError, TypeError
    raise ArgumentError, "invalid longitude - #{value.inspect}"
  end

  def self.normalize_day_boundary(value)
    boundary = value.to_s.strip.presence || DEFAULT_DAY_BOUNDARY
    return boundary if DAY_BOUNDARIES.include?(boundary)

    raise ArgumentError, "invalid day boundary - #{value.inspect}"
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
  private_class_method :fortune_payload, :manseryeok_daeun, :ensure_pillars_agree!, :interpreted_pillars, :normalize_gender, :normalize_timezone, :normalize_longitude, :normalize_day_boundary, :parse_birth_time
end
