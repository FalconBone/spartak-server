import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Exercise } from './exercise.model';
import { ExerciseService } from './exercise.service';
import { ExerciseController } from './exercise.controller';
import { Task } from '../task/task.model';
import { ExerciseType } from '../exercise-type/exercise-type.model';

@Module({
  imports: [SequelizeModule.forFeature([Exercise, Task, ExerciseType])],
  controllers: [ExerciseController],
  providers: [ExerciseService],
})
export class ExerciseModule {}
