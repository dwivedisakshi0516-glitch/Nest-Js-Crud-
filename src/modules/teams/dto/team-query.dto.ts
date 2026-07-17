import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsIn, IsOptional, IsString } from 'class-validator';

import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import { normalizeSearchInput } from '../../../common/constants/validation.constants';
import { TEAM_STATUSES } from './create-team.dto';

export class TeamQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ example: 'team' })
  @Transform(({ value }) => normalizeSearchInput(value))
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ enum: TEAM_STATUSES })
  @IsOptional()
  @IsIn(TEAM_STATUSES)
  status?: (typeof TEAM_STATUSES)[number];

  @ApiPropertyOptional({ example: 'createdAt' })
  @IsOptional()
  @IsString()
  sort?: string;

  @ApiPropertyOptional({ example: 'DESC', enum: ['ASC', 'DESC'] })
  @IsOptional()
  @Transform(({ value }) => (value ? String(value).toUpperCase() : 'DESC'))
  @IsIn(['ASC', 'DESC'])
  order?: 'ASC' | 'DESC' = 'DESC';
}
