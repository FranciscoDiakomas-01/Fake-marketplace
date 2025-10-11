import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { updateUserCrentials, UpdateUserDto } from './dto/update-user.dto';
import { DatabaseService } from 'src/database/database.service';
import EncriptService from 'src/core/services/encript/encript.service';

@Injectable()
export class UsersService {
  constructor(
    private readonly database: DatabaseService,
    private readonly enc: EncriptService,
  ) {}

  public async getAllUsers(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      this.database.user.findMany({
        skip,
        take: limit,
        select: {
          id: true,
          name: true,
          email: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.database.user.count(),
    ]);

    return {
      data: users,
      total,
      page,
      lastPage: Math.ceil(total / limit),
    };
  }

  public async getMyData(userid: number) {
    const User = await this.database.user.findFirst({
      where: {
        id: userid,
      },
      omit: {
        password: true,
      },
      include: {
        _count: {
          select: {
            carts: true,
            orders: true,
            products: true,
            sales: true,
          },
        },
      },
    });

    if (!User) {
      throw new NotFoundException('User not found');
    }
    return {
      data: User,
    };
  }
  public async upateCredentials(data: updateUserCrentials) {
    const User = await this.database.user.findFirst({
      where: {
        id: data.userId,
      },
    });

    if (!User) {
      throw new NotFoundException('User not found');
    }
    const isMectedhPassword = await this.enc.comparePassword(
      data.oldPasword,
      User.password,
    );
    if (!isMectedhPassword) {
      throw new UnauthorizedException('Wrong Password');
    }
    const newHash = await this.enc.hashPassword(data.password);
    await this.database.user.update({
      where: {
        id: data.userId,
      },
      data: {
        password: newHash,
      },
    });
    return {
      message: 'User credentials updated sucessly',
      sucess: true,
    };
  }
  public async deleteMyAcount(userid: number) {
    const User = await this.database.user.findFirst({
      where: {
        id: userid,
      },
    });

    if (!User) {
      throw new NotFoundException('User not found');
    }
    await this.database.user.delete({
      where: {
        id: userid,
      },
    });

    return {
      message: 'User deleted sucessly',
      sucess: true,
    };
  }
  public async updateMyprofile(userid: number, data: UpdateUserDto) {
    const User = await this.database.user.findFirst({
      where: {
        id: userid,
      },
    });
    if (!User) {
      throw new NotFoundException('User not found');
    }
    await this.database.user.update({
      data,
      where: {
        id: userid,
      },
    });
    return {
      message: 'User data updated sucessly',
      sucess: true,
    };
  }
}
