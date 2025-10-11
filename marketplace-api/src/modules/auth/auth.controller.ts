import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto, CreateUserDto } from './dto/create-auth.dto';

import { ApiOperation } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({
    description: 'Autenticação de conta',
    summary: 'Autenticação de conta',
  })
  public login(@Body() data: CreateAuthDto) {
    return this.authService.login(data);
  }

  @Post('singin')
  @ApiOperation({
    description: 'Criação de conta',
    summary: 'Criação de conta',
  })
  public signin(@Body() data: CreateUserDto) {
    return this.authService.signIn(data);
  }
}
