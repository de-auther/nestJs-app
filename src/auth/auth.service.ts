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

async findUsers(options: {
  search?: string;
  sortBy?: string;
  order?: 'ASC' | 'DESC';
  limit?: number;
  page?: number;
}) {
  const { search, sortBy = 'id', order = 'ASC', limit = 10, page = 1 } = options;

  const qb = this.repo.createQueryBuilder('user');

  //search
  if (search) {
    qb.where('user.email ILIKE :search', {
      search: `%${search}%`,
    });
  }

//sorting
  const allowedSortFields = ['id', 'email'];
  const safeSort = allowedSortFields.includes(sortBy) ? sortBy : 'id';

  qb.orderBy(`user.${safeSort}`, order);
  qb.skip((page - 1) * limit).take(limit);
  qb.select(['user.id', 'user.email']);

  return qb.getMany();
}
}