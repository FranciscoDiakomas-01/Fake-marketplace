import {
  Injectable,
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { PaymentStatus, OrderStatus } from '@prisma/client';

@Injectable()
export class PaymentsService {
  constructor(private readonly database: DatabaseService) {}
  public async createPayment(userId: number, dto: CreatePaymentDto) {
    const order = await this.database.order.findUnique({
      where: { id: dto.orderId },
      include: { cart: true },
    });

    if (!order) throw new NotFoundException('Pedido não encontrado');
    if (order.buyerId !== userId)
      throw new UnauthorizedException(
        'Você só pode pagar seus próprios pedidos',
      );

    const existingPayment = await this.database.payment.findUnique({
      where: { orderId: order.id },
    });

    if (existingPayment)
      throw new BadRequestException('Pagamento já foi criado para este pedido');

    const payment = await this.database.payment.create({
      data: {
        orderId: order.id,
        method: dto.method,
        amount: dto.amount,
        status: PaymentStatus.PENDING,
      },
    });

    return { message: 'Pagamento simulado com sucesso', data: payment };
  }

  public async approvePayment(paymentId: number, sellerId: number) {
    const payment = await this.database.payment.findUnique({
      where: { id: paymentId },
      include: { order: { include: { cart: true } } },
    });

    if (!payment) throw new NotFoundException('Pagamento não encontrado');
    if (payment.order.sellerId !== sellerId)
      throw new UnauthorizedException(
        'Você não tem permissão para aprovar este pagamento',
      );

    if (payment.status === PaymentStatus.PAID)
      throw new BadRequestException('Pagamento já foi aprovado');

    const [updatedPayment, updatedOrder, updatedCart] =
      await this.database.$transaction([
        this.database.payment.update({
          where: { id: payment.id },
          data: { status: PaymentStatus.PAID },
        }),
        this.database.order.update({
          where: { id: payment.order.id },
          data: { status: OrderStatus.PAID },
        }),
        this.database.cart.update({
          where: { id: payment.order.cartId },
          data: { isActive: false },
        }),
      ]);

    return {
      message: 'Pagamento aprovado com sucesso',
      payment: updatedPayment,
      order: updatedOrder,
      cart: updatedCart,
    };
  }

  public async getMyPayments(userId: number) {
    const payments = await this.database.payment.findMany({
      where: { order: { buyerId: userId } },
      include: {
        order: {
          select: {
            id: true,
            total: true,
            status: true,
            seller: { select: { id: true, name: true, email: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return { total: payments.length, data: payments };
  }

  public async getPurchaseHistory(userId: number) {
    const orders = await this.database.order.findMany({
      where: { buyerId: userId },
      include: {
        payment: true,
        cart: {
          include: {
            items: {
              include: {
                product: {
                  select: { id: true, title: true, price: true },
                },
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return { total: orders.length, data: orders };
  }
}
