# Job progress only. This record has a state and an error code, never birth data.
class ReadingStatus
  TTL = 20.minutes
  KEY_PREFIX = "saju-reading-status"

  def self.write(token, state, error_code: nil)
    payload = { "state" => state.to_s }
    payload["error_code"] = error_code.to_s if error_code.present?
    Rails.cache.write(cache_key(token), payload, expires_in: TTL)
  end

  def self.read(token)
    value = Rails.cache.read(cache_key(token))
    return { "state" => "missing" } if value.blank?

    value.stringify_keys
  end

  def self.cache_key(token)
    "#{KEY_PREFIX}:#{token}"
  end
  private_class_method :cache_key
end
