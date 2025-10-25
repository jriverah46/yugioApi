import { City } from 'src/cities/entities/city.entity';
import { Type_ } from 'src/type_/entities/type_.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Card {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  name: string;
  @Column()
  power: number;
  @Column()
  imageUrl: string;

  @ManyToOne(() => City, (city) => city.cards, { eager: true })
  city: City;

  @ManyToOne(() => Type_, (type) => type.cards, { eager: true })
  type_: Type_;
}
