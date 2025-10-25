import { Injectable, NotFoundException } from "@nestjs/common";
import { Card } from "./entities/card.entity";
import { Repository } from "typeorm";
import { Type_ } from "src/type_/entities/type_.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { City } from "src/cities/entities/city.entity";

@Injectable()
export class CardsService{

    constructor(
    @InjectRepository(Card)
    private readonly cardRepo: Repository<Card>,
    @InjectRepository(Type_)
    private readonly typeRepo: Repository<Type_>,
    @InjectRepository(City)
    private readonly cityRepo: Repository<City>,
  ) {}

  async create(card:Card ) {
    const type = await this.typeRepo.findOneBy({ id: card.type_.id });
    const city = await this.cityRepo.findOneBy({ id: card.city.id });

    if (!type) throw new NotFoundException('Type not found');
    if (!city) throw new NotFoundException('City not found');

    const newCard = this.cardRepo.create(card);

    return this.cardRepo.save(newCard);
  }

  findAll() {
    return this.cardRepo.find();
  }

  findOne(id: number) {
    return this.cardRepo.findOneBy({ id });
  }

  async remove(id: number) {
    const card = await this.cardRepo.findOneBy({ id });
    if (!card) throw new NotFoundException('Card not found');
    return this.cardRepo.remove(card);
  }
}

