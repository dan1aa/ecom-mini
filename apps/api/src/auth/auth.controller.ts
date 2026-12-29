import { Body, Controller, HttpCode, Post, Res } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthResponse, LoginDto, RegisterDto } from '@ecom/shared';
import { Public } from '../decorators/public.decorator.js';
import type { Response } from 'express';

@Controller('auth')
export class AuthController {

  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  @HttpCode(200)
  async register(@Body() dto: RegisterDto): Promise<AuthResponse> {
    return await this.authService.register(dto)
  }

  @Public()
  @Post('login')
  @HttpCode(200)
  async login(@Body() dto: LoginDto): Promise<AuthResponse> {
    return await this.authService.login(dto)
  }

  @Post('logout')
  @HttpCode(200)
  async logout(@Res({passthrough: true}) res: Response) {
    res.cookie('ecom_token', '', {
        httpOnly: true,
        sameSite: 'lax',
        secure: true,
        path: '/',
        maxAge: 0,
      });
      return { ok: true };
  }
}
