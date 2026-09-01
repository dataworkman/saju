require "date"
require "time"

module ApplicationHelper
  def normalized_date_value(value)
    return if value.blank?

    Date.parse(value.to_s).iso8601
  rescue Date::Error
    nil
  end

  def normalized_time_value(value)
    return if value.blank?

    raw = value.to_s.strip.upcase.gsub(/\s+/, " ")
    ["%H:%M", "%I:%M %p", "%I:%M%p", "%H.%M"].each do |format|
      return Time.strptime(raw, format).strftime("%H:%M")
    rescue ArgumentError
      next
    end
    nil
  end
end
