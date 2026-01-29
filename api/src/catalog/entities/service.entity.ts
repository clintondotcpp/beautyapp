import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import {User} from '../../users/entities/user.entity';

@Entity('services')
export class Service {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({type: 'text', nullable: true})
  description: string;

  @Column('decimal', {precision: 10, scale: 2})
  price: number;

  @Column()
  duration: number;

  @Column()
  category: string;

  @Column('simple-array', {nullable: true})
  images: string[];

  @Column({default: true})
  isActive: boolean;

  @ManyToOne(() => User)
  @JoinColumn({name: 'userId'})
  user: User;

  @Column()
  userId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

