interface RateLimitEntry {
  count: number;
  resetTime: number;
}

// In-memory and per server instance: on serverless hosting each instance keeps
// its own counts, so this slows abuse down rather than enforcing a hard limit.
const rateLimitStore = new Map<string, RateLimitEntry>();
const PRUNE_THRESHOLD = 1000;

function pruneExpired(now: number) {
  rateLimitStore.forEach((entry, key) => {
    if (now > entry.resetTime) rateLimitStore.delete(key);
  });
}

export function checkRateLimit(
  key: string,
  maxRequests: number = 5,
  windowMs: number = 3600000
): { allowed: boolean; remaining: number; resetTime: number } {
  const now = Date.now();
  if (rateLimitStore.size >= PRUNE_THRESHOLD) pruneExpired(now);
  const entry = rateLimitStore.get(key);

  if (!entry || now > entry.resetTime) {
    rateLimitStore.set(key, { count: 1, resetTime: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1, resetTime: now + windowMs };
  }

  if (entry.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetTime: entry.resetTime };
  }

  entry.count++;
  return {
    allowed: true,
    remaining: maxRequests - entry.count,
    resetTime: entry.resetTime,
  };
}

export function getRateLimitHeaders(
  result: ReturnType<typeof checkRateLimit>
): Record<string, string> {
  return {
    'X-RateLimit-Limited': result.allowed ? 'false' : 'true',
    'X-RateLimit-Remaining': result.remaining.toString(),
    'X-RateLimit-Reset': Math.ceil(result.resetTime / 1000).toString(),
  };
}
