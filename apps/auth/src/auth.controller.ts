import {  Controller,  Post, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LocalAuthGuard } from './guards/local-auth.guard.js';
import type { Response } from 'express';
import { CurrentUser } from '@app/common';
import { GetUserDto } from './users/dto/get-user.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @UseGuards(LocalAuthGuard)
  async login(
    @Res({passthrough:true}) response:Response,
    @CurrentUser() user: GetUserDto
  ):Promise<GetUserDto> {
    return this.authService.login(response,user);
  }
}
