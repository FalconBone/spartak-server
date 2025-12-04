import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    nickname: string;

    @IsString()
    @IsNotEmpty()
    login: string;

    @IsString()
    @IsNotEmpty()
    password: string;

    @IsInt()
    @Min(0)
    @IsOptional()
    powerAmount?: number;

    @IsInt()
    @Min(0)
    @IsOptional()
    points?: number;

    @IsInt()
    @Min(1)
    @IsOptional()
    level?: number;
}

export class UpdateUserDto {
    @IsString()
    @IsOptional()
    nickname?: string;

    @IsString()
    @IsOptional()
    login?: string;

    @IsString()
    @IsOptional()
    password?: string;

    @IsInt()
    @Min(0)
    @IsOptional()
    powerAmount?: number;

    @IsInt()
    @Min(0)
    @IsOptional()
    points?: number;

    @IsInt()
    @Min(1)
    @IsOptional()
    level?: number;
}
