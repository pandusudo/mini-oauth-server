import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { jwtConstants } from 'src/constants/jwt';
import { AUTH_TYPE } from 'src/decorators/auth.decorator';
import { TOKEN_TYPES } from 'src/decorators/token.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const authType = this.reflector.getAllAndOverride<string>(AUTH_TYPE, [
      context.getHandler(),
      context.getClass(),
    ]);

    const tokenTypes = this.reflector.getAllAndOverride<string[]>(TOKEN_TYPES, [
      context.getHandler(),
      context.getClass(),
    ]);

    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token && authType === 'oauth') {
      request['user'] = null;
      request['authType'] = 'oauth';
      return true;
    }

    if (!token) {
      throw new UnauthorizedException();
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: jwtConstants.secret,
      });

      if (tokenTypes && !tokenTypes.includes(payload.type)) {
        throw new UnauthorizedException();
      }

      request['user'] = payload.user;
      request['authType'] = payload.type;
    } catch {
      throw new UnauthorizedException();
    }
    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
