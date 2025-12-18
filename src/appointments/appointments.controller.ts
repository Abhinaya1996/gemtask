import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { JwtGuard } from 'src/auth/jwt/jwt.guard';

@Controller('appointments')
export class AppointmentsController {
    constructor(private readonly appoinmentsService: AppointmentsService) {}
    @UseGuards(JwtGuard)
    @Get()
    getAll() {
        return this.appoinmentsService.findAll();
    }

    @UseGuards(JwtGuard)
    @Get(':id')
    getOne(@Param('id') id: string){
        return this.appoinmentsService.findOne(id);
    }

    @UseGuards(JwtGuard)
    @Post()
    create(@Body() dto: CreateAppointmentDto){
        return this.appoinmentsService.create(dto);
    }

    @UseGuards(JwtGuard)
    @Patch(':id')
    updateStatus(
        @Param('id') id: string,
        @Body() dto:UpdateAppointmentDto,
    ){
        return this.appoinmentsService.updateStatus(id, dto);
    }
}
