import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

@Controller('appointments')
export class AppointmentsController {
    constructor(private readonly appoinmentsService: AppointmentsService) {}

    @Get()
    getAll() {
        return this.appoinmentsService.findAll();
    }

    @Get(':id')
    getOne(@Param('id') id: string){
        return this.appoinmentsService.findOne(id);
    }

    @Post()
    create(@Body() dto: CreateAppointmentDto){
        return this.appoinmentsService.create(dto);
    }

    @Patch(':id')
    updateStatus(
        @Param('id') id: string,
        @Body() dto:UpdateAppointmentDto,
    ){
        return this.appoinmentsService.updateStatus(id, dto);
    }
}
