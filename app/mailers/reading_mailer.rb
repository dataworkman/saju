class ReadingMailer < ActionMailer::Base
  default from: ENV.fetch("MAILER_FROM", "readings@localhost")

  def reading_email
    @report = params[:report]
    attachments["saju-reading.pdf"] = { mime_type: "application/pdf", content: params[:pdf] }
    korean = params[:locale].to_s == "ko"
    mail(to: params[:to], subject: korean ? "사주 리딩 결과" : "Your SAJU reading")
  end
end
