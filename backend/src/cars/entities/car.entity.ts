import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CarImage } from './car-image.entity';

@Entity('cars')
export class Car {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  brand: string;

  @Column({ length: 200 })
  model: string;

  @Column({ length: 300, unique: true })
  slug: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ length: 3, default: 'EUR' })
  currency: string;

  @Column({ type: 'enum', enum: ['deductibil', 'nedeductibil'], default: 'nedeductibil' })
  tva_type: 'deductibil' | 'nedeductibil';

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  monthly_rate: number;

  @Column({ type: 'enum', enum: ['automata', 'manuala'] })
  transmission: 'automata' | 'manuala';

  @Column({ nullable: true })
  engine_cm3: number;

  @Column({ nullable: true })
  km: number;

  @Column({ nullable: true })
  horsepower: number;

  @Column({ type: 'enum', enum: ['benzina', 'diesel', 'hybrid', 'electric', 'gpl'] })
  fuel_type: 'benzina' | 'diesel' | 'hybrid' | 'electric' | 'gpl';

  @Column({ type: 'integer' })
  year: number;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'boolean', default: false })
  is_featured: boolean;

  @Column({ type: 'boolean', default: false })
  is_top_seller: boolean;

  @Column({ default: 0 })
  sort_order: number;

  @OneToMany(() => CarImage, (image) => image.car, { cascade: true, eager: true })
  images: CarImage[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
