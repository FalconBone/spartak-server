import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateLevelDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  type: string;

  @IsInt()
  @Min(1)
  questId: number;
}

export class UpdateLevelDto {
  @IsString()
  name?: string;

  @IsString()
  type?: string;

  @IsInt()
  @Min(1)
  questId?: number;
}
