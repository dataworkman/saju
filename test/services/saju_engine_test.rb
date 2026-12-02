require "test_helper"

class SajuEngineTest < ActiveSupport::TestCase
  test "calculates the known Seoul chart and keeps interpretation on the same pillars" do
    chart = chart_for(
      birth_time: "오전 7시 30분",
      birthplace: "서울, 대한민국"
    )

    assert_equal({ year: "경오", month: "신사", day: "을해", hour: "경진" }, chart[:pillars])
    assert_engines_agree(chart)
    assert_equal "midnight", chart.dig(:normalized_input, :day_boundary)
    assert_equal "midnight", chart.dig(:calculation_trace, :day_boundary)
    assert_equal "Asia/Seoul", chart.dig(:normalized_input, :timezone)
    assert_equal 540, chart.dig(:calculation_trace, :utc_offset_minutes)
    assert_equal "서울", chart.dig(:calculation_trace, :resolved_city)
    assert_equal true, chart.dig(:calculation_trace, :true_solar_time_applied)
    assert_equal "1990-05-10", chart.dig(:calculation_trace, :solar_date)
    assert_equal 9, chart.dig(:luck_pillars, :start_age)
    assert_equal "임오", chart.dig(:luck_pillars, :pillars, 0, :korean)
    assert_daeun_follows_manseryeok(chart)
    assert chart.dig(:fortune_analysis, :yongsin, :primaryYongSin).present?
  end

  test "keeps the day stem through late zi and changes it after midnight" do
    late_zi = chart_for(birth_time: "23:30")
    after_midnight = chart_for(birth_date: "1990-05-11", birth_time: "00:30")
    pulled_back = chart_for(birth_date: "1990-05-11", birth_time: "00:20")

    assert_equal({ year: "경오", month: "신사", day: "을해", hour: "병자" }, late_zi[:pillars])
    assert_equal({ year: "경오", month: "신사", day: "병자", hour: "무자" }, after_midnight[:pillars])
    # Seoul true solar time is about 28 minutes earlier, so 00:20 is still the previous day's late zi hour.
    assert_equal({ year: "경오", month: "신사", day: "을해", hour: "병자" }, pulled_back[:pillars])
    assert_engines_agree(late_zi)
    assert_engines_agree(after_midnight)
    assert_engines_agree(pulled_back)
  end

  test "jasi day boundary moves the 23:30 day pillar to the next day" do
    chart = chart_for(birth_time: "23:30", day_boundary: "jasi")

    assert_equal({ year: "경오", month: "신사", day: "병자", hour: "무자" }, chart[:pillars])
    assert_equal "jasi", chart.dig(:calculation_trace, :day_boundary)
    assert_engines_agree(chart)
  end

  test "uses the KASI ipchun instant rather than an earlier solar-term table" do
    before_term = chart_for(birth_date: "1990-02-04", birth_time: "11:00")
    between_tables = chart_for(birth_date: "1990-02-04", birth_time: "11:10")
    after_term = chart_for(birth_date: "1990-02-04", birth_time: "11:30")
    before_pillars = { year: "기사", month: "정축", day: "경자", hour: "신사" }
    after_pillars = { year: "경오", month: "무인", day: "경자", hour: "신사" }

    assert_equal before_pillars, before_term[:pillars]
    # 1990 입춘 is 11:14 KST. 11:10 is still the previous year even if another table says 11:08.
    assert_equal before_pillars, between_tables[:pillars]
    assert_equal after_pillars, after_term[:pillars]
    # Fortuneteller's own 입춘 is 11:08, which would flip 대운 direction or drop the start age.
    # The periods below are manseryeok's KASI ages.
    assert_equal 10, between_tables.dig(:luck_pillars, :start_age)
    assert_equal false, between_tables.dig(:luck_pillars, :forward)
    assert_equal "병자", between_tables.dig(:luck_pillars, :pillars, 0, :korean)
    assert_equal 10, after_term.dig(:luck_pillars, :start_age)
    assert_equal true, after_term.dig(:luck_pillars, :forward)
    assert_equal "기묘", after_term.dig(:luck_pillars, :pillars, 0, :korean)
    assert_daeun_follows_manseryeok(between_tables)
    assert_daeun_follows_manseryeok(after_term)
    assert_engines_agree(before_term)
    assert_engines_agree(between_tables)
    assert_engines_agree(after_term)
  end

  test "lunar leap month and the regular month are different charts" do
    leap = chart_for(birth_date: "2020-04-01", birth_time: "12:00", calendar: "lunar", is_leap_month: true)
    regular = chart_for(birth_date: "2020-04-01", birth_time: "12:00", calendar: "lunar", is_leap_month: false)

    assert_equal({ year: "경자", month: "신사", day: "병인", hour: "갑오" }, leap[:pillars])
    assert_equal({ year: "경자", month: "경진", day: "병신", hour: "갑오" }, regular[:pillars])
    assert_equal "2020-05-23", leap.dig(:calculation_trace, :solar_date)
    assert_equal "2020-04-23", regular.dig(:calculation_trace, :solar_date)
    assert_equal true, leap.dig(:calculation_trace, :is_leap_month)
    assert_equal false, regular.dig(:calculation_trace, :is_leap_month)
    assert_equal "lunar", leap.dig(:fortune_analysis, :basic, :calendar)
    assert_equal true, leap.dig(:fortune_analysis, :basic, :isLeapMonth)
    assert_engines_agree(leap)
    assert_engines_agree(regular)
  end

  test "interprets a Los Angeles birth in Pacific time including daylight saving" do
    summer = chart_for(
      birth_time: "07:30",
      birthplace: "Los Angeles, United States",
      timezone: "America/Los_Angeles",
      gender: "female"
    )
    winter = chart_for(
      birth_date: "1990-01-10",
      birth_time: "07:30",
      birthplace: "Los Angeles, United States",
      timezone: "America/Los_Angeles",
      gender: "female"
    )

    assert_equal({ year: "경오", month: "신사", day: "을해", hour: "기묘" }, summer[:pillars])
    assert_equal({ year: "기사", month: "정축", day: "을해", hour: "경진" }, winter[:pillars])
    assert_equal "Los Angeles", summer.dig(:calculation_trace, :resolved_city)
    assert_equal "global-city-table", summer.dig(:calculation_trace, :longitude_source)
    assert_equal(-118.2437, summer.dig(:calculation_trace, :longitude))
    new_york = chart_for(
      birth_time: "07:30",
      birthplace: "New York, United States",
      timezone: "America/New_York",
      gender: "female"
    )

    assert_equal(-420, summer.dig(:calculation_trace, :utc_offset_minutes))
    assert_equal(-480, winter.dig(:calculation_trace, :utc_offset_minutes))
    assert_equal(-240, new_york.dig(:calculation_trace, :utc_offset_minutes))
    assert_equal({ year: "경오", month: "신사", day: "을해", hour: "기묘" }, new_york[:pillars])
    assert_engines_agree(new_york)
    assert_equal "female", summer.dig(:normalized_input, :gender)
    assert_engines_agree(summer)
    assert_engines_agree(winter)
    assert_not_equal({ year: "경오", month: "신사", day: "을해", hour: "경진" }, summer[:pillars])
  end

  test "does not guess gender for luck-cycle calculations" do
    error = assert_raises(ArgumentError) do
      chart_for(gender: "")
    end

    assert_includes error.message, "gender must be male or female"
  end

  test "rejects invalid timezones and day boundaries before calculating" do
    timezone_error = assert_raises(ArgumentError) { chart_for(timezone: "Mars/Olympus") }
    boundary_error = assert_raises(ArgumentError) { chart_for(day_boundary: "noon") }

    assert_includes timezone_error.message, "invalid timezone"
    assert_includes boundary_error.message, "invalid day boundary"
  end

  test "uses an explicit longitude when the city is not in the table" do
    chart = chart_for(birthplace: "Smallville", timezone: "America/Chicago", longitude: "-97.5")

    assert_equal "explicit", chart.dig(:calculation_trace, :longitude_source)
    assert_equal(-97.5, chart.dig(:calculation_trace, :longitude))
    assert_equal true, chart.dig(:calculation_trace, :true_solar_time_applied)
    assert_engines_agree(chart)
  end

  private

  def chart_for(overrides = {})
    SajuEngine.calculate({
      birth_date: "1990-05-10",
      birth_time: "07:30",
      birthplace: "서울",
      timezone: "Asia/Seoul",
      gender: "male",
      calendar: "solar"
    }.merge(overrides))
  end

  def assert_daeun_follows_manseryeok(chart)
    luck = chart[:luck_pillars]
    period = chart.dig(:fortune_analysis, :basic, :daeUn).first
    assert_equal "manseryeok", luck[:source]
    assert_equal luck[:start_age], luck[:pillars].first[:age]
    assert_equal luck[:start_age], period[:startAge]
    assert_equal luck[:pillars].first[:korean], "#{period[:stem]}#{period[:branch]}"
  end

  def assert_engines_agree(chart)
    basic = chart.dig(:fortune_analysis, :basic) || {}
    interpreted = %i[year month day hour].index_with { |key| "#{basic.dig(key, :stem)}#{basic.dig(key, :branch)}" }
    assert_equal chart[:pillars], interpreted
  end
end
