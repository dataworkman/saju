require "json"

# AES-256-GCM payloads for short-lived reading data. The cache key is an
# opaque token. Birth details and email never sit in the cache as plaintext.
class EncryptedCache
  def self.write(key, payload, expires_in:)
    Rails.cache.write(key, encryptor.encrypt_and_sign(JSON.generate(payload)), expires_in: expires_in)
  end

  def self.read(key)
    raw = Rails.cache.read(key)
    return if raw.blank?

    JSON.parse(encryptor.decrypt_and_verify(raw)).deep_symbolize_keys
  rescue ActiveSupport::MessageEncryptor::InvalidMessage, JSON::ParserError
    nil
  end

  def self.delete(key)
    Rails.cache.delete(key)
  end

  def self.take(key)
    payload = read(key)
    delete(key)
    payload
  end

  def self.encryptor
    secret = Rails.application.key_generator.generate_key("saju-report-cache", 32)
    ActiveSupport::MessageEncryptor.new(secret, cipher: "aes-256-gcm")
  end
  private_class_method :encryptor
end
