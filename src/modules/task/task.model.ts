import {
  Column,
  DataType,
  Model,
  Table,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Level } from '../level/level.model';

export interface TaskCreationAttributes {
  name: string;
  description: string;
  levelId: number;
}

@Table({ tableName: 'tasks' })
export class Task extends Model<Task, TaskCreationAttributes> {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  description: string;

  @ForeignKey(() => Level)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  levelId: number;

  @BelongsTo(() => Level)
  level: Level;
}
