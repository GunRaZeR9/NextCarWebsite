import {
  Controller,
  Post,
  Patch,
  Delete,
  Param,
  UploadedFiles,
  UseInterceptors,
  UseGuards,
  BadRequestException,
  NotFoundException,
  ParseIntPipe,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import sharp from 'sharp';
import * as fs from 'fs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Car } from '../cars/entities/car.entity';
import { CarImage } from '../cars/entities/car-image.entity';
import { JwtGuard } from '../auth/jwt.guard';

@Controller('upload')
@UseGuards(JwtGuard)
export class UploadController {
  constructor(
    @InjectRepository(Car)
    private readonly carsRepo: Repository<Car>,
    @InjectRepository(CarImage)
    private readonly carImagesRepo: Repository<CarImage>,
  ) {}

  @Post('cars/:carId')
  @UseInterceptors(
    FilesInterceptor('images', 20, {
      storage: diskStorage({
        destination: (req, file, cb) => {
          const dir = join(process.env.UPLOAD_PATH || './uploads', 'cars', String(req.params.carId));
          fs.mkdirSync(dir, { recursive: true });
          cb(null, dir);
        },
        filename: (req, file, cb) => {
          const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
          cb(null, `${unique}.webp`);
        },
      }),
      fileFilter: (req, file, cb) => {
        const allowed = ['.jpg', '.jpeg', '.png', '.webp'];
        if (!allowed.includes(extname(file.originalname).toLowerCase())) {
          return cb(new BadRequestException('Only image files are allowed'), false);
        }
        cb(null, true);
      },
      limits: { fileSize: 10 * 1024 * 1024 }, // 10MB before sharp compression
    }),
  )
  async uploadImages(
    @Param('carId', ParseIntPipe) carId: number,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    const carExists = await this.carsRepo.exists({ where: { id: carId } });
    if (!carExists) throw new NotFoundException(`Car ${carId} not found`);

    const existingCount = await this.carImagesRepo.count({ where: { car_id: carId } });
    const hasCover = existingCount > 0
      ? await this.carImagesRepo.exists({ where: { car_id: carId, is_cover: true } })
      : false;

    const results: CarImage[] = [];

    for (const file of files) {
      const tempPath = file.path + '.processing';

      await sharp(file.path)
        .resize({ width: 1920, withoutEnlargement: true, kernel: sharp.kernel.lanczos3 })
        .webp({ quality: 92, effort: 4 })
        .toFile(tempPath);

      fs.unlinkSync(file.path);
      fs.renameSync(tempPath, file.path);

      const relativePath = `cars/${carId}/${file.path.split(/[/\\]/).pop()}`;
      const isFirstEver = existingCount === 0 && results.length === 0;
      const img = this.carImagesRepo.create({
        car_id: carId,
        filename: relativePath,
        sort_order: existingCount + results.length,
        is_cover: !hasCover && isFirstEver,
      });
      results.push(await this.carImagesRepo.save(img));
    }

    return results;
  }

  @Patch('images/:imageId/cover')
  async setCover(@Param('imageId', ParseIntPipe) imageId: number) {
    const img = await this.carImagesRepo.findOne({ where: { id: imageId } });
    if (!img) return { updated: false };

    await this.carImagesRepo.update({ car_id: img.car_id }, { is_cover: false });
    await this.carImagesRepo.update({ id: imageId }, { is_cover: true });
    return { updated: true };
  }

  @Delete('images/:imageId')
  async deleteImage(@Param('imageId', ParseIntPipe) imageId: number) {
    const img = await this.carImagesRepo.findOne({ where: { id: imageId } });
    if (!img) return { deleted: false };

    const fullPath = require('path').resolve(process.env.UPLOAD_PATH || './uploads', img.filename);
    if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);

    await this.carImagesRepo.remove(img);
    return { deleted: true };
  }
}
