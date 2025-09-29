import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import type { LogoResponse } from './app.service'; 

@Controller('logo')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getLogo(): LogoResponse {
    return this.appService.getLogo();
  }
}
