import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';

import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { PaginatedResponseDto } from '../../../common/dto/pagination-response.dto';
import { ProjectEntity } from '../entities/project.entity';
import { ProjectQueryDto } from '../dto/project-query.dto';
import { ProjectResponseDto } from '../dto/project-response.dto';
import { CreateProjectDto } from '../dto/create-project.dto';
import { UpdateProjectDto } from '../dto/update-project.dto';
import { ProjectsRepository } from '../repositories/projects.repository';

@Injectable()
export class ProjectsService {
  constructor(private readonly projectsRepository: ProjectsRepository) {}

  async create(dto: CreateProjectDto): Promise<ApiResponseDto<ProjectResponseDto>> {
    const existing = await this.projectsRepository.findByName(dto.name);
    if (existing) throw new ConflictException('Project name already exists');

    const project = await this.projectsRepository.save({
      name: dto.name,
      description: dto.description ?? null,
      deadline: dto.deadline ?? null,
      priority: dto.priority ?? 'Medium',
      status: dto.status ?? 'Planning',
      createdBy: dto.createdBy ?? null,
      teamName: dto.teamName ?? null,
      progress: dto.status === 'Completed' ? 100 : 0,
    });

    return ApiResponseDto.success('Project created successfully', this.toResponseDto(project));
  }

  async findAll(query: ProjectQueryDto): Promise<ApiResponseDto<PaginatedResponseDto<ProjectResponseDto>>> {
    const result = await this.projectsRepository.findPaginated(query);
    return ApiResponseDto.success('Projects fetched successfully', {
      items: result.items.map((item) => this.toResponseDto(item)),
      meta: result.meta,
    });
  }

  async findOne(id: string): Promise<ApiResponseDto<ProjectResponseDto>> {
    const project = await this.projectsRepository.findById(id);
    if (!project) throw new NotFoundException(`Project with id ${id} not found`);
    return ApiResponseDto.success('Project fetched successfully', this.toResponseDto(project));
  }

  async update(id: string, dto: UpdateProjectDto): Promise<ApiResponseDto<ProjectResponseDto>> {
    const existing = await this.projectsRepository.findById(id);
    if (!existing) throw new NotFoundException(`Project with id ${id} not found`);
    const updated = await this.projectsRepository.update(id, {
      name: dto.name ?? existing.name,
      description: dto.description ?? existing.description,
      deadline: dto.deadline ?? existing.deadline,
      priority: dto.priority ?? existing.priority,
      status: dto.status ?? existing.status,
      createdBy: dto.createdBy ?? existing.createdBy,
      teamName: dto.teamName ?? existing.teamName,
      progress: dto.status === 'Completed' ? 100 : existing.progress,
    });
    return ApiResponseDto.success('Project updated successfully', this.toResponseDto(updated));
  }

  async remove(id: string): Promise<ApiResponseDto<null>> {
    const existing = await this.projectsRepository.findById(id);
    if (!existing) throw new NotFoundException(`Project with id ${id} not found`);
    await this.projectsRepository.delete(id);
    return ApiResponseDto.success('Project deleted successfully', null);
  }

  private toResponseDto(project: ProjectEntity): ProjectResponseDto {
    return plainToInstance(ProjectResponseDto, project, { excludeExtraneousValues: true });
  }
}
