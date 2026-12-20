import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { GetUserDto } from "../../../../apps/auth/src/users/dto/get-user.dto.js";

const GetCurrentUser = (context:ExecutionContext):GetUserDto => {
    const user = context.switchToHttp().getRequest()?.user;
    return {
        userId: user._id.toHexString(),
        email: user.email
    }
}

export const CurrentUser = createParamDecorator((_data:unknown,context:ExecutionContext)=>GetCurrentUser(context))