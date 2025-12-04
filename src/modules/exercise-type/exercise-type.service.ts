import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ExerciseType } from './exercise-type.model';
import { CreateExerciseTypeDto } from './dto/create-exercise-type.dto';

@Injectable()
export class ExerciseTypeService {
    constructor(
        @InjectModel(ExerciseType)
        private exerciseTypeModel: typeof ExerciseType,
    ) { }

    async create(dto: CreateExerciseTypeDto): Promise<ExerciseType> {
        return this.exerciseTypeModel.create({ ...dto });
    }

    async findAll(): Promise<ExerciseType[]> {
        return this.exerciseTypeModel.findAll({ include: { all: true } });
    }

    async findOne(id: number): Promise<ExerciseType | null> {
        return this.exerciseTypeModel.findByPk(id, { include: { all: true } });
    }


    async remove(id: number): Promise<void> {
        const type = await this.exerciseTypeModel.findByPk(id);
        if (type) await type.destroy();
    }
}
