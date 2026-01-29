import {Injectable, NotFoundException} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Repository} from 'typeorm';
import {Invoice, InvoiceStatus} from './entities/invoice.entity';
import {InvoiceItem} from './entities/invoice-item.entity';
import {CreateInvoiceDto} from './dto/create-invoice.dto';
import {UpdateInvoiceDto} from './dto/update-invoice.dto';
import {v4 as uuidv4} from 'uuid';

@Injectable()
export class InvoicesService {
  constructor(
    @InjectRepository(Invoice)
    private invoicesRepository: Repository<Invoice>,
    @InjectRepository(InvoiceItem)
    private invoiceItemsRepository: Repository<InvoiceItem>,
  ) {}

  private generateInvoiceNumber(): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `INV-${timestamp}-${random}`;
  }

  async create(userId: string, createInvoiceDto: CreateInvoiceDto): Promise<Invoice> {
    const invoiceNumber = this.generateInvoiceNumber();

    const invoice = this.invoicesRepository.create({
      ...createInvoiceDto,
      invoiceNumber,
      userId,
      dueDate: new Date(createInvoiceDto.dueDate),
      status: createInvoiceDto.status || InvoiceStatus.DRAFT,
      items: createInvoiceDto.items.map(item =>
        this.invoiceItemsRepository.create({
          ...item,
          id: uuidv4(),
        }),
      ),
    });

    return await this.invoicesRepository.save(invoice);
  }

  async findAll(userId: string): Promise<Invoice[]> {
    return await this.invoicesRepository.find({
      where: {userId},
      relations: ['client', 'items', 'items.service'],
      order: {createdAt: 'DESC'},
    });
  }

  async findOne(id: string, userId: string): Promise<Invoice> {
    const invoice = await this.invoicesRepository.findOne({
      where: {id, userId},
      relations: ['client', 'items', 'items.service'],
    });

    if (!invoice) {
      throw new NotFoundException(`Invoice with ID ${id} not found`);
    }

    return invoice;
  }

  async update(id: string, userId: string, updateInvoiceDto: UpdateInvoiceDto): Promise<Invoice> {
    const invoice = await this.findOne(id, userId);

    if (updateInvoiceDto.dueDate) {
      updateInvoiceDto.dueDate = new Date(updateInvoiceDto.dueDate) as any;
    }

    if (updateInvoiceDto.items) {
      await this.invoiceItemsRepository.delete({invoiceId: id});
      invoice.items = updateInvoiceDto.items.map(item =>
        this.invoiceItemsRepository.create({
          ...item,
          id: uuidv4(),
          invoiceId: id,
        }),
      );
    }

    Object.assign(invoice, updateInvoiceDto);
    return await this.invoicesRepository.save(invoice);
  }

  async send(id: string, userId: string): Promise<Invoice> {
    const invoice = await this.findOne(id, userId);
    invoice.status = InvoiceStatus.SENT;
    return await this.invoicesRepository.save(invoice);
  }

  async getPdf(id: string, userId: string): Promise<Buffer> {
    const invoice = await this.findOne(id, userId);
    // TODO: Implement PDF generation using pdfkit
    // For now, return empty buffer
    return Buffer.from('');
  }
}

