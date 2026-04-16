import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app/app.module';
import { setupApp } from '../bootstrap/setup';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug'],
  });

  await setupApp(app);

  const port = process.env.APP_PORT ?? 3000;
  await app.listen(port);

  console.log(`[API] Inventory Management API running on http://localhost:${port}`);
  console.log(`[API] Swagger docs: http://localhost:${port}/api/docs`);
}

bootstrap().catch((err) => {
  console.error('[API] Fatal startup error:', err);
  process.exit(1);
});
