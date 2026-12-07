import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

export const redis = {
  get:    async (_key: string): Promise<any> => null,
  set:    async (_key: string, _value: unknown, _opts?: unknown): Promise<any> => null,
  del:    async (_key: string): Promise<any> => null,
  pipeline: () => ({
    zremrangebyscore: () => {},
    zadd:             () => {},
    zcard:            () => {},
    expire:           () => {},
    exec:             async () => [0, 0, 0, 0] as any,
  }),
}

let limiter: Ratelimit | undefined

export async function rateLimit(identifier: string) {
  if (!limiter) {
    const url = process.env.UPSTASH_REDIS_REST_URL
    const token = process.env.UPSTASH_REDIS_REST_TOKEN
    if (!url || !token) throw new Error('Rate limiting indisponível: configure o Upstash Redis.')
    limiter = new Ratelimit({
      redis: new Redis({ url, token }),
      limiter: Ratelimit.slidingWindow(10, '1 m'),
      prefix: '1milhao:rate-limit',
    })
  }
  return limiter.limit(identifier)
}
