import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

interface User {
  email: string;
  password: string;
  name: string;
}

@Injectable()
export class AuthService {
  private users: Map<string, User> = new Map();
  private readonly ADMIN_EMAIL = 'admin@roupremium.com';
  private readonly ADMIN_PASSWORD = 'admin123';

  register(registerDto: RegisterDto) {
    if (this.users.has(registerDto.email)) {
      return { success: false, message: 'Email already registered' };
    }

    this.users.set(registerDto.email, {
      email: registerDto.email,
      password: registerDto.password,
      name: registerDto.name,
    });

    return { success: true };
  }

  login(loginDto: LoginDto) {
    // Check admin credentials
    if (loginDto.email === this.ADMIN_EMAIL && loginDto.password === this.ADMIN_PASSWORD) {
      return {
        success: true,
        user: {
          email: loginDto.email,
          name: 'Admin',
          isAdmin: true,
        },
      };
    }

    // Check regular user
    const user = this.users.get(loginDto.email);
    if (user && user.password === loginDto.password) {
      return {
        success: true,
        user: {
          email: user.email,
          name: user.name,
          isAdmin: false,
        },
      };
    }

    return { success: false, message: 'Invalid email or password' };
  }
}