import {inject} from '@loopback/core';
import {UserService} from '../services/user.service';
import {post, requestBody} from '@loopback/rest';
import {RegisterDto} from '../dtos';

export class UserController {
  constructor(
    @inject('services.UserService') private readonly userService: UserService,
  ) {}

  @post("/users/register")
  async register(@requestBody() registerDto: RegisterDto) {
    return this.userService.register(registerDto);
  }
}
