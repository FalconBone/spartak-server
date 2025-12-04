import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { QuestService } from './quest.service';
import { CreateQuestDto, UpdateQuestDto } from './quest.dto';

@Controller('quests')
export class QuestController {
  constructor(private readonly questService: QuestService) {}

  @Post()
  create(@Body() dto: CreateQuestDto) {
    return this.questService.create(dto);
  }

  @Get()
  findAll() {
    return this.questService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.questService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateQuestDto) {
    return this.questService.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.questService.remove(+id);
  }
}
