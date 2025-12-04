import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Exercise } from './exercise.model';
import { CreateExerciseDto, UpdateExerciseDto } from './exercise.dto';

@Injectable()
export class ExerciseService {
  constructor(
    @InjectModel(Exercise)
    private exerciseModel: typeof Exercise,
  ) {}

  async create(dto: CreateExerciseDto): Promise<Exercise> {
    return await this.exerciseModel.create(dto);
  }

  async findAll(): Promise<Exercise[]> {
    return await this.exerciseModel.findAll({
      include: { all: true },
    });
  }

  async findOne(id: number): Promise<Exercise> {
    const exercise = await this.exerciseModel.findByPk(id, {
      include: { all: true },
    });

    if (!exercise) throw new NotFoundException('Exercise not found');
    return exercise;
  }

  async update(id: number, dto: UpdateExerciseDto): Promise<Exercise> {
    const exercise = await this.findOne(id);
    return await exercise.update(dto);
  }

  async remove(id: number): Promise<void> {
    const exercise = await this.findOne(id);
    await exercise.destroy();
  }
}
