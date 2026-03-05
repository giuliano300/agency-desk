import { Test, TestingModule } from '@nestjs/testing';
import { SupportHoursService } from './support-hours.service';

describe('SupportHoursService', () => {
  let service: SupportHoursService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SupportHoursService],
    }).compile();

    service = module.get<SupportHoursService>(SupportHoursService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
