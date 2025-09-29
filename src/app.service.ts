import { Injectable, Logger } from '@nestjs/common';
import { resolveLogoUrl } from '../utils/logo.util';

export interface LogoResponse {
  logoUrl: string;
}

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);
  private readonly baseUrl: string;

  constructor() {
    const raw = process.env.BASE_URL || 'http://localhost:1000';
    this.baseUrl = raw.endsWith('/') ? raw.slice(0, -1) : raw;
  }

  getLogo(): LogoResponse {
    try {
      const relative = resolveLogoUrl();
      return { logoUrl: `${this.baseUrl}${relative}` };
    } catch (err) {
      this.logger.error('Failed to resolve logo URL', err as Error);
      return { logoUrl: `${this.baseUrl}/uploads/default.png` };
    }
  }
}
