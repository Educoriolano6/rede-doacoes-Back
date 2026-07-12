import { Module } from '@nestjs/common';
import { CampanhasService } from './campanhas.service';
import { CampanhasController } from './campanhas.controller';

@Module({
  providers: [CampanhasService],
  controllers: [CampanhasController]
})
export class CampanhasModule {}
