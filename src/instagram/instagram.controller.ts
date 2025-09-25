import { Controller, Get, Query, Redirect } from '@nestjs/common';
import { InstagramService } from './instagram.service';

@Controller('instagram')
export class InstagramController {
  constructor(private readonly instagramService: InstagramService) {}

  @Get('login')
  @Redirect()
  login() {
    const url = this.instagramService.getAuthUrl();
    return { url };
  }

  @Get('callback')
  async callback(@Query('code') code: string) {
    return this.instagramService.handleInstagramCallback(code);
  }
}
