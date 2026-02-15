import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import * as bcrypt from 'bcrypt';
import { OAuthClient } from 'src/models/oauth_client.model';

@Injectable()
export class ClientOAuthGuard implements CanActivate {
  constructor(
    @InjectModel(OAuthClient)
    private oauthClientModel: typeof OAuthClient,
  ) {}

  async canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest();

    const auth = req.headers.authorization;

    if (!auth || !auth.startsWith('Basic ')) {
      throw new UnauthorizedException();
    }

    const base64 = auth.replace('Basic ', '');
    const decoded = Buffer.from(base64, 'base64').toString('utf8');

    const [clientId, clientSecret] = decoded.split(':');

    const client = await this.oauthClientModel.findOne({
      where: { client_id: clientId },
    });

    if (!client) throw new UnauthorizedException();

    const valid = await bcrypt.compare(
      clientSecret,
      client.dataValues.client_secret,
    );

    if (!valid) throw new UnauthorizedException();

    req.client = client;

    return true;
  }
}
