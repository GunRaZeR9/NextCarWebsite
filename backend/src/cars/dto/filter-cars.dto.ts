import { IsOptional, IsString, IsNumber, IsEnum, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class FilterCarsDto {
  @IsOptional()
  @IsString()
  brand?: string;

  @IsOptional()
  @IsString()
  model?: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  year_from?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  year_to?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(0)
  price_from?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(0)
  price_to?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(0)
  km_from?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(0)
  km_to?: number;

  @IsOptional()
  @IsEnum(['automata', 'manuala'])
  transmission?: 'automata' | 'manuala';

  @IsOptional()
  @IsEnum(['benzina', 'diesel', 'hybrid', 'electric', 'gpl'])
  fuel_type?: 'benzina' | 'diesel' | 'hybrid' | 'electric' | 'gpl';

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(1)
  page?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(1)
  limit?: number;

  @IsOptional()
  @IsString()
  sort?: string;
}
