import { Test, TestingModule } from '@nestjs/testing';
import { QuoteMastersController } from './quote-masters.controller';

describe('QuoteMastersController', () => {
  let controller: QuoteMastersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [QuoteMastersController],
    }).compile();

    controller = module.get<QuoteMastersController>(QuoteMastersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
