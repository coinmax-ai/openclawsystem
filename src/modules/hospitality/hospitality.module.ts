import { Module } from '@nestjs/common';
import { HospitalityService } from './hospitality.service';
import { HospitalityController } from './hospitality.controller';

@Module({
  providers: [HospitalityService],
  controllers: [HospitalityController],
  exports: [HospitalityService],
})
export class HospitalityModule {}
