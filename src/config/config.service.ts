import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppConfigService {
  constructor(private configService: ConfigService) {}

  db() {
    return {
      host: this.configService.get('DATABASE_HOST'),
      port: this.configService.get('DATABASE_PORT'),
      username: this.configService.get('DATABASE_USERNAME'),
      password: this.configService.get('DATABASE_PASSWORD'),
      database: this.configService.get('DATABASE_NAME'),
    };
  }

  frontend() {
    return {
      loginUri: this.configService.get('FRONTEND_LOGIN_URI'),
      consentUri: this.configService.get('FRONTEND_CONSENT_URI'),
    };
  }
}
