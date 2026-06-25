require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });

console.log('🔍 Environment variables after dotenv.config():');
console.log('  DB_HOST:', process.env.DB_HOST);
console.log('  DB_PORT:', process.env.DB_PORT);
console.log('  DB_NAME:', process.env.DB_NAME);
console.log('  DB_USER:', process.env.DB_USER);
console.log('  DB_PASS type:', typeof process.env.DB_PASS, 'length:', process.env.DB_PASS?.length);
console.log('  NODE_ENV:', process.env.NODE_ENV);

import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import { join, resolve } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
  );

  app.enableCors({
    origin: process.env.NODE_ENV === 'production' ? 'https://nextcarcluj.ro' : true,
    credentials: true,
  });

  app.setGlobalPrefix('api');

  const uploadsPath = resolve(process.env.UPLOAD_PATH || './uploads');
  app.useStaticAssets(uploadsPath, { prefix: '/uploads' });
  app.useStaticAssets(join(__dirname, '..', 'browser'));

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`NextCar running on port ${port} [${process.env.NODE_ENV || 'development'}]`);
}
bootstrap();
