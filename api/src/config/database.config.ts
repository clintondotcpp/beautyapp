import {Injectable} from '@nestjs/common';
import {TypeOrmOptionsFactory, TypeOrmModuleOptions} from '@nestjs/typeorm';
import {ConfigService} from '@nestjs/config';
import {User} from '../users/entities/user.entity';
import {Client} from '../clients/entities/client.entity';
import {Service} from '../catalog/entities/service.entity';
import {Booking} from '../bookings/entities/booking.entity';
import {Invoice} from '../invoices/entities/invoice.entity';
import {InvoiceItem} from '../invoices/entities/invoice-item.entity';
import {Payment} from '../payments/entities/payment.entity';

@Injectable()
export class DatabaseConfig implements TypeOrmOptionsFactory {
  constructor(private configService: ConfigService) {}

  createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
      type: 'postgres',
      host: this.configService.get('DB_HOST', 'localhost'),
      port: this.configService.get('DB_PORT', 5432),
      username: this.configService.get('DB_USERNAME', 'postgres'),
      password: this.configService.get('DB_PASSWORD', 'postgres'),
      database: this.configService.get('DB_NAME', 'beautyapp'),
      entities: [User, Client, Service, Booking, Invoice, InvoiceItem, Payment],
      synchronize: this.configService.get('NODE_ENV') !== 'production',
      logging: this.configService.get('NODE_ENV') === 'development',
    };
  }
}

