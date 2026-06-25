import {
  IsString,
  IsNumber,
  IsEnum,
  IsOptional,
  IsBoolean,
  MaxLength,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateCarDto {
  @IsString()
  @MaxLength(100)
  brand: string;

  @IsString()
  @MaxLength(200)
  model: string;

  @IsString()
  @MaxLength(300)
  slug: string;

  @IsNumber()
  @Type(() => Number)
  price: number;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsEnum(['deductibil', 'nedeductibil'])
  tva_type?: 'deductibil' | 'nedeductibil';

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  monthly_rate?: number;

  @IsEnum(['automata', 'manuala'])
  transmission: 'automata' | 'manuala';

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  engine_cm3?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(0)
  km?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  horsepower?: number;

  @IsEnum(['benzina', 'diesel', 'hybrid', 'electric', 'gpl'])
  fuel_type: 'benzina' | 'diesel' | 'hybrid' | 'electric' | 'gpl';

  @IsNumber()
  @Type(() => Number)
  year: number;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  is_featured?: boolean;

  @IsOptional()
  @IsBoolean()
  is_top_seller?: boolean;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  sort_order?: number;
}
