import { Module } from '@nestjs/common';
import { TypeService } from './type_.service';
import { TypeController } from './type_.controller';
import { Type_ } from './entities/type_.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports:[TypeOrmModule.forFeature([Type_])],
  controllers: [TypeController],
  providers: [TypeService],
})
export class TypeModule {}
