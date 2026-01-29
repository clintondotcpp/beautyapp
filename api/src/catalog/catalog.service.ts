import {Injectable, NotFoundException} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Repository} from 'typeorm';
import {Service} from './entities/service.entity';
import {CreateServiceDto} from './dto/create-service.dto';
import {UpdateServiceDto} from './dto/update-service.dto';

@Injectable()
export class CatalogService {
  constructor(
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
  ) {}

  async create(userId: string, createServiceDto: CreateServiceDto): Promise<Service> {
    const service = this.servicesRepository.create({
      ...createServiceDto,
      userId,
    });
    return await this.servicesRepository.save(service);
  }

  async findAll(userId: string, category?: string): Promise<Service[]> {
    const query = this.servicesRepository
      .createQueryBuilder('service')
      .where('service.userId = :userId', {userId});

    if (category) {
      query.andWhere('service.category = :category', {category});
    }

    return await query.orderBy('service.createdAt', 'DESC').getMany();
  }

  async findOne(id: string, userId: string): Promise<Service> {
    const service = await this.servicesRepository.findOne({
      where: {id, userId},
    });

    if (!service) {
      throw new NotFoundException(`Service with ID ${id} not found`);
    }

    return service;
  }

  async update(id: string, userId: string, updateServiceDto: UpdateServiceDto): Promise<Service> {
    const service = await this.findOne(id, userId);
    Object.assign(service, updateServiceDto);
    return await this.servicesRepository.save(service);
  }

  async remove(id: string, userId: string): Promise<void> {
    const service = await this.findOne(id, userId);
    await this.servicesRepository.remove(service);
  }
}

