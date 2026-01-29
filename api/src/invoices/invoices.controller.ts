import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UseGuards,
  Request,
  Res,
} from '@nestjs/common';
import {Response} from 'express';
import {InvoicesService} from './invoices.service';
import {CreateInvoiceDto} from './dto/create-invoice.dto';
import {UpdateInvoiceDto} from './dto/update-invoice.dto';
import {JwtAuthGuard} from '../auth/guards/jwt-auth.guard';

@Controller('invoices')
@UseGuards(JwtAuthGuard)
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @Post()
  create(@Request() req, @Body() createInvoiceDto: CreateInvoiceDto) {
    return this.invoicesService.create(req.user.id, createInvoiceDto);
  }

  @Get()
  findAll(@Request() req) {
    return this.invoicesService.findAll(req.user.id);
  }

  @Get(':id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.invoicesService.findOne(id, req.user.id);
  }

  @Patch(':id')
  update(@Request() req, @Param('id') id: string, @Body() updateInvoiceDto: UpdateInvoiceDto) {
    return this.invoicesService.update(id, req.user.id, updateInvoiceDto);
  }

  @Post(':id/send')
  send(@Request() req, @Param('id') id: string) {
    return this.invoicesService.send(id, req.user.id);
  }

  @Get(':id/pdf')
  async getPdf(@Request() req, @Param('id') id: string, @Res() res: Response) {
    const pdf = await this.invoicesService.getPdf(id, req.user.id);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=invoice-${id}.pdf`);
    res.send(pdf);
  }
}

