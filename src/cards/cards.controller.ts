import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { CardsService } from './cards.service';
import { Card } from './entities/card.entity';


@Controller('cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Post()
  create(@Body() card: Card) {
    return this.cardsService.create(card);
  }

  @Get()
  findAll() {
    return this.cardsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.cardsService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.cardsService.remove(id);
  }
}