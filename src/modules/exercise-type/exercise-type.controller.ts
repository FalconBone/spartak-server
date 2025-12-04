import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ExerciseTypeService } from './exercise-type.service';
import { CreateExerciseTypeDto } from './dto/create-exercise-type.dto';

@Controller('exercise-type')
export class ExerciseTypeController {
  constructor(private readonly exerciseTypeService: ExerciseTypeService) {}

  @Post()
  create(@Body() dto: CreateExerciseTypeDto) {
    return this.exerciseTypeService.create(dto);
  }

  @Get()
  findAll() {
    return this.exerciseTypeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.exerciseTypeService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.exerciseTypeService.remove(id);
  }
}
