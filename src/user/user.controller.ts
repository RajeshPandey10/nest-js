import { Controller,Get } from '@nestjs/common';

@Controller('user')//decorator
export class UserController {
    @Get()
    getUser(){
    return '<h1 style="color:red;">User data fetched successfully</h1>'
    }
}
