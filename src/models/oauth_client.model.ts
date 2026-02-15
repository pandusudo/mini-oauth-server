import {
  AllowNull,
  Column,
  DataType,
  Default,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { AuthorizationCode } from './auth_code.model';

@Table({
  tableName: 'oauth_clients',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class OAuthClient extends Model {
  @AllowNull(false)
  @Column
  client_id: string;

  @AllowNull(false)
  @Column
  client_secret: string;

  @AllowNull(false)
  @Column
  redirect_uri: string;

  @AllowNull(false)
  @Column
  name: string;

  @AllowNull(false)
  @Default(DataType.NOW)
  @Column(DataType.DATE)
  created_at: Date;

  @AllowNull(false)
  @Default(DataType.NOW)
  @Column(DataType.DATE)
  updated_at: Date;

  @HasMany(() => AuthorizationCode)
  authCodes: AuthorizationCode[];
}
