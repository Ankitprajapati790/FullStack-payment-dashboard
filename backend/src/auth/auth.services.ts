import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async validateUser(username: string, password: string): Promise<string | null> {
    // Hardcoded admin for simplicity
    if (username === 'admin' && password === 'admin123') {
      const payload = { username, role: 'admin' };
      return this.jwtService.sign(payload);
    }
    return null;
  }
}
