import { IsDefined, IsNotEmpty, IsString } from 'class-validator';

export class AuthorizeOauthAppDto {
  @IsString()
  response_type: string;

  @IsString()
  @IsNotEmpty()
  @IsDefined()
  client_id: string;

  @IsString()
  @IsNotEmpty()
  @IsDefined()
  redirect_uri: string;

  @IsString()
  @IsNotEmpty()
  @IsDefined()
  code_challenge: string;
}
