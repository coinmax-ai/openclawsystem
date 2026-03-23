import { Module } from '@nestjs/common';
import { MarketModule } from './modules/market/market.module';
import { UsersModule } from './modules/users/users.module';
import { SprintsModule } from './modules/sprints/sprints.module';
import { HospitalityModule } from './modules/hospitality/hospitality.module';
import { PrismaModule } from './modules/prisma/prisma.module';

@Module({
  imports: [
    PrismaModule,
    UsersModule,
    MarketModule,
    SprintsModule,
    HospitalityModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
