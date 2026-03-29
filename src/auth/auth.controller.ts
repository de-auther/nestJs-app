import { Controller, Post, Body, Session } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService){}

    @Post('signup')
    async signup(@Body() body:{email:string,password:string}){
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
    }
