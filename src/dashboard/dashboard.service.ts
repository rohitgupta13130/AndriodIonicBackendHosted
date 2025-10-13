// src/dashboard/dashboard.service.ts
import { Injectable, NotFoundException, Inject, forwardRef } from '@nestjs/common';
import { InfluencerService } from '../influencer/influencer.service';

@Injectable()
export class DashboardService {
  constructor(
    @Inject(forwardRef(() => InfluencerService))
    private readonly influencerService: InfluencerService,
  ) {}

  async getDashboardData(influencerId: string) {
    if (!influencerId) throw new NotFoundException('Influencer id missing');

    const serviceAny = this.influencerService as any;
    if (typeof serviceAny.findById !== 'function') {
      throw new NotFoundException(
        'InfluencerService.findById is not available. Check the InfluencerService implementation & exports.',
      );
    }

    const influencerDoc = await serviceAny.findById(influencerId);
    if (!influencerDoc) {
      throw new NotFoundException(`Influencer ${influencerId} not found`);
    }

    const inf: any = influencerDoc;

    const id = inf._id ?? inf.id ?? null;

    const profile = {
      id,
      username: inf.username ?? null,
      fullName: inf.fullName ?? null,
      email: inf.email ?? null,
      displayName: inf.fullName ?? inf.username ?? null,
      profilePicUrl: inf.profilePicUrl ?? null,
      category: inf.category ?? null,
      socialHandle: inf.socialhandle ?? inf.socialHandle ?? null,
    };

    const followers =
      typeof inf.followersCount === 'number'
        ? inf.followersCount
        : Number(inf.followersCount) || 0;

    const engagementRate =
      typeof inf.engagementRate === 'number'
        ? inf.engagementRate
        : parseFloat((Math.random() * 10).toFixed(2));

    const recentActivities = Array.isArray(inf.recentActivities)
      ? inf.recentActivities
      : [
          { action: 'Registered account', date: inf.createdAt ?? new Date() },
          { action: 'Profile updated', date: inf.updatedAt ?? new Date() },
        ];

    const newFollowersLast7Days = [
      2,
      5,
      8,
      10,
      0,
      4,
      Math.max(0, Math.round((followers || 0) * 0.01)),
    ];

    return {
      profile,
      stats: {
        followers,
        engagementRate,
        totalCampaigns: inf.campaignCount ?? 0,
        newFollowersLast7Days,
      },
      recentActivities,
    };
  }
}
