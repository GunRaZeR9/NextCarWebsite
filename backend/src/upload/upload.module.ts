import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UploadController } from './upload.controller';
import { Car } from '../cars/entities/car.entity';
import { CarImage } from '../cars/entities/car-image.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Car, CarImage])],
  controllers: [UploadController],
})
export class UploadModule {}
