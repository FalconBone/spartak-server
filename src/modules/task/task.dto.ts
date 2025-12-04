import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsInt()
  @Min(1)
  levelId: number;
}

export class UpdateTaskDto {
  @IsString()
  name?: string;

  @IsString()
  description?: string;

  @IsInt()
  @Min(1)
  levelId?: number;
}
