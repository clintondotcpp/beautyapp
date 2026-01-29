import {Controller, Get, Post, Body, Param, Query, UseGuards, Request} from '@nestjs/common';
import {PaymentsService} from './payments.service';
import {CreatePaymentDto} from './dto/create-payment.dto';
import {JwtAuthGuard} from '../auth/guards/jwt-auth.guard';

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  create(@Request() req, @Body() createPaymentDto: CreatePaymentDto) {
    return this.paymentsService.create(req.user.id, createPaymentDto);
  }

  @Get()
  findAll(@Request() req, @Query('invoiceId') invoiceId?: string) {
    return this.paymentsService.findAll(req.user.id, invoiceId);
  }

  @Get(':id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.paymentsService.findOne(id, req.user.id);
  }
}

