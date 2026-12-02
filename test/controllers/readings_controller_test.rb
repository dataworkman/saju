require "test_helper"

class ReadingsControllerTest < ActionDispatch::IntegrationTest
  include ActiveJob::TestHelper

  setup do
    @smtp_username = ENV["SMTP_USERNAME"]
    @smtp_password = ENV["SMTP_PASSWORD"]
    @mailer_from = ENV["MAILER_FROM"]
    ENV["SMTP_USERNAME"] = "sender@example.com"
    ENV["SMTP_PASSWORD"] = "secret"
    ENV["MAILER_FROM"] = "readings@example.com"
    ActionMailer::Base.deliveries.clear
    clear_enqueued_jobs
  end

  teardown do
    clear_enqueued_jobs
    ENV["SMTP_USERNAME"] = @smtp_username
    ENV["SMTP_PASSWORD"] = @smtp_password
    ENV["MAILER_FROM"] = @mailer_from
  end

  test "the form explains the day boundary and defaults to midnight" do
    get new_reading_path(locale: "ko")

    assert_response :success
    assert_select "select[name=?]", "day_boundary"
    assert_select "option[value=?][selected]", "midnight"
    assert_match "23:00–23:59는 그날의 일주를 유지합니다", response.body
    assert_select "input[name=?]", "longitude"
  end

  test "generate enqueues delivery by token and keeps birth data out of the job" do
    assert_enqueued_jobs 1, only: ReadingDeliveryJob do
      post generate_reading_path, params: reading_params
    end
    assert_response :redirect
    token = response.location[%r{/reading/status/([^/?]+)}, 1]
    args = enqueued_jobs.last[:args]
    assert_equal [ token ], args
    assert_not_includes args.to_json, "person@example.com"
    assert_not_includes args.to_json, "1990-05-10"

    stored = Rails.cache.read("saju-request:#{token}")
    assert_kind_of String, stored
    assert_not_includes stored, "person@example.com"
    assert_equal "jasi", ReadingRequest.read(token)[:day_boundary]
    assert_equal "queued", ReadingStatus.read(token)["state"]

    follow_redirect!
    assert_response :success
    assert_match "PDF", response.body
    assert_no_emails
  end

  test "the job sends the pdf email and publishes the report without keeping the request" do
    post generate_reading_path, params: reading_params
    token = response.location[%r{/reading/status/([^/?]+)}, 1]

    with_singleton(AiProvider, :generate_report, ->(*_args, **_kwargs) { fake_report }) do
      with_singleton(SajuPdfGenerator, :render, ->(*_args, **_kwargs) { "%PDF-1.4" }) do
        with_singleton(SajuEngine, :calculate, ->(*_args, **_kwargs) { fake_chart }) do
          perform_enqueued_jobs
        end
      end
    end

    assert_equal "ready", ReadingStatus.read(token)["state"]
    assert_nil ReadingRequest.read(token)
    assert_equal 1, ActionMailer::Base.deliveries.size
    assert_equal [ "person@example.com" ], ActionMailer::Base.deliveries.last.to
    report = ReportCache.take(token)
    assert_equal "경오", report.dig(:chart, :pillars, :year)
    assert_nil ReportCache.take(token)
  end

  test "a failed delivery does not publish a report" do
    post generate_reading_path, params: reading_params
    token = response.location[%r{/reading/status/([^/?]+)}, 1]

    with_singleton(SajuEngine, :calculate, ->(*) { raise SajuEngine::PillarMismatch, "interpretation pillars do not match" }) do
      perform_enqueued_jobs
    end

    assert_equal "failed", ReadingStatus.read(token)["state"]
    assert_equal "pillar_mismatch", ReadingStatus.read(token)["error_code"]
    assert_nil ReadingRequest.read(token)
    assert_nil ReportCache.take(token)
    assert_no_emails
  end

  test "development uses a shared cache store" do
    source = File.read(Rails.root.join("config/environments/development.rb"))
    assert_match "config.cache_store = :solid_cache_store", source
    assert_no_match(/config\.cache_store = :memory_store/, source)
  end

  private

  def with_singleton(object, method_name, callable)
    original = object.method(method_name)
    object.define_singleton_method(method_name) { |*args, **kwargs, &block| callable.call(*args, **kwargs, &block) }
    yield
  ensure
    object.define_singleton_method(method_name) { |*args, **kwargs, &block| original.call(*args, **kwargs, &block) }
  end

  def reading_params
    {
      email: "person@example.com",
      birth_date: "1990-05-10",
      birth_time: "07:30",
      birthplace: "서울",
      timezone: "Asia/Seoul",
      gender: "male",
      calendar: "solar",
      day_boundary: "jasi",
      longitude: "126.98"
    }
  end

  def fake_report
    { introduction: "Hello", sections: [], disclaimer: "Note" }
  end

  def fake_chart
    {
      pillars: { year: "경오", month: "신사", day: "을해", hour: "경진" },
      day_element: { stem: "을" },
      day_yin_yang: { stem: "음" },
      wuxing_count: { "목" => 2 },
      fortune_analysis: { basic: {}, yongsin: {}, fortune: {}, specialized: {}, periods: {} },
      luck_pillars: { pillars: [] }
    }
  end
end
