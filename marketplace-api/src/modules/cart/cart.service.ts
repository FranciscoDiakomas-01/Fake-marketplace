import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { CreateCartItemDto } from './dto/create-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart.dto';

@Injectable()
export class CartService {
  constructor(private readonly database: DatabaseService) {}

  async getOrCreateCart(userId: string) {
    let cart = await this.database.cart.findFirst({
      where: { buyerId: userId, isActive: true },
      include: { items: true },
    });

    if (!cart) {
      cart = await this.database.cart.create({
        data: { buyerId: userId },
        include: { items: true },
      });
    }

    return cart;
  }

  async addItem(userId: string, dto: CreateCartItemDto) {
    const product = await this.database.product.findUnique({
      where: { id: dto.productId },
    });
    if (!product) throw new NotFoundException('Produto não encontrado');

    const cart = await this.getOrCreateCart(userId);
    const existingItem = cart.items.find(
      (item) => item.productId === dto.productId,
    );
    if (existingItem) {
      return this.database.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + dto.quantity },
      });
    }

    return this.database.cartItem.create({
      data: {
        cartId: cart.id,
        productId: dto.productId,
        quantity: dto.quantity,
      },
    });
  }

  async updateItem(userId: string, itemId: string, dto: UpdateCartItemDto) {
    const item = await this.database.cartItem.findUnique({
      where: { id: itemId },
      include: { cart: true },
    });
    if (!item) throw new NotFoundException('Item não encontrado');

    if (item.cart.buyerId !== userId)
      throw new BadRequestException('Você não pode alterar esse item');

    return this.database.cartItem.update({ where: { id: itemId }, data: dto });
  }
  async removeItem(userId: string, itemId: string) {
    const item = await this.database.cartItem.findUnique({
      where: { id: itemId },
      include: { cart: true },
    });
    if (!item) throw new NotFoundException('Item não encontrado');

    if (item.cart.buyerId !== userId)
      throw new BadRequestException('Você não pode remover esse item');

    return this.database.cartItem.delete({ where: { id: itemId } });
  }

  async getCart(userId: string) {
    const cart = await this.database.cart.findFirst({
      where: { buyerId: userId, isActive: true },
      include: { items: true },
    });
    if (!cart) throw new NotFoundException('Carrinho não encontrado');
    return cart;
  }
}
