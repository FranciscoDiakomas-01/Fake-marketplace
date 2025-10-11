import {
  ConflictException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CreateAuthDto, CreateUserDto } from './dto/create-auth.dto';
import { DatabaseService } from 'src/database/database.service';
import EncriptService from 'src/core/services/encript/encript.service';
import JwtService from 'src/core/services/Jwt/jwt.service';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  constructor(
    private readonly database: DatabaseService,
    private readonly jwt: JwtService,
    private readonly enc: EncriptService,
  ) {}

  public async login(createAuthDto: CreateAuthDto) {
    const userData = await this.database.user.findUnique({
      where: { email: createAuthDto.email },
    });

    if (!userData) {
      this.logger.error('User not found');
      throw new NotFoundException('User not found');
    }
    const isPasswordValid = await this.enc.comparePassword(
      createAuthDto.password,
      userData.password,
    );

    if (!isPasswordValid) {
      this.logger.error('Invalid password');
      throw new ForbiddenException('Invalid password');
    }
    const token = this.jwt.generateToken({
      id: userData.id,
      email: userData.email,
    });
    const { password, ...data } = userData;
    return { token, user: data };
  }
  public async signIn(data: CreateUserDto) {
    const User = await this.database.user.findFirst({
      where: {
        email: data.email,
      },
    });

    if (User) {
      throw new ConflictException('User acount already exist');
    }
    const passWordHashed = await this.enc.hashPassword(data.password);

    const createdUser = await this.database.user.create({
      data: {
        ...data,
        password: passWordHashed,
      },
      omit: {
        password: true,
      },
    });

    return {
      data: createdUser,
      token: this.jwt.generateToken({
        id: createdUser.id,
      }),
    };
  }
}
