import { SetMetadata } from '@nestjs/common';

export const AUTH_TYPE = 'auth_type';
export const AuthType = (authType: string) => SetMetadata(AUTH_TYPE, authType);
