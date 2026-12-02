# Encrypted birth request handed to the delivery job by token only.
class ReadingRequest
  TTL = 15.minutes
  KEY_PREFIX = "saju-request"

  def self.write(token, payload)
    EncryptedCache.write(cache_key(token), payload, expires_in: TTL)
  end

  def self.read(token)
    EncryptedCache.read(cache_key(token))
  end

  def self.delete(token)
    EncryptedCache.delete(cache_key(token))
  end

  def self.cache_key(token)
    "#{KEY_PREFIX}:#{token}"
  end
  private_class_method :cache_key
end
