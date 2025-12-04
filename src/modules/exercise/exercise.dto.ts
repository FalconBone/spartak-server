import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateExerciseDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsInt()
  @Min(1)
  taskId: number;

  @IsInt()
  @Min(1)
  exerciseTypeId: number;
}

export class UpdateExerciseDto {
  @IsString()
  name?: string;

  @IsString()
  description?: string;

  @IsInt()
  @Min(1)
  taskId?: number;

  @IsInt()
  @Min(1)
  exerciseTypeId?: number;
}
