/**
 * Very simple spam guard: counts requests per key (IP address or phone)
 * in memory. Good enough for a small business site. On Vercel each server
 * instance keeps its own count, so treat it as a "speed bump", not a wall.
 */
import "server-only";

type Bucket = { hits: number[] };
const store = new Map<string, Bucket>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const bucket = store.get(key) ?? { hits: [] };
  bucket.hits = bucket.hits.filter((t) => now - t < windowMs);
  const allowed = bucket.hits.length < limit;
  if (allowed) bucket.hits.push(now);
  store.set(key, bucket);

  // Clean old keys now and then so memory does not grow.
  if (store.size > 5000) {
    for (const [k, b] of store) if (b.hits.every((t) => now - t > windowMs)) store.delete(k);
  }
  return { allowed, retryAfterSec: allowed ? 0 : Math.ceil((windowMs - (now - bucket.hits[0])) / 1000) };
}

/** Best guess of the visitor's IP address from request headers. */
export function clientIp(headers: Headers) {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "unknown"
  );
}
