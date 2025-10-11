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
  public async getOrCreateCart(userId: number) {
    let [User, cart] = await Promise.all([
      this.database.user.findFirst({
        where: {
          id: userId,
        },
      }),
      this.database.cart.findFirst({
        where: { buyerId: userId, isActive: true },
        include: { items: true },
      }),
    ]);

    if (!User) {
      throw new NotFoundException('User not found');
    }
    if (!cart) {
      cart = await this.database.cart.create({
        data: { buyerId: userId },
        include: { items: true },
      });
    }
    return {
      data: cart,
    };
  }
  public async addItem(userId: number, dto: CreateCartItemDto) {
    const [User, Product, Cart] = await Promise.all([
      this.database.user.findFirst({
        where: {
          id: userId,
        },
      }),
      this.database.product.findUnique({
        where: { id: dto.productId },
      }),
      this.getOrCreateCart(userId),
    ]);

    if (!Product) throw new NotFoundException('Produto não encontrado');
    if (!User) throw new NotFoundException('Usuário não encontrado');
    const existingItem = Cart.data.items.find(
      (item) => item.productId === dto.productId,
    );
    if (existingItem) {
      const updated = await this.database.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + dto.quantity },
      });
      return {
        data: updated,
      };
    }

    const created = await this.database.cartItem.create({
      data: {
        cartId: Cart.data.id,
        productId: dto.productId,
        quantity: dto.quantity,
      },
    });
    return {
      data: created,
    };
  }
  public async updateItem(
    userId: number,
    itemId: number,
    dto: UpdateCartItemDto,
  ) {
    const item = await this.database.cartItem.findUnique({
      where: { id: itemId },
      include: { cart: true },
    });
    if (!item) throw new NotFoundException('Item não encontrado');

    if (item.cart.buyerId !== userId)
      throw new BadRequestException('Você não pode alterar esse item');

    return await this.database.cartItem.update({
      where: { id: itemId },
      data: dto,
    });
  }
  public async removeItem(userId: number, itemId: number) {
    const item = await this.database.cartItem.findUnique({
      where: { id: itemId },
      include: { cart: true },
    });
    if (!item) throw new NotFoundException('Item não encontrado');

    if (item.cart.buyerId !== userId)
      throw new BadRequestException('Você não pode remover esse item');

    return await this.database.cartItem.delete({ where: { id: itemId } });
  }
  public async getCart(userId: number) {
    const cart = await this.database.cart.findFirst({
      where: { buyerId: userId, isActive: true },
      include: { items: true },
    });
    if (!cart) throw new NotFoundException('Carrinho não encontrado');
    return cart;
  }
}
