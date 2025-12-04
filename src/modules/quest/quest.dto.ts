import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateQuestDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  type: string;

  @IsInt()
  @Min(1)
  userId: number;   // к какому пользователю относится квест
}

export class UpdateQuestDto {
  @IsString()
  @IsNotEmpty()
  name?: string;

  @IsString()
  type?: string;

  @IsInt()
  @Min(1)
  userId?: number;
}
