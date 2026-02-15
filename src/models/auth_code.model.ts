import {
  Table,
  Column,
  Model,
  DataType,
  Default,
  AllowNull,
  ForeignKey,
  Index,
  BelongsTo,
} from 'sequelize-typescript';
import { User } from './user.model';
import { OAuthClient } from './oauth_client.model';

@Table({
  tableName: 'authorization_codes',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class AuthorizationCode extends Model {
  @AllowNull(false)
  @Index({ unique: true })
  @Column
  code: string;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column
  user_id: number;

  @ForeignKey(() => OAuthClient)
  @AllowNull(false)
  @Column
  oauth_client_id: number;

  @AllowNull(false)
  @Column
  code_challenge: string;

  @AllowNull(false)
  @Column
  code_challenge_method: string;

  @AllowNull(true)
  @Column
  redirect_uri: string;

  @AllowNull(false)
  @Column(DataType.DATE)
  expires_at: Date;

  @AllowNull(false)
  @Default(DataType.NOW)
  @Column(DataType.DATE)
  created_at: Date;

  @AllowNull(false)
  @Default(DataType.NOW)
  @Column(DataType.DATE)
  updated_at: Date;

  @AllowNull(false)
  @Default(false)
  @Column(DataType.BOOLEAN)
  used: boolean;

  @BelongsTo(() => OAuthClient)
  client: OAuthClient;

  @BelongsTo(() => User)
  user: User;
}
