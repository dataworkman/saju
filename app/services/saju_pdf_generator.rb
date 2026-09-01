require "open3"
require "json"

class SajuPdfGenerator
  def self.render(chart, report, locale:)
    payload = { chart: chart, report: report, locale: locale }
    python = "/Users/espressohn/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3"
    pdf, error, status = Open3.capture3(python, Rails.root.join("script/generate_reading_pdf.py").to_s, stdin_data: JSON.generate(payload))
    raise "PDF generation failed: #{error}" unless status.success? && !pdf.empty?
    pdf
  end
end
