import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { env } from './config/env.js'
import routes from './routes/index.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'
import { AppError } from './utils/AppError.js'

const app = express()

const corsOptions = {
  // Requests without an Origin header (health checks, curl, server-to-server)
  // are allowed. Browser requests must match one of CLIENT_ORIGIN.
  origin(origin, callback) {
    if (!origin || env.clientOrigins.includes(origin)) {
      return callback(null, true)
    }
    return callback(new AppError(`Origin ${origin} is not allowed by CORS`, 403))
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}

app.use(helmet())
app.use(cors(corsOptions))
app.use(express.json({ limit: '1mb' }))
app.use(morgan('dev'))

app.use('/api', routes)
app.use(notFound)
app.use(errorHandler)

export default app