import { IsString } from 'class-validator';

export class CreateExerciseTypeDto {
  @IsString()
  name: string;
}
