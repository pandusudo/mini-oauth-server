import { SetMetadata } from '@nestjs/common';

export const TOKEN_TYPES = 'roles';
export const TokenType = ([...tokenTypes]: string[]) =>
  SetMetadata(TOKEN_TYPES, tokenTypes);
