# One-time report cache. The payload is encrypted, expires after 15 minutes,
# and is deleted on the first read.
class ReportCache
  TTL = 15.minutes
  KEY_PREFIX = "saju-report"

  def self.write(token, payload)
    EncryptedCache.write(cache_key(token), payload, expires_in: TTL)
  end

  def self.take(token)
    EncryptedCache.take(cache_key(token))
  end

  def self.cache_key(token)
    "#{KEY_PREFIX}:#{token}"
  end
  private_class_method :cache_key
end
