import { Column, DataType, HasMany, Model, Table } from 'sequelize-typescript';
import { Exercise } from '../exercise/exercise.model';

interface ExerciseTypeCreationAttrs {
  name: string;
}

@Table({ tableName: 'exercise_types' })
export class ExerciseType extends Model<ExerciseType, ExerciseTypeCreationAttrs> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  declare name: string;

  @HasMany(() => Exercise)
  declare exercises: Exercise[];
}

