import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { OAuthClient } from './models/oauth_client.model';
import { User } from './models/user.model';
import { Role } from './models/role.model';
import { SequelizeModule } from '@nestjs/sequelize';
import { JwtModule } from '@nestjs/jwt';
import { OauthModule } from './oauth/oauth.module';
import { jwtConstants } from './constants/jwt';
import { AuthorizationCode } from './models/auth_code.model';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        dialect: 'postgres',
        host: configService.get('DATABASE_HOST'),
        port: +configService.get('DATABASE_PORT'),
        username: configService.get('DATABASE_USERNAME'),
        password: configService.get('DATABASE_PASSWORD'),
        database: configService.get('DATABASE_NAME'),
        models: [OAuthClient, User, Role, AuthorizationCode],
        autoLoadModels: true, // models will be loaded automatically
        synchronize: false, // disable automatically loaded models will be synchronized, use migrate
        ...(process.env.DB_SSL == 'true' && {
          ssl: process.env.NEST_ENV == 'production',
          dialectOptions: {
            ssl: {
              rejectUnauthorized: false,
            },
          },
        }),
        pool: {
          max: 10, // maximum number of connections in pool
          min: 0, // minimum number of connections in pool
          acquire: 30000, // maximum time (ms) to acquire a connection from the pool
          idle: 10000, // maximum time (ms) that a connection can be idle in the pool
        },
      }),
    }),
    AuthModule,
    JwtModule.register({
      global: true,
      secret: jwtConstants.secret,
      signOptions: {
        expiresIn: '7d',
      },
    }),
    OauthModule,
    UserModule,
  ],
})
export class AppModule {}
