import { Column, DataType, Model, Table, ForeignKey } from 'sequelize-typescript';
import { User } from '../user/user.model';

export interface QuestCreationAttributes {
  name: string;
  type: string;
  userId: number;   // связь с User
}

@Table({ tableName: 'quests' })
export class Quest extends Model<Quest, QuestCreationAttributes> {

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

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  userId: number;
}
