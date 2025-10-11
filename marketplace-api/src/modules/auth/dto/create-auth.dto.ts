import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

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

export class CreateUserDto {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({
    example: 'dev@dev,com',
    description: 'User email',
  })
  email: string;
  @IsNotEmpty()
  @IsNotEmpty()
  @ApiProperty({
    example: 'strongPassword123',
    description: 'User password',
  })
  password: string;
  @IsString()
  @ApiProperty()
  @IsNotEmpty()
  name: string;
}
