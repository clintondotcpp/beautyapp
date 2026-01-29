import {Module} from '@nestjs/common';
import {ConfigModule} from '@nestjs/config';
import {TypeOrmModule} from '@nestjs/typeorm';
import {BookingsModule} from './bookings/bookings.module';
import {CatalogModule} from './catalog/catalog.module';
import {InvoicesModule} from './invoices/invoices.module';
import {PaymentsModule} from './payments/payments.module';
import {ClientsModule} from './clients/clients.module';
import {UsersModule} from './users/users.module';
import {AuthModule} from './auth/auth.module';
import {DatabaseConfig} from './config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      useClass: DatabaseConfig,
    }),
    AuthModule,
    UsersModule,
    BookingsModule,
    CatalogModule,
    InvoicesModule,
    PaymentsModule,
    ClientsModule,
  ],
})
export class AppModule {}

