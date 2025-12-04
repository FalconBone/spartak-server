import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Quest } from './quest.model';
import { CreateQuestDto, UpdateQuestDto } from './quest.dto';

@Injectable()
export class QuestService {
  constructor(
    @InjectModel(Quest)
    private questModel: typeof Quest,
  ) {}

  async create(dto: CreateQuestDto): Promise<Quest> {
    return await this.questModel.create(dto);
  }

  async findAll(): Promise<Quest[]> {
    return await this.questModel.findAll();
  }

  async findOne(id: number): Promise<Quest> {
    const quest = await this.questModel.findByPk(id);
    if (!quest) throw new NotFoundException('Quest not found');
    return quest;
  }

  async update(id: number, dto: UpdateQuestDto): Promise<Quest> {
    const quest = await this.findOne(id);
    return await quest.update(dto);
  }

  async remove(id: number): Promise<void> {
    const quest = await this.findOne(id);
    await quest.destroy();
  }
}
