require "test_helper"

class ReportCacheTest < ActiveSupport::TestCase
  setup do
    @original_cache = Rails.cache
    Rails.cache = ActiveSupport::Cache::MemoryStore.new
  end

  teardown do
    Rails.cache = @original_cache
  end

  test "stores ciphertext and deletes the report on the first read" do
    payload = { chart: { normalized_input: { birth_date: "1990-05-10", birthplace: "서울" } }, report: { version: "v" } }
    ReportCache.write("token-1", payload)
    stored = Rails.cache.read("saju-report:token-1")

    assert_kind_of String, stored
    assert_not_includes stored, "1990-05-10"
    assert_not_includes stored, "서울"
    assert_equal "1990-05-10", ReportCache.take("token-1").dig(:chart, :normalized_input, :birth_date)
    assert_nil ReportCache.take("token-1")
  end
end
