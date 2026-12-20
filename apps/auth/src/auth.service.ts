import { Injectable } from '@nestjs/common';
import type { Response } from 'express';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { GetUserDto } from './users/dto/get-user.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService:JwtService,
    private readonly configService:ConfigService
  ){}
  async login(response:Response,user: GetUserDto):Promise<GetUserDto> {
    const payload = {
      userId: user.userId,
    }
    const token = await this.jwtService.signAsync(payload);
    const expires = new Date();
    expires.setSeconds(expires.getSeconds() + this.configService.get("JWT_EXPIRATION"))
    response.cookie("Authentication",token,{
      httpOnly:true,
      expires:expires
    });
    return {
      userId: user.userId,
      email: user.email
    };
  }
}
