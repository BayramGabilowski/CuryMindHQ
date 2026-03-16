import Redis from 'ioredis'
import { env } from './env'

export const redis = new Redis(env.REDIS_URL, {
  lazyConnect: true,
  retryStrategy: (times) => Math.min(times * 100, 3000),
})

redis.on('connect',      () => console.log('✅  Redis connected'))
redis.on('error',  (err) => console.error('❌  Redis error:', err.message))
