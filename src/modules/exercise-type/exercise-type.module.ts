import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ExerciseType } from './exercise-type.model';
import { ExerciseTypeService } from './exercise-type.service';
import { ExerciseTypeController } from './exercise-type.controller';

@Module({
  imports: [SequelizeModule.forFeature([ExerciseType])],
  providers: [ExerciseTypeService],
  controllers: [ExerciseTypeController],
})
export class ExerciseTypeModule {}
