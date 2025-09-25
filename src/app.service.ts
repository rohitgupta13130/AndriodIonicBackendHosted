import { Injectable } from '@nestjs/common';
import { resolveLogoUrl } from '../utils/logo.util';

@Injectable()
export class AppService {
  getLogo() {
    const base = process.env.BASE_URL || 'http://localhost:1000';
    return {
      logoUrl: `${base}${resolveLogoUrl()}`,
    };
  }
}
