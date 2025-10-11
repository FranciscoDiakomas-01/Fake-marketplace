import { Controller, Post, Body, Param, Patch, Get, Req } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiTags('Payments')
@ApiBearerAuth()
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  @ApiOperation({ summary: 'Simular pagamento de um pedido' })
  async createPayment(@Req() req, @Body() dto: CreatePaymentDto) {
    return this.paymentsService.createPayment(req.user.id, dto);
  }

  @Patch(':id/approve')
  @ApiOperation({ summary: 'Aprovar pagamento (somente vendedor)' })
  async approvePayment(@Req() req, @Param('id') id: string) {
    return this.paymentsService.approvePayment(Number(id), req.user.id);
  }

  @Get('me')
  @ApiOperation({ summary: 'Listar meus pagamentos (cliente)' })
  async getMyPayments(@Req() req) {
    return this.paymentsService.getMyPayments(req.user.id);
  }

  @Get('history')
  @ApiOperation({ summary: 'Histórico de compras do cliente' })
  async getPurchaseHistory(@Req() req) {
    return this.paymentsService.getPurchaseHistory(req.user.id);
  }
}
