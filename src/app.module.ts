import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CitiesModule } from './cities/cities.module';

import { TypeModule } from './type_/type_.module';
import dotenv from "dotenv"
import { CardModule } from './cards/cards.module';
dotenv.config();
@Module({
  imports: [
      TypeOrmModule.forRoot({
        type: 'mysql',
        port: Number(process.env.DB_PORT),
        host: process.env.DB_HOST,
        username: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        entities: [__dirname+'/**/*.entity{.ts,.js}'],
        synchronize: true,
      }),
      CitiesModule,
      TypeModule,
      CardModule
    ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
