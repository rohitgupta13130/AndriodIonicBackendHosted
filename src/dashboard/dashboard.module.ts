import { forwardRef, Module } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { InfluencerModule } from '../influencer/influencer.module';

@Module({
  imports: [forwardRef(()=>InfluencerModule),],
  providers: [DashboardService],
  controllers: [DashboardController],
})
export class DashboardModule {}
