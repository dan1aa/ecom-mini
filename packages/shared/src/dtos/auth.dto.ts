import { IsEmail, IsString, Length } from 'class-validator'

export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @Length(8)
  password: string;
}

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @Length(1)
  name: string;

  @IsString()
  @Length(8)
  password: string;

  @IsString()
  @Length(8)
  repeat_password: string;
}

export interface AuthResponse {
  access_token: string,
  user: {
    id: number,
    email: string,
    name: string
  }
}
