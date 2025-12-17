import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PrescriptionDocument = Prescription & Document;

@Schema()
export class Prescription {
  @Prop() medicationName: string;
  @Prop() dosage: string;
  @Prop() frequency: string;
  @Prop() startDate: string;
  @Prop() endDate: string;
  @Prop() doctorName: string;
}

export const PrescriptionSchema =
  SchemaFactory.createForClass(Prescription);
