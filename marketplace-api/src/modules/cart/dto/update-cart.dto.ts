import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional, IsPositive } from 'class-validator';

export class UpdateCartItemDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  @IsPositive()
  quantity?: number;
}
