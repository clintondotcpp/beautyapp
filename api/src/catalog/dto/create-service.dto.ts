import {IsNotEmpty, IsString, IsNumber, IsOptional, IsBoolean, IsArray} from 'class-validator';

export class CreateServiceDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNotEmpty()
  @IsNumber()
  price: number;

  @IsNotEmpty()
  @IsNumber()
  duration: number;

  @IsNotEmpty()
  @IsString()
  category: string;

  @IsOptional()
  @IsArray()
  @IsString({each: true})
  images?: string[];

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

