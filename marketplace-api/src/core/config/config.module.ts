import { Module } from '@nestjs/common';
import { ConfigModuleOptions, ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: (config) => {
        if (!config.DATABASE_URL) {
          throw new Error('DATABASE_URL is not defined');
        }
        if (!config.PORT) {
          throw new Error('PORT is not defined');
        }
        if (!config.JWT_SECRET) {
          throw new Error('JWT_SECRET is not defined');
        }
        return config;
      },
    } as ConfigModuleOptions),
  ],
  controllers: [],
  providers: [],
  exports: [],
})
export class ConfigsModule {}
