import { IsString, IsNumber, IsOptional, IsArray, IsBoolean } from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsNumber()
  price: number;

  @IsString()
  description: string;

  @IsString()
  image: string;

  @IsString()
  category: string;

  @IsOptional()
  @IsArray()
  size?: string[];

  @IsOptional()
  @IsArray()
  color?: string[];

  @IsOptional()
  @IsString()
  material?: string;

  @IsOptional()
  @IsString()
  length?: string;

  @IsOptional()
  @IsString()
  sleeveLength?: string;

  @IsOptional()
  @IsArray()
  details?: string[];

  @IsOptional()
  @IsString()
  style?: string;

  @IsOptional()
  @IsBoolean()
  onSale?: boolean;

  @IsOptional()
  @IsNumber()
  salePrice?: number;
}