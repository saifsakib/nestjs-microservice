import { HttpException, Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException, UnprocessableEntityException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UsersRepository } from './users.repository.js';
import bcryptjs from "bcryptjs"
import { UsersDocument } from './users.schema.js';
import { GetUserDto } from './dto/get-user.dto.js';
@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository:UsersRepository
  ){}

  async validateCreateUserDto(createUserDto:CreateUserDto){
    try {
      await this.usersRepository.findOne({email:createUserDto.email});
    } catch (error) {
      return
    }
    throw new UnprocessableEntityException("Email already in use")
  }

  async create(createUserDto: CreateUserDto):Promise<GetUserDto> {
    await this.validateCreateUserDto(createUserDto)
    const user = await this.usersRepository.create({
      ...createUserDto,
      password: await bcryptjs.hash(createUserDto.password,10)
    });
    return {
      userId: user._id.toHexString(),
      email: user.email
    };
  }

  async verifyUser(email:string, password:string):Promise<GetUserDto>{
    try {
      const user =await this.usersRepository.findOne({email});
      if (!user) {
        throw new NotFoundException("User not found")
      }

      const isValidPassword = bcryptjs.compare(password,user.password);
      if (!isValidPassword) {
        throw new UnauthorizedException("Password does not match")
      }

      return {
        userId:user.email,
        email:user.email
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new InternalServerErrorException('Something went wrong');
    }
  }

  async getUser(payload:GetUserDto):Promise<GetUserDto>{
    const user =await this.usersRepository.findOne({_id:payload.userId});
    if (!user) {
      throw new UnauthorizedException("User not found")
    }
    return {
      userId:user.email,
      email:user.email
    };
  }
}
