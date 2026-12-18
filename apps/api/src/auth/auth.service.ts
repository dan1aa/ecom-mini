import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthResponse, RegisterDto, LoginDto } from '@ecom/shared'
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service.js';
import { UserModel } from '../models/db.models.js';
import * as bcrypt from 'bcrypt'

@Injectable()
export class AuthService {

  constructor(private readonly jwtService: JwtService, private readonly prismaService: PrismaService) {}

  async register(dto: RegisterDto): Promise<AuthResponse> {
    const { name, email, password, repeat_password } = dto;
    const exists: UserModel | null = await this.prismaService.db.orm.public.user.where({ email }).first();

    if (exists) {
      throw new ConflictException(
        `User with email ${email} already exists`
      )
    }

    if (password != repeat_password) {
      throw new BadRequestException('Passwords don`t match')
    }

    const hashed = await bcrypt.hash(password, 10)
    const newUser = await this.prismaService.db.orm.public.user.create({
      email,
      name,
      password: hashed
    })

    return this.buildAuthResponse(newUser.id, email, name)
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const { email, password } = dto;

    const user: UserModel | null = await this.prismaService.db.orm.public.user.where({ email }).first();

    if (!user) {
      throw new UnauthorizedException(`User with email ${email} does not exist`);
    }

    const passwordValid = await bcrypt.compare(password, user.password)
    if (!passwordValid) {
      throw new UnauthorizedException('Incorrect password')
    }

    return this.buildAuthResponse(user.id, email, user.name || "")
  }

  private async buildAuthResponse(id: number, email: string, name: string): Promise<AuthResponse> {
    const payload = { sub: id, email };
    const access_token = await this.jwtService.signAsync(payload)

    return { access_token, user: { id, email, name } }
  }

}
