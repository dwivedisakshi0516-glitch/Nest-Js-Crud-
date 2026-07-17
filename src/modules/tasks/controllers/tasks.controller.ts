import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { PaginatedResponseDto } from '../../../common/dto/pagination-response.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { CreateTaskDto } from '../dto/create-task.dto';
import { TaskQueryDto } from '../dto/task-query.dto';
import { TaskResponseDto } from '../dto/task-response.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';
import { TasksService } from '../services/tasks.service';

@ApiTags('Tasks')
@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @ApiOperation({ summary: 'Create a task' })
  @ApiOkResponse({ type: ApiResponseDto })
  create(@Body() dto: CreateTaskDto): Promise<ApiResponseDto<TaskResponseDto>> {
    return this.tasksService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Fetch paginated tasks' })
  @ApiOkResponse({ type: ApiResponseDto })
  findAll(@Query() query: TaskQueryDto): Promise<ApiResponseDto<PaginatedResponseDto<TaskResponseDto>>> {
    return this.tasksService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Fetch a task by id' })
  @ApiOkResponse({ type: ApiResponseDto })
  findOne(@Param('id') id: string): Promise<ApiResponseDto<TaskResponseDto>> {
    return this.tasksService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a task' })
  @ApiOkResponse({ type: ApiResponseDto })
  update(@Param('id') id: string, @Body() dto: UpdateTaskDto): Promise<ApiResponseDto<TaskResponseDto>> {
    return this.tasksService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a task' })
  @ApiOkResponse({ type: ApiResponseDto })
  remove(@Param('id') id: string): Promise<ApiResponseDto<null>> {
    return this.tasksService.remove(id);
  }
}
