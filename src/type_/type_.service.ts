import { Injectable, NotFoundException } from '@nestjs/common';


import { Type_ } from './entities/type_.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class TypeService {
  constructor(
    @InjectRepository(Type_) private typeRepository: Repository<Type_>,
  ) {}

  async create(createType: Type_) {
    const typeF_=await this.findOne(createType.id)
     if(!typeF_){
      throw new NotFoundException("city already exists")
    }
    const type_=this.typeRepository.create(typeF_)
    return this.typeRepository.save(type_)
  }

  async findAll() {
    return await this.typeRepository.find();
  }

  async findOne(id: number) {
    const type_ = this.typeRepository.findOne({ where: { id: id } });
    if (!type_) {
      throw new NotFoundException('city not found');
    }

    return type_;
  }
}
