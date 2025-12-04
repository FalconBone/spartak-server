import { Column, DataType, Model, Table, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Quest } from '../quest/quest.model';

export interface LevelCreationAttributes {
  name: string;
  type: string;
  questId: number;
}

@Table({ tableName: 'levels' })
export class Level extends Model<Level, LevelCreationAttributes> {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  type: string;

  @ForeignKey(() => Quest)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  questId: number;

  @BelongsTo(() => Quest)
  quest: Quest;
}
