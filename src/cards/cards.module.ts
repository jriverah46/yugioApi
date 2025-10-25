import { Module } from '@nestjs/common';

import { CardsController } from './cards.controller';
import { CardsService } from './cards.service';
import { Card } from './entities/card.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { City } from 'src/cities/entities/city.entity';
import { Type_ } from 'src/type_/entities/type_.entity';


@Module({
  imports:[TypeOrmModule.forFeature([Card,City,Type_])],
  controllers: [CardsController],
  providers: [CardsService],
  exports: [],
})
export class CardModule {}
