import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type AppointmentDocument = Appointment & Document;

@Schema({ timestamps: true })
export class Appointment {
  @Prop({ type: Types.ObjectId, ref: 'Doctor', required: true })
  doctor: string;

  @Prop({ required: true })
  date: string;

  @Prop({ required: true })
  time: string;

  @Prop({ enum: ['video', 'in-person'], required: true })
  type: string;

  @Prop({
    enum: ['upcoming', 'completed', 'cancelled'],
    default: 'upcoming',
  })
  status: string;
}

export const AppointmentSchema =
  SchemaFactory.createForClass(Appointment);
