import { Module } from '@nestjs/common';
import { DoacoesService } from './doacoes.service';
import { DoacoesController } from './doacoes.controller';

@Module({
  providers: [DoacoesService],
  controllers: [DoacoesController]
})
export class DoacoesModule {}
