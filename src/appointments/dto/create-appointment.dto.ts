import { IsNotEmpty, IsIn } from 'class-validator';

export class CreateAppointmentDto {
  @IsNotEmpty()
  doctor: string;

  @IsNotEmpty()
  date: string;

  @IsNotEmpty()
  time: string;

  @IsIn(['video', 'in-person'])
  type: string;
}
