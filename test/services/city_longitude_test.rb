require "test_helper"
require "json"
require "open3"

class CityLongitudeTest < ActiveSupport::TestCase
  UI_CITIES = {
    "Los Angeles" => -118.2437,
    "Denver" => -104.9903,
    "Chicago" => -87.6298,
    "New York" => -74.006,
    "London" => -0.1276,
    "서울" => 126.9784,
    "뉴욕" => -74.006,
    "로스앤젤레스" => -118.2437,
    "덴버" => -104.9903,
    "시카고" => -87.6298,
    "런던" => -0.1276
  }.freeze

  test "covers every city the form offers and accepts coordinates" do
    UI_CITIES.each do |city, longitude|
      trace = trace_for(city: city)
      assert_equal true, trace["true_solar_time_applied"], city
      assert_in_delta longitude, trace["longitude"], 0.001, city
      assert_not_equal "unresolved", trace["longitude_source"], city
    end

    explicit = trace_for(city: "Smallville", longitude: -97.5)
    assert_equal "explicit", explicit["longitude_source"]
    assert_equal(-97.5, explicit["longitude"])
    assert_equal true, explicit["true_solar_time_applied"]

    unknown = trace_for(city: "Smallville")
    assert_equal "unresolved", unknown["longitude_source"]
    assert_equal false, unknown["true_solar_time_applied"]
  end

  private

  def trace_for(city:, longitude: nil)
    payload = {
      year: 1990, month: 5, day: 10, hour: 12, minute: 0,
      calendar: "solar", birth_city: city, timezone: "Asia/Seoul",
      gender: "male", day_boundary: "midnight"
    }
    payload[:longitude] = longitude unless longitude.nil?
    stdout, stderr, status = Open3.capture3("node", Rails.root.join("script/calculate_saju.mjs").to_s, stdin_data: JSON.generate(payload))
    assert status.success?, stderr
    JSON.parse(stdout).fetch("calculation_trace")
  end
end
