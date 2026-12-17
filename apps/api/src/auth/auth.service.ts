import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {

  async register(user: any): Promise<any> {
    return user;
  }

}
