import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { UsersService } from "../users/users.service.js";
import { GetUserDto } from "../users/dto/get-user.dto.js";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){
    constructor(
        private readonly configService:ConfigService,
        private readonly usersService:UsersService,
    ){
        super({
            jwtFromRequest:ExtractJwt.fromExtractors([
                (request:any)=> request?.cookies?.Authentication
            ]),
            secretOrKey: configService.get("JWT_SECRET") as unknown as string
        })
    }
    
    validate(payload:GetUserDto):Promise<GetUserDto> {
        return this.usersService.getUser(payload)
    }
}