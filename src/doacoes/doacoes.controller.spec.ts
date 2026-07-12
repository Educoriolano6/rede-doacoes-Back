import { Test, TestingModule } from '@nestjs/testing';
import { DoacoesController } from './doacoes.controller';

describe('DoacoesController', () => {
  let controller: DoacoesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DoacoesController],
    }).compile();

    controller = module.get<DoacoesController>(DoacoesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
