import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from 'typeorm';
import { Car } from './car.entity';

@Entity('car_images')
export class CarImage {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Car, (car) => car.images, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'car_id' })
  car: Car;

  @Column({ name: 'car_id' })
  car_id: number;

  @Column({ length: 500 })
  filename: string;

  @Column({ default: 0 })
  sort_order: number;

  @Column({ type: 'boolean', default: false })
  is_cover: boolean;

  @CreateDateColumn()
  created_at: Date;
}
