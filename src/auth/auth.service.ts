import { BadRequestException, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from 'src/dtos/auth/register.dto';
import { User } from 'src/models/user.model';
import { InjectModel } from '@nestjs/sequelize';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User)
    private userModel: typeof User,
    private jwtService: JwtService,
  ) {}

  async checkEmailExists(email: string): Promise<boolean> {
    const user = await this.userModel.findOne({ where: { email } });
    return !!user;
  }

  async register(registerDto: RegisterDto) {
    const { name, email, password } = registerDto;

    if (await this.checkEmailExists(email)) {
      throw new BadRequestException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.userModel.create({
      name,
      email,
      password: hashedPassword,
    });

    return { name: user.name, email: user.email };
  }

  async createAccessToken(data: { role: number; user: any }): Promise<any> {
    const token = {
      expiresIn: 7 * 24 * 60 * 60, // 7 days
      accessToken: await this.jwtService.signAsync({
        type: 'user',
        user: data.user,
        role: data.role,
      }),
    };

    if (data.user && data.user.password) {
      delete data.user.password;
    }

    token['user'] = data.user;
    token['role'] = data.role;

    return token;
  }

  async login(loginDto: { email: string; password: string }) {
    const { email, password } = loginDto;
    const user = await this.userModel.findOne({ where: { email } });

    if (!user) {
      throw new BadRequestException('Invalid email or password');
    }

    if (!user.dataValues || !user.dataValues.password) {
      throw new BadRequestException('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.dataValues.password,
    );

    if (!isPasswordValid) {
      throw new BadRequestException('Invalid email or password');
    }

    const token = await this.createAccessToken({ role: user.role_id, user });

    return { accessToken: token.accessToken, expiresIn: token.expiresIn };
  }
}
