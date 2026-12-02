class ReadingDeliveryJob < ApplicationJob
  queue_as :default

  def perform(token)
    request = ReadingRequest.read(token)
    unless request
      ReadingStatus.write(token, "failed", error_code: "missing_request")
      return
    end

    ReadingStatus.write(token, "running")
    locale = request[:locale].to_s
    chart = SajuEngine.calculate(request)
    findings = InterpretationRules.findings(chart)
    report = AiProvider.generate_report(
      findings,
      report_schema: ReadingsController::REPORT_SCHEMA,
      locale: locale,
      model_policy: "default"
    )
    report[:version] = ReadingsController::REPORT_VERSION
    pdf = SajuPdfGenerator.render(chart, report, locale: locale)
    ReadingMailer.with(to: request[:email], report: report, pdf: pdf, locale: locale).reading_email.deliver_now
    ReportCache.write(token, { chart: chart, report: report })
    ReadingRequest.delete(token)
    ReadingStatus.write(token, "ready")
  rescue SajuEngine::PillarMismatch
    fail_delivery(token, "pillar_mismatch")
  rescue ArgumentError => error
    fail_delivery(token, error.message.to_s.include?("daylight-saving") ? "daylight_saving" : "invalid_input")
  rescue StandardError => error
    Rails.logger.error("Reading delivery failed: #{error.class}")
    code = error.message.to_s.match?(/Korean PDF font|PDF generation failed|reportlab/) ? "pdf" : "delivery"
    fail_delivery(token, code)
  end

  def fail_delivery(token, code)
    ReadingRequest.delete(token)
    ReadingStatus.write(token, "failed", error_code: code)
  end
end
