import {BindingScope, inject, injectable} from '@loopback/core';
import {UserRepository} from '../repositories/user.repository';
import {RegisterDto} from '../dtos';
import {User} from '../models/user.model';

@injectable({scope: BindingScope.SINGLETON})
export class UserService {
  constructor(
    @inject('repositories.UserRepository')
    private readonly userRepo: UserRepository,
  ) {}

  async register(registerDto: RegisterDto) {
    const userFound = await this.userRepo.findOne({
      where: {email: registerDto.email},
    });

    if (userFound == null) {
      throw Object.assign(new Error('Email already exist!'), {
        statusCode: 409,
      });
    }

    const user = await this.userRepo.create(
      new User({
        email: registerDto.email,
        name: registerDto.name,
        passwordHashed: registerDto.password,
      }),
    );

    return user;
  }
}
