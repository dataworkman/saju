require "test_helper"

class SajuEngineTest < ActiveSupport::TestCase
  test "calculates a chart with traceable Korean birthplace metadata" do
    chart = SajuEngine.calculate(
      birth_date: "1990-05-10",
      birth_time: "오전 7시 30분",
      birthplace: "서울, 대한민국",
      timezone: "Asia/Seoul",
      gender: "male",
      calendar: "solar"
    )

    assert_equal({ year: "경오", month: "신사", day: "을해", hour: "경진" }, chart[:pillars])
    assert_equal "Asia/Seoul", chart.dig(:normalized_input, :timezone)
    assert_equal "서울", chart.dig(:calculation_trace, :resolved_city)
    assert_equal true, chart.dig(:calculation_trace, :true_solar_time_applied)
    assert chart.dig(:fortune_analysis, :yongsin, :primaryYongSin).present?
  end

  test "resolves common US cities for true solar time" do
    chart = SajuEngine.calculate(
      birth_date: "1990-05-10",
      birth_time: "07:30",
      birthplace: "Los Angeles, United States",
      timezone: "America/Los_Angeles",
      gender: "female",
      calendar: "solar"
    )

    assert_equal "Los Angeles", chart.dig(:calculation_trace, :resolved_city)
    assert_equal "global-city-table", chart.dig(:calculation_trace, :longitude_source)
    assert_equal true, chart.dig(:calculation_trace, :true_solar_time_applied)
    assert_equal "female", chart.dig(:normalized_input, :gender)
  end

  test "does not guess gender for luck-cycle calculations" do
    error = assert_raises(ArgumentError) do
      SajuEngine.calculate(
        birth_date: "1990-05-10",
        birth_time: "07:30",
        birthplace: "서울",
        timezone: "Asia/Seoul",
        gender: "",
        calendar: "solar"
      )
    end

    assert_includes error.message, "gender must be male or female"
  end

  test "rejects invalid timezones" do
    error = assert_raises(ArgumentError) do
      SajuEngine.calculate(
        birth_date: "1990-05-10",
        birth_time: "07:30",
        birthplace: "서울",
        timezone: "Mars/Olympus",
        gender: "male",
        calendar: "solar"
      )
    end

    assert_includes error.message, "invalid timezone"
  end
end
