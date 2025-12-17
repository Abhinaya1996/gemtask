import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Appointment,
  AppointmentDocument,
} from './schemas/appointment.schema';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectModel(Appointment.name)
    private appointmentModel: Model<AppointmentDocument>,
  ) {}

  findAll() {
    return this.appointmentModel.find().populate('doctor');
  }

  findOne(id: string) {
    const appt = this.appointmentModel.findById(id).populate('doctor');
    if (!appt) throw new NotFoundException('Appointment not found');
    return appt;
  }

  create(dto: CreateAppointmentDto) {
    return this.appointmentModel.create(dto);
  }

  updateStatus(id: string, dto: UpdateAppointmentDto) {
    return this.appointmentModel.findByIdAndUpdate(id, dto, { new: true });
  }
}
