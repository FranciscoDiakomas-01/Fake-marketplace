import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsPositive, IsString } from 'class-validator';

export class CreateCartItemDto {
  @ApiProperty()
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  productId: number;

  @ApiProperty()
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  quantity: number;
}
