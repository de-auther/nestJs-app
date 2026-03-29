import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private repo:Repository<User>
    ){}

async signup(email:string,password:string){
    const user = this.repo.create({email,password});
    await this.repo.save(user);
    return user;
}
async validateUser(email:string,password:string){
    return this.repo.findOne({where:{email,password}});
}
}