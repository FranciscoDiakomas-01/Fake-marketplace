import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Req,
  ParseIntPipe,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { CreateCartItemDto } from './dto/create-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart.dto';
import type { AuthRequest } from 'src/core/types';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('cart')
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  @ApiOperation({ summary: 'Ver carrinho do usuário logado' })
  getCart(@Req() req: AuthRequest) {
    return this.cartService.getCart(req.user.id);
  }

  @Post('item')
  @ApiOperation({ summary: 'Adicionar item ao carrinho' })
  addItem(@Req() req: AuthRequest, @Body() dto: CreateCartItemDto) {
    return this.cartService.addItem(req.user.id, dto);
  }

  @Patch('item/:id')
  @ApiOperation({ summary: 'Atualizar item do carrinho' })
  updateItem(
    @Req() req: AuthRequest,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCartItemDto,
  ) {
    return this.cartService.updateItem(req.user.id, id, dto);
  }

  @Delete('item/:id')
  @ApiOperation({ summary: 'Remover item do carrinho' })
  removeItem(@Req() req: AuthRequest, @Param('id', ParseIntPipe) id: number) {
    return this.cartService.removeItem(req.user.id, id);
  }
}
