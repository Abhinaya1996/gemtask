import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { JwtGuard } from 'src/auth/jwt/jwt.guard';

@Controller('doctors')
export class DoctorsController {
  constructor(private readonly service: DoctorsService) {}

  @UseGuards(JwtGuard)
  @Get()
  getAll() {
    return this.service.findAll();
  }

  @UseGuards(JwtGuard)
  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }
}
