import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import {CatalogService} from './catalog.service';
import {CreateServiceDto} from './dto/create-service.dto';
import {UpdateServiceDto} from './dto/update-service.dto';
import {JwtAuthGuard} from '../auth/guards/jwt-auth.guard';

@Controller('services')
@UseGuards(JwtAuthGuard)
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Post()
  create(@Request() req, @Body() createServiceDto: CreateServiceDto) {
    return this.catalogService.create(req.user.id, createServiceDto);
  }

  @Get()
  findAll(@Request() req, @Query('category') category?: string) {
    return this.catalogService.findAll(req.user.id, category);
  }

  @Get(':id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.catalogService.findOne(id, req.user.id);
  }

  @Patch(':id')
  update(@Request() req, @Param('id') id: string, @Body() updateServiceDto: UpdateServiceDto) {
    return this.catalogService.update(id, req.user.id, updateServiceDto);
  }

  @Delete(':id')
  remove(@Request() req, @Param('id') id: string) {
    return this.catalogService.remove(id, req.user.id);
  }
}

