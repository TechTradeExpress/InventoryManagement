import * as Joi from 'joi';

export const validationSchema = Joi.object({
  // Application
  APP_ENV: Joi.string().valid('development', 'test', 'staging', 'production').default('development'),
  APP_PORT: Joi.number().integer().min(1).max(65535).default(3000),
  APP_NAME: Joi.string().default('inventory-api'),
  APP_URL: Joi.string().uri().default('http://localhost:3000'),
  NODE_ENV: Joi.string().valid('development', 'test', 'production').default('development'),

  // Database
  DATABASE_URL: Joi.string().required(),
  DB_HOST: Joi.string().default('localhost'),
  DB_PORT: Joi.number().integer().default(5432),
  DB_NAME: Joi.string().default('inventory_db'),
  DB_USER: Joi.string().default('inventory_user'),
  DB_PASSWORD: Joi.string().required(),

  // JWT — required in all environments
  JWT_SECRET: Joi.string().min(32).required(),
  JWT_EXPIRATION: Joi.number().integer().min(60).default(3600),
  JWT_REFRESH_SECRET: Joi.string().min(32).required(),
  JWT_REFRESH_EXPIRATION: Joi.number().integer().min(3600).default(604800),

  // Storage
  STORAGE_ENDPOINT: Joi.string().uri().default('http://localhost:9000'),
  STORAGE_REGION: Joi.string().default('us-east-1'),
  STORAGE_BUCKET: Joi.string().default('inventory-media'),
  STORAGE_ACCESS_KEY: Joi.string().required(),
  STORAGE_SECRET_KEY: Joi.string().required(),
  STORAGE_USE_SSL: Joi.boolean().default(false),
  STORAGE_PUBLIC_URL: Joi.string().uri().default('http://localhost:9000/inventory-media'),

  // API
  API_PREFIX: Joi.string().default('/api/v1'),
  CORS_ORIGINS: Joi.string().default('http://localhost:3000'),
  RATE_LIMIT_TTL: Joi.number().integer().min(1).default(60),
  RATE_LIMIT_MAX: Joi.number().integer().min(1).default(100),

  // Logging
  LOG_LEVEL: Joi.string().valid('error', 'warn', 'log', 'debug', 'verbose').default('debug'),
});
