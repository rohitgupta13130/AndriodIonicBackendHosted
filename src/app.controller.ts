import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('logo')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getLogo() {
    return this.appService.getLogo();
  }
}
