import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CreateOauthAppDto } from 'src/dtos/oauth/oauth.dto';
import { OauthService } from './oauth.service';
import { AuthGuard } from 'src/guards/auth.guard';
import { AuthorizeOauthAppDto } from 'src/dtos/oauth/autorize-oauth.dto';
import { AuthType } from 'src/decorators/auth.decorator';
import { TokenDto } from 'src/dtos/oauth/token.dto';
import { ClientOAuthGuard } from 'src/guards/oauth.guard';
import { ConfigService } from '@nestjs/config';
import { TokenType } from 'src/decorators/token.decorator';

@Controller('oauth')
export class OauthController {
  constructor(
    private readonly oauthService: OauthService,
    private readonly configService: ConfigService,
  ) {}

  @UseGuards(AuthGuard)
  @TokenType(['user'])
  @Post()
  async createOauthApp(@Body() createOauthAppDto: CreateOauthAppDto) {
    return this.oauthService.createOauthApp(createOauthAppDto);
  }

  @UseGuards(AuthGuard)
  @AuthType('oauth')
  @TokenType(['user'])
  @Get('authorize')
  authorize(
    @Req() req: { user: any; authType: string },
    @Query() authorizeOauthAppDto: AuthorizeOauthAppDto,
  ) {
    // If the user is not logged in, redirect to the login page to login first
    if (req.authType === 'oauth' && !req.user) {
      return { redirectUri: this.configService.get('FRONTEND_LOGIN_URI') };
    }

    return this.oauthService.authorize(authorizeOauthAppDto, req.user.id);
  }

  @UseGuards(ClientOAuthGuard)
  @Post('token')
  async token(@Body() tokenDto: TokenDto) {
    return this.oauthService.token(tokenDto);
  }
}
