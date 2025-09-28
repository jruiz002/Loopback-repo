import {BindingScope, injectable, inject} from '@loopback/core';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';

@injectable({scope: BindingScope.SINGLETON})
export class AuthService {
  constructor(
    @inject('config.jwt.secret') private jwtSecret: string,
  ) {}

  async hashPassword(plain: string) {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(plain, salt);
  }

  async verifyPassword(plain: string, hash: string) {
    return bcrypt.compare(plain, hash);
  }

  generateToken(payload: object, options?: jwt.SignOptions) {
    return jwt.sign(payload, this.jwtSecret, {...options, expiresIn: '1h'});
  }

  verifyToken(token: string) {
    return jwt.verify(token, this.jwtSecret);
  }
}