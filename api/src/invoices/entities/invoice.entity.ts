import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import {User} from '../../users/entities/user.entity';
import {Client} from '../../clients/entities/client.entity';
import {InvoiceItem} from './invoice-item.entity';

export enum InvoiceStatus {
  DRAFT = 'draft',
  SENT = 'sent',
  PAID = 'paid',
  OVERDUE = 'overdue',
}

@Entity('invoices')
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({unique: true})
  invoiceNumber: string;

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

  @OneToMany(() => InvoiceItem, item => item.invoice, {cascade: true})
  items: InvoiceItem[];

  @Column('decimal', {precision: 10, scale: 2})
  subtotal: number;

  @Column('decimal', {precision: 10, scale: 2, default: 0})
  tax: number;

  @Column('decimal', {precision: 10, scale: 2, default: 0})
  discount: number;

  @Column('decimal', {precision: 10, scale: 2})
  total: number;

  @Column({
    type: 'enum',
    enum: InvoiceStatus,
    default: InvoiceStatus.DRAFT,
  })
  status: InvoiceStatus;

  @Column('date')
  dueDate: Date;

  @Column('date', {nullable: true})
  paidDate: Date;

  @Column({type: 'text', nullable: true})
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

