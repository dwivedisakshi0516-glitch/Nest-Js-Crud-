import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { PaginatedResponseDto } from '../../../common/dto/pagination-response.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { CreateTeamDto } from '../dto/create-team.dto';
import { TeamQueryDto } from '../dto/team-query.dto';
import { TeamResponseDto } from '../dto/team-response.dto';
import { UpdateTeamDto } from '../dto/update-team.dto';
import { TeamsService } from '../services/teams.service';

@ApiTags('Teams')
@UseGuards(JwtAuthGuard)
@Controller('teams')
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a team' })
  @ApiOkResponse({ type: ApiResponseDto })
  create(@Body() dto: CreateTeamDto): Promise<ApiResponseDto<TeamResponseDto>> {
    return this.teamsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Fetch paginated teams' })
  @ApiOkResponse({ type: ApiResponseDto })
  findAll(@Query() query: TeamQueryDto): Promise<ApiResponseDto<PaginatedResponseDto<TeamResponseDto>>> {
    return this.teamsService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Fetch a team by id' })
  @ApiOkResponse({ type: ApiResponseDto })
  findOne(@Param('id') id: string): Promise<ApiResponseDto<TeamResponseDto>> {
    return this.teamsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a team' })
  @ApiOkResponse({ type: ApiResponseDto })
  update(@Param('id') id: string, @Body() dto: UpdateTeamDto): Promise<ApiResponseDto<TeamResponseDto>> {
    return this.teamsService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a team' })
  @ApiOkResponse({ type: ApiResponseDto })
  remove(@Param('id') id: string): Promise<ApiResponseDto<null>> {
    return this.teamsService.remove(id);
  }
}
