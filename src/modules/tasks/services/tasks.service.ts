import { Injectable, NotFoundException } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';

import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { PaginatedResponseDto } from '../../../common/dto/pagination-response.dto';
import { CreateTaskDto } from '../dto/create-task.dto';
import { TaskQueryDto } from '../dto/task-query.dto';
import { TaskResponseDto } from '../dto/task-response.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';
import { TaskEntity } from '../entities/task.entity';
import { TasksRepository } from '../repositories/tasks.repository';

@Injectable()
export class TasksService {
  constructor(private readonly tasksRepository: TasksRepository) {}

  async create(dto: CreateTaskDto): Promise<ApiResponseDto<TaskResponseDto>> {
    const task = await this.tasksRepository.save({
      title: dto.title,
      description: dto.description ?? null,
      priority: dto.priority ?? 'Medium',
      status: dto.status ?? 'Pending',
      estimatedHours: dto.estimatedHours ?? null,
      actualHours: dto.actualHours ?? null,
      dueDate: dto.dueDate ?? null,
      assignedTo: dto.assignedTo ?? null,
      assignedBy: dto.assignedBy ?? null,
      projectName: dto.projectName ?? null,
      labels: dto.labels ? dto.labels.split(',').map((item) => item.trim()).filter(Boolean) : [],
      attachments: dto.attachments ? dto.attachments.split(',').map((item) => item.trim()).filter(Boolean) : [],
    });
    return ApiResponseDto.success('Task created successfully', this.toResponseDto(task));
  }

  async findAll(query: TaskQueryDto): Promise<ApiResponseDto<PaginatedResponseDto<TaskResponseDto>>> {
    const result = await this.tasksRepository.findPaginated(query);
    return ApiResponseDto.success('Tasks fetched successfully', {
      items: result.items.map((item) => this.toResponseDto(item)),
      meta: result.meta,
    });
  }

  async findOne(id: string): Promise<ApiResponseDto<TaskResponseDto>> {
    const task = await this.tasksRepository.findById(id);
    if (!task) throw new NotFoundException(`Task with id ${id} not found`);
    return ApiResponseDto.success('Task fetched successfully', this.toResponseDto(task));
  }

  async update(id: string, dto: UpdateTaskDto): Promise<ApiResponseDto<TaskResponseDto>> {
    const existing = await this.tasksRepository.findById(id);
    if (!existing) throw new NotFoundException(`Task with id ${id} not found`);

    const updated = await this.tasksRepository.update(id, {
      title: dto.title ?? existing.title,
      description: dto.description ?? existing.description,
      priority: dto.priority ?? existing.priority,
      status: dto.status ?? existing.status,
      estimatedHours: dto.estimatedHours ?? existing.estimatedHours,
      actualHours: dto.actualHours ?? existing.actualHours,
      dueDate: dto.dueDate ?? existing.dueDate,
      assignedTo: dto.assignedTo ?? existing.assignedTo,
      assignedBy: dto.assignedBy ?? existing.assignedBy,
      projectName: dto.projectName ?? existing.projectName,
      labels: dto.labels ? dto.labels.split(',').map((item) => item.trim()).filter(Boolean) : existing.labels,
      attachments: dto.attachments ? dto.attachments.split(',').map((item) => item.trim()).filter(Boolean) : existing.attachments,
    });

    return ApiResponseDto.success('Task updated successfully', this.toResponseDto(updated));
  }

  async remove(id: string): Promise<ApiResponseDto<null>> {
    const existing = await this.tasksRepository.findById(id);
    if (!existing) throw new NotFoundException(`Task with id ${id} not found`);
    await this.tasksRepository.delete(id);
    return ApiResponseDto.success('Task deleted successfully', null);
  }

  private toResponseDto(task: TaskEntity): TaskResponseDto {
    const response = plainToInstance(TaskResponseDto, task, { excludeExtraneousValues: true });
    response.labels = task.labels ?? [];
    response.attachments = task.attachments ?? [];
    return response;
  }
}
