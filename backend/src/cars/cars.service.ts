import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindManyOptions, Between, Like } from 'typeorm';
import { resolve } from 'path';
import * as fs from 'fs';
import { Car } from './entities/car.entity';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
import { FilterCarsDto } from './dto/filter-cars.dto';

@Injectable()
export class CarsService {
  constructor(
    @InjectRepository(Car)
    private readonly carsRepo: Repository<Car>,
  ) {}

  async findAll(filter: FilterCarsDto) {
    const { page = 1, limit = 12, sort = 'created_at:desc', ...filters } = filter;
    const [sortField, sortDir] = sort.split(':');

    const where: Record<string, unknown> = {};
    if (filters.brand) where.brand = Like(`%${filters.brand}%`);
    if (filters.model) where.model = Like(`%${filters.model}%`);
    if (filters.transmission) where.transmission = filters.transmission;
    if (filters.fuel_type) where.fuel_type = filters.fuel_type;

    if (filters.year_from && filters.year_to)
      where.year = Between(filters.year_from, filters.year_to);
    if (filters.price_from && filters.price_to)
      where.price = Between(filters.price_from, filters.price_to);
    if (filters.km_from && filters.km_to)
      where.km = Between(filters.km_from, filters.km_to);

    const options: FindManyOptions<Car> = {
      where,
      order: { [sortField]: sortDir?.toUpperCase() === 'ASC' ? 'ASC' : 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    };

    const [items, total] = await this.carsRepo.findAndCount(options);
    return { items, total, page, limit, pages: Math.ceil(total / limit) };
  }

  async findOne(slug: string) {
    const car = await this.carsRepo.findOne({ where: { slug } });
    if (!car) throw new NotFoundException(`Car not found: ${slug}`);
    return car;
  }

  async findById(id: number) {
    const car = await this.carsRepo.findOne({ where: { id } });
    if (!car) throw new NotFoundException(`Car not found: ${id}`);
    return car;
  }

  async create(dto: CreateCarDto) {
    const slug = await this.uniqueSlug(dto.slug);
    const car = this.carsRepo.create({ ...dto, slug });
    return this.carsRepo.save(car);
  }

  private async uniqueSlug(base: string): Promise<string> {
    let candidate = base;
    let suffix = 2;
    while (await this.carsRepo.exists({ where: { slug: candidate } })) {
      candidate = `${base}-${suffix++}`;
    }
    return candidate;
  }

  async update(id: number, dto: UpdateCarDto) {
    const car = await this.findById(id);
    Object.assign(car, dto);
    return this.carsRepo.save(car);
  }

  async remove(id: number) {
    const car = await this.findById(id);
    await this.carsRepo.remove(car);

    const carFolder = resolve(process.env.UPLOAD_PATH || './uploads', 'cars', String(id));
    if (fs.existsSync(carFolder)) fs.rmSync(carFolder, { recursive: true, force: true });
  }

  async getFeatured() {
    return this.carsRepo.find({ where: { is_featured: true }, order: { sort_order: 'ASC' }, take: 6 });
  }

  async getTopSellers() {
    return this.carsRepo.find({ where: { is_top_seller: true }, order: { sort_order: 'ASC' } });
  }
}
