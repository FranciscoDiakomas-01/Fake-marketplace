import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { ProductsModule } from './modules/products/products.module';
import { CartModule } from './modules/cart/cart.module';
import { OrderModule } from './modules/order/order.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { ConfigsModule } from './core/config/config.module';
import DatabaseModule from './database/database.module';
import RatelimitModule from './core/services/ratelimit/ratelimit.module';
import IsAuthenticated from './core/middlewares/isAuthenti.middleware';
import EncritpModule from './core/services/encript/encript.module';
import JWtModule from './core/services/Jwt/jwt.module';

@Module({
  imports: [
    AuthModule,
    ConfigsModule,
    UsersModule,
    ProductsModule,
    CartModule,
    OrderModule,
    PaymentsModule,
    DatabaseModule,
    RatelimitModule,
    EncritpModule,
    JWtModule,
  ],
  controllers: [],
  providers: [],
  exports: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(IsAuthenticated).exclude('/auth/*').forRoutes('*');
  }
}
