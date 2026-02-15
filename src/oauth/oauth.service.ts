import { BadRequestException, Injectable, UseGuards } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CreateOauthAppDto } from 'src/dtos/oauth/oauth.dto';
import { OAuthClient } from 'src/models/oauth_client.model';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { AuthorizeOauthAppDto } from 'src/dtos/oauth/autorize-oauth.dto';
import { AuthorizationCode } from 'src/models/auth_code.model';
import { TokenDto } from 'src/dtos/oauth/token.dto';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class OauthService {
  constructor(
    @InjectModel(OAuthClient)
    private oauthClientModel: typeof OAuthClient,
    @InjectModel(AuthorizationCode)
    private authorizationCodeModel: typeof AuthorizationCode,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async createOauthApp(
    createOauthAppDto: CreateOauthAppDto,
  ): Promise<{ client_id: string; client_secret: string }> {
    const clientId = `client_${crypto.randomUUID()}`;
    const clientSecret = crypto.randomBytes(32).toString('hex');

    const hashedClientSecret = await bcrypt.hash(clientSecret, 10);

    await this.oauthClientModel.create({
      name: createOauthAppDto.name,
      redirect_uri: createOauthAppDto.redirect_uri,
      client_id: clientId,
      client_secret: hashedClientSecret,
    });

    return { client_id: clientId, client_secret: clientSecret };
  }

  async authorize(authorizeOauthAppDto: AuthorizeOauthAppDto, userId: number) {
    const client = await this.oauthClientModel.findOne({
      where: { client_id: authorizeOauthAppDto.client_id },
    });

    if (!client) {
      throw new BadRequestException('Invalid client_id');
    }

    if (client.dataValues.redirect_uri !== authorizeOauthAppDto.redirect_uri) {
      throw new BadRequestException('Invalid redirect_uri');
    }

    const code = crypto.randomBytes(16).toString('hex');

    await this.authorizationCodeModel.create({
      code,
      oauth_client_id: client.dataValues.id,
      user_id: userId,
      code_challenge: authorizeOauthAppDto.code_challenge,
      code_challenge_method: 'S256',
      expires_at: new Date(Date.now() + 10 * 60 * 1000),
    });

    return {
      code,
      redirect_uri: this.configService.get('FRONTEND_CONSENT_URI'),
    };
  }

  async token(tokenDto: TokenDto) {
    const client = await this.authorizationCodeModel.findOne({
      where: { code: tokenDto.code },
    });

    if (!client) {
      throw new BadRequestException('Invalid code');
    }

    if (client.dataValues.expires_at < new Date()) {
      throw new BadRequestException('Code has expired');
    }

    if (client.dataValues.used) {
      throw new BadRequestException('Code has already been used');
    }

    const computedChallenge = crypto
      .createHash('sha256')
      .update(tokenDto.code_verifier)
      .digest()
      .toString('base64url');

    if (client.dataValues.code_challenge !== computedChallenge) {
      throw new BadRequestException('Invalid code_challenge');
    }

    client.dataValues.used = true;
    await client.save();

    const payload = {
      user: { id: client.dataValues.user_id },
      client_id: client.dataValues.oauth_client_id,
      type: 'oauth',
    };
    const accessToken = await this.jwtService.signAsync(payload, {
      expiresIn: 7 * 24 * 60 * 60, // 7 days
    });

    return { token: accessToken, expires_in: 7 * 24 * 60 * 60 };
  }
}
