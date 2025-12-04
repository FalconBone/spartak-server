import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Quest } from './quest.model';
import { QuestService } from './quest.service';
import { QuestController } from './quest.controller';

@Module({
  imports: [SequelizeModule.forFeature([Quest])],
  controllers: [QuestController],
  providers: [QuestService],
})
export class QuestModule {}
