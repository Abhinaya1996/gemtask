import { IsIn, IsOptional } from 'class-validator';

export class UpdateAppointmentDto {
  @IsOptional()
  @IsIn(['upcoming', 'completed', 'cancelled'])
  status: string;
}
