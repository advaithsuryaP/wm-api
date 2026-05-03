import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'decision_models' })
export class DecisionModel {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column()
    description: string;

    @Column()
    documentation: string;

    @Column()
    documentationType: string;
}
