import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CampanhasModule } from './campanhas/campanhas.module';
import { ItensModule } from './itens/itens.module';
import { DoacoesModule } from './doacoes/doacoes.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [CampanhasModule, ItensModule, DoacoesModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
