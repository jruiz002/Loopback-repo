import {BindingScope, inject, injectable} from '@loopback/core';
import {UserRepository} from '../repositories/user.repository';
import {RegisterDto} from '../dtos';
import {User} from '../models/user.model';
import {AuthService} from './auth.service';

@injectable({scope: BindingScope.SINGLETON})
export class UserService {
  constructor(
    @inject('repositories.UserRepository')
    private readonly userRepo: UserRepository,
    @inject('services.AuthService')
    private readonly authService: AuthService,
  ) {}

  async register(registerDto: RegisterDto) {
    const userFound = await this.userRepo.findOne({
      where: {email: registerDto.email},
    });

    if (userFound != null) {
      throw Object.assign(new Error('Email already exist!'), {
        statusCode: 409,
      });
    }

    const hashedPassword = await this.authService.hashPassword(registerDto.password);

    const user = await this.userRepo.create(
      new User({
        email: registerDto.email,
        name: registerDto.name,
        passwordHashed: hashedPassword,
      }),
    );

    const token = this.authService.generateToken({
      sub: user.id,
      email: user.email,
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      token,
    };
  }
}
