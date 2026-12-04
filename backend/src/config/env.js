import dotenv from 'dotenv'
dotenv.config()

// Allowed browser origins when CLIENT_ORIGIN is not set: local dev plus the
// deployed frontend. Override with a comma-separated CLIENT_ORIGIN in production.
const DEFAULT_CLIENT_ORIGINS = [
  'http://localhost:5173',
  'https://skill-fit-i29y.onrender.com',
]

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET || 'dev-only-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientOrigins: (process.env.CLIENT_ORIGIN || DEFAULT_CLIENT_ORIGINS.join(','))
    .split(',')
    .map((s) => s.trim().replace(/\/$/, ''))
    .filter(Boolean),
}

if (!env.databaseUrl) {
  throw new Error('DATABASE_URL must be set to connect to MySQL')
}

if (env.nodeEnv === 'production' && env.jwtSecret === 'dev-only-secret') {
  throw new Error('JWT_SECRET must be set in production')
}