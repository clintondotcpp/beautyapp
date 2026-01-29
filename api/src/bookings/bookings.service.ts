import {Injectable, NotFoundException} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Repository} from 'typeorm';
import {Booking} from './entities/booking.entity';
import {CreateBookingDto} from './dto/create-booking.dto';
import {UpdateBookingDto} from './dto/update-booking.dto';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private bookingsRepository: Repository<Booking>,
  ) {}

  async create(userId: string, createBookingDto: CreateBookingDto): Promise<Booking> {
    const booking = this.bookingsRepository.create({
      ...createBookingDto,
      userId,
      date: new Date(createBookingDto.date),
    });
    return await this.bookingsRepository.save(booking);
  }

  async findAll(userId: string, date?: string): Promise<Booking[]> {
    const query = this.bookingsRepository
      .createQueryBuilder('booking')
      .leftJoinAndSelect('booking.client', 'client')
      .leftJoinAndSelect('booking.service', 'service')
      .where('booking.userId = :userId', {userId});

    if (date) {
      query.andWhere('booking.date = :date', {date});
    }

    return await query.orderBy('booking.date', 'ASC').addOrderBy('booking.time', 'ASC').getMany();
  }

  async findOne(id: string, userId: string): Promise<Booking> {
    const booking = await this.bookingsRepository.findOne({
      where: {id, userId},
      relations: ['client', 'service'],
    });

    if (!booking) {
      throw new NotFoundException(`Booking with ID ${id} not found`);
    }

    return booking;
  }

  async update(id: string, userId: string, updateBookingDto: UpdateBookingDto): Promise<Booking> {
    const booking = await this.findOne(id, userId);

    if (updateBookingDto.date) {
      updateBookingDto.date = new Date(updateBookingDto.date) as any;
    }

    Object.assign(booking, updateBookingDto);
    return await this.bookingsRepository.save(booking);
  }

  async remove(id: string, userId: string): Promise<void> {
    const booking = await this.findOne(id, userId);
    await this.bookingsRepository.remove(booking);
  }
}

