import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { CarsModule } from './cars/cars.module';
import { AuthModule } from './auth/auth.module';
import { UploadModule } from './upload/upload.module';
import { ContactModule } from './contact/contact.module';
import { StaticContentModule } from './static-content/static-content.module';
import { Car } from './cars/entities/car.entity';
import { CarImage } from './cars/entities/car-image.entity';
import { StaticContent } from './static-content/static-content.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
      database: process.env.DB_NAME || 'nextcar',
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || '',
      entities: [Car, CarImage, StaticContent],
      synchronize: process.env.NODE_ENV !== 'production',
      logging: process.env.NODE_ENV === 'development',
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'browser'),
      exclude: ['/api', '/api/{*path}'],
      serveStaticOptions: { index: false },
    }),
    CarsModule,
    AuthModule,
    UploadModule,
    ContactModule,
    StaticContentModule,
  ],
})
export class AppModule {}
