import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  Req,
} from '@nestjs/common';
import { OrdersService } from './order.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import type { AuthRequest } from 'src/core/types';

@ApiTags('orders')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Criar um novo pedido' })
  createOrder(@Req() req: AuthRequest, @Body() dto: CreateOrderDto) {
    return this.ordersService.createOrder(req.user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar meus pedidos' })
  getOrders(@Req() req: AuthRequest) {
    return this.ordersService.getOrders(req.user.id);
  }

  @Get('sales')
  @ApiOperation({ summary: 'Listar vendas realizadas (como vendedor)' })
  getSales(@Req() req: AuthRequest) {
    return this.ordersService.getSales(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detalhes de um pedido' })
  getOrderDetails(@Req() req: AuthRequest, @Param('id') id: number) {
    return this.ordersService.getOrderDetails(Number(id), req.user.id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar status do pedido' })
  updateOrderStatus(
    @Param('id') id: number,
    @Body() dto: UpdateOrderDto,
    @Req() req: AuthRequest,
  ) {
    return this.ordersService.updateOrderStatus(Number(id), dto, req.user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Deletar um pedido' })
  deleteOrder(@Req() req: AuthRequest, @Param('id') id: number) {
    return this.ordersService.deleteOrder(Number(id), req.user.id);
  }
}
