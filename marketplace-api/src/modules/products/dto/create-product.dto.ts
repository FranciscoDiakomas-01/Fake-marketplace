import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsPositive,
  IsString,
  IsUrl,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Tênis Esportivo' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Tênis confortável para corrida' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 'Esporte' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiPropertyOptional({ example: 'https://linkdaproduto.com/image.jpg' })
  @IsString()
  @IsNotEmpty()
  @IsUrl()
  imageUrl?: string;

  @ApiProperty({ example: 199.99 })
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  price: number;

  @ApiProperty({ example: 10 })
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  stock: number;
}
