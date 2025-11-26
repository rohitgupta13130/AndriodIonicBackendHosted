import { NestFactory } from '@nestjs/core';
import { AppModule } from 'src/app.module';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  try {
    const app = await NestFactory.create<NestExpressApplication>(AppModule);

    app.enableCors({
      origin: '*',
    });

    // Add a simple health endpoint so you can quickly check the service
    const server = app.getHttpAdapter().getInstance();
    server.get('/_health', (_req, res) => res.send('ok'));

    const port = parseInt(process.env.PORT ?? '1000', 10);
    await app.listen(port, '0.0.0.0');
    console.log(`🚀 Server listening on port ${port}`);
  } catch (err) {
    console.error('Fatal error during bootstrap:', err);
    process.exit(1);
  }
}

bootstrap();
