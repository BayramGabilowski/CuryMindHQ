import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'

import { env } from './config/env'
import { authRouter } from './routes/auth.routes'
import { tasksRouter } from './routes/tasks.routes'
import { habitsRouter } from './routes/habits.routes'
import { jobsRouter } from './routes/jobs.routes'
import { analyticsRouter } from './routes/analytics.routes'
import { errorMiddleware } from './middleware/error.middleware'

const app = express()

// ── Security & middleware ──
app.use(helmet())
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }))
app.use(compression())
app.use(express.json({ limit: '1mb' }))
app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'))

// ── Rate limiting ──
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, max: 20, message: 'Too many auth attempts' }))
app.use('/api', rateLimit({ windowMs: 60 * 1000, max: 300 }))

// ── Routes ──
app.use('/api/auth',      authRouter)
app.use('/api/tasks',     tasksRouter)
app.use('/api/habits',    habitsRouter)
app.use('/api/jobs',      jobsRouter)
app.use('/api/analytics', analyticsRouter)

// ── Health check ──
app.get('/health', (_req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }))

// ── Error handler (must be last) ──
app.use(errorMiddleware)

app.listen(env.PORT, () => {
  console.log(`🚀 FlowState API running on port ${env.PORT} [${env.NODE_ENV}]`)
})

export default app
