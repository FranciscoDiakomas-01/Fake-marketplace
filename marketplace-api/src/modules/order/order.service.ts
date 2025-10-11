import {
  Injectable,
  NotFoundException,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { OrderStatus } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class OrdersService {
  constructor(private readonly database: DatabaseService) {}
  public async createOrder(buyerId: number, dto: CreateOrderDto) {
    const cart = await this.database.cart.findFirst({
      where: { id: dto.cartId, buyerId, isActive: true },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });
    if (!cart || cart.items.length === 0) {
      throw new BadRequestException('Carrinho inválido ou vazio');
    }
    const groupedBySeller = cart.items.reduce(
      (acc, item) => {
        const sellerId = item.product.sellerId;
        if (!acc[sellerId]) acc[sellerId] = [];
        acc[sellerId].push(item);
        return acc;
      },
      {} as Record<number, typeof cart.items>,
    );
    const createdOrders: any[] = [];
    for (const [sellerId, items] of Object.entries(groupedBySeller)) {
      const existseller = await this.database.user.findFirst({
        where: {
          id: +sellerId,
        },
      });
      if (!existseller) return;
      const total = items.reduce(
        (acc, item) => acc + item.product.price * item.quantity,
        0,
      );
      const order = await this.database.order.create({
        data: {
          buyerId,
          sellerId: Number(sellerId),
          cartId: cart.id,
          total,
        },
      });
      createdOrders.push(order);
    }

    await this.database.cart.update({
      where: { id: cart.id },
      data: { isActive: false },
    });
    return { message: 'Pedidos criados com sucesso', orders: createdOrders };
  }

  public async getOrders(buyerId: number) {
    const data = await this.database.order.findMany({
      where: { buyerId },
      include: {
        payment: true,
        seller: {
          omit: {
            password: true,
          },
        },
        cart: { include: { items: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    return { data };
  }

  public async getSales(sellerId: number) {
    const data = await this.database.order.findMany({
      where: { sellerId },
      include: {
        buyer: {
          omit: {
            password: true,
          },
        },
        payment: true,
        cart: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return {
      data,
    };
  }

  public async getOrderDetails(orderId: number, userId: number) {
    const order = await this.database.order.findUnique({
      where: { id: orderId },
      include: {
        payment: true,
        buyer: {
          omit: {
            password: true,
          },
        },
        seller: {
          omit: {
            password: true,
          },
        },
        cart: { include: { items: { include: { product: true } } } },
      },
    });

    if (!order) throw new NotFoundException('Pedido não encontrado');
    if (order.buyerId !== userId && order.sellerId !== userId)
      throw new BadRequestException('Acesso negado');

    return order;
  }

  public async updateOrderStatus(
    orderId: number,
    dto: UpdateOrderDto,
    userId: number,
  ) {
    const order = await this.database.order.findUnique({
      where: { id: orderId },
    });
    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }

    const isBuyer = order.buyerId === userId;
    const isSeller = order.sellerId === userId;

    if (!isBuyer && !isSeller) {
      throw new UnauthorizedException('Você não tem permissão neste pedido');
    }

    const newStatus = dto.status as OrderStatus;

    if (isBuyer) {
      if (newStatus !== 'CANCELLED') {
        throw new UnauthorizedException('Você só pode cancelar seu pedido');
      }
      if (order.status !== 'PENDING') {
        throw new BadRequestException(
          'Somente pedidos pendentes podem ser cancelados',
        );
      }
    }

    if (isSeller) {
      const allowedStatuses: OrderStatus[] = ['PAID', 'SHIPPED', 'DELIVERED'];

      if (!allowedStatuses.includes(newStatus)) {
        throw new UnauthorizedException(
          'Você só pode marcar o pedido como pago, enviado ou entregue',
        );
      }
      if (newStatus === 'DELIVERED' && order.status !== 'SHIPPED') {
        throw new BadRequestException(
          'Pedido deve estar enviado antes de ser marcado como entregue',
        );
      }
    }

    const updated = await this.database.order.update({
      where: { id: orderId },
      data: { status: newStatus },
    });

    return {
      message: 'Status atualizado com sucesso',
      data: updated,
    };
  }
  public async deleteOrder(orderId: number, userId: number) {
    const order = await this.database.order.findUnique({
      where: { id: orderId },
    });
    if (!order) throw new NotFoundException('Pedido não encontrado');
    if (order.buyerId !== userId && order.sellerId !== userId)
      throw new BadRequestException('Acesso negado');

    await this.database.order.delete({ where: { id: orderId } });
    return { message: 'Pedido deletado com sucesso' };
  }
}
