import {
  Column,
  DataType,
  Model,
  Table,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Task } from '../task/task.model';
import { ExerciseType } from '../exercise-type/exercise-type.model';

export interface ExerciseCreationAttributes {
  name: string;
  description: string;
  taskId: number;
  exerciseTypeId: number;
}

@Table({ tableName: 'exercises' })
export class Exercise extends Model<Exercise, ExerciseCreationAttributes> {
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

  @ForeignKey(() => Task)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  taskId: number;

  @BelongsTo(() => Task)
  task: Task;

  @ForeignKey(() => ExerciseType)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  exerciseTypeId: number;

  @BelongsTo(() => ExerciseType)
  exerciseType: ExerciseType;
}
