import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {

  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  
 
  app.enableCors({
    origin: '*',
  });

  // Render provides PORT environment variable
  const port = parseInt(process.env.PORT || '1000', 10);

  await app.listen(port, '0.0.0.0', () => {
    console.log(`🚀 Server running on port ${port}`);
  });
}
bootstrap();
