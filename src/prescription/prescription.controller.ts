import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { PrescriptionsService } from './prescription.service';
import { JwtGuard } from 'src/auth/jwt/jwt.guard';

@Controller('prescriptions')
export class PrescriptionsController {
  constructor(private readonly service: PrescriptionsService) {}

  @UseGuards(JwtGuard)
  @Get()
  getAllPrescriptions() {
    return this.service.findAll();
  }

  @UseGuards(JwtGuard)
  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }
}
