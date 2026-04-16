export default () => ({
  app: {
    env: process.env.APP_ENV ?? 'development',
    port: parseInt(process.env.APP_PORT ?? '3000', 10),
    name: process.env.APP_NAME ?? 'inventory-api',
    url: process.env.APP_URL ?? 'http://localhost:3000',
    apiPrefix: process.env.API_PREFIX ?? '/api/v1',
  },
  database: {
    url: process.env.DATABASE_URL,
    host: process.env.DB_HOST ?? 'localhost',
    port: parseInt(process.env.DB_PORT ?? '5432', 10),
    name: process.env.DB_NAME ?? 'inventory_db',
    user: process.env.DB_USER ?? 'inventory_user',
    password: process.env.DB_PASSWORD,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiration: parseInt(process.env.JWT_EXPIRATION ?? '3600', 10),
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    refreshExpiration: parseInt(process.env.JWT_REFRESH_EXPIRATION ?? '604800', 10),
  },
  storage: {
    endpoint: process.env.STORAGE_ENDPOINT ?? 'http://localhost:9000',
    region: process.env.STORAGE_REGION ?? 'us-east-1',
    bucket: process.env.STORAGE_BUCKET ?? 'inventory-media',
    accessKey: process.env.STORAGE_ACCESS_KEY,
    secretKey: process.env.STORAGE_SECRET_KEY,
    useSsl: process.env.STORAGE_USE_SSL === 'true',
    publicUrl: process.env.STORAGE_PUBLIC_URL ?? 'http://localhost:9000/inventory-media',
  },
  cors: {
    origins: (process.env.CORS_ORIGINS ?? 'http://localhost:3000').split(',').map((o) => o.trim()),
  },
  rateLimit: {
    ttl: parseInt(process.env.RATE_LIMIT_TTL ?? '60', 10),
    max: parseInt(process.env.RATE_LIMIT_MAX ?? '100', 10),
  },
  logging: {
    level: process.env.LOG_LEVEL ?? 'debug',
  },
});
