import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Level } from './level.model';
import { CreateLevelDto, UpdateLevelDto } from './level.dto';

@Injectable()
export class LevelService {
  constructor(
    @InjectModel(Level)
    private levelModel: typeof Level,
  ) {}

  async create(dto: CreateLevelDto): Promise<Level> {
    return await this.levelModel.create(dto);
  }

  async findAll(): Promise<Level[]> {
    return await this.levelModel.findAll();
  }

  async findOne(id: number): Promise<Level> {
    const level = await this.levelModel.findByPk(id);
    if (!level) throw new NotFoundException('Level not found');
    return level;
  }

  async update(id: number, dto: UpdateLevelDto): Promise<Level> {
    const level = await this.findOne(id);
    return await level.update(dto);
  }

  async remove(id: number): Promise<void> {
    const level = await this.findOne(id);
    await level.destroy();
  }
}
