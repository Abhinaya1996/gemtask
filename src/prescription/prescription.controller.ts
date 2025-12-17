import { Body, Controller, Get, Post } from '@nestjs/common';
import { PrescriptionsService } from './prescription.service';

@Controller('prescriptions')
export class PrescriptionsController {
  constructor(private readonly service: PrescriptionsService) {}

  @Get()
  getAllPrescriptions() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }
}
