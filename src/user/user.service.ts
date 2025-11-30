import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class UserService {
    // Creation d'un contructeur 

    constructor (private readonly prisma : PrismaService){}
    // effectuer des requêtes  dans mon service
    async getUsers(){
       const users =  await this.prisma.user.findMany({
        select : {
            id : true,
            email : true,
            firstName : true
        }
       });
       return users;
    }
}
