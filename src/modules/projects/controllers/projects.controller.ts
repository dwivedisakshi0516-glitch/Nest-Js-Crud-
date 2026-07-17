import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { CreateProjectDto } from '../dto/create-project.dto';
import { ProjectQueryDto } from '../dto/project-query.dto';
import { ProjectResponseDto } from '../dto/project-response.dto';
import { UpdateProjectDto } from '../dto/update-project.dto';
import { ProjectsService } from '../services/projects.service';
import { PaginatedResponseDto } from '../../../common/dto/pagination-response.dto';

@ApiTags('Projects')
@UseGuards(JwtAuthGuard)
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a project' })
  @ApiOkResponse({ type: ApiResponseDto })
  create(@Body() dto: CreateProjectDto): Promise<ApiResponseDto<ProjectResponseDto>> {
    return this.projectsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Fetch paginated projects' })
  @ApiOkResponse({ type: ApiResponseDto })
  findAll(@Query() query: ProjectQueryDto): Promise<ApiResponseDto<PaginatedResponseDto<ProjectResponseDto>>> {
    return this.projectsService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Fetch a project by id' })
  @ApiOkResponse({ type: ApiResponseDto })
  findOne(@Param('id') id: string): Promise<ApiResponseDto<ProjectResponseDto>> {
    return this.projectsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a project' })
  @ApiOkResponse({ type: ApiResponseDto })
  update(@Param('id') id: string, @Body() dto: UpdateProjectDto): Promise<ApiResponseDto<ProjectResponseDto>> {
    return this.projectsService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a project' })
  @ApiOkResponse({ type: ApiResponseDto })
  remove(@Param('id') id: string): Promise<ApiResponseDto<null>> {
    return this.projectsService.remove(id);
  }
}
