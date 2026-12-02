require "json"

# One-time report cache. The payload is encrypted so a shared cache store
# (production solid_cache) does not keep plaintext birth data. Entries expire
# after 15 minutes and are deleted on the first read.
class ReportCache
  TTL = 15.minutes
  KEY_PREFIX = "saju-report"

  def self.write(token, payload)
    Rails.cache.write(cache_key(token), encryptor.encrypt_and_sign(JSON.generate(payload)), expires_in: TTL)
  end

  def self.take(token)
    key = cache_key(token)
    raw = Rails.cache.read(key)
    Rails.cache.delete(key)
    return if raw.blank?

    JSON.parse(encryptor.decrypt_and_verify(raw)).deep_symbolize_keys
  rescue ActiveSupport::MessageEncryptor::InvalidMessage, JSON::ParserError
    nil
  end

  def self.cache_key(token)
    "#{KEY_PREFIX}:#{token}"
  end

  def self.encryptor
    secret = Rails.application.key_generator.generate_key("saju-report-cache", 32)
    ActiveSupport::MessageEncryptor.new(secret, cipher: "aes-256-gcm")
  end
  private_class_method :cache_key, :encryptor
end
