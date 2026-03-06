import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ClientsModule } from './clients/clients.module';
import { QuotesModule } from './quotes/quotes.module';
import { QuoteMastersModule } from './quote-masters/quote-masters.module';
import { ContractsModule } from './contracts/contracts.module';
import { SupportHoursModule } from './support-hours/support-hours.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { ServicesModule } from './services/services.module';
import { SeederModule } from './seeder/seeder.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/agencydesk'),
    AuthModule,
    UsersModule,
    ClientsModule,
    QuotesModule,
    QuoteMastersModule,
    ContractsModule,
    SupportHoursModule,
    DashboardModule,
    ServicesModule,
    SeederModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
