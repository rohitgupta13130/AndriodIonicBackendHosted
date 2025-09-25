import { Injectable, UnauthorizedException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import { Influencer, InfluencerDocument } from '../schemas/influencer.schema';

@Injectable()
export class InstagramService {
  private clientId = '825975259911269';
  private clientSecret = '4305c4d8e6f541def1250c9d176931bd';
  private redirectUri = 'http://localhost:1000/instagram/callback'; 

  constructor(
    private readonly httpService: HttpService,
    @InjectModel(Influencer.name) private influencerModel: Model<InfluencerDocument>,
    private readonly jwtService: JwtService,
  ) {}

  getAuthUrl(): string {
    return `https://api.instagram.com/oauth/authorize?client_id=${this.clientId}&redirect_uri=${this.redirectUri}&scope=user_profile,user_media&response_type=code`;
  }

  async handleInstagramCallback(code: string): Promise<any> {
    // 1. Exchange code for access token
    const tokenUrl = 'https://api.instagram.com/oauth/access_token';
    const { data } = await firstValueFrom(
      this.httpService.post(tokenUrl, null, {
        params: {
          client_id: this.clientId,
          client_secret: this.clientSecret,
          grant_type: 'authorization_code',
          redirect_uri: this.redirectUri,
          code,
        },
      }),
    );

    const accessToken = data.access_token;
    const userId = data.user_id;

    if (!accessToken) {
      throw new UnauthorizedException('Failed to get Instagram access token');
    }

    // 2. Fetch user profile
    const profileUrl = `https://graph.instagram.com/${userId}?fields=id,username,account_type&access_token=${accessToken}`;
    const { data: profile } = await firstValueFrom(this.httpService.get(profileUrl));

    // 3. Check if influencer already exists
    let influencer = await this.influencerModel.findOne({ username: profile.username });

    if (!influencer) {
      influencer = new this.influencerModel({
        fullName: profile.username,  
        email: '',                   
        username: profile.username,
        bio: '',
        profilePicUrl: '',
        category: 'instagram',
        followersCount: 0,
        platform: 'instagram',
        socialhandle: profile.id,
      });
      await influencer.save();
    }

    // 4. Generate JWT token
    const payload = { sub: influencer._id, username: influencer.username };
    const token = this.jwtService.sign(payload);

    return {
      accessToken: token,
      user: influencer,
    };
  }
}
