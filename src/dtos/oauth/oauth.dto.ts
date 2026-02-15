import { IsString } from 'class-validator';

export class CreateOauthAppDto {
  @IsString()
  name: string;

  @IsString()
  website: string;

  @IsString()
  redirect_uri: string;
}
