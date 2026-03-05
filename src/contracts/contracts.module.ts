import { Module } from '@nestjs/common';
import { ContractsController } from './contracts.controller';
import { ContractsService } from './contracts.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Contract, ContractSchema } from './schema/contract.schema';

@Module({
  imports:[
    MongooseModule.forFeature([
      { name: Contract.name, schema: ContractSchema }
    ])
  ],
  controllers:[ContractsController],
  providers:[ContractsService],
  exports:[ContractsService]
})
export class ContractsModule {}