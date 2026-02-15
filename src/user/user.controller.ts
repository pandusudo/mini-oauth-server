import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { AuthGuard } from 'src/guards/auth.guard';
import { TokenType } from 'src/decorators/token.decorator';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(AuthGuard)
  @Get('profile')
  getProfile(@Req() req: { user: any }) {
    return this.userService.getProfile(req.user.id);
  }

  @UseGuards(AuthGuard)
  @TokenType(['user'])
  @Get('profile-user-only')
  getProfileUserOnly(@Req() req: { user: any }) {
    return this.userService.getProfile(req.user.id);
  }

  @UseGuards(AuthGuard)
  @TokenType(['oauth'])
  @Get('profile-oauth-only')
  getProfileOauthOnly(@Req() req: { user: any }) {
    return this.userService.getProfile(req.user.id);
  }
}
