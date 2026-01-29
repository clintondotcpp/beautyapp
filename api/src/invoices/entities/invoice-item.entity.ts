import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import {Invoice} from './invoice.entity';
import {Service} from '../../catalog/entities/service.entity';

@Entity('invoice_items')
export class InvoiceItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Invoice, invoice => invoice.items, {onDelete: 'CASCADE'})
  @JoinColumn({name: 'invoiceId'})
  invoice: Invoice;

  @Column()
  invoiceId: string;

  @ManyToOne(() => Service, {nullable: true})
  @JoinColumn({name: 'serviceId'})
  service: Service;

  @Column({nullable: true})
  serviceId: string;

  @Column()
  description: string;

  @Column('decimal', {precision: 10, scale: 2})
  quantity: number;

  @Column('decimal', {precision: 10, scale: 2})
  price: number;

  @Column('decimal', {precision: 10, scale: 2})
  total: number;
}

