import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60 * 60,
          limit: 100,
        },
      ],
    }),
  ],
})
export default class RatelimitModule {}
