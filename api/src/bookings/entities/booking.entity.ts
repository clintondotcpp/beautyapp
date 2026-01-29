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
import {Client} from '../../clients/entities/client.entity';
import {Service} from '../../catalog/entities/service.entity';

export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User)
  @JoinColumn({name: 'userId'})
  user: User;

  @Column()
  userId: string;

  @ManyToOne(() => Client)
  @JoinColumn({name: 'clientId'})
  client: Client;

  @Column()
  clientId: string;

  @ManyToOne(() => Service)
  @JoinColumn({name: 'serviceId'})
  service: Service;

  @Column()
  serviceId: string;

  @Column('date')
  date: Date;

  @Column()
  time: string;

  @Column({
    type: 'enum',
    enum: BookingStatus,
    default: BookingStatus.PENDING,
  })
  status: BookingStatus;

  @Column({type: 'text', nullable: true})
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

