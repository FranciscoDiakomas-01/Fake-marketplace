import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateAuthDto {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({
    example: 'dev@dev,com',
    description: 'User email',
  })
  email: string;
  @IsNotEmpty()
  @ApiProperty({
    example: 'strongPassword123',
    description: 'User password',
  })
  password: string;
}
