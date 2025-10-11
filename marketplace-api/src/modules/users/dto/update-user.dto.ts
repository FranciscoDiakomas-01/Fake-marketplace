import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEmpty,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class UpdateUserDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsEmail()
  email?: string;
}

export class updateUserCrentials {
  @ApiHideProperty()
  @IsEmpty()
  @IsOptional()
  userId: number;
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  oldPasword: string;
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  password: string;
}
