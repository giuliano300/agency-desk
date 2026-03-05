import { Test, TestingModule } from '@nestjs/testing';
import { SupportHoursController } from './support-hours.controller';

describe('SupportHoursController', () => {
  let controller: SupportHoursController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SupportHoursController],
    }).compile();

    controller = module.get<SupportHoursController>(SupportHoursController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
