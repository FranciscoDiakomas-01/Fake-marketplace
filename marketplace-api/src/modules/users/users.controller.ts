import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Delete,
  Query,
  Req,
  ParseIntPipe,
  Put,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { updateUserCrentials, UpdateUserDto } from './dto/update-user.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import type { AuthRequest } from 'src/core/types';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Listar usuários com  paginação' })
  findAll(
    @Query('page', ParseIntPipe) page: number,
    @Query('limmit', ParseIntPipe) limmit: number,
  ) {
    return this.usersService.getAllUsers(page, limmit);
  }

  @Get('me')
  @ApiOperation({ summary: 'Buscar dados do usuário logado' })
  findMe(@Req() req: AuthRequest) {
    return this.usersService.getMyData(req.user.id);
  }

  @Patch('me')
  @ApiOperation({ summary: 'Atualizar dados do usuário logado' })
  updateMe(@Req() req: AuthRequest, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.updateMyprofile(req.user.id, updateUserDto);
  }

  @Put('me')
  @ApiOperation({ summary: 'Atualizar dados do usuário logado' })
  updateMyCredentials(
    @Req() req: AuthRequest,
    @Body() updateUserDto: updateUserCrentials,
  ) {
    return this.usersService.upateCredentials({
      ...updateUserDto,
      userId: req.user.id,
    });
  }

  @Delete('me')
  @ApiOperation({ summary: 'Deletar usuário logado' })
  removeMe(@Req() req: AuthRequest) {
    return this.usersService.deleteMyAcount(req.user.id);
  }
}
