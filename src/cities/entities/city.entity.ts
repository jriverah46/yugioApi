import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm"
import {Card} from"../../cards/entities/card.entity"
@Entity()
export class City {
    @PrimaryGeneratedColumn()
    id:number
    @Column()
    name:string

    @OneToMany(()=>Card,(card)=>card.city)
    cards:Card[]
}
