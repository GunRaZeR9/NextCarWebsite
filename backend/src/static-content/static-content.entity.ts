import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  UpdateDateColumn,
} from 'typeorm';

@Entity('static_content')
export class StaticContent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'page_key', length: 100, unique: true })
  page_key: string;

  @Column({ type: 'json' })
  content: Record<string, unknown>;

  @UpdateDateColumn()
  updated_at: Date;
}
