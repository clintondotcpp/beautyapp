import {Injectable, NotFoundException} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Repository} from 'typeorm';
import {Payment} from './entities/payment.entity';
import {CreatePaymentDto} from './dto/create-payment.dto';
import {Invoice} from '../invoices/entities/invoice.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private paymentsRepository: Repository<Payment>,
    @InjectRepository(Invoice)
    private invoicesRepository: Repository<Invoice>,
  ) {}

  async create(userId: string, createPaymentDto: CreatePaymentDto): Promise<Payment> {
    const invoice = await this.invoicesRepository.findOne({
      where: {id: createPaymentDto.invoiceId, userId},
    });

    if (!invoice) {
      throw new NotFoundException(`Invoice with ID ${createPaymentDto.invoiceId} not found`);
    }

    const payment = this.paymentsRepository.create({
      ...createPaymentDto,
      userId,
    });

    const savedPayment = await this.paymentsRepository.save(payment);

    if (savedPayment.status === 'completed') {
      invoice.status = 'paid' as any;
      invoice.paidDate = new Date();
      await this.invoicesRepository.save(invoice);
    }

    return savedPayment;
  }

  async findAll(userId: string, invoiceId?: string): Promise<Payment[]> {
    const query = this.paymentsRepository
      .createQueryBuilder('payment')
      .leftJoinAndSelect('payment.invoice', 'invoice')
      .where('payment.userId = :userId', {userId});

    if (invoiceId) {
      query.andWhere('payment.invoiceId = :invoiceId', {invoiceId});
    }

    return await query.orderBy('payment.createdAt', 'DESC').getMany();
  }

  async findOne(id: string, userId: string): Promise<Payment> {
    const payment = await this.paymentsRepository.findOne({
      where: {id, userId},
      relations: ['invoice'],
    });

    if (!payment) {
      throw new NotFoundException(`Payment with ID ${id} not found`);
    }

    return payment;
  }
}

