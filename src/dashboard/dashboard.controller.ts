import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { DashboardService } from './dashboard.service';

@UseGuards(JwtAuthGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  // @Get('me')
  // async getMyDashboard(@Req() req) {
  //   // req.user should be populated by JwtStrategy -> { id, username, ... }
  //   const influencerId = req.user?.id || req.user?.sub;
  //   return this.dashboardService.getDashboardData(influencerId);
  // }



  @Get('me')
  async getMyDashboard(@Req() req) {
    // Accept multiple possible shapes returned by JwtStrategy or different JWT payload shapes.
    const influencerId =
      req.user?.id ||
      req.user?.sub ||
      req.user?.userId ||
      req.user?.user?.id ||
      (req.user && typeof req.user === 'string' ? req.user : null);

    // helpful debug log during dev
    console.log('/dashboard/me req.user =', JSON.stringify(req.user, null, 2), '-> influencerId=', influencerId);

    return this.dashboardService.getDashboardData(influencerId);
 }
}
