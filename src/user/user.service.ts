import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from 'src/models/user.model';

@Injectable()
export class UserService {
  constructor(@InjectModel(User) private readonly userModel: typeof User) {}

  async getProfile(userId: number) {
    const user = await this.userModel.findOne({
      where: { id: userId },
      attributes: { exclude: ['password'] },
    });

    return user;
  }
}
