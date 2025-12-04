import { Column, DataType, Model, Table } from 'sequelize-typescript';

export interface UserCreationAttributes {
  nickname: string;
  login: string;
  password: string;
  powerAmount?: number;
  points?: number;
  level?: number;
}

@Table({ tableName: 'users' })
export class User extends Model<User, UserCreationAttributes> {
  @Column({ type: DataType.STRING, allowNull: false })
  nickname: string;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  login: string;

  @Column({ type: DataType.STRING, allowNull: false })
  password: string;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 0 })
  powerAmount: number;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 0 })
  points: number;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 1 })
  level: number;
}
