import { INestApplication, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import * as compression from 'compression';
import { HttpExceptionFilter } from '../shared/filters/http-exception.filter';
import { RequestIdInterceptor } from '../shared/interceptors/request-id.interceptor';
import { LoggingInterceptor } from '../shared/interceptors/logging.interceptor';

export async function setupApp(app: INestApplication): Promise<void> {
  const config = app.get(ConfigService);
  const apiPrefix = config.get<string>('API_PREFIX', '/api/v1');
  const appEnv = config.get<string>('APP_ENV', 'development');

  // ---------------------------------------------------------------------------
  // Security headers
  // ---------------------------------------------------------------------------
  app.use(helmet());

  // ---------------------------------------------------------------------------
  // Compression
  // ---------------------------------------------------------------------------
  app.use(compression());

  // ---------------------------------------------------------------------------
  // CORS
  // ---------------------------------------------------------------------------
  const corsOrigins = config.get<string>('CORS_ORIGINS', 'http://localhost:3000');
  app.enableCors({
    origin: corsOrigins.split(',').map((o) => o.trim()),
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
    credentials: true,
  });

  // ---------------------------------------------------------------------------
  // Global prefix
  // ---------------------------------------------------------------------------
  app.setGlobalPrefix(apiPrefix);

  // ---------------------------------------------------------------------------
  // Global pipes — validation
  // ---------------------------------------------------------------------------
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // ---------------------------------------------------------------------------
  // Global filters and interceptors
  // ---------------------------------------------------------------------------
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new RequestIdInterceptor(), new LoggingInterceptor());

  // ---------------------------------------------------------------------------
  // Swagger / OpenAPI (development only)
  // ---------------------------------------------------------------------------
  if (appEnv !== 'production') {
    const swaggerConfig = new DocumentBuilder()
      .setTitle('Inventory Management API')
      .setDescription('Headless REST API for managing used computer parts inventory')
      .setVersion('1.0')
      .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }, 'JWT')
      .addApiKey({ type: 'apiKey', in: 'header', name: 'X-API-Key' }, 'API-Key')
      .addTag('auth', 'Authentication and token management')
      .addTag('catalog', 'Product catalog — categories, brands, product families, variants')
      .addTag('inventory', 'Inventory items and status workflows')
      .addTag('processing', 'Item processing records (inspection, testing, repair)')
      .addTag('storage', 'Storage locations and item placement')
      .addTag('media', 'Media asset upload and management')
      .addTag('identity', 'Users, roles, and permissions')
      .addTag('audit', 'Audit log and event history')
      .addTag('health', 'Health check endpoints')
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup('api/docs', app, document, {
      swaggerOptions: { persistAuthorization: true },
    });
  }
}
