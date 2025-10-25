import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { City } from './entities/city.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CitiesService {

  constructor(@InjectRepository(City) private cityRepository:Repository<City>){

  }
  async create(createCity: City) {
    const cityFound= await this.findOne(createCity.id)
    if(cityFound){
      throw new NotFoundException("city already exists")
    }
    const city=this.cityRepository.create(createCity)
    return this.cityRepository.save(city)
  }

  async findAll() {
    return await this.cityRepository.find();
  }

  async findOne(id: number){
    const city=await this.cityRepository.findOne({where:{id:id}})
    if (!city){
      throw new NotFoundException("city not found")
    }
    return city;
  }

  
}
