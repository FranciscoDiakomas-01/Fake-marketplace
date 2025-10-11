import {
  Injectable,
  ForbiddenException,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class ProductsService {
  constructor(private readonly database: DatabaseService) {}
  public async getProductDetails(productId: number) {
    const product = await this.database.product.findUnique({
      where: { id: productId },
      include: {
        seller: {
          select: { id: true, name: true, email: true },
        },
      },
    });
    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }
    return {
      data: product,
    };
  }
  public async createProduct(userid: number, data: CreateProductDto) {
    const [User, ExistedProduct] = await Promise.all([
      this.database.user.findFirst({
        where: {
          id: userid,
        },
        omit: {
          password: true,
        },
      }),
      this.database.product.findFirst({
        where: {
          title: {
            equals: data.title,
          },
          sellerId: userid,
        },
      }),
    ]);

    if (ExistedProduct) {
      throw new ConflictException('Você ja tem um produto com esse nome');
    }

    if (!User) {
      throw new NotFoundException('User not found');
    }
    const product = await this.database.product.create({
      data: {
        ...data,
        sellerId: userid,
      },
    });
    return {
      data: product,
    };
  }
  public async deleteProducts(userId: number, productId: number) {
    const product = await this.database.product.findFirst({
      where: { id: productId },
    });

    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }

    if (product.sellerId !== userId) {
      throw new ForbiddenException(
        'Você não tem permissão para deletar este produto',
      );
    }

    return this.database.product.delete({
      where: { id: productId },
    });
  }
  public async updateProduct(
    userid: number,
    productid: number,
    data: UpdateProductDto,
  ) {
    const Product = await this.database.product.findFirst({
      where: {
        id: productid,
      },
    });
    if (!Product) {
      throw new NotFoundException('produto não encotrado');
    }
    if (Product.sellerId != userid) {
      throw new ForbiddenException('Produto não pertence a si');
    }
    await this.database.product.update({
      where: {
        id: productid,
      },
      data,
    });

    return {
      sucess: true,
      message: 'Produto actualizado',
    };
  }
  public async getMyProduct({
    page = 1,
    limit = 10,
    search = null,
    userId,
  }: {
    page: number;
    limit: number;
    search: string | null;
    userId: number;
  }) {
    const User = await this.database.user.findFirst({
      where: {
        id: userId,
      },
    });

    if (!User) {
      throw new NotFoundException('User account not found');
    }
    const skip = (page - 1) * limit;
    const where: any = { sellerId: userId };

    if (search) {
      const price = Number(search);
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        ...(isNaN(price) ? [] : [{ price }]),
      ];
    }

    const [products, total] = await Promise.all([
      this.database.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.database.product.count({ where }),
    ]);

    return {
      data: products,
      total,
      page,
      lastPage: Math.ceil(total / limit),
    };
  }
  public async getProducts({
    page = 1,
    limit = 10,
    search = null,
  }: {
    page: number;
    limit: number;
    search: string | null;
  }) {
    const skip = (page - 1) * limit;

    const where: any = {};

    if (search) {
      const price = Number(search);
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        ...(isNaN(price) ? [] : [{ price }]),
      ];
    }

    const [products, total] = await Promise.all([
      this.database.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.database.product.count({ where }),
    ]);

    return {
      data: products,
      total,
      page,
      lastPage: Math.ceil(total / limit),
    };
  }
}
