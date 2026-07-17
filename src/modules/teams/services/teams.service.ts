import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';

import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { PaginatedResponseDto } from '../../../common/dto/pagination-response.dto';
import { CreateTeamDto } from '../dto/create-team.dto';
import { TeamQueryDto } from '../dto/team-query.dto';
import { TeamResponseDto } from '../dto/team-response.dto';
import { UpdateTeamDto } from '../dto/update-team.dto';
import { TeamEntity } from '../entities/team.entity';
import { TeamsRepository } from '../repositories/teams.repository';

@Injectable()
export class TeamsService {
  constructor(private readonly teamsRepository: TeamsRepository) {}

  async create(dto: CreateTeamDto): Promise<ApiResponseDto<TeamResponseDto>> {
    const existing = await this.teamsRepository.findByName(dto.teamName);
    if (existing) throw new ConflictException('Team name already exists');

    const team = await this.teamsRepository.save({
      teamName: dto.teamName,
      description: dto.description ?? null,
      managerName: dto.managerName ?? null,
      memberCount: dto.memberCount ?? 0,
      status: dto.status ?? 'Healthy',
    });

    return ApiResponseDto.success('Team created successfully', this.toResponseDto(team));
  }

  async findAll(query: TeamQueryDto): Promise<ApiResponseDto<PaginatedResponseDto<TeamResponseDto>>> {
    const result = await this.teamsRepository.findPaginated(query);
    return ApiResponseDto.success('Teams fetched successfully', {
      items: result.items.map((item) => this.toResponseDto(item)),
      meta: result.meta,
    });
  }

  async findOne(id: string): Promise<ApiResponseDto<TeamResponseDto>> {
    const team = await this.teamsRepository.findById(id);
    if (!team) throw new NotFoundException(`Team with id ${id} not found`);
    return ApiResponseDto.success('Team fetched successfully', this.toResponseDto(team));
  }

  async update(id: string, dto: UpdateTeamDto): Promise<ApiResponseDto<TeamResponseDto>> {
    const existing = await this.teamsRepository.findById(id);
    if (!existing) throw new NotFoundException(`Team with id ${id} not found`);

    const updated = await this.teamsRepository.update(id, {
      teamName: dto.teamName ?? existing.teamName,
      description: dto.description ?? existing.description,
      managerName: dto.managerName ?? existing.managerName,
      memberCount: dto.memberCount ?? existing.memberCount,
      status: dto.status ?? existing.status,
    });

    return ApiResponseDto.success('Team updated successfully', this.toResponseDto(updated));
  }

  async remove(id: string): Promise<ApiResponseDto<null>> {
    const existing = await this.teamsRepository.findById(id);
    if (!existing) throw new NotFoundException(`Team with id ${id} not found`);
    await this.teamsRepository.delete(id);
    return ApiResponseDto.success('Team deleted successfully', null);
  }

  private toResponseDto(team: TeamEntity): TeamResponseDto {
    return plainToInstance(TeamResponseDto, team, { excludeExtraneousValues: true });
  }
}
