import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Level } from './level.model';
import { Quest } from '../quest/quest.model';
import { LevelService } from './level.service';
import { LevelController } from './level.controller';

@Module({
  imports: [SequelizeModule.forFeature([Level, Quest])],
  controllers: [LevelController],
  providers: [LevelService],
})
export class LevelModule {}
