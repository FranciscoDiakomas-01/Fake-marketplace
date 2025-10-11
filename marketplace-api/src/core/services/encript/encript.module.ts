import { Global, Module } from '@nestjs/common';
import EncriptService from './encript.service';

@Global()
@Module({
  exports: [EncriptService],
  providers: [EncriptService],
})
export default class EncritpModule {}
