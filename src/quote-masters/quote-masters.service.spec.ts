import { Test, TestingModule } from '@nestjs/testing';
import { QuoteMastersService } from './quote-masters.service';

describe('QuoteMastersService', () => {
  let service: QuoteMastersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [QuoteMastersService],
    }).compile();

    service = module.get<QuoteMastersService>(QuoteMastersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
