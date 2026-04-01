import { Controller, Post, Body, Session, Get, Query } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService){}

    @Post('signup')
    async signup(@Body() body:any){
        return this.authService.signup(body.email,body.password);
    }
    @Post('login')
    async login(@Body() body:{email:string,password:string},@Session() session:any){
        const user = await this.authService.validateUser(body.email,body.password);
        if(user){
            session.userId = user.id;
            return {message:'Logged in'};
            }else{
                return {message:"invalid credintials"}
            
            }
        }
    @Post('logout')
    async logout(@Session() session:any){
        session.distroy();
        return {message:"loggedOut"}
    }

@Get('users')
async getUsers(
  @Session() session: any,
  @Query('search') search?: string,
  @Query('sortBy') sortBy: string = 'id',
  @Query('order') order: 'ASC' | 'DESC' = 'ASC',
  @Query('limit') limit: number = 10,
  @Query('page') page: number = 1,
) {
  if (!session.userId) {
    return { message: 'Unauthorized' };
  }

  return this.authService.findUsers({
    search,
    sortBy,
    order,
    limit: Number(limit),
    page: Number(page),
  });
}
}


