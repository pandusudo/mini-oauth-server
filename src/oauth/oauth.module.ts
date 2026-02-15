import { Module } from '@nestjs/common';
import { OauthController } from './oauth.controller';
import { OauthService } from './oauth.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { OAuthClient } from 'src/models/oauth_client.model';
import { AuthorizationCode } from 'src/models/auth_code.model';

@Module({
  imports: [SequelizeModule.forFeature([OAuthClient, AuthorizationCode])],
  controllers: [OauthController],
  providers: [OauthService],
})
export class OauthModule {}
