import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Task } from './task.model';
import { Level } from '../level/level.model';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';

@Module({
  imports: [SequelizeModule.forFeature([Task, Level])],
  controllers: [TaskController],
  providers: [TaskService],
})
export class TaskModule {}
