import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async login(password: string): Promise<{ access_token: string }> {
    const hash = process.env.ADMIN_PASSWORD_HASH ?? '';
    const valid = await bcrypt.compare(password, hash);
    if (!valid) throw new UnauthorizedException('Invalid password');

    const payload = { role: 'admin', sub: 'nextcar-admin' };
    return { access_token: this.jwtService.sign(payload) };
  }
}
