import { Module } from '@nestjs/common';
import { PrescriptionsController } from './prescription.controller';
import { PrescriptionsService } from './prescription.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Prescription, PrescriptionSchema } from './schemas/prescription.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Prescription.name, schema: PrescriptionSchema}]),
  ],
  controllers: [PrescriptionsController],
  providers: [PrescriptionsService]
})
export class PrescriptionModule {}
