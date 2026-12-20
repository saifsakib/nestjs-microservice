import { IsString, IsEmail} from 'class-validator'
export class GetUserDto {
    @IsString()
    userId:string;

    @IsEmail()
    email:string;
}
