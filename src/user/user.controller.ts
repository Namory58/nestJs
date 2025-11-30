import { Controller,Get } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users') // lien 
export class UserController {
    constructor(private readonly userService: UserService) {}
    // localshost  /
      @Get()
      getUsers() {
        return this.userService.getUsers(); // appel de mon service implementer 
      }
}
